// 카라 애니메(v106) 원작 의상·공식 스킨·전투씬 카탈로그 — scripts/generate-anime-v106.mjs 가 생성한다. 직접 고치지 말 것.
// 세린 부장 전달(2026-12-12): 설계안 2차 로드맵 5배치(마지막) — 캐릭터 6명 × 24장 = 144장.
// 인기 24명 잔여 성인 4명(모토코·카멜리아·이슈타르·잔느 얼터) + 스킨·추가 컷 보강 2명(나비아·호시미 미야비).
// A 전투 주력형 6명(원작·스킨 16 + 전투 8). 의상은 scripts/data/original-outfits.mjs의 원작 복장 사전 중 batch 5에서만 뽑는다.
// 카드 본문은 빈 줄(\n\n) 8블록이다.

const ANIME_V106_WORKS = [
  {
    title: "젠레스 존 제로",
    anime: [
  {
    id: "KA-V106-MIYABIO01",
    title: "미야비 원작 01 · 6과 제복 · LoRA 0.5",
    category: "미야비",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미야비",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshimi miyabi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from the floor, tilted upward, an 85mm lens, framing from the crown of her head to both shoes and a strip of the tatami; the screen rail above fixes the camera height.\n\nAn anime illustration of Hoshimi Miyabi, a composed woman with a narrow oval face, a straight fringe over long black hair falling straight down her back, crimson eyes with calm lids, tall fox ears above her head, and a white fur collar at her throat. A tall poised frame with a narrow waist. The white fur collar at her throat is her own signature piece on every card. She is Hoshimi Miyabi from Zenless Zone Zero. Her palette stays black, bone white and ice blue. 1.2::a narrow oval face, crimson eyes, tall fox ears and long black hair stay exactly the same::\n\nA black tailored coat with a white fur collar at her throat and a narrow belt, the long skirt slit at one side. She stands at the table with a folded report in one hand.\n\nHer mouth opens on a held note, her chin swings to the right, and her eyes stay fixed and silent.\n\nAn office of dark timber with a low table and the shoji screens half open to the yard, a brush resting on its stand within easy reach. The backdrop reads plain and soft.\n\nAfternoon light comes through the shoji in a soft white panel. The lacquer table holds a small warm pool, and the highlight rests on the fox ear tips. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MIYABIO02",
    title: "미야비 원작 02 · 검도복 · LoRA 0.5",
    category: "미야비",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미야비",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshimi miyabi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, at eye level, a 28mm lens, framing from the top of her hair to both shoes and a strip of the polished boards; the boards at her bare feet fixes the camera height.\n\nAn anime illustration of Hoshimi Miyabi, a composed woman with a narrow oval face, a straight fringe over long black hair falling straight down her back, crimson eyes with calm lids, tall fox ears above her head, and a white fur collar at her throat. A tall poised frame with a narrow waist. The white fur collar at her throat is her own signature piece on every card. She is Hoshimi Miyabi from Zenless Zone Zero. Her palette stays black, bone white and ice blue. 1.2::a narrow oval face, crimson eyes, tall fox ears and long black hair stay exactly the same::\n\nA white training gi with the sleeves tied back and a dark hakama, the fox ears free above her hair. She stands at the rack with one hand on the bamboo sword.\n\nHer mouth drops open in surprise, chin angles off the centre, eyes lower under the lashes.\n\nA training hall of bare boards with the racks along one wall and the high windows shuttered. A bamboo sword resting on the rack, a pace to her left; the upper frame stays open.\n\nOne shuttered window throws a bar of pale light on the boards. The waxed boards return it in a long band. The light pools on the white fur collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MIYABIO03",
    title: "미야비 원작 03 · 기모노 차림 · LoRA 0.5",
    category: "미야비",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미야비",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshimi miyabi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the stone step at the bottom, with the step at her sandals giving the lens its height.\n\nAn anime illustration of Hoshimi Miyabi, a composed woman with a narrow oval face, a straight fringe over long black hair falling straight down her back, crimson eyes with calm lids, tall fox ears above her head, and a white fur collar at her throat. A tall poised frame with a narrow waist. The white fur collar at her throat is her own signature piece on every card. She is Hoshimi Miyabi from Zenless Zone Zero. Her palette stays black, bone white and ice blue. 1.2::a narrow oval face, crimson eyes, tall fox ears and long black hair stay exactly the same::\n\nA black kimono with a white obi and a fur stole at the neck, wooden sandals on the stone. She stands at the lantern with her hands folded before her.\n\nHer mouth opens for a low answer, chin stays utterly still, eyes travel off and back.\n\nA shrine approach of stone steps with the lanterns in a row and the cedars standing close. A wooden plaque hung with old wishes, within easy reach. The edges stay untroubled.\n\nLow light comes down the steps through the cedars. The wet stone holds a pale copy, and the highlight rests on the white fur at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MIYABIO04",
    title: "미야비 원작 04 · 사복 · LoRA 0.5",
    category: "미야비",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미야비",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshimi miyabi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from a step above her, angled down, an 85mm lens, framing from the crown of her head to both shoes and a strip of the wet pavement; the window sill at her hip fixes the camera height.\n\nAn anime illustration of Hoshimi Miyabi, a composed woman with a narrow oval face, a straight fringe over long black hair falling straight down her back, crimson eyes with calm lids, tall fox ears above her head, and a white fur collar at her throat. A tall poised frame with a narrow waist. The white fur collar at her throat is her own signature piece on every card. She is Hoshimi Miyabi from Zenless Zone Zero. Her palette stays black, bone white and ice blue. 1.2::a narrow oval face, crimson eyes, tall fox ears and long black hair stay exactly the same::\n\nAn oversized cream knit sweater over a dark skirt with the fox ears clear above her hair, sneakers on the pavement. She stands by the stand with a warm can held in both hands.\n\nHer mouth holds a slant of amusement, her chin lifts with confidence, and her eyes stay calm and closed.\n\nA convenience store front with the windows lit and the street empty beyond, a newspaper stand left open just off her knee. The backdrop keeps to itself.\n\nThe store window throws a wide white square on the pavement, while the wet paving breaks it into pieces. The rim of it finds the white fur collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MIYABIO05",
    title: "미야비 원작 05 · 예복 하카마 · LoRA 0.5",
    category: "미야비",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미야비",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshimi miyabi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from knee height, angled up, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the dark boards at the bottom, with the board seam at her sandals giving the lens its height.\n\nAn anime illustration of Hoshimi Miyabi, a composed woman with a narrow oval face, a straight fringe over long black hair falling straight down her back, crimson eyes with calm lids, tall fox ears above her head, and a white fur collar at her throat. A tall poised frame with a narrow waist. The white fur collar at her throat is her own signature piece on every card. She is Hoshimi Miyabi from Zenless Zone Zero. Her palette stays black, bone white and ice blue. 1.2::a narrow oval face, crimson eyes, tall fox ears and long black hair stay exactly the same::\n\nA formal black kimono with the crest at the back and a long white hakama, the fur collar at her throat. She stands at the cushion with the fan held closed at her waist.\n\nHer mouth rises into a challenge, her chin tucks against her neck, and her eyes stay wide and alert.\n\nA ceremonial hall with the screens painted in gold and the floor laid in dark boards. A folded fan left on the cushion, a pace to her left. The upper reach stays bare.\n\nLamplight comes off the gold screens in a soft warm wash. The dark boards keep a long thin sheen. The light pools on the tall fox ears. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MIYABIO06",
    title: "미야비 원작 06 · 유카타 · LoRA 0.5",
    category: "미야비",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미야비",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshimi miyabi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from a step above her, angled down, an 85mm lens, framing from the top of her hair to both shoes and a strip of the stone street; the stones at her sandals fixes the camera height.\n\nAn anime illustration of Hoshimi Miyabi, a composed woman with a narrow oval face, a straight fringe over long black hair falling straight down her back, crimson eyes with calm lids, tall fox ears above her head, and a white fur collar at her throat. A tall poised frame with a narrow waist. The white fur collar at her throat is her own signature piece on every card. She is Hoshimi Miyabi from Zenless Zone Zero. Her palette stays black, bone white and ice blue. 1.2::a narrow oval face, crimson eyes, tall fox ears and long black hair stay exactly the same::\n\nA pale blue yukata with a dark sash and a red cord at the waist, wooden sandals on the stones. She pauses under the lanterns with a paper fan in one hand.\n\nHer mouth closes with care while her chin turns away a touch and her eyes lift a shade.\n\nA festival street with the paper lanterns strung above and the stalls lit along both sides. A paper fan dropped on the stones, between her and the light. The far depth falls away.\n\nLantern light comes down warm and uneven, with the lanterns repeat in the puddles; the brightest edge falls on the white fur collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MIYABIO07",
    title: "미야비 원작 07 · 겨울 코트 · LoRA 0.5",
    category: "미야비",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미야비",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshimi miyabi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, at eye level, a 28mm lens, framing from the top of her hair to both boots with the packed snow beneath them; the lantern base at her hip fixes the camera height.\n\nAn anime illustration of Hoshimi Miyabi, a composed woman with a narrow oval face, a straight fringe over long black hair falling straight down her back, crimson eyes with calm lids, tall fox ears above her head, and a white fur collar at her throat. A tall poised frame with a narrow waist. The white fur collar at her throat is her own signature piece on every card. She is Hoshimi Miyabi from Zenless Zone Zero. Her palette stays black, bone white and ice blue. 1.2::a narrow oval face, crimson eyes, tall fox ears and long black hair stay exactly the same::\n\nA long black coat with the fur collar high and a wide white sash, boots laced to the calf. She stands under the torii with her back to the snow.\n\nHer mouth tightens against her teeth; her chin lifts with confidence; her eyes stay fixed and silent.\n\nA shrine yard under fresh snow with the torii standing at the gate and the lanterns hooded, a straw rope heavy with snow past her far shoulder. The upper third stays clear.\n\nGrey light comes off the snow and lies soft, and the snow keeps a blue cast in the footprints. The rim of it finds the ears above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MIYABIO08",
    title: "미야비 원작 08 · 정장 · LoRA 0.5",
    category: "미야비",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미야비",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshimi miyabi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from a step above her, angled down, a 24mm lens, framing from the top of her hair to a point just above her knees; the counter base at her heels fixes the camera height.\n\nAn anime illustration of Hoshimi Miyabi, a composed woman with a narrow oval face, a straight fringe over long black hair falling straight down her back, crimson eyes with calm lids, tall fox ears above her head, and a white fur collar at her throat. A tall poised frame with a narrow waist. The white fur collar at her throat is her own signature piece on every card. She is Hoshimi Miyabi from Zenless Zone Zero. Her palette stays black, bone white and ice blue. 1.2::a narrow oval face, crimson eyes, tall fox ears and long black hair stay exactly the same::\n\nA black trouser suit with the jacket buttoned and a white shirt, low heels on the stone. She stands at the counter with a folder under one arm.\n\nHer mouth holds a thoughtful pause, her chin tips off the axis, and her eyes slide a little right.\n\nA reception hall of pale stone with the counters in a row and the board above lit. A number ticket left on the counter, behind her stance. The far field stays open.\n\nEven light falls from the ceiling panels in a flat wash, while the counter glass keeps a green edge. The brightest edge falls on the tall fox ears. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MIYABIO09",
    title: "미야비 원작 09 · 수면복 · LoRA 0.5",
    category: "미야비",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미야비",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshimi miyabi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from knee height, angled up, a 35mm lens; the frame opens on the crown of her head and closes at mid-thigh, above the knee, the shoji frame above carrying the lens height.\n\nAn anime illustration of Hoshimi Miyabi, a composed woman with a narrow oval face, a straight fringe over long black hair falling straight down her back, crimson eyes with calm lids, tall fox ears above her head, and a white fur collar at her throat. A tall poised frame with a narrow waist. The white fur collar at her throat is her own signature piece on every card. She is Hoshimi Miyabi from Zenless Zone Zero. Her palette stays black, bone white and ice blue. 1.2::a narrow oval face, crimson eyes, tall fox ears and long black hair stay exactly the same::\n\nA dark sleeping robe with the sash tied loose and the fur collar folded at the neck, bare feet on the mat. She kneels at the stand with the letter in both hands.\n\nHer mouth curves with old irony and her chin falls with her breath; her eyes lift a shade.\n\nA small bedroom with the futon laid out and the shoji open to the dark yard. A folded letter left on the low stand, at her trailing hand; the edges stay untroubled.\n\nA paper lamp on the floor lights the room in a low warm circle. The lacquer stand holds a small gold pool, and the light pools on the fur collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MIYABIO10",
    title: "미야비 원작 10 · 비옷 · LoRA 0.5",
    category: "미야비",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미야비",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshimi miyabi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from shoulder height, tipped downward, a 50mm lens; the frame opens on the crown of her head and closes at both boots with the wet stone beneath them, the wet stone at her boots carrying the lens height.\n\nAn anime illustration of Hoshimi Miyabi, a composed woman with a narrow oval face, a straight fringe over long black hair falling straight down her back, crimson eyes with calm lids, tall fox ears above her head, and a white fur collar at her throat. A tall poised frame with a narrow waist. The white fur collar at her throat is her own signature piece on every card. She is Hoshimi Miyabi from Zenless Zone Zero. Her palette stays black, bone white and ice blue. 1.2::a narrow oval face, crimson eyes, tall fox ears and long black hair stay exactly the same::\n\nA long dark raincoat with the collar up over the fur collar and the hood back, boots dark with water. She stands under the eave with the rain running off the coat.\n\nHer mouth brightens into a grin; her chin presses toward her chest; her eyes fix something past the frame.\n\nA narrow alley of wet stone with the rain running off the tiled roofs, a broken paper umbrella caught in the gutter at the frame edge. The upper frame stays open.\n\nA lamp at the alley mouth throws a yellow square into the rain, while the standing water holds it in pieces. The highlight rests on the ears above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MIYABIO11",
    title: "미야비 원작 11 · 무도회 드레스 · LoRA 0.5",
    category: "미야비",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미야비",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshimi miyabi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, level with her collarbone, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the parquet floor, the inlay at her heels carrying the lens height.\n\nAn anime illustration of Hoshimi Miyabi, a composed woman with a narrow oval face, a straight fringe over long black hair falling straight down her back, crimson eyes with calm lids, tall fox ears above her head, and a white fur collar at her throat. A tall poised frame with a narrow waist. The white fur collar at her throat is her own signature piece on every card. She is Hoshimi Miyabi from Zenless Zone Zero. Her palette stays black, bone white and ice blue. 1.2::a narrow oval face, crimson eyes, tall fox ears and long black hair stay exactly the same::\n\nA black gown with a white fur at the shoulders and a long train, the fox ears tall above her hair. She stands at the window with one gloved hand on the frame.\n\nHer mouth eases open by a degree and her chin rests low and calm; her eyes stay fixed and silent.\n\nA ballroom with the chandeliers lit and the long windows open to the night. A single glove left on the rail, just off her knee. The distance stays pale and open.\n\nChandelier light comes down in warm scattered points. The parquet keeps a long amber streak, and the brightest edge falls on the ears above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MIYABIO12",
    title: "미야비 원작 12 · 훈련복 · LoRA 0.5",
    category: "미야비",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미야비",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshimi miyabi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from a step above her, angled down, a 35mm lens, framing from the crown of her head to both shoes and a strip of the deck plate; the rail at her hip fixes the camera height.\n\nAn anime illustration of Hoshimi Miyabi, a composed woman with a narrow oval face, a straight fringe over long black hair falling straight down her back, crimson eyes with calm lids, tall fox ears above her head, and a white fur collar at her throat. A tall poised frame with a narrow waist. The white fur collar at her throat is her own signature piece on every card. She is Hoshimi Miyabi from Zenless Zone Zero. Her palette stays black, bone white and ice blue. 1.2::a narrow oval face, crimson eyes, tall fox ears and long black hair stay exactly the same::\n\nA close combat suit in black with white panelling at the shoulders and the fur collar at her throat. She runs the practice blade through a slow form with her weight forward.\n\nHer mouth keeps a steady quiet and her chin tips toward the shoulder; her eyes narrow by a hair.\n\nA rooftop training deck with the sandbags along the edge and the city behind, a practice blade left against the rail along her shoulder line. The upper reach stays bare.\n\nEarly light comes over the rail in a low band. The wet deck keeps a long pale line, and the light pools on the ears above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MIYABIO13",
    title: "미야비 원작 13 · 다실 예복 · LoRA 0.5",
    category: "미야비",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미야비",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshimi miyabi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from shoulder height, tipped downward, a 35mm lens, framing from the top of her hair to a point just above her knees; the cushion at her knee fixes the camera height.\n\nAn anime illustration of Hoshimi Miyabi, a composed woman with a narrow oval face, a straight fringe over long black hair falling straight down her back, crimson eyes with calm lids, tall fox ears above her head, and a white fur collar at her throat. A tall poised frame with a narrow waist. The white fur collar at her throat is her own signature piece on every card. She is Hoshimi Miyabi from Zenless Zone Zero. Her palette stays black, bone white and ice blue. 1.2::a narrow oval face, crimson eyes, tall fox ears and long black hair stay exactly the same::\n\nA plain dark kimono with a white obi tied flat and the sleeves long, seated on the mat. She kneels at the table with both hands around the cup.\n\nHer mouth opens on a slow breath, chin presses toward her chest, eyes stay fixed and silent.\n\nA quiet tea room with a low table and a screen of dark wood. A cup left steaming on the tray, between her and the light. The upper band stays quiet.\n\nA lamp behind the screen lights the room in a soft gold. The lacquer tray holds a small gold pool. The rim of it finds the fur collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MIYABIO14",
    title: "미야비 원작 14 · 참배복 · LoRA 0.5",
    category: "미야비",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미야비",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshimi miyabi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from the floor, tilted upward, an 85mm lens; the frame opens on the crown of her head and closes at both boots with the frozen stone beneath them, the frozen step at her boots carrying the lens height.\n\nAn anime illustration of Hoshimi Miyabi, a composed woman with a narrow oval face, a straight fringe over long black hair falling straight down her back, crimson eyes with calm lids, tall fox ears above her head, and a white fur collar at her throat. A tall poised frame with a narrow waist. The white fur collar at her throat is her own signature piece on every card. She is Hoshimi Miyabi from Zenless Zone Zero. Her palette stays black, bone white and ice blue. 1.2::a narrow oval face, crimson eyes, tall fox ears and long black hair stay exactly the same::\n\nA white ceremonial coat with a black sash and the fur collar drawn close, boots wrapped for the snow. She stands at the offering bowl with her hands at her sides.\n\nHer mouth tightens for an instant, chin tilts back slightly, eyes travel off and back.\n\nA mountain shrine above the cloud with the stone steps frozen and the banners stiff, a frozen offering bowl on the step within easy reach. The upper third stays clear.\n\nThe sun stands on the cloud line in a white blaze, and the ice keeps a hard white edge. The shine gathers at the fox ear tips. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MIYABIO15",
    title: "미야비 원작 15 · 빗속 사복 · LoRA 0.5",
    category: "미야비",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미야비",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshimi miyabi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from just above her brow, tilted down, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet paving at the bottom, with the wet path at her sneakers giving the lens its height.\n\nAn anime illustration of Hoshimi Miyabi, a composed woman with a narrow oval face, a straight fringe over long black hair falling straight down her back, crimson eyes with calm lids, tall fox ears above her head, and a white fur collar at her throat. A tall poised frame with a narrow waist. The white fur collar at her throat is her own signature piece on every card. She is Hoshimi Miyabi from Zenless Zone Zero. Her palette stays black, bone white and ice blue. 1.2::a narrow oval face, crimson eyes, tall fox ears and long black hair stay exactly the same::\n\nA dark hooded jacket over a cream knit with the hood down and the fox ears free, jeans and sneakers. She walks the path with one hand trailing above the railing.\n\nHer mouth keeps a patient set, chin rises as she inhales, eyes rest on the foreground.\n\nA riverside path with the railing wet and the far bank hazed in the rain. A dropped umbrella lying against the rail, between her and the light; the distance reads faint.\n\nGrey rain light lies flat across the water, and the river carries the grey in a long band. The highlight rests on the fur collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MIYABIO16",
    title: "미야비 원작 16 · 축제 예복 · LoRA 0.5",
    category: "미야비",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미야비",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshimi miyabi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from a step above her, angled down, a 24mm lens, framing from the top of her hair to both shoes and a strip of the river grass; the grass at her sandals fixes the camera height.\n\nAn anime illustration of Hoshimi Miyabi, a composed woman with a narrow oval face, a straight fringe over long black hair falling straight down her back, crimson eyes with calm lids, tall fox ears above her head, and a white fur collar at her throat. A tall poised frame with a narrow waist. The white fur collar at her throat is her own signature piece on every card. She is Hoshimi Miyabi from Zenless Zone Zero. Her palette stays black, bone white and ice blue. 1.2::a narrow oval face, crimson eyes, tall fox ears and long black hair stay exactly the same::\n\nA black festival kimono with a red underlayer at the collar and a gold sash, wooden sandals on the grass. She stands at the rail with her chin lifted to the sky.\n\nHer mouth softens on the out breath; her chin leans toward the glow; her eyes come home to the viewer.\n\nA riverbank at night with the lanterns along the path and the sky opening above the water, a folded program left on the grass past the frame corner. The background rests flat.\n\nFireworks open over the water and wash the bank in colour. The river holds each burst a beat longer, and the light catches the white fur collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MIYABIB01",
    title: "미야비 전투 01 · 발도 · LoRA 0.5",
    category: "미야비",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미야비",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshimi miyabi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from knee height, angled up, a 35mm lens, framing from the crown of her head to both shoes and a strip of the packed snow; the fallen lantern at her hip fixes the camera height.\n\nAn anime illustration of Hoshimi Miyabi, a composed woman with a narrow oval face, a straight fringe over long black hair falling straight down her back, crimson eyes with calm lids, tall fox ears above her head, and a white fur collar at her throat. A tall poised frame with a narrow waist. The white fur collar at her throat is her own signature piece on every card. She is Hoshimi Miyabi from Zenless Zone Zero. Her palette stays black, bone white and ice blue. 1.2::a narrow oval face, crimson eyes, tall fox ears and long black hair stay exactly the same::\n\nThe black coat cut away at the sleeves and the fur collar bright, the long blade half drawn. She draws and the cut opens across the yard in a line of frost.\n\nHer mouth curves at something remembered while her chin eases back to centre and her eyes drift toward the ground.\n\nA shrine yard with the torii split and the lanterns knocked down in the snow. A broken lantern lying in the drift, at her trailing hand. The upper third stays clear.\n\nCold light comes off the snow and the whole yard glows faintly, and the snow keeps a hard blue edge. The light catches the white fur at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-MIYABIB02",
    title: "미야비 전투 02 · 서리 칼날 · LoRA 0.5",
    category: "미야비",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미야비",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshimi miyabi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, at eye level, an 85mm lens, framing from the crown of her head to both shoes and a strip of the ice sheet; the crack line at her hip fixes the camera height.\n\nAn anime illustration of Hoshimi Miyabi, a composed woman with a narrow oval face, a straight fringe over long black hair falling straight down her back, crimson eyes with calm lids, tall fox ears above her head, and a white fur collar at her throat. A tall poised frame with a narrow waist. The white fur collar at her throat is her own signature piece on every card. She is Hoshimi Miyabi from Zenless Zone Zero. Her palette stays black, bone white and ice blue. 1.2::a narrow oval face, crimson eyes, tall fox ears and long black hair stay exactly the same::\n\nA close combat coat with the fur collar high and the sleeves bound, the blade held low. She steps forward and a wave of frost runs out across the ice.\n\nHer mouth stays open and easy, chin swings to the right, eyes turn aside and return.\n\nA frozen lake with the ice cracked in long lines toward the far shore. A snapped fishing pole frozen into the ice, at her trailing hand. Open air fills the top of the frame.\n\nThe low sun breaks across the ice in a wide white sheet. The ice throws the light up in one piece, and a bright line runs along the white fur collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-MIYABIB03",
    title: "미야비 전투 03 · 연격 · LoRA 0.5",
    category: "미야비",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미야비",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshimi miyabi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from hip height, looking up, a 50mm lens, framing from the crown of her head to both shoes and a strip of the wet stone; the wet stone at her boots fixes the camera height.\n\nAn anime illustration of Hoshimi Miyabi, a composed woman with a narrow oval face, a straight fringe over long black hair falling straight down her back, crimson eyes with calm lids, tall fox ears above her head, and a white fur collar at her throat. A tall poised frame with a narrow waist. The white fur collar at her throat is her own signature piece on every card. She is Hoshimi Miyabi from Zenless Zone Zero. Her palette stays black, bone white and ice blue. 1.2::a narrow oval face, crimson eyes, tall fox ears and long black hair stay exactly the same::\n\nThe black uniform torn at one shoulder and the belt loose, the blade leaving its sheath. She turns through the alley in three cuts and the lanterns go out one by one.\n\nHer mouth stays lightly closed; her chin rises as she inhales; her eyes narrow by a hair.\n\nA stone alley with the walls close on both sides and the paper lanterns torn. A fallen lantern frame in the gutter, at her near side. The air clears above her.\n\nOne lantern still burns and throws a swinging light, while the wet stone keeps a small shaking point. The shine gathers at the ears above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-MIYABIB04",
    title: "미야비 전투 04 · 초승달 참 · LoRA 0.5",
    category: "미야비",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미야비",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshimi miyabi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, level with her collarbone, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the raked gravel, the gravel at her feet carrying the lens height.\n\nAn anime illustration of Hoshimi Miyabi, a composed woman with a narrow oval face, a straight fringe over long black hair falling straight down her back, crimson eyes with calm lids, tall fox ears above her head, and a white fur collar at her throat. A tall poised frame with a narrow waist. The white fur collar at her throat is her own signature piece on every card. She is Hoshimi Miyabi from Zenless Zone Zero. Her palette stays black, bone white and ice blue. 1.2::a narrow oval face, crimson eyes, tall fox ears and long black hair stay exactly the same::\n\nA dark formal kimono with the sleeves tied back and the hakama wide, the blade raised overhead. She brings the blade down and a crescent of frost hangs in the air.\n\nHer mouth draws back from a laugh, chin carries high and proud, eyes settle on the near corner.\n\nA courtyard of raked gravel under a clear moon with the veranda running round it. A fallen fan lying on the gravel, just off her knee; clear air sits above her.\n\nA cold moon washes the whole yard in one sheet, while the raked lines carry it in long bands. The brightest edge falls on the fox ear tips. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-MIYABIB05",
    title: "미야비 전투 05 · 수호 · LoRA 0.5",
    category: "미야비",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미야비",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshimi miyabi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from hip height, looking up, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the pale stone, the cracked glass above carrying the lens height.\n\nAn anime illustration of Hoshimi Miyabi, a composed woman with a narrow oval face, a straight fringe over long black hair falling straight down her back, crimson eyes with calm lids, tall fox ears above her head, and a white fur collar at her throat. A tall poised frame with a narrow waist. The white fur collar at her throat is her own signature piece on every card. She is Hoshimi Miyabi from Zenless Zone Zero. Her palette stays black, bone white and ice blue. 1.2::a narrow oval face, crimson eyes, tall fox ears and long black hair stay exactly the same::\n\nThe black suit with the jacket gone and the white shirt torn at the sleeve, the blade set across her. She takes a blow on the flat of the blade and holds her ground.\n\nHer mouth holds a quiet curve while her chin carries high and proud and her eyes rest on the foreground.\n\nA lobby of pale stone with the counters overturned and the glass front cracked. A cracked counter panel leaning against the desk, just off her knee; depth thins out behind her.\n\nDaylight comes through the cracked glass in broken blades, while the wet stone carries each blade a different way. The brightest edge falls on the fur collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-MIYABIB06",
    title: "미야비 전투 06 · 결전 · LoRA 0.5",
    category: "미야비",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미야비",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshimi miyabi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from the floor, tilted upward, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet deck, the rail at her hip carrying the lens height.\n\nAn anime illustration of Hoshimi Miyabi, a composed woman with a narrow oval face, a straight fringe over long black hair falling straight down her back, crimson eyes with calm lids, tall fox ears above her head, and a white fur collar at her throat. A tall poised frame with a narrow waist. The white fur collar at her throat is her own signature piece on every card. She is Hoshimi Miyabi from Zenless Zone Zero. Her palette stays black, bone white and ice blue. 1.2::a narrow oval face, crimson eyes, tall fox ears and long black hair stay exactly the same::\n\nThe coat soaked through and the fur collar dark with rain, the blade low and both hands on the grip. She steps in as the lightning breaks and the cut goes through the rain.\n\nHer mouth relaxes at the edges while her chin comes up level and her eyes lift a shade.\n\nA rooftop under a storm with the rain coming sideways and the antenna bending. A torn banner snapping on the rail, at the frame edge; the far field stays open.\n\nLightning breaks and lights the whole roof white. The wet deck holds the flash a beat longer, and a bright line runs along the tall fox ears. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-MIYABIB07",
    title: "미야비 전투 07 · 전투 후 재기 · LoRA 0.5",
    category: "미야비",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미야비",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshimi miyabi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from knee height, angled up, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the broken paving at the bottom, with the smoke above giving the lens its height.\n\nAn anime illustration of Hoshimi Miyabi, a composed woman with a narrow oval face, a straight fringe over long black hair falling straight down her back, crimson eyes with calm lids, tall fox ears above her head, and a white fur collar at her throat. A tall poised frame with a narrow waist. The white fur collar at her throat is her own signature piece on every card. She is Hoshimi Miyabi from Zenless Zone Zero. Her palette stays black, bone white and ice blue. 1.2::a narrow oval face, crimson eyes, tall fox ears and long black hair stay exactly the same::\n\nThe uniform scorched at the flank and the fur collar grey with dust, the blade still in her hand. She comes up from one knee and sets the blade level again.\n\nHer mouth lifts at the far corner, chin swings to the right, eyes narrow by a hair.\n\nA street with the shop fronts broken and the smoke lying low over the rubble. A bent sign lying flat in the debris, a pace to her left; the backdrop keeps to itself.\n\nFires behind the smoke give a low orange light, while the wet rubble carries red points of it. A bright line runs along the fur collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-MIYABIB08",
    title: "미야비 전투 08 · 마무리 · LoRA 0.5",
    category: "미야비",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미야비",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshimi miyabi, zenless zone zero, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from knee height, angled up, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the broken stone at the bottom, with the broken gate above giving the lens its height.\n\nAn anime illustration of Hoshimi Miyabi, a composed woman with a narrow oval face, a straight fringe over long black hair falling straight down her back, crimson eyes with calm lids, tall fox ears above her head, and a white fur collar at her throat. A tall poised frame with a narrow waist. The white fur collar at her throat is her own signature piece on every card. She is Hoshimi Miyabi from Zenless Zone Zero. Her palette stays black, bone white and ice blue. 1.2::a narrow oval face, crimson eyes, tall fox ears and long black hair stay exactly the same::\n\nThe coat open and the fur collar bright, the blade at her side dripping. She stands at the threshold and slides the blade back into its sheath.\n\nHer mouth holds through the silence, her chin hangs a moment low, and her eyes travel off and back.\n\nA gate with the doors broken off and the yard beyond full of smoke. A snapped beam lying across the threshold, at her trailing hand; the top of the picture stays empty.\n\nFirst light comes through the broken gate in a wide grey sheet, while the wet stone keeps a long pale band. The light catches the fur collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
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
    id: "KA-V106-ISHTARO03",
    title: "이슈타르 원작 03 · 금빛 갑주 · LoRA 0.5",
    category: "이슈타르",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이슈타르",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ishtar, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from the floor, tilted upward, a 35mm lens, framing from the top of her hair to both shoes and a strip of the temple floor; the step at her heels fixes the camera height.\n\nAn anime illustration of Ishtar, a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands. A tall hourglass frame with a narrow waist. The golden crown headpiece in her hair is her own signature piece on every card. She is Ishtar from Fate/Grand Order. Her palette stays black, gold and crimson. 1.2::an oval face, crimson eyes and long black twin tails under a golden crown stay exactly the same::\n\nA gold breastplate over a black underlayer with a crimson mantle at her shoulders and strapped sandals. She stands before the table with one hand on the tablet.\n\nHer mouth lifts at the far corner; her chin sits a little lower; her eyes fix something past the frame.\n\nA temple hall of pale brick with the columns running down both sides and the offering table set. A clay tablet propped against the table leg, past her far shoulder. Headroom stays generous.\n\nSunlight comes down through the roof slit in a gold band, and the polished floor keeps a long gold line. A bright line runs along the crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-ISHTARO04",
    title: "이슈타르 원작 04 · 여신 예복 · LoRA 0.5",
    category: "이슈타르",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이슈타르",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ishtar, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from a step above her, angled down, a 50mm lens, framing from the crown of her head to both shoes and a strip of the altar stone; the open sky above fixes the camera height.\n\nAn anime illustration of Ishtar, a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands. A tall hourglass frame with a narrow waist. The golden crown headpiece in her hair is her own signature piece on every card. She is Ishtar from Fate/Grand Order. Her palette stays black, gold and crimson. 1.2::an oval face, crimson eyes and long black twin tails under a golden crown stay exactly the same::\n\nA white ritual robe with a broad gold girdle and long fringed sleeves, the crown bright above her fringe. She stands at the top step with both arms raised to the sky.\n\nHer mouth draws back from a laugh, chin falls with her breath, eyes come home to the viewer.\n\nThe stepped altar of a ziggurat with the stair running up into the sky, a bronze bowl of grain set on the top step past her far shoulder. The background rests flat.\n\nHard sun stands overhead and throws short shadows, and the bronze bowl throws one hot point back. The light catches the gold arm band. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-ISHTARO05",
    title: "이슈타르 원작 05 · 바빌론 사제복 · LoRA 0.5",
    category: "이슈타르",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이슈타르",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ishtar, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from a step above her, angled down, an 85mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the shelf base at her heels giving the lens its height.\n\nAn anime illustration of Ishtar, a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands. A tall hourglass frame with a narrow waist. The golden crown headpiece in her hair is her own signature piece on every card. She is Ishtar from Fate/Grand Order. Her palette stays black, gold and crimson. 1.2::an oval face, crimson eyes and long black twin tails under a golden crown stay exactly the same::\n\nA deep blue priestess gown with a gold collar across the chest and a wide sash at the waist. She stands at the shelf with a stylus held between two fingers.\n\nHer mouth stays closed under her breath; her chin keeps a stubborn set; her eyes stay wide and alert.\n\nA library of clay shelves with the tablets stacked in rows and a lamp burning low. An unfired tablet lying wet on the shelf, past her far shoulder; the upper band stays quiet.\n\nThe lamp lights the shelves in a narrow amber band, while the wet clay keeps a small soft shine. The rim of it finds the golden crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-ISHTARO06",
    title: "이슈타르 원작 06 · 현대 사복 · LoRA 0.5",
    category: "이슈타르",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이슈타르",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ishtar, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from a step above her, angled down, a 50mm lens; the crown of her head sits at the top of the frame and the middle of her thigh at the bottom, with the window frame above giving the lens its height.\n\nAn anime illustration of Ishtar, a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands. A tall hourglass frame with a narrow waist. The golden crown headpiece in her hair is her own signature piece on every card. She is Ishtar from Fate/Grand Order. Her palette stays black, gold and crimson. 1.2::an oval face, crimson eyes and long black twin tails under a golden crown stay exactly the same::\n\nAn off-shoulder knit top in black with a thin gold chain, straight jeans and white sneakers. She sits at the window table with her chin on one hand.\n\nHer mouth hardens into a line while her chin stays square to the frame and her eyes stay cool and level.\n\nA corner cafe with tall windows and small tables set along the glass. A paper cup left on the sill, within easy reach. Clear air sits above her.\n\nAfternoon light comes through the glass in a wide warm sheet, while the window keeps the street in a pale copy. A bright line runs along the gold at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-ISHTARO07",
    title: "이슈타르 원작 07 · 붉은 수영복 · LoRA 0.5",
    category: "이슈타르",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이슈타르",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ishtar, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from a step above her, angled down, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the pool tile at the bottom, with the tiles at her feet giving the lens its height.\n\nAn anime illustration of Ishtar, a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands. A tall hourglass frame with a narrow waist. The golden crown headpiece in her hair is her own signature piece on every card. She is Ishtar from Fate/Grand Order. Her palette stays black, gold and crimson. 1.2::an oval face, crimson eyes and long black twin tails under a golden crown stay exactly the same::\n\nA deep red one-piece swimsuit with gold rings at the hips and a thin wrap knotted at her waist. She stands at the pool edge with one foot on the top step.\n\nHer mouth stays open and easy, her chin comes up level, and her eyes move aside and back.\n\nA resort pool with the loungers in a row and the water going still at the edges. A folded towel left on a lounger, at her near side. Headroom stays generous.\n\nHard sun comes off the water in broken white pieces. The pool surface throws ripples up the wall, and the glow settles on the gold arm band. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-ISHTARO08",
    title: "이슈타르 원작 08 · 겨울 코트 · LoRA 0.5",
    category: "이슈타르",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이슈타르",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ishtar, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from shoulder height, tipped downward, an 85mm lens; the crown of her head sits at the top of the frame and both boots with the packed snow beneath them at the bottom, with the snow at her boots giving the lens its height.\n\nAn anime illustration of Ishtar, a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands. A tall hourglass frame with a narrow waist. The golden crown headpiece in her hair is her own signature piece on every card. She is Ishtar from Fate/Grand Order. Her palette stays black, gold and crimson. 1.2::an oval face, crimson eyes and long black twin tails under a golden crown stay exactly the same::\n\nA long camel coat with the collar turned up and a black scarf wound twice, leather boots to the knee. She stands by the fountain with both gloved hands in her pockets.\n\nHer mouth flickers with dry humour and her chin holds an easy line; her eyes soften at the corners.\n\nA town square under first snow with the fountain frozen and the lamps lit. A newspaper box half buried in the drift, past the frame corner; the frame leaves room at the top.\n\nThe square lamps spill warm light across the snow. The snow keeps a soft blue in the hollows. The glow settles on the golden crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-ISHTARO09",
    title: "이슈타르 원작 09 · 사막 여행복 · LoRA 0.5",
    category: "이슈타르",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이슈타르",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ishtar, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from chest height, held level, a 35mm lens, framing from the crown of her head to both boots with the drifted sand beneath them; the empty sky above fixes the camera height.\n\nAn anime illustration of Ishtar, a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands. A tall hourglass frame with a narrow waist. The golden crown headpiece in her hair is her own signature piece on every card. She is Ishtar from Fate/Grand Order. Her palette stays black, gold and crimson. 1.2::an oval face, crimson eyes and long black twin tails under a golden crown stay exactly the same::\n\nA loose linen shirt in bone white with the sleeves rolled and a wide belt, dark trousers and wrapped boots. She stands on the dune ridge with one hand shading her eyes.\n\nHer mouth turns down at one end and her chin settles into the collar; her eyes rest quietly forward.\n\nA caravan road of hard sand with the dunes running out to the horizon, a cracked waterskin lying by the track along her shoulder line. Clear air sits above her.\n\nHard sun cuts the dunes into sharp halves. The sand throws light up under her jaw. The light catches the arm bands. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-ISHTARO10",
    title: "이슈타르 원작 10 · 무도회 드레스 · LoRA 0.5",
    category: "이슈타르",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이슈타르",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ishtar, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, level with her collarbone, a 24mm lens, framing from the top of her hair to both shoes and a strip of the parquet floor; the table edge at her hip fixes the camera height.\n\nAn anime illustration of Ishtar, a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands. A tall hourglass frame with a narrow waist. The golden crown headpiece in her hair is her own signature piece on every card. She is Ishtar from Fate/Grand Order. Her palette stays black, gold and crimson. 1.2::an oval face, crimson eyes and long black twin tails under a golden crown stay exactly the same::\n\nA black evening gown with a gold bodice and a long train, gloves to the elbow and heeled shoes. She stands at the table edge with a glass held level.\n\nHer mouth holds a quiet curve, her chin tilts back slightly, and her eyes drift toward the ground.\n\nA ballroom with the chandeliers lit and the long tables set along the walls. A single glove left on the table edge, past the frame corner. Clear air sits above her.\n\nChandelier light comes down in warm scattered points. The parquet keeps a long amber streak. The highlight rests on the gold at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-ISHTARO11",
    title: "이슈타르 원작 11 · 진홍 드레스 · LoRA 0.5",
    category: "이슈타르",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이슈타르",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ishtar, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from just above her brow, tilted down, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the deep rug, the rug at her feet carrying the lens height.\n\nAn anime illustration of Ishtar, a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands. A tall hourglass frame with a narrow waist. The golden crown headpiece in her hair is her own signature piece on every card. She is Ishtar from Fate/Grand Order. Her palette stays black, gold and crimson. 1.2::an oval face, crimson eyes and long black twin tails under a golden crown stay exactly the same::\n\nA crimson gown with a high slit and a gold chain at the waist, heeled sandals and a jewelled band on one arm. She sits on the couch arm with one ankle crossed over the other.\n\nHer mouth settles into a half smile while her chin eases back to centre and her eyes lower under the lashes.\n\nA room hung in crimson fabric with a low couch and a lamp behind a screen, a jewelled hairpin left on the couch arm by her leading foot. The far depth falls away.\n\nA lamp behind the screen lights the room in a soft red, while the silk wall keeps a slow sheen. The brightest edge falls on the gold arm band. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-ISHTARO12",
    title: "이슈타르 원작 12 · 검은 정장 · LoRA 0.5",
    category: "이슈타르",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이슈타르",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ishtar, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from shoulder height, tipped downward, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the office carpet, the desktop at her waist carrying the lens height.\n\nAn anime illustration of Ishtar, a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands. A tall hourglass frame with a narrow waist. The golden crown headpiece in her hair is her own signature piece on every card. She is Ishtar from Fate/Grand Order. Her palette stays black, gold and crimson. 1.2::an oval face, crimson eyes and long black twin tails under a golden crown stay exactly the same::\n\nA black trouser suit with the jacket open over a gold camisole, low heels on the carpet. She stands at the desk with one hand on the folder.\n\nHer mouth curves at something remembered, her chin draws down to her throat, and her eyes travel off and back.\n\nAn office with a glass wall and a desk cleared to a single folder. A fountain pen lying across the folder, by her leading foot. The depth behind her goes soft.\n\nCool white light falls from the ceiling panel, while the glass wall keeps the city in a grey sheet. The light pools on the jewels at her arm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-ISHTARO13",
    title: "이슈타르 원작 13 · 별빛 망토 · LoRA 0.5",
    category: "이슈타르",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이슈타르",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ishtar, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, level with her collarbone, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the rooftop gravel at the bottom, with the sky above giving the lens its height.\n\nAn anime illustration of Ishtar, a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands. A tall hourglass frame with a narrow waist. The golden crown headpiece in her hair is her own signature piece on every card. She is Ishtar from Fate/Grand Order. Her palette stays black, gold and crimson. 1.2::an oval face, crimson eyes and long black twin tails under a golden crown stay exactly the same::\n\nA dark gown with a star map worked in gold thread and a sheer mantle pinned at both shoulders. She stands at the telescope with one hand on the tube.\n\nHer mouth keeps a private smile; her chin draws down to her throat; her eyes settle low and clear.\n\nA rooftop parapet with the city spread out and the stars coming through above. A brass telescope standing by the stair door, at the frame edge. The upper third stays clear.\n\nCity light rises from below and the stars come out overhead, while the brass tube keeps one silver line. The highlight rests on the gold arm band. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-ISHTARO14",
    title: "이슈타르 원작 14 · 신전 가운 · LoRA 0.5",
    category: "이슈타르",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이슈타르",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ishtar, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from shoulder height, tipped downward, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the balcony stone, the roof beam above carrying the lens height.\n\nAn anime illustration of Ishtar, a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands. A tall hourglass frame with a narrow waist. The golden crown headpiece in her hair is her own signature piece on every card. She is Ishtar from Fate/Grand Order. Her palette stays black, gold and crimson. 1.2::an oval face, crimson eyes and long black twin tails under a golden crown stay exactly the same::\n\nA light gown in bone white with gold bands at the arms and a long train gathered over one wrist. She stands at the rail looking down over the rooftops.\n\nHer mouth stays gently shut, her chin dips toward her collar, and her eyes come home to the viewer.\n\nA temple balcony above the city with the railing carved in rows of lions. A clay cup left on the rail, just off her knee; a wide margin opens overhead.\n\nThe last light runs along the rooftops in a warm band. The wet stone holds a long amber line, and the highlight rests on the jewels at her arm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-ISHTARO15",
    title: "이슈타르 원작 15 · 새틴 파자마 · LoRA 0.5",
    category: "이슈타르",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이슈타르",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ishtar, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from chest height, held level, a 35mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the bed edge at her knee giving the lens its height.\n\nAn anime illustration of Ishtar, a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands. A tall hourglass frame with a narrow waist. The golden crown headpiece in her hair is her own signature piece on every card. She is Ishtar from Fate/Grand Order. Her palette stays black, gold and crimson. 1.2::an oval face, crimson eyes and long black twin tails under a golden crown stay exactly the same::\n\nA black satin pajama set with a gold trim at the collar and cuffs, bare feet on the carpet. She sits on the bed edge with one knee drawn up.\n\nHer mouth holds a thoughtful pause while her chin tucks against her neck and her eyes travel off and back.\n\nA hotel bedroom with the curtains half drawn and a tray set on the bed. A folded note left on the tray, by her leading foot. The distance reads faint.\n\nA lamp at the bed head lights the room in a soft gold. The tray keeps a small warm pool. The glow settles on the gold at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-ISHTARO16",
    title: "이슈타르 원작 16 · 보석 작업복 · LoRA 0.5",
    category: "이슈타르",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이슈타르",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ishtar, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from knee height, angled up, a 24mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the bench edge at her waist carrying the lens height.\n\nAn anime illustration of Ishtar, a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands. A tall hourglass frame with a narrow waist. The golden crown headpiece in her hair is her own signature piece on every card. She is Ishtar from Fate/Grand Order. Her palette stays black, gold and crimson. 1.2::an oval face, crimson eyes and long black twin tails under a golden crown stay exactly the same::\n\nA sleeveless dark top with a leather work apron and thin gloves, trousers and low boots. She sets a ruby on the cloth and turns it with one finger.\n\nHer mouth draws in at the corners while her chin turns half toward the light and her eyes rest on the foreground.\n\nA vault of stone shelves with the caskets stacked and a workbench under a lamp. A loose ruby lying on the bench cloth, behind her stance. Clear air sits above her.\n\nThe bench lamp lights the cloth in a tight warm circle, and the ruby throws a red point across the cloth. The shine gathers at the jewels at her arm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-ISHTARO17",
    title: "이슈타르 원작 17 · 여름 원피스 · LoRA 0.5",
    category: "이슈타르",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이슈타르",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ishtar, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from hip height, looking up, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the wet boards at the bottom, with the low sky above giving the lens its height.\n\nAn anime illustration of Ishtar, a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands. A tall hourglass frame with a narrow waist. The golden crown headpiece in her hair is her own signature piece on every card. She is Ishtar from Fate/Grand Order. Her palette stays black, gold and crimson. 1.2::an oval face, crimson eyes and long black twin tails under a golden crown stay exactly the same::\n\nA white summer dress with a red sash and thin straps, flat sandals and a small bag across the body. She walks the boardwalk with one hand on the rail.\n\nHer mouth eases open by a degree, chin swings to the right, eyes rest quietly forward.\n\nA boardwalk above the sand with the rails weathered and the sea going flat to the horizon, a straw hat hanging from the rail within easy reach. Headroom stays generous.\n\nLate light lies along the water in one band, with the wet boards carry it in a long streak; the brightest edge falls on the jewels at her arm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-ISHTARO18",
    title: "이슈타르 원작 18 · 왕관 두른 예복 · LoRA 0.5",
    category: "이슈타르",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이슈타르",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ishtar, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from hip height, looking up, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the hall stone at the bottom, with the dais step at her heels giving the lens its height.\n\nAn anime illustration of Ishtar, a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands. A tall hourglass frame with a narrow waist. The golden crown headpiece in her hair is her own signature piece on every card. She is Ishtar from Fate/Grand Order. Her palette stays black, gold and crimson. 1.2::an oval face, crimson eyes and long black twin tails under a golden crown stay exactly the same::\n\nA deep black gown with gold armour pieces at the shoulders and a crimson lining, the crown set high in her hair. She stands before the throne with one hand on its arm.\n\nHer mouth drops open in surprise, chin dips toward her collar, eyes turn aside and return.\n\nA throne hall with the dais at the end and the banners hanging in a row. A broken sceptre lying across the dais step, behind her stance; the backdrop falls away plain.\n\nTorchlight throws a warm field across the dais. The gilded throne keeps a long amber line, and the glow settles on the arm bands. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-ISHTARB01",
    title: "이슈타르 전투 01 · 마안나 돌격 · LoRA 0.5",
    category: "이슈타르",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이슈타르",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ishtar, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, at eye level, a 28mm lens, framing from the crown of her head to both boots with the empty air beneath them; the cloud line at her hip fixes the camera height.\n\nAn anime illustration of Ishtar, a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands. A tall hourglass frame with a narrow waist. The golden crown headpiece in her hair is her own signature piece on every card. She is Ishtar from Fate/Grand Order. Her palette stays black, gold and crimson. 1.2::an oval face, crimson eyes and long black twin tails under a golden crown stay exactly the same::\n\nA fitted battle dress with gold plates at the shoulders and the mantle streaming behind, boots braced on the deck. She stands on the bow of the flying boat as it drives down through the cloud.\n\nHer mouth keeps a steady quiet, chin sits a little lower, eyes flick sideways.\n\nThe sky above the city with the temple roofs below and the clouds torn open. A broken column falling away beneath, at her near side. The background rests flat.\n\nGold light gathers along the hull and lights the clouds, and the cloud bank takes the glow in long streaks. The light pools on the arm bands. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-ISHTARB02",
    title: "이슈타르 전투 02 · 보석 폭발 · LoRA 0.5",
    category: "이슈타르",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이슈타르",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ishtar, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from knee height, angled up, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the drifted sand at the bottom, with the plinth top at her hip giving the lens its height.\n\nAn anime illustration of Ishtar, a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands. A tall hourglass frame with a narrow waist. The golden crown headpiece in her hair is her own signature piece on every card. She is Ishtar from Fate/Grand Order. Her palette stays black, gold and crimson. 1.2::an oval face, crimson eyes and long black twin tails under a golden crown stay exactly the same::\n\nThe gold breastplate over black with the mantle gone and the cuffs bright, sandals wrapped to the ankle. She opens one hand and a ring of gems bursts outward across the sand.\n\nHer mouth opens on a held note, chin tips off the axis, eyes hold the far edge.\n\nA ruin of broken columns with the sand drifted against the stone. A cracked plinth half buried in the sand, past her far shoulder. The edges stay untroubled.\n\nHard sun cuts the arch into sharp halves, and the sand throws light up under her chin. The rim of it finds the gold arm band. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-ISHTARB03",
    title: "이슈타르 전투 03 · 천공의 배 · LoRA 0.5",
    category: "이슈타르",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이슈타르",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ishtar, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from just above her brow, tilted down, a 28mm lens, framing from the top of her hair to both boots with the cloud layer beneath them; the high sun above fixes the camera height.\n\nAn anime illustration of Ishtar, a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands. A tall hourglass frame with a narrow waist. The golden crown headpiece in her hair is her own signature piece on every card. She is Ishtar from Fate/Grand Order. Her palette stays black, gold and crimson. 1.2::an oval face, crimson eyes and long black twin tails under a golden crown stay exactly the same::\n\nA white battle gown with gold cuffs at the wrist and a short mantle, the boots light and strapped. She leans from the rail and the whole hull answers with a surge of gold.\n\nHer mouth stays certain and firm and her chin swings to the right; her eyes rest in shadow.\n\nA sea of cloud with the sun standing on the far edge and the air clear above. A torn sail line whipping past, by her leading foot. The background rests flat.\n\nThe sun stands on the cloud edge in a white blaze. The cloud floor holds the blaze in a wide sheet. The light catches the golden crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-ISHTARB04",
    title: "이슈타르 전투 04 · 금빛 화살 · LoRA 0.5",
    category: "이슈타르",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이슈타르",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ishtar, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from chest height, held level, a 28mm lens, framing from the top of her hair to both shoes and a strip of the roof tile; the parapet at her hip fixes the camera height.\n\nAn anime illustration of Ishtar, a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands. A tall hourglass frame with a narrow waist. The golden crown headpiece in her hair is her own signature piece on every card. She is Ishtar from Fate/Grand Order. Her palette stays black, gold and crimson. 1.2::an oval face, crimson eyes and long black twin tails under a golden crown stay exactly the same::\n\nA short battle robe with the sleeves bound back and gold vambraces, the crown bright above her fringe. She draws a line of gold light and looses it over the city.\n\nHer mouth closes with care; her chin comes up level; her eyes lift a shade.\n\nThe temple roof with the parapet running round and the city laid out below. A bronze arrow lying on the parapet, at her near side. The frame holds its air at the top.\n\nLate light lies warm across the whole roof, with the bronze keeps one hot point of it; the light catches the crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-ISHTARB05",
    title: "이슈타르 전투 05 · 여신의 일격 · LoRA 0.5",
    category: "이슈타르",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이슈타르",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ishtar, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from chest height, held level, a 35mm lens, framing from the top of her hair to both shoes and a strip of the altar stone; the bowl rim at her hip fixes the camera height.\n\nAn anime illustration of Ishtar, a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands. A tall hourglass frame with a narrow waist. The golden crown headpiece in her hair is her own signature piece on every card. She is Ishtar from Fate/Grand Order. Her palette stays black, gold and crimson. 1.2::an oval face, crimson eyes and long black twin tails under a golden crown stay exactly the same::\n\nThe ritual robe torn at the hem and the girdle still bright, both arms lifted. She brings both hands down and a column of gold light strikes the altar.\n\nHer mouth brightens into a grin and her chin tucks against her neck; her eyes move aside and back.\n\nThe flat top of the ziggurat with the stair dropping away and the wind crossing it. A bronze bowl rolled onto its side, within easy reach; the depth behind her goes soft.\n\nThe sun drops behind her and throws her shadow up the steps. The wet stone keeps a red edge, and a bright line runs along the jewels at her arm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-ISHTARB06",
    title: "이슈타르 전투 06 · 보석 방벽 · LoRA 0.5",
    category: "이슈타르",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이슈타르",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ishtar, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from a step above her, angled down, a 50mm lens, framing from the crown of her head to both shoes and a strip of the hall stone; the broken rail above fixes the camera height.\n\nAn anime illustration of Ishtar, a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands. A tall hourglass frame with a narrow waist. The golden crown headpiece in her hair is her own signature piece on every card. She is Ishtar from Fate/Grand Order. Her palette stays black, gold and crimson. 1.2::an oval face, crimson eyes and long black twin tails under a golden crown stay exactly the same::\n\nThe black gown gathered in one hand and the gold shoulder plates bright, the crown still set. She raises a wall of cut gems and takes the blow across it.\n\nHer mouth shapes a word half formed, her chin is held level, and her eyes settle into the quiet.\n\nThe throne hall with the banners cut down and the dais cracked across. A fallen banner lying across the step, at her near side. The upper frame stays open.\n\nTorchlight gutters and the shadows swing with it, with the gilded throne keeps a moving amber line; the shine gathers at the gold at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-ISHTARB07",
    title: "이슈타르 전투 07 · 전투 후 재기 · LoRA 0.5",
    category: "이슈타르",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이슈타르",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ishtar, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, level with her collarbone, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the broken paving, the rubble at her boots carrying the lens height.\n\nAn anime illustration of Ishtar, a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands. A tall hourglass frame with a narrow waist. The golden crown headpiece in her hair is her own signature piece on every card. She is Ishtar from Fate/Grand Order. Her palette stays black, gold and crimson. 1.2::an oval face, crimson eyes and long black twin tails under a golden crown stay exactly the same::\n\nThe mantle torn away at one shoulder and the gold breastplate scored, the belt hanging loose. She straightens out of the smoke and lifts her chin clear of the dust.\n\nHer mouth holds a slant of amusement and her chin is drawn in; her eyes stay wide and open.\n\nA street with the shop fronts broken and the smoke lying low over the rubble. A bent sign lying flat in the debris, a pace to her left. The depth behind her goes soft.\n\nFires behind the smoke give a low orange light. The wet rubble carries red points of it. The brightest edge falls on the arm bands. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-ISHTARB08",
    title: "이슈타르 전투 08 · 마안나 최후 · LoRA 0.5",
    category: "이슈타르",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "이슈타르",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ishtar, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from the floor, tilted upward, a 50mm lens, framing from the crown of her head to both shoes and a strip of the empty air; the black sky above fixes the camera height.\n\nAn anime illustration of Ishtar, a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands. A tall hourglass frame with a narrow waist. The golden crown headpiece in her hair is her own signature piece on every card. She is Ishtar from Fate/Grand Order. Her palette stays black, gold and crimson. 1.2::an oval face, crimson eyes and long black twin tails under a golden crown stay exactly the same::\n\nThe battle dress scorched at the hem and the mantle torn away, the crown still bright, one arm raised. She stands on the last of the hull as the gold light breaks apart around her.\n\nHer mouth eases into agreement and her chin tips off the axis; her eyes move aside and back.\n\nThe night sky over the broken city with the temple fires burning below, a shattered hull plate falling away at her trailing hand. The top of the picture stays empty.\n\nRed firelight climbs from the city into the smoke. The smoke bank holds the red in patches, and the glow settles on the jewels at her arm. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-JALTERO03",
    title: "잔느 얼터 원작 03 · 흑갑주 · LoRA 0.5",
    category: "잔느 얼터",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "잔느 얼터",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jeanne d'arc (alter), fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from just above her brow, tilted down, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the walk stone, the broken parapet at her hip carrying the lens height.\n\nAn anime illustration of Jeanne d'Arc Alter, a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow. A tall lean frame with square shoulders. The black headpiece across her brow is her own signature piece on every card. She is Jeanne d'Arc Alter from Fate/Grand Order. Her palette stays silver, black and amber. 1.2::a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair stay exactly the same::\n\nBlack plate armour over a dark underlayer with a red lining at the collar, the greaves strapped and the sword at her hip. She stands at the parapet with one gauntlet on the stone.\n\nHer mouth keeps a patient set; her chin settles into the collar; her eyes lift a shade.\n\nA fortress wall with the parapet broken in one place and the field running out beyond. A snapped banner pole jammed in the breach, just off her knee. The edges stay untroubled.\n\nCold wind carries a grey light along the wall. The wet stone holds a pale band. The rim of it finds the black headpiece. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-JALTERO04",
    title: "잔느 얼터 원작 04 · 성배 예복 · LoRA 0.5",
    category: "잔느 얼터",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "잔느 얼터",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jeanne d'arc (alter), fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from a step above her, angled down, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the chapel stone, the altar edge at her hip carrying the lens height.\n\nAn anime illustration of Jeanne d'Arc Alter, a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow. A tall lean frame with square shoulders. The black headpiece across her brow is her own signature piece on every card. She is Jeanne d'Arc Alter from Fate/Grand Order. Her palette stays silver, black and amber. 1.2::a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair stay exactly the same::\n\nA black high-collared gown with a silver cross at the throat, the sleeves long and the hem pooling. She stands before the altar with both hands at the chalice.\n\nHer mouth turns down at one end; her chin keeps a stubborn set; her eyes slide a little right.\n\nA chapel with the candles burning in rows and the altar covered in black cloth, a chalice set at the centre of the altar at her near side. The backdrop keeps its distance.\n\nCandle flames light the altar in a low gold field. The chalice keeps a small dark shine. The highlight rests on the headpiece. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-JALTERO05",
    title: "잔느 얼터 원작 05 · 군복 · LoRA 0.5",
    category: "잔느 얼터",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "잔느 얼터",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jeanne d'arc (alter), fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, level with her collarbone, a 35mm lens; the frame opens on the top of her hair and closes at both boots with the tent floor beneath them, the table leg at her knee carrying the lens height.\n\nAn anime illustration of Jeanne d'Arc Alter, a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow. A tall lean frame with square shoulders. The black headpiece across her brow is her own signature piece on every card. She is Jeanne d'Arc Alter from Fate/Grand Order. Her palette stays silver, black and amber. 1.2::a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair stay exactly the same::\n\nA black military coat with silver buttons and a red sash at the waist, breeches and tall boots. She leans over the map with one gloved finger on a marked line.\n\nHer mouth stays closed under her breath while her chin is drawn in and her eyes follow a slow curve.\n\nA command tent with a map table at the centre and the lamp burning low, a sealed dispatch lying on the map just off her knee. The far field stays open.\n\nThe lamp throws a narrow gold field over the map, and the map varnish keeps a soft sheen. The light catches the headpiece across her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-JALTERO06",
    title: "잔느 얼터 원작 06 · 검은 드레스 · LoRA 0.5",
    category: "잔느 얼터",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "잔느 얼터",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jeanne d'arc (alter), fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from the floor, tilted upward, a 50mm lens; the top of her hair sits at the top of the frame and both boots with the broken floor beneath them at the bottom, with the shutter frame at her hip giving the lens its height.\n\nAn anime illustration of Jeanne d'Arc Alter, a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow. A tall lean frame with square shoulders. The black headpiece across her brow is her own signature piece on every card. She is Jeanne d'Arc Alter from Fate/Grand Order. Her palette stays silver, black and amber. 1.2::a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair stay exactly the same::\n\nA black dress with a red sash and a short black cape over the shoulders, heeled boots laced high. She stands at the window with one hand on the shutter.\n\nHer mouth eases open by a degree, chin draws down to her throat, eyes rest on the lens.\n\nA ruined manor with the floorboards torn up and the shutters hanging loose. A candelabra lying on its side, between her and the light. Depth thins out behind her.\n\nGrey light comes through the broken shutters in bars. The wet boards keep a pale broken copy. The shine gathers at the metal at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-JALTERO07",
    title: "잔느 얼터 원작 07 · 흑염 망토 · LoRA 0.5",
    category: "잔느 얼터",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "잔느 얼터",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jeanne d'arc (alter), fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from a step above her, angled down, a 35mm lens, framing from the crown of her head to both boots with the ash beneath them; the standard pole at her hip fixes the camera height.\n\nAn anime illustration of Jeanne d'Arc Alter, a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow. A tall lean frame with square shoulders. The black headpiece across her brow is her own signature piece on every card. She is Jeanne d'Arc Alter from Fate/Grand Order. Her palette stays silver, black and amber. 1.2::a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair stay exactly the same::\n\nA long black cloak with the hood down over the plate, the red lining catching at the hem, boots black with ash. She walks the burned field with the cloak dragging behind her.\n\nHer mouth curves at something remembered and her chin draws down to her throat; her eyes rest on the foreground.\n\nA plain burned down to black stubble with the smoke still standing in the distance, a burned standard lying in the ash within easy reach. The depth behind her goes soft.\n\nFires burn low along the horizon in a red band, and the ash keeps small red points. A bright line runs along the dark band across her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-JALTERO08",
    title: "잔느 얼터 원작 08 · 현대 사복 · LoRA 0.5",
    category: "잔느 얼터",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "잔느 얼터",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jeanne d'arc (alter), fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, at eye level, a 35mm lens; the top of her hair sits at the top of the frame and both boots with the wet pavement beneath them at the bottom, with the sign box above giving the lens its height.\n\nAn anime illustration of Jeanne d'Arc Alter, a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow. A tall lean frame with square shoulders. The black headpiece across her brow is her own signature piece on every card. She is Jeanne d'Arc Alter from Fate/Grand Order. Her palette stays silver, black and amber. 1.2::a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair stay exactly the same::\n\nA black turtleneck under a black leather jacket with silver zips, dark jeans and short boots. She stands at the kerb with her hands in her jacket pockets.\n\nHer mouth stays set in thought, her chin tucks against her neck, and her eyes rest on the lens.\n\nA city street at dusk with the shop windows lit and the pavement still wet. A dropped flyer stuck to the kerb, at the frame edge; the far field stays open.\n\nShop light spills across the pavement in warm squares. The wet stone carries each square a different way, and the highlight rests on the silver at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-JALTERO09",
    title: "잔느 얼터 원작 09 · 겨울 코트 · LoRA 0.5",
    category: "잔느 얼터",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "잔느 얼터",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jeanne d'arc (alter), fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from a step above her, angled down, a 28mm lens; the frame opens on the top of her hair and closes at both boots with the packed snow beneath them, the battlement above carrying the lens height.\n\nAn anime illustration of Jeanne d'Arc Alter, a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow. A tall lean frame with square shoulders. The black headpiece across her brow is her own signature piece on every card. She is Jeanne d'Arc Alter from Fate/Grand Order. Her palette stays silver, black and amber. 1.2::a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair stay exactly the same::\n\nA long silver-grey coat with a black fur collar and black gloves, boots wrapped to the knee. She stands in the embrasure with her back to the mist.\n\nHer mouth softens on the out breath and her chin tilts back slightly; her eyes stay wide and alert.\n\nA fortress wall under fresh snow with the battlements running out into the mist, a frozen banner hanging from its pole past the frame corner. Headroom stays generous.\n\nGrey light comes off the mist and lies flat, with the snow keeps a soft blue in the embrasure; the glow settles on the headpiece across her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-JALTERO10",
    title: "잔느 얼터 원작 10 · 기사 예복 · LoRA 0.5",
    category: "잔느 얼터",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "잔느 얼터",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jeanne d'arc (alter), fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from hip height, looking up, a 24mm lens; the frame opens on the crown of her head and closes at both boots with the hall floor beneath them, the banner rail above carrying the lens height.\n\nAn anime illustration of Jeanne d'Arc Alter, a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow. A tall lean frame with square shoulders. The black headpiece across her brow is her own signature piece on every card. She is Jeanne d'Arc Alter from Fate/Grand Order. Her palette stays silver, black and amber. 1.2::a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair stay exactly the same::\n\nA formal black coat with silver embroidery at the chest and a white cravat, boots polished. She stands at the table with one hand on the chair back.\n\nHer mouth tightens against her teeth, her chin lifts with confidence, and her eyes slide a little right.\n\nA hall of black banners with a long table set and the hearth burning at the far end. A gauntlet left on the table, behind her stance. The upper frame stays open.\n\nHearth light reaches across the boards in a low red wash, while the tabletop keeps a long amber line. A bright line runs along the metal at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-JALTERO11",
    title: "잔느 얼터 원작 11 · 전투 준비 · LoRA 0.5",
    category: "잔느 얼터",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "잔느 얼터",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jeanne d'arc (alter), fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from hip height, looking up, a 28mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the rack base at her boots carrying the lens height.\n\nAn anime illustration of Jeanne d'Arc Alter, a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow. A tall lean frame with square shoulders. The black headpiece across her brow is her own signature piece on every card. She is Jeanne d'Arc Alter from Fate/Grand Order. Her palette stays silver, black and amber. 1.2::a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair stay exactly the same::\n\nA black underlayer with the chest plate half buckled and the arm guards set out, gloves on. She draws the bare sword from the cloth and turns the edge to the light.\n\nHer mouth keeps a tired curl; her chin tucks against her neck; her eyes narrow by a hair.\n\nAn armoury of racks and oiled steel with a bench under a high window. A bare sword laid out on the bench cloth, at the frame edge. A wide margin opens overhead.\n\nThe high window drops a cold white shaft on the bench, with the oiled steel gives it back in lines; the highlight rests on the headpiece across her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-JALTERO12",
    title: "잔느 얼터 원작 12 · 수도원 복장 · LoRA 0.5",
    category: "잔느 얼터",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "잔느 얼터",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jeanne d'arc (alter), fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from a step above her, angled down, a 24mm lens, framing from the crown of her head to both shoes and a strip of the stone flags; the arcade arch above fixes the camera height.\n\nAn anime illustration of Jeanne d'Arc Alter, a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow. A tall lean frame with square shoulders. The black headpiece across her brow is her own signature piece on every card. She is Jeanne d'Arc Alter from Fate/Grand Order. Her palette stays silver, black and amber. 1.2::a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair stay exactly the same::\n\nA black habit with a white band at the collar and a long rosary at the waist, plain shoes on the flags. She stands at the well with the rosary wound around one hand.\n\nHer mouth stays open and quiet while her chin stays utterly still and her eyes stay fixed and silent.\n\nA cloister garden with the arcade running round and the beds laid out in the square. A rosary left on the well rim, just off her knee. The upper third stays clear.\n\nAfternoon light comes over the arcade in a long band, while the wet flags hold a pale copy. The glow settles on the headpiece. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-JALTERO13",
    title: "잔느 얼터 원작 13 · 화형대 · LoRA 0.5",
    category: "잔느 얼터",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "잔느 얼터",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jeanne d'arc (alter), fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from the floor, tilted upward, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the blackened flags at the bottom, with the beam at her hip giving the lens its height.\n\nAn anime illustration of Jeanne d'Arc Alter, a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow. A tall lean frame with square shoulders. The black headpiece across her brow is her own signature piece on every card. She is Jeanne d'Arc Alter from Fate/Grand Order. Her palette stays silver, black and amber. 1.2::a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair stay exactly the same::\n\nA torn white gown over the black underlayer, the sleeves burned away at one arm, barefoot on the stone. She stands before the stake with her chin lifted.\n\nHer mouth eases into agreement, chin lifts with confidence, eyes settle on the near corner.\n\nA square of blackened stone with the stake standing at the centre and the smoke drifting low. A charred beam lying across the flagstones, a pace to her left. A clean margin sits above her.\n\nLow firelight glows through the smoke in a deep red, and the wet stone keeps a thin red line. The brightest edge falls on the headpiece. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-JALTERO14",
    title: "잔느 얼터 원작 14 · 수영복 · LoRA 0.5",
    category: "잔느 얼터",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "잔느 얼터",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jeanne d'arc (alter), fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from a step above her, angled down, an 85mm lens, framing from the top of her hair to both shoes and a strip of the wet planks; the post at her hip fixes the camera height.\n\nAn anime illustration of Jeanne d'Arc Alter, a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow. A tall lean frame with square shoulders. The black headpiece across her brow is her own signature piece on every card. She is Jeanne d'Arc Alter from Fate/Grand Order. Her palette stays silver, black and amber. 1.2::a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair stay exactly the same::\n\nA black two-piece swimsuit with silver clasps and a thin white wrap tied at the waist. She stands at the end of the pier with her back to the shore.\n\nHer mouth stays gently shut and her chin rests low and calm; her eyes stay calm and closed.\n\nA lake pier of dark planks with the water still and the far shore hazed. A folded towel left on the mooring post, by her leading foot. The top edge stays quiet.\n\nLow sun lies along the water in one band. The wet planks carry it in a long streak. The brightest edge falls on the dark band across her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-JALTERO15",
    title: "잔느 얼터 원작 15 · 연회 드레스 · LoRA 0.5",
    category: "잔느 얼터",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "잔느 얼터",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jeanne d'arc (alter), fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from knee height, angled up, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the parquet floor at the bottom, with the table edge at her hip giving the lens its height.\n\nAn anime illustration of Jeanne d'Arc Alter, a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow. A tall lean frame with square shoulders. The black headpiece across her brow is her own signature piece on every card. She is Jeanne d'Arc Alter from Fate/Grand Order. Her palette stays silver, black and amber. 1.2::a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair stay exactly the same::\n\nA black gown with a red underlayer at the skirt and a high collar, long gloves and heeled shoes. She stands at the tall window with one gloved hand on the frame.\n\nHer mouth shapes a word half formed, chin settles into the collar, eyes stay calm and closed.\n\nA ballroom with the chandeliers unlit and the tall windows letting in the last grey light. A fallen mask lying on the inlaid floor, between her and the light. The edges stay untroubled.\n\nThe last grey light comes through the tall windows, with the parquet keeps a cold sheen; the glow settles on the black headpiece. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-JALTERO16",
    title: "잔느 얼터 원작 16 · 드래곤 기수복 · LoRA 0.5",
    category: "잔느 얼터",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "잔느 얼터",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jeanne d'arc (alter), fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, level with her collarbone, an 85mm lens; the top of her hair sits at the top of the frame and both boots with the bare rock beneath them at the bottom, with the cloud line above giving the lens its height.\n\nAn anime illustration of Jeanne d'Arc Alter, a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow. A tall lean frame with square shoulders. The black headpiece across her brow is her own signature piece on every card. She is Jeanne d'Arc Alter from Fate/Grand Order. Her palette stays silver, black and amber. 1.2::a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair stay exactly the same::\n\nA black riding coat with a high collar and red stitching, leather breeches and boots laced high. She stands at the ledge with one hand on the rock.\n\nHer mouth keeps a private smile, chin carries high and proud, eyes slide a little right.\n\nA rocky ledge high on a mountain with the clouds below and the stone scarred by claws, a broken scale caught in the rock just off her knee. Depth thins out behind her.\n\nA cold light comes up out of the cloud and lies flat, with the wet rock holds a dull grey edge; the rim of it finds the headpiece across her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-JALTERO17",
    title: "잔느 얼터 원작 17 · 성화 의식복 · LoRA 0.5",
    category: "잔느 얼터",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "잔느 얼터",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jeanne d'arc (alter), fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from chest height, held level, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the crypt stone at the bottom, with the crypt floor at her knees giving the lens its height.\n\nAn anime illustration of Jeanne d'Arc Alter, a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow. A tall lean frame with square shoulders. The black headpiece across her brow is her own signature piece on every card. She is Jeanne d'Arc Alter from Fate/Grand Order. Her palette stays silver, black and amber. 1.2::a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair stay exactly the same::\n\nA long dark vestment with a silver stole across the shoulders and a wide girdle, bare feet on the stone. She kneels at the ring of candles with both hands on her knees.\n\nHer mouth brightens into a grin; her chin stays utterly still; her eyes drift toward the ground.\n\nA crypt chapel with the vault close overhead and the candles set in iron rings. A guttering candle lying in the dust, just off her knee; the upper reach stays bare.\n\nCandle flames throw small circles on the vault. The wet stone keeps a warm ring. The shine gathers at the silver at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-JALTERO18",
    title: "잔느 얼터 원작 18 · 왕관 없는 예복 · LoRA 0.5",
    category: "잔느 얼터",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "잔느 얼터",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jeanne d'arc (alter), fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from hip height, looking up, a 50mm lens, framing from the top of her hair to both shoes and a strip of the hall stone; the banner rail above fixes the camera height.\n\nAn anime illustration of Jeanne d'Arc Alter, a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow. A tall lean frame with square shoulders. The black headpiece across her brow is her own signature piece on every card. She is Jeanne d'Arc Alter from Fate/Grand Order. Her palette stays silver, black and amber. 1.2::a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair stay exactly the same::\n\nA black court gown with silver edging at every seam and a train gathered behind, the headpiece level at her brow. She stands on the dais with one hand on the empty throne.\n\nHer mouth hardens into a line, chin swings to the right, eyes lower under the lashes.\n\nA throne room with the dais empty and the banners in shadow. A discarded crown lying on the step, by her leading foot. The upper band stays quiet.\n\nA single window lights the dais in a cold blade, with the gilded arm keeps a thin bright line; the light pools on the silver at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-JALTERB01",
    title: "잔느 얼터 전투 01 · 르와르 · LoRA 0.5",
    category: "잔느 얼터",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "잔느 얼터",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jeanne d'arc (alter), fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, level with her collarbone, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the broken stone at the bottom, with the smoke above giving the lens its height.\n\nAn anime illustration of Jeanne d'Arc Alter, a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow. A tall lean frame with square shoulders. The black headpiece across her brow is her own signature piece on every card. She is Jeanne d'Arc Alter from Fate/Grand Order. Her palette stays silver, black and amber. 1.2::a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair stay exactly the same::\n\nThe plate blackened at one shoulder and the cloak gone, the sword held low at her side. She brings the black blade up and the air along the edge goes dark.\n\nHer mouth opens on a held note and her chin angles off the centre; her eyes keep their counsel.\n\nThe wall after the fight with the parapet broken and the smoke drifting through the breach. A snapped blade lying in the rubble, at her near side. The backdrop reads plain and soft.\n\nThe fires below throw a red wash up the wall. The wet stone carries the red in pieces. The light pools on the headpiece across her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-JALTERB02",
    title: "잔느 얼터 전투 02 · 흑염 · LoRA 0.5",
    category: "잔느 얼터",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "잔느 얼터",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jeanne d'arc (alter), fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from shoulder height, tipped downward, a 24mm lens; the frame opens on the crown of her head and closes at both boots with the ash beneath them, the ash at her boots carrying the lens height.\n\nAn anime illustration of Jeanne d'Arc Alter, a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow. A tall lean frame with square shoulders. The black headpiece across her brow is her own signature piece on every card. She is Jeanne d'Arc Alter from Fate/Grand Order. Her palette stays silver, black and amber. 1.2::a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair stay exactly the same::\n\nA dark battle coat open over the plate with the sleeves bound, boots braced in the ash. She sweeps one hand and a line of black fire runs out across the square.\n\nHer mouth turns up all at once, her chin keeps a stubborn set, and her eyes move aside and back.\n\nA square of black stubble with the smoke standing in a wall across it, a burned cart lying on its side at her near side. The far depth falls away.\n\nBlack flame runs along the ground and the dark swallows it, with the ash keeps a violet edge; the rim of it finds the silver at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-JALTERB03",
    title: "잔느 얼터 전투 03 · 성배 폭주 · LoRA 0.5",
    category: "잔느 얼터",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "잔느 얼터",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jeanne d'arc (alter), fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, at eye level, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the chapel stone, the vault above carrying the lens height.\n\nAn anime illustration of Jeanne d'Arc Alter, a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow. A tall lean frame with square shoulders. The black headpiece across her brow is her own signature piece on every card. She is Jeanne d'Arc Alter from Fate/Grand Order. Her palette stays silver, black and amber. 1.2::a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair stay exactly the same::\n\nThe black gown torn at the sleeve and the silver cross bright, both hands around the chalice. She lifts the chalice and the black light floods the whole chapel.\n\nHer mouth holds a thoughtful pause, her chin comes up level, and her eyes stay cool and level.\n\nThe chapel with the candles blown out and the altar split down the middle. The chalice overturned on the step, past her far shoulder; the distance reads faint.\n\nA black light rises out of the split altar and climbs the walls. The chalice keeps a dark ring. The light pools on the dark band across her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-JALTERB04",
    title: "잔느 얼터 전투 04 · 기병 돌격 · LoRA 0.5",
    category: "잔느 얼터",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "잔느 얼터",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jeanne d'arc (alter), fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from just above her brow, tilted down, a 28mm lens, framing from the top of her hair to both shoes and a strip of the dry field; the grey sky above fixes the camera height.\n\nAn anime illustration of Jeanne d'Arc Alter, a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow. A tall lean frame with square shoulders. The black headpiece across her brow is her own signature piece on every card. She is Jeanne d'Arc Alter from Fate/Grand Order. Her palette stays silver, black and amber. 1.2::a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair stay exactly the same::\n\nThe plate buckled at the knee and the coat torn at the flank, the sword couched low. She runs the field with the black blade trailing sparks.\n\nHer mouth stays certain and firm, chin dips toward her collar, eyes rest on the lens.\n\nAn open field with the long grass bent flat and the treeline far off. A fallen lance stuck in the ground, within easy reach; the air clears above her.\n\nGrey light comes down flat across the whole field. The wet grass holds a thin sheen. The light catches the headpiece. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-JALTERB05",
    title: "잔느 얼터 전투 05 · 용 소환 · LoRA 0.5",
    category: "잔느 얼터",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "잔느 얼터",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jeanne d'arc (alter), fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from shoulder height, tipped downward, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the bare rock, the ledge at her boots carrying the lens height.\n\nAn anime illustration of Jeanne d'Arc Alter, a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow. A tall lean frame with square shoulders. The black headpiece across her brow is her own signature piece on every card. She is Jeanne d'Arc Alter from Fate/Grand Order. Her palette stays silver, black and amber. 1.2::a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair stay exactly the same::\n\nThe black riding coat with the collar high and the gloves black to the wrist, the headpiece set at her brow. She raises one arm and the cloud below breaks open.\n\nHer mouth closes against the cold and her chin tips toward the shoulder; her eyes keep their counsel.\n\nThe mountain ledge with the cloud boiling up from below and the stone shaking. A broken scale spinning in the dust, at her near side. Depth thins out behind her.\n\nA red light comes up through the cloud and stains it. The wet rock takes the red in long streaks, and the highlight rests on the metal at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-JALTERB06",
    title: "잔느 얼터 전투 06 · 방어 · LoRA 0.5",
    category: "잔느 얼터",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "잔느 얼터",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jeanne d'arc (alter), fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from knee height, angled up, a 28mm lens, framing from the crown of her head to both shoes and a strip of the wet cobbles; the portcullis bar at her hip fixes the camera height.\n\nAn anime illustration of Jeanne d'Arc Alter, a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow. A tall lean frame with square shoulders. The black headpiece across her brow is her own signature piece on every card. She is Jeanne d'Arc Alter from Fate/Grand Order. Her palette stays silver, black and amber. 1.2::a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair stay exactly the same::\n\nThe black plate braced at the shoulder and the cloak wrapped round one arm. She sets her shoulder to the portcullis and holds it against the press.\n\nHer mouth settles into a half smile while her chin eases back to centre and her eyes settle low and clear.\n\nA gatehouse with the portcullis half down and the yard behind in shadow, a spent bolt lying on the cobbles just off her knee. The upper frame stays open.\n\nTorchlight from the yard throws bars through the portcullis. The wet cobbles keep a moving gold line, and the shine gathers at the headpiece. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-JALTERB07",
    title: "잔느 얼터 전투 07 · 전투 후 재기 · LoRA 0.5",
    category: "잔느 얼터",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "잔느 얼터",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jeanne d'arc (alter), fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, level with her collarbone, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the broken paving at the bottom, with the smoke above giving the lens its height.\n\nAn anime illustration of Jeanne d'Arc Alter, a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow. A tall lean frame with square shoulders. The black headpiece across her brow is her own signature piece on every card. She is Jeanne d'Arc Alter from Fate/Grand Order. Her palette stays silver, black and amber. 1.2::a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair stay exactly the same::\n\nThe plate cracked across the chest and the coat grey with dust, the headpiece still level. She plants the black blade and pulls herself upright in the smoke.\n\nHer mouth holds a quiet curve while her chin tilts back slightly and her eyes stay calm and closed.\n\nA street with the shop fronts broken and the smoke lying low over the rubble. A bent sign lying flat in the debris, past the frame corner. The depth behind her goes soft.\n\nFires behind the smoke give a low orange light. The wet rubble carries red points of it. The glow settles on the dark band across her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-JALTERB08",
    title: "잔느 얼터 전투 08 · 심판 · LoRA 0.5",
    category: "잔느 얼터",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "잔느 얼터",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, jeanne d'arc (alter), fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from just above her brow, tilted down, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the church stone at the bottom, with the nave stone at her boots giving the lens its height.\n\nAn anime illustration of Jeanne d'Arc Alter, a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow. A tall lean frame with square shoulders. The black headpiece across her brow is her own signature piece on every card. She is Jeanne d'Arc Alter from Fate/Grand Order. Her palette stays silver, black and amber. 1.2::a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair stay exactly the same::\n\nThe black plate scorched and the gown beneath torn, both hands on the hilt at her chest. She drives the blade into the nave floor and the black light runs out in a ring.\n\nHer mouth stays even and still while her chin is held level and her eyes come home to the viewer.\n\nThe cathedral with the roof gone and the light falling straight into the nave, a broken bell lying among the pews at her trailing hand. The backdrop keeps to itself.\n\nDaylight drops through the open roof in one white shaft, and the wet flagstones carry a pale copy. The shine gathers at the headpiece across her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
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
    id: "KA-V106-NAVIAO02",
    title: "나비아 원작 02 · 스피나 예복 · LoRA 0.5",
    category: "나비아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "나비아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, navia, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from knee height, angled up, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the salon floor at the bottom, with the chair leg at her heel giving the lens its height.\n\nAn anime illustration of Navia, a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head. A full hourglass frame with a small waist. The wide feathered hat on her head is her own signature piece on every card. She is Navia from Genshin Impact. Her palette stays ivory, gold and charcoal. 1.2::a heart-shaped face, bright blue eyes and a wide feathered hat stay exactly the same::\n\nAn ivory gown with a charcoal bodice and gold buttons down the front, the wide feathered hat set level. She stands at the table with one gloved hand on the blotter.\n\nHer mouth opens for a low answer, chin is held level, eyes settle into the quiet.\n\nA salon of ivory panelling with the long table set and the tall windows open to the street. A letter opener lying on the blotter, at the frame edge; the far field stays open.\n\nAfternoon light comes through the tall windows in a warm sheet, and the polished table keeps a long amber line. The shine gathers at the crown of the hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-NAVIAO03",
    title: "나비아 원작 03 · 모자 든 드레스 · LoRA 0.5",
    category: "나비아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "나비아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, navia, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from shoulder height, tipped downward, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the deep carpet at the bottom, with the chair back at her hip giving the lens its height.\n\nAn anime illustration of Navia, a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head. A full hourglass frame with a small waist. The wide feathered hat on her head is her own signature piece on every card. She is Navia from Genshin Impact. Her palette stays ivory, gold and charcoal. 1.2::a heart-shaped face, bright blue eyes and a wide feathered hat stay exactly the same::\n\nThe ivory gown with the bodice unlaced a turn and the gloves drawn away, the wide hat held at her side by the brim. She stands by the chair with the tray in her other hand.\n\nHer mouth rises into a challenge; her chin tips toward the shoulder; her eyes hold an even line.\n\nA sitting room with deep chairs and a tea tray left at the low table. A teacup balanced on its saucer, at the frame edge. The backdrop falls away plain.\n\nTwo lamps burn low at either end of the room, with the silver tray holds a small white pool; the shine gathers at the wide brim. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-NAVIAO04",
    title: "나비아 원작 04 · 홍차 드레스 · LoRA 0.5",
    category: "나비아",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "나비아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, navia, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from just above her brow, tilted down, a 28mm lens, framing from the top of her hair to the middle of her thigh; the tile at her heels fixes the camera height.\n\nAn anime illustration of Navia, a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head. A full hourglass frame with a small waist. The wide feathered hat on her head is her own signature piece on every card. She is Navia from Genshin Impact. Her palette stays ivory, gold and charcoal. 1.2::a heart-shaped face, bright blue eyes and a wide feathered hat stay exactly the same::\n\nA pale gold tea dress with a lace collar and a narrow belt, low shoes to match. She pours from the pot with her little finger lifted.\n\nHer mouth thins and lets go while her chin leans toward the glow and her eyes settle on the near corner.\n\nA glass room of potted palms with the tea table set among them. A strainer resting on its saucer, a pace to her left. A quiet band sits overhead.\n\nDaylight comes through the glass in a clean white wash, and the silver pot answers with a soft point. The brightest edge falls on the crown of the hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-NAVIAO05",
    title: "나비아 원작 05 · 사업 정장 · LoRA 0.5",
    category: "나비아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "나비아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, navia, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, level with her collarbone, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the office boards, the ceiling moulding above carrying the lens height.\n\nAn anime illustration of Navia, a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head. A full hourglass frame with a small waist. The wide feathered hat on her head is her own signature piece on every card. She is Navia from Genshin Impact. Her palette stays ivory, gold and charcoal. 1.2::a heart-shaped face, bright blue eyes and a wide feathered hat stay exactly the same::\n\nA charcoal trouser suit with the jacket buttoned and a cream blouse, low heels on the boards. She stands behind the desk with a ledger held open.\n\nHer mouth lifts at the far corner, chin settles into the collar, eyes drift toward the ground.\n\nAn office with a desk of dark wood and the ledgers stacked along one wall. A wax seal left on the desk, at her trailing hand; the upper reach stays bare.\n\nGrey daylight comes through the tall window in a wide band, with the desk varnish keeps a soft sheen; the highlight rests on the crown of the hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-NAVIAO06",
    title: "나비아 원작 06 · 여름 원피스 · LoRA 0.5",
    category: "나비아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "나비아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, navia, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from the floor, tilted upward, a 35mm lens, framing from the crown of her head to both shoes and a strip of the wet boards; the rail at her hip fixes the camera height.\n\nAn anime illustration of Navia, a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head. A full hourglass frame with a small waist. The wide feathered hat on her head is her own signature piece on every card. She is Navia from Genshin Impact. Her palette stays ivory, gold and charcoal. 1.2::a heart-shaped face, bright blue eyes and a wide feathered hat stay exactly the same::\n\nA white summer dress with a wide gold sash and thin straps, flat sandals and a woven bag on one shoulder. She walks the boardwalk with one hand on the rail.\n\nHer mouth settles into a dry set and her chin falls with her breath; her eyes rest on the lens.\n\nA boardwalk above the sand with the rails weathered and the sea going flat to the horizon. A straw hat hanging from the rail, at her trailing hand. The depth behind her goes soft.\n\nLate light lies along the water in one band, with the wet boards carry it in a long streak; the glow settles on the brim above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-NAVIAO07",
    title: "나비아 원작 07 · 겨울 코트 · LoRA 0.5",
    category: "나비아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "나비아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, navia, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, at eye level, a 24mm lens; the frame opens on the crown of her head and closes at both boots with the packed snow beneath them, the lamp glow above carrying the lens height.\n\nAn anime illustration of Navia, a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head. A full hourglass frame with a small waist. The wide feathered hat on her head is her own signature piece on every card. She is Navia from Genshin Impact. Her palette stays ivory, gold and charcoal. 1.2::a heart-shaped face, bright blue eyes and a wide feathered hat stay exactly the same::\n\nA long ivory coat with a dark fur collar and a charcoal scarf, boots laced to the calf. She stands at the ring with both gloved hands in her pockets.\n\nHer mouth hardens into a line, chin settles into the collar, eyes rest on the lens.\n\nA harbour quay under snow with the boats moored and the lamps burning along the wall. A mooring ring crusted with ice, between her and the light. The backdrop keeps its distance.\n\nThe quay lamps spill warm light across the snow, while the snow keeps a soft blue in the footprints. The rim of it finds the feathered hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-NAVIAO08",
    title: "나비아 원작 08 · 제과점 앞치마 · LoRA 0.5",
    category: "나비아",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "나비아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, navia, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, level with her collarbone, a 28mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the bench leg at her heel giving the lens its height.\n\nAn anime illustration of Navia, a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head. A full hourglass frame with a small waist. The wide feathered hat on her head is her own signature piece on every card. She is Navia from Genshin Impact. Her palette stays ivory, gold and charcoal. 1.2::a heart-shaped face, bright blue eyes and a wide feathered hat stay exactly the same::\n\nA pale apron over a dark working dress with the sleeves rolled to the elbow, a ribbon in her hair. She sets a fresh macaron on the tray with two fingers.\n\nHer mouth holds through the silence, chin stays utterly still, eyes lift a shade.\n\nA bakery kitchen with the marble bench floured and the trays cooling on the rack. A piping bag left on the bench, at her near side. The far depth falls away.\n\nA window over the bench throws a white light on the marble, and the marble keeps a cool soft shine. The brightest edge falls on the wide brim. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-NAVIAO09",
    title: "나비아 원작 09 · 오페라 드레스 · LoRA 0.5",
    category: "나비아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "나비아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, navia, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from hip height, looking up, a 28mm lens, framing from the top of her hair to both shoes and a strip of the red carpet; the seat back at her hip fixes the camera height.\n\nAn anime illustration of Navia, a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head. A full hourglass frame with a small waist. The wide feathered hat on her head is her own signature piece on every card. She is Navia from Genshin Impact. Her palette stays ivory, gold and charcoal. 1.2::a heart-shaped face, bright blue eyes and a wide feathered hat stay exactly the same::\n\nA deep gold gown with a boned bodice and a long train, long gloves and heeled shoes. She stands at the head of the aisle with her train gathered behind her.\n\nHer mouth lifts into a full smile while her chin settles into the collar and her eyes rest on the foreground.\n\nAn opera house with the seats empty and the great curtain half raised, a program left folded on a seat arm at the frame edge. The far depth falls away.\n\nThe house lights burn low and the stage stays dim, while the gilt boxes keep a soft warm edge. The light catches the hat brim. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-NAVIAO10",
    title: "나비아 원작 10 · 산책복 · LoRA 0.5",
    category: "나비아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "나비아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, navia, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from shoulder height, tipped downward, a 24mm lens; the top of her hair sits at the top of the frame and both boots with the swept pavement beneath them at the bottom, with the chair back at her hip giving the lens its height.\n\nAn anime illustration of Navia, a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head. A full hourglass frame with a small waist. The wide feathered hat on her head is her own signature piece on every card. She is Navia from Genshin Impact. Her palette stays ivory, gold and charcoal. 1.2::a heart-shaped face, bright blue eyes and a wide feathered hat stay exactly the same::\n\nA cream walking dress with a short cape over the shoulders and a small hat pinned in place, low boots. She walks the street with a closed parasol held at her side.\n\nHer mouth curves at something remembered, her chin presses toward her chest, and her eyes settle low and clear.\n\nA stone street of tall houses with the awnings out and the pavement swept clean, a folded newspaper left on a cafe chair between her and the light. The upper reach stays bare.\n\nLate sun comes down the street in a long warm band. The shop glass keeps a pale gold copy. The highlight rests on the wide brim. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-NAVIAO11",
    title: "나비아 원작 11 · 작업 재킷 · LoRA 0.5",
    category: "나비아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "나비아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, navia, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from hip height, looking up, a 28mm lens; the top of her hair sits at the top of the frame and both boots with the concrete floor beneath them at the bottom, with the crate top at her waist giving the lens its height.\n\nAn anime illustration of Navia, a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head. A full hourglass frame with a small waist. The wide feathered hat on her head is her own signature piece on every card. She is Navia from Genshin Impact. Her palette stays ivory, gold and charcoal. 1.2::a heart-shaped face, bright blue eyes and a wide feathered hat stay exactly the same::\n\nA canvas work jacket over a black shirt with the sleeves pushed up, dark trousers and heavy boots. She crouches by an open crate with one hand on its lid.\n\nHer mouth holds a thoughtful pause, her chin tilts back slightly, and her eyes stay cool and level.\n\nA warehouse with the loading door open and the crates stacked to the roof. A crowbar left on a crate, between her and the light. The top of the frame breathes.\n\nThe open door gives a wide grey light. The crate strapping keeps a dull metal line, and the light catches the brim above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-NAVIAO12",
    title: "나비아 원작 12 · 수영복 · LoRA 0.5",
    category: "나비아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "나비아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, navia, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from shoulder height, tipped downward, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the pool tile, the tiles at her feet carrying the lens height.\n\nAn anime illustration of Navia, a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head. A full hourglass frame with a small waist. The wide feathered hat on her head is her own signature piece on every card. She is Navia from Genshin Impact. Her palette stays ivory, gold and charcoal. 1.2::a heart-shaped face, bright blue eyes and a wide feathered hat stay exactly the same::\n\nA gold one-piece swimsuit with a wide-brimmed hat and a thin white wrap knotted at her waist. She sits on the pool edge with her feet in the water.\n\nHer mouth stays lightly closed while her chin keeps a stubborn set and her eyes stay wide and alert.\n\nA resort pool with the loungers in a row and the water going still at the edges. A folded towel left on a lounger, within easy reach. The frame leaves room at the top.\n\nHard sun comes off the water in broken white pieces, and the pool surface throws ripples up the wall. The glow settles on the wide brim. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-NAVIAO13",
    title: "나비아 원작 13 · 밤의 드레스 · LoRA 0.5",
    category: "나비아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "나비아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, navia, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, at eye level, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the terrace tile, the rail at her hip carrying the lens height.\n\nAn anime illustration of Navia, a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head. A full hourglass frame with a small waist. The wide feathered hat on her head is her own signature piece on every card. She is Navia from Genshin Impact. Her palette stays ivory, gold and charcoal. 1.2::a heart-shaped face, bright blue eyes and a wide feathered hat stay exactly the same::\n\nA black evening gown with a gold bodice and a short train, heels and a jewel at her throat. She stands at the rail with the flute held by the stem.\n\nHer mouth tightens against her teeth; her chin tilts back slightly; her eyes move aside and back.\n\nA rooftop terrace with the lanterns strung overhead and the city spread out below. A champagne flute left on the rail, a pace to her left; open air fills the top of the frame.\n\nLantern light comes down warm and uneven, with the flute keeps one bright point; the light catches the feathered hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-NAVIAO14",
    title: "나비아 원작 14 · 레인코트 · LoRA 0.5",
    category: "나비아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "나비아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, navia, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, level with her collarbone, a 24mm lens; the frame opens on the top of her hair and closes at both boots with the wet pavement beneath them, the awning pole at her hip carrying the lens height.\n\nAn anime illustration of Navia, a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head. A full hourglass frame with a small waist. The wide feathered hat on her head is her own signature piece on every card. She is Navia from Genshin Impact. Her palette stays ivory, gold and charcoal. 1.2::a heart-shaped face, bright blue eyes and a wide feathered hat stay exactly the same::\n\nA long ivory raincoat with the collar up over a dark dress, a wide hat under the hood and boots dark with water. She stands under an awning with her umbrella tilted back.\n\nHer mouth settles into a half smile and her chin settles into the collar; her eyes stay cool and level.\n\nA street under steady rain with the awnings dripping and the pavement gone dark. A broken umbrella lying by the kerb, behind her stance. The upper band stays quiet.\n\nGrey rain light lies over the whole street at once, and the wet stone holds the lamps in pieces. The shine gathers at the feathered hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-NAVIAO15",
    title: "나비아 원작 15 · 새틴 잠옷 · LoRA 0.5",
    category: "나비아",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "나비아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, navia, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from knee height, angled up, an 85mm lens, framing from the crown of her head to a point just above her knees; the rug at her feet fixes the camera height.\n\nAn anime illustration of Navia, a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head. A full hourglass frame with a small waist. The wide feathered hat on her head is her own signature piece on every card. She is Navia from Genshin Impact. Her palette stays ivory, gold and charcoal. 1.2::a heart-shaped face, bright blue eyes and a wide feathered hat stay exactly the same::\n\nA champagne satin pajama set with a gold trim at the collar and cuffs, bare feet on the rug. She sits on the table edge with one ankle behind the other.\n\nHer mouth opens on a slow breath, her chin is drawn in, and her eyes slide a little right.\n\nA hotel suite with tall windows and a low table of untouched fruit, a key card lying beside the tray within easy reach. The backdrop keeps its distance.\n\nCity light comes up through the tall window, and the window glass holds the whole skyline. The glow settles on the crown of the hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-NAVIAO16",
    title: "나비아 원작 16 · 여행 망토 · LoRA 0.5",
    category: "나비아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "나비아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, navia, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from shoulder height, tipped downward, an 85mm lens; the top of her hair sits at the top of the frame and both boots with the coast road beneath them at the bottom, with the guard stone at her hip giving the lens its height.\n\nAn anime illustration of Navia, a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head. A full hourglass frame with a small waist. The wide feathered hat on her head is her own signature piece on every card. She is Navia from Genshin Impact. Her palette stays ivory, gold and charcoal. 1.2::a heart-shaped face, bright blue eyes and a wide feathered hat stay exactly the same::\n\nA travelling cloak in dark charcoal over the ivory gown with the clasp at her throat, boots laced high. She stands at the guard stone looking out over the water.\n\nHer mouth draws back from a laugh, chin dips toward her collar, eyes lower under the lashes.\n\nA coast road above the water with the guard stone running along the edge, a milestone half covered in moss within easy reach. The top of the picture stays empty.\n\nThe last light lies along the water in a single band. The wet guard stone holds a thin line of it. A bright line runs along the hat brim. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-NAVIAO17",
    title: "나비아 원작 17 · 궁정 예복 · LoRA 0.5",
    category: "나비아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "나비아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, navia, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from just above her brow, tilted down, an 85mm lens, framing from the top of her hair to both shoes and a strip of the palace carpet; the side table at her hip fixes the camera height.\n\nAn anime illustration of Navia, a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head. A full hourglass frame with a small waist. The wide feathered hat on her head is her own signature piece on every card. She is Navia from Genshin Impact. Her palette stays ivory, gold and charcoal. 1.2::a heart-shaped face, bright blue eyes and a wide feathered hat stay exactly the same::\n\nA court gown in ivory and gold with a stiff underskirt and a short train, the wide hat trimmed to match. She stands by the side table with the fan in one gloved hand.\n\nHer mouth stays set in thought and her chin holds an easy line; her eyes drift toward the ground.\n\nA palace drawing room with the mirrors set between the pilasters and the carpet laid wall to wall. A fan left open on the side table, a pace to her left; the top of the frame breathes.\n\nThe mirrors carry the daylight round the whole room. The gilt frame keeps a warm edge, and the light catches the feather in her hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-NAVIAB01",
    title: "나비아 전투 01 · 우산 사격 · LoRA 0.5",
    category: "나비아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "나비아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, navia, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from a step above her, angled down, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the slate roof at the bottom, with the chimney base at her hip giving the lens its height.\n\nAn anime illustration of Navia, a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head. A full hourglass frame with a small waist. The wide feathered hat on her head is her own signature piece on every card. She is Navia from Genshin Impact. Her palette stays ivory, gold and charcoal. 1.2::a heart-shaped face, bright blue eyes and a wide feathered hat stay exactly the same::\n\nThe ivory gown shortened at the front and the charcoal bodice cinched, the umbrella gun braced at her shoulder. She fires from the shoulder and the muzzle flash cuts across the rooftops.\n\nHer mouth closes against the cold, her chin sits a little lower, and her eyes stay fixed and silent.\n\nA rooftop of slate with the chimneys in a row and the street far below. A spent cartridge lying on the slate, by her leading foot. A quiet band sits overhead.\n\nLate light lies along the slate in a red band, while the slate keeps a dull red glow. The light catches the crown of the hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-NAVIAB02",
    title: "나비아 전투 02 · 결정 폭발 · LoRA 0.5",
    category: "나비아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "나비아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, navia, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from the floor, tilted upward, a 24mm lens; the crown of her head sits at the top of the frame and both boots with the broken ore beneath them at the bottom, with the timber at her hip giving the lens its height.\n\nAn anime illustration of Navia, a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head. A full hourglass frame with a small waist. The wide feathered hat on her head is her own signature piece on every card. She is Navia from Genshin Impact. Her palette stays ivory, gold and charcoal. 1.2::a heart-shaped face, bright blue eyes and a wide feathered hat stay exactly the same::\n\nA short battle coat with the plate at one shoulder and the gloves dark, boots planted wide. She drives her heel down and gold crystals burst up through the floor.\n\nHer mouth turns up all at once, her chin hangs a moment low, and her eyes rest on the foreground.\n\nA worked-out mine with the timbers bowed and the ore walls glittering. A broken pick lying in the rubble, by her leading foot; the backdrop keeps to itself.\n\nMinerals in the wall give back a cold blue light. The wet ore keeps a thousand small points. The shine gathers at the hat brim. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-NAVIAB03",
    title: "나비아 전투 03 · 우산 강타 · LoRA 0.5",
    category: "나비아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "나비아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, navia, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from shoulder height, tipped downward, a 50mm lens, framing from the top of her hair to both shoes and a strip of the wet planks; the crane arm above fixes the camera height.\n\nAn anime illustration of Navia, a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head. A full hourglass frame with a small waist. The wide feathered hat on her head is her own signature piece on every card. She is Navia from Genshin Impact. Her palette stays ivory, gold and charcoal. 1.2::a heart-shaped face, bright blue eyes and a wide feathered hat stay exactly the same::\n\nThe ivory coat torn at the hem and the wide hat knocked back, the umbrella held like a club. She swings the closed umbrella through the air and the blow lands on the bollard.\n\nHer mouth holds a quiet curve, chin stays square to the frame, eyes settle low and clear.\n\nA harbour pier of wet planks with a freighter standing at anchor beyond. A snapped mooring line trailing in the water, at her near side. The top of the frame breathes.\n\nSea light lies flat and wide across the water, while the wet planks carry it in long bands. The light pools on the feather in her hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-NAVIAB04",
    title: "나비아 전투 04 · 낙석 · LoRA 0.5",
    category: "나비아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "나비아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, navia, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from just above her brow, tilted down, a 35mm lens, framing from the top of her hair to both shoes and a strip of the broken rock; the path at her boots fixes the camera height.\n\nAn anime illustration of Navia, a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head. A full hourglass frame with a small waist. The wide feathered hat on her head is her own signature piece on every card. She is Navia from Genshin Impact. Her palette stays ivory, gold and charcoal. 1.2::a heart-shaped face, bright blue eyes and a wide feathered hat stay exactly the same::\n\nThe gown caught up at one hip and the bodice dusty, both hands lifted. She brings both hands down and the overhang breaks loose above the path.\n\nHer mouth eases into agreement and her chin tucks against her neck; her eyes hold an even line.\n\nA cliff path with the rock overhanging and the sea breaking white far below. A fallen boulder blocking half the path, behind her stance; a quiet band sits overhead.\n\nThe sun comes over the cliff edge in a white blade. The wet rock holds a hot edge. The highlight rests on the brim above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-NAVIAB05",
    title: "나비아 전투 05 · 수호 · LoRA 0.5",
    category: "나비아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "나비아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, navia, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from a step above her, angled down, a 35mm lens, framing from the crown of her head to both shoes and a strip of the parquet floor; the chandelier above fixes the camera height.\n\nAn anime illustration of Navia, a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head. A full hourglass frame with a small waist. The wide feathered hat on her head is her own signature piece on every card. She is Navia from Genshin Impact. Her palette stays ivory, gold and charcoal. 1.2::a heart-shaped face, bright blue eyes and a wide feathered hat stay exactly the same::\n\nThe charcoal bodice buttoned high and the short cape across one shoulder, the umbrella open like a shield. She holds the umbrella wide and the blow breaks gold across it.\n\nHer mouth keeps a steady quiet; her chin eases back to centre; her eyes slide a little right.\n\nA townhouse hall with the stair running up and the chandelier swinging loose. A fallen picture frame lying on the parquet, within easy reach. The distance reads faint.\n\nThe hall light gutters and the chandelier swings. The parquet keeps a moving gold line, and the glow settles on the feathered hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-NAVIAB06",
    title: "나비아 전투 06 · 일격 · LoRA 0.5",
    category: "나비아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "나비아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, navia, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from the floor, tilted upward, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the flagstones at the bottom, with the fountain rim at her hip giving the lens its height.\n\nAn anime illustration of Navia, a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head. A full hourglass frame with a small waist. The wide feathered hat on her head is her own signature piece on every card. She is Navia from Genshin Impact. Her palette stays ivory, gold and charcoal. 1.2::a heart-shaped face, bright blue eyes and a wide feathered hat stay exactly the same::\n\nA battle dress of ivory and charcoal with the skirt slit for movement and the sleeves bound back. She brings the umbrella down and the flagstones split in a gold line.\n\nHer mouth keeps a tired curl; her chin lifts with confidence; her eyes travel off and back.\n\nA square of pale stone with the fountain dry and the arcades running round it, a dropped cane lying by the fountain past her far shoulder. A quiet band sits overhead.\n\nHard morning light fills the square from one side, with the fountain rim keeps a white edge; the light pools on the crown of the hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-NAVIAB07",
    title: "나비아 전투 07 · 전투 후 재기 · LoRA 0.5",
    category: "나비아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "나비아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, navia, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from hip height, looking up, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the broken paving, the rubble at her boots carrying the lens height.\n\nAn anime illustration of Navia, a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head. A full hourglass frame with a small waist. The wide feathered hat on her head is her own signature piece on every card. She is Navia from Genshin Impact. Her palette stays ivory, gold and charcoal. 1.2::a heart-shaped face, bright blue eyes and a wide feathered hat stay exactly the same::\n\nThe coat scorched at one shoulder and the hat knocked back, the gloves grey with dust. She comes up out of the dust and squares the umbrella against her shoulder.\n\nHer mouth tightens for an instant and her chin hangs a moment low; her eyes settle into the quiet.\n\nA street with the shop fronts broken and the smoke lying low over the rubble, a bent sign lying flat in the debris at her trailing hand. The distance stays pale and open.\n\nFires behind the smoke give a low orange light, while the wet rubble carries red points of it. The light pools on the hat brim. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-NAVIAB08",
    title: "나비아 전투 08 · 마무리 · LoRA 0.5",
    category: "나비아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "나비아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, navia, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from shoulder height, tipped downward, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the salon floor at the bottom, with the table edge at her hip giving the lens its height.\n\nAn anime illustration of Navia, a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head. A full hourglass frame with a small waist. The wide feathered hat on her head is her own signature piece on every card. She is Navia from Genshin Impact. Her palette stays ivory, gold and charcoal. 1.2::a heart-shaped face, bright blue eyes and a wide feathered hat stay exactly the same::\n\nThe gown torn at the skirt and the bodice dark with dust, the umbrella still in her grip. She stands among the broken glass with her breath slow.\n\nHer mouth narrows in doubt, her chin stays square to the frame, and her eyes narrow by a hair.\n\nThe salon with the windows blown in and the long table split across. A fallen chandelier crystal on the floor, between her and the light. The far field stays open.\n\nDaylight comes through the empty window frames in wide blades, while the wet floor carries each blade a different way. The glow settles on the hat brim. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  },
  {
    title: "공각기동대",
    anime: [
  {
    id: "KA-V106-MOTOKOO01",
    title: "모토코 원작 01 · 공안 전술 슈트 · LoRA 0.5",
    category: "모토코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모토코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kusanagi motoko, ghost in the shell, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from knee height, angled up, a 28mm lens; the frame opens on the crown of her head and closes at both boots with the rubber floor beneath them, the chair back at her hip carrying the lens height.\n\nAn anime illustration of Kusanagi Motoko, a cool woman with a narrow face and flat cheekbones, a straight fringe over short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck. A lean athletic frame with square shoulders. The cable port at the back of her neck is her own signature piece on every card. She is Kusanagi Motoko from Ghost in the Shell. Her palette stays indigo, black and violet. 1.2::a narrow face, crimson-violet eyes and a blunt indigo bob with a straight fringe stay exactly the same::\n\nA charcoal tactical suit with a high collar and hard shoulder plates, a duty belt at her waist and short boots. She stands at the table with one palm flat on the case lid.\n\nHer mouth shapes a word half formed, chin is drawn in, eyes move aside and back.\n\nA briefing room of grey consoles with a wall screen lit at the far end, a hard-shell case open on the table along her shoulder line. The upper band stays quiet.\n\nScreen light falls in a wide blue sheet across the room, with the dark console glass keeps a copy of the screen; the brightest edge falls on the port at her nape. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MOTOKOO02",
    title: "모토코 원작 02 · 광학 위장 · LoRA 0.5",
    category: "모토코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모토코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kusanagi motoko, ghost in the shell, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from hip height, looking up, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the rooftop gravel at the bottom, with the antenna above giving the lens its height.\n\nAn anime illustration of Kusanagi Motoko, a cool woman with a narrow face and flat cheekbones, a straight fringe over short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck. A lean athletic frame with square shoulders. The cable port at the back of her neck is her own signature piece on every card. She is Kusanagi Motoko from Ghost in the Shell. Her palette stays indigo, black and violet. 1.2::a narrow face, crimson-violet eyes and a blunt indigo bob with a straight fringe stay exactly the same::\n\nThe optical camouflage peeling back along one arm to show the grey suit beneath, the collar still sealed high. She turns her shoulder so the sheet of light slides off it.\n\nHer mouth holds a thoughtful pause while her chin tilts back slightly and her eyes stay fixed and silent.\n\nA rooftop at dusk where the parapet runs above the traffic and the antenna throws a long shadow. A cable coil left by the stair head, along her shoulder line; the far depth falls away.\n\nDusk light drains off the roof and the city starts to glow. The antenna wire keeps one thin silver line, and the glow settles on the port at her nape. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MOTOKOO03",
    title: "모토코 원작 03 · 보라 재킷 · LoRA 0.5",
    category: "모토코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모토코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kusanagi motoko, ghost in the shell, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from just above her brow, tilted down, a 28mm lens, framing from the crown of her head to both boots with the wet paving beneath them; the shutter rail at her hip fixes the camera height.\n\nAn anime illustration of Kusanagi Motoko, a cool woman with a narrow face and flat cheekbones, a straight fringe over short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck. A lean athletic frame with square shoulders. The cable port at the back of her neck is her own signature piece on every card. She is Kusanagi Motoko from Ghost in the Shell. Her palette stays indigo, black and violet. 1.2::a narrow face, crimson-violet eyes and a blunt indigo bob with a straight fringe stay exactly the same::\n\nA plum leather jacket worn open over a black high-necked top, dark trousers and worn boots. She stands under a sign with both hands in her jacket pockets.\n\nHer mouth draws in at the corners, her chin angles off the centre, and her eyes narrow by a hair.\n\nA shopping street at closing with the shutters down and the sign boxes still lit. A folded flyer caught under the shutter rail, just off her knee; the upper band stays quiet.\n\nSign boxes burn above the shutters in three colours, and the wet paving carries each colour a different way. The light pools on the metal port. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MOTOKOO04",
    title: "모토코 원작 04 · 정장 차림 · LoRA 0.5",
    category: "모토코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모토코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kusanagi motoko, ghost in the shell, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from knee height, angled up, a 50mm lens, framing from the crown of her head to both shoes and a strip of the polished tile; the tile at her heels fixes the camera height.\n\nAn anime illustration of Kusanagi Motoko, a cool woman with a narrow face and flat cheekbones, a straight fringe over short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck. A lean athletic frame with square shoulders. The cable port at the back of her neck is her own signature piece on every card. She is Kusanagi Motoko from Ghost in the Shell. Her palette stays indigo, black and violet. 1.2::a narrow face, crimson-violet eyes and a blunt indigo bob with a straight fringe stay exactly the same::\n\nA slate grey suit with the jacket buttoned and a plain white shirt, low heels on the tile. She waits by a door with a folder held under one arm.\n\nHer mouth stays gently shut, chin comes up level, eyes stay fixed and silent.\n\nA government corridor with polished tile and doors marked by plain plates. A visitor badge clipped to a lanyard, between her and the light. The upper band stays quiet.\n\nEven overhead light comes down in a flat white wash, while the tile carries a soft copy of the ceiling. The rim of it finds the port at her nape. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MOTOKOO05",
    title: "모토코 원작 05 · 잠수복 · LoRA 0.5",
    category: "모토코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모토코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kusanagi motoko, ghost in the shell, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from knee height, angled up, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the wet deck, the mast light above carrying the lens height.\n\nAn anime illustration of Kusanagi Motoko, a cool woman with a narrow face and flat cheekbones, a straight fringe over short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck. A lean athletic frame with square shoulders. The cable port at the back of her neck is her own signature piece on every card. She is Kusanagi Motoko from Ghost in the Shell. Her palette stays indigo, black and violet. 1.2::a narrow face, crimson-violet eyes and a blunt indigo bob with a straight fringe stay exactly the same::\n\nA black diving suit fitted to the shoulder with a weighted belt, the zip sealed and bare feet on the deck. She sits on the gunwale with the mask pushed up over her hair.\n\nHer mouth stays set in thought while her chin eases back to centre and her eyes settle on the near corner.\n\nA harbour deck where the water runs black to the breakwater and the boat idles alongside. A dive lamp resting on its cable, at the frame edge; the upper third stays clear.\n\nA lamp on the boat throws one cone across the water, with the black water keeps a small shaking ring; the glow settles on the cable port. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MOTOKOO06",
    title: "모토코 원작 06 · 라이딩 슈트 · LoRA 0.5",
    category: "모토코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모토코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kusanagi motoko, ghost in the shell, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from just above her brow, tilted down, a 50mm lens, framing from the crown of her head to both shoes and a strip of the oiled concrete; the bay floor at her boots fixes the camera height.\n\nAn anime illustration of Kusanagi Motoko, a cool woman with a narrow face and flat cheekbones, a straight fringe over short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck. A lean athletic frame with square shoulders. The cable port at the back of her neck is her own signature piece on every card. She is Kusanagi Motoko from Ghost in the Shell. Her palette stays indigo, black and violet. 1.2::a narrow face, crimson-violet eyes and a blunt indigo bob with a straight fringe stay exactly the same::\n\nA ribbed riding suit in black with the zip half up and the gloves tucked into her belt. She leans on the bench with one boot up on the rail.\n\nHer mouth keeps a steady quiet, her chin settles into the collar, and her eyes rest on the foreground.\n\nA highway service bay with the roller door half up and the road lit beyond, an oil can standing on the bench just off her knee. Headroom stays generous.\n\nFluorescent light buzzes over the bay in a cold line. The wet patch on the floor holds it flat, and the shine gathers at the cable port. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MOTOKOO07",
    title: "모토코 원작 07 · 흰 셔츠 · LoRA 0.5",
    category: "모토코",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모토코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kusanagi motoko, ghost in the shell, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from hip height, looking up, a 24mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the lamp shade above giving the lens its height.\n\nAn anime illustration of Kusanagi Motoko, a cool woman with a narrow face and flat cheekbones, a straight fringe over short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck. A lean athletic frame with square shoulders. The cable port at the back of her neck is her own signature piece on every card. She is Kusanagi Motoko from Ghost in the Shell. Her palette stays indigo, black and violet. 1.2::a narrow face, crimson-violet eyes and a blunt indigo bob with a straight fringe stay exactly the same::\n\nA white shirt with the sleeves turned back and the collar open, a loose black tie and grey trousers. She leans over the desk with a pen marking a line.\n\nHer mouth curves with old irony and her chin hangs a moment low; her eyes fix something past the frame.\n\nA night office with the desks cleared and one lamp burning over the files. A mug gone cold beside the keyboard, at her trailing hand. A wide margin opens overhead.\n\nOne desk lamp holds a small warm circle over the papers. The monitor glass keeps a pale grey face. The glow settles on the port seam. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MOTOKOO08",
    title: "모토코 원작 08 · 방한 코트 · LoRA 0.5",
    category: "모토코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모토코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kusanagi motoko, ghost in the shell, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from hip height, looking up, a 24mm lens; the top of her hair sits at the top of the frame and both boots with the packed snow beneath them at the bottom, with the bollard at her hip giving the lens its height.\n\nAn anime illustration of Kusanagi Motoko, a cool woman with a narrow face and flat cheekbones, a straight fringe over short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck. A lean athletic frame with square shoulders. The cable port at the back of her neck is her own signature piece on every card. She is Kusanagi Motoko from Ghost in the Shell. Her palette stays indigo, black and violet. 1.2::a narrow face, crimson-violet eyes and a blunt indigo bob with a straight fringe stay exactly the same::\n\nA long navy coat with the collar turned up and a wool scarf wound twice, heavy boots on the snow. She stands at the bollard with her back to the wind.\n\nHer mouth stays lightly closed; her chin leans toward the glow; her eyes keep their counsel.\n\nA harbour pier under snow with the containers stacked and the cranes standing still. A frosted bollard with a rope round it, a pace to her left; the background rests flat.\n\nGrey sea light lies flat and wide across the water. The snow keeps a soft blue in the footprints. The shine gathers at the metal port. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MOTOKOO09",
    title: "모토코 원작 09 · 훈련 레오타드 · LoRA 0.5",
    category: "모토코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모토코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kusanagi motoko, ghost in the shell, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from hip height, looking up, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the training mat, the window slit above carrying the lens height.\n\nAn anime illustration of Kusanagi Motoko, a cool woman with a narrow face and flat cheekbones, a straight fringe over short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck. A lean athletic frame with square shoulders. The cable port at the back of her neck is her own signature piece on every card. She is Kusanagi Motoko from Ghost in the Shell. Her palette stays indigo, black and violet. 1.2::a narrow face, crimson-violet eyes and a blunt indigo bob with a straight fringe stay exactly the same::\n\nA dark training leotard with a light warm-up jacket tied at her waist and soft shoes on the mat. She stretches one arm across her chest with the other hand at her elbow.\n\nHer mouth holds a slant of amusement, her chin lifts with confidence, and her eyes come home to the viewer.\n\nA training room with mats on the floor and bars along one wall. A rolled towel left on the bench, by her leading foot; the backdrop reads plain and soft.\n\nA high window slit throws one bar of light across the mats, with the waxed floor returns it in a thin band; the shine gathers at the port at her nape. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MOTOKOO10",
    title: "모토코 원작 10 · 보랏빛 드레스 · LoRA 0.5",
    category: "모토코",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모토코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kusanagi motoko, ghost in the shell, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, level with her collarbone, a 35mm lens, framing from the crown of her head to the middle of her thigh; the counter edge at her waist fixes the camera height.\n\nAn anime illustration of Kusanagi Motoko, a cool woman with a narrow face and flat cheekbones, a straight fringe over short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck. A lean athletic frame with square shoulders. The cable port at the back of her neck is her own signature piece on every card. She is Kusanagi Motoko from Ghost in the Shell. Her palette stays indigo, black and violet. 1.2::a narrow face, crimson-violet eyes and a blunt indigo bob with a straight fringe stay exactly the same::\n\nA long violet dress with a fine chain at her neck and low heels, the fabric falling straight. She sits at the counter with one elbow on the wood.\n\nHer mouth narrows in doubt while her chin presses toward her chest and her eyes hold an even line.\n\nA hotel bar of dark wood and low lamps with the stools pushed in. A folded napkin under a glass, within easy reach. Headroom stays generous.\n\nLow lamps burn along the counter in a warm row. The counter keeps a long amber mirror, and the rim of it finds the metal port. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MOTOKOO11",
    title: "모토코 원작 11 · 정비복 · LoRA 0.5",
    category: "모토코",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모토코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kusanagi motoko, ghost in the shell, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from hip height, looking up, a 35mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the cradle base at her boots giving the lens its height.\n\nAn anime illustration of Kusanagi Motoko, a cool woman with a narrow face and flat cheekbones, a straight fringe over short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck. A lean athletic frame with square shoulders. The cable port at the back of her neck is her own signature piece on every card. She is Kusanagi Motoko from Ghost in the Shell. Her palette stays indigo, black and violet. 1.2::a narrow face, crimson-violet eyes and a blunt indigo bob with a straight fringe stay exactly the same::\n\nA grey work coverall with the sleeves rolled to the elbow and the front zipped low, heavy boots. She turns a wrench with both hands and sets it back on the cloth.\n\nHer mouth eases open by a degree and her chin tilts back slightly; her eyes hold the far edge.\n\nA maintenance bay with a cradle frame and the tool benches lining the wall. A torque wrench laid on a cloth, just off her knee; the edges stay untroubled.\n\nA bench lamp lights the cloth in a tight circle, with the cradle frame holds a dull sheen; the highlight rests on the port under her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MOTOKOO12",
    title: "모토코 원작 12 · 회색 후드 · LoRA 0.5",
    category: "모토코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모토코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kusanagi motoko, ghost in the shell, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, at eye level, a 24mm lens; the crown of her head sits at the top of the frame and both boots with the oiled concrete beneath them at the bottom, with the kerb at her heels giving the lens its height.\n\nAn anime illustration of Kusanagi Motoko, a cool woman with a narrow face and flat cheekbones, a straight fringe over short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck. A lean athletic frame with square shoulders. The cable port at the back of her neck is her own signature piece on every card. She is Kusanagi Motoko from Ghost in the Shell. Her palette stays indigo, black and violet. 1.2::a narrow face, crimson-violet eyes and a blunt indigo bob with a straight fringe stay exactly the same::\n\nA grey hooded top with the sleeves pushed up under a short jacket, dark trousers and scuffed boots. She waits by a pillar with one shoulder against the paint.\n\nHer mouth thins and lets go, chin holds an easy line, eyes stay dark and still.\n\nAn underground car park with the pillars painted in bands and the lamps in a long row. A dropped ticket lying by the kerb, past the frame corner. The backdrop keeps to itself.\n\nThe lamps run down the row in a cold even line, and the wet floor carries one long streak. The highlight rests on the cable port at her neck. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MOTOKOO13",
    title: "모토코 원작 13 · 전술 베스트 · LoRA 0.5",
    category: "모토코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모토코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kusanagi motoko, ghost in the shell, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from knee height, angled up, a 24mm lens, framing from the top of her hair to both boots with the ballast stone beneath them; the carriage step at her hip fixes the camera height.\n\nAn anime illustration of Kusanagi Motoko, a cool woman with a narrow face and flat cheekbones, a straight fringe over short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck. A lean athletic frame with square shoulders. The cable port at the back of her neck is her own signature piece on every card. She is Kusanagi Motoko from Ghost in the Shell. Her palette stays indigo, black and violet. 1.2::a narrow face, crimson-violet eyes and a blunt indigo bob with a straight fringe stay exactly the same::\n\nA black tactical vest over a long-sleeved grey top, a thigh holster strapped and boots laced high. She steps down from the carriage with one hand on the rail.\n\nHer mouth opens on a slow breath; her chin comes up level; her eyes turn aside and return.\n\nA railway depot where a stripped carriage stands on the track and the roof is open to the sky, a rail tie split at the end at the frame edge. A wide margin opens overhead.\n\nDaylight comes straight down through the open roof, and the carriage glass gives it back in a grey sheet. The brightest edge falls on the metal port. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MOTOKOO14",
    title: "모토코 원작 14 · 비옷 · LoRA 0.5",
    category: "모토코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모토코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kusanagi motoko, ghost in the shell, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, at eye level, an 85mm lens; the top of her hair sits at the top of the frame and both boots with the wet asphalt beneath them at the bottom, with the barrier rail at her waist giving the lens its height.\n\nAn anime illustration of Kusanagi Motoko, a cool woman with a narrow face and flat cheekbones, a straight fringe over short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck. A lean athletic frame with square shoulders. The cable port at the back of her neck is her own signature piece on every card. She is Kusanagi Motoko from Ghost in the Shell. Her palette stays indigo, black and violet. 1.2::a narrow face, crimson-violet eyes and a blunt indigo bob with a straight fringe stay exactly the same::\n\nA long black raincoat with the hood back and the front open, a dark sweater beneath and boots wet to the ankle. She stands at the barrier with the rain running off her coat.\n\nHer mouth presses thin for a beat; her chin tips toward the shoulder; her eyes keep their counsel.\n\nAn elevated road in heavy rain with the traffic lights reflecting in the standing water, a plastic sheet torn loose from a barrier at her trailing hand. The depth behind her goes soft.\n\nGreen signal light spreads across the standing water. The asphalt carries the green in long pieces. The highlight rests on the cable port. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MOTOKOO15",
    title: "모토코 원작 15 · 터틀넥 · LoRA 0.5",
    category: "모토코",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모토코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kusanagi motoko, ghost in the shell, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from chest height, held level, a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the rail at her knees carrying the lens height.\n\nAn anime illustration of Kusanagi Motoko, a cool woman with a narrow face and flat cheekbones, a straight fringe over short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck. A lean athletic frame with square shoulders. The cable port at the back of her neck is her own signature piece on every card. She is Kusanagi Motoko from Ghost in the Shell. Her palette stays indigo, black and violet. 1.2::a narrow face, crimson-violet eyes and a blunt indigo bob with a straight fringe stay exactly the same::\n\nA fine black turtleneck tucked into silver-grey trousers, a narrow belt and short boots. She stands at the counter with a bowl held in both hands.\n\nHer mouth opens on a held note; her chin swings to the right; her eyes rest on the foreground.\n\nA stand of steel counters under a canvas awning with the street empty behind. A paper bowl left on the counter, by her leading foot; the air clears above her.\n\nOne bulb under the awning lights the counter warm. The steel counter holds a small white pool, and a bright line runs along the port seam. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MOTOKOO16",
    title: "모토코 원작 16 · 재킷 걸친 슈트 · LoRA 0.5",
    category: "모토코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모토코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kusanagi motoko, ghost in the shell, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from the floor, tilted upward, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the rooftop gravel, the tank rim above carrying the lens height.\n\nAn anime illustration of Kusanagi Motoko, a cool woman with a narrow face and flat cheekbones, a straight fringe over short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck. A lean athletic frame with square shoulders. The cable port at the back of her neck is her own signature piece on every card. She is Kusanagi Motoko from Ghost in the Shell. Her palette stays indigo, black and violet. 1.2::a narrow face, crimson-violet eyes and a blunt indigo bob with a straight fringe stay exactly the same::\n\nThe grey suit with the jacket folded over one arm and the shirt collar open, the duty belt still on. She stands at the tank with her free hand on the leg.\n\nHer mouth keeps a private smile and her chin falls with her breath; her eyes turn aside and return.\n\nA rooftop with a water tank on steel legs and the stair house door left open. A hose coiled at the tank leg, by her leading foot. The edges stay untroubled.\n\nEarly light comes over the parapet in a low band. The tank keeps a dull grey curve of it. A bright line runs along the port at her nape. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-MOTOKOB01",
    title: "모토코 전투 01 · 소총 사격 · LoRA 0.5",
    category: "모토코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모토코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kusanagi motoko, ghost in the shell, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from chest height, held level, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the steel grating at the bottom, with the grating at her boots giving the lens its height.\n\nAn anime illustration of Kusanagi Motoko, a cool woman with a narrow face and flat cheekbones, a straight fringe over short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck. A lean athletic frame with square shoulders. The cable port at the back of her neck is her own signature piece on every card. She is Kusanagi Motoko from Ghost in the Shell. Her palette stays indigo, black and violet. 1.2::a narrow face, crimson-violet eyes and a blunt indigo bob with a straight fringe stay exactly the same::\n\nThe tactical suit zipped to the throat and the shoulder plates scuffed, a short rifle braced at her cheek. She fires from the shoulder with the muzzle flash lighting the corridor.\n\nHer mouth relaxes at the edges and her chin rests low and calm; her eyes drift toward the ground.\n\nA factory corridor with the machines stopped and the roof lights shot out. A spent casing lying on the grating, within easy reach. The backdrop falls away plain.\n\nOne work lamp still burns at the far end of the corridor, while the wet grating flashes with each shot. The light pools on the cable port at her neck. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-MOTOKOB02",
    title: "모토코 전투 02 · 권총 접근 · LoRA 0.5",
    category: "모토코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모토코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kusanagi motoko, ghost in the shell, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from chest height, held level, a 24mm lens; the frame opens on the top of her hair and closes at both boots with the concrete step beneath them, the step at her boots carrying the lens height.\n\nAn anime illustration of Kusanagi Motoko, a cool woman with a narrow face and flat cheekbones, a straight fringe over short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck. A lean athletic frame with square shoulders. The cable port at the back of her neck is her own signature piece on every card. She is Kusanagi Motoko from Ghost in the Shell. Her palette stays indigo, black and violet. 1.2::a narrow face, crimson-violet eyes and a blunt indigo bob with a straight fringe stay exactly the same::\n\nA black bodysuit under a short armoured vest, the pistol held low at her thigh and boots planted wide. She comes up the stair with the pistol held close and her shoulder turned.\n\nHer mouth tightens for an instant, chin holds an easy line, eyes hold the far edge.\n\nA service stair between concrete walls with a caged bulb at each landing. A fire door jammed half open, behind her stance; the backdrop falls away plain.\n\nThe caged bulbs throw hard little circles down the stair. The wet handrail keeps a thin gold line. A bright line runs along the cable port at her neck. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-MOTOKOB03",
    title: "모토코 전투 03 · 위장 잠행 · LoRA 0.5",
    category: "모토코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모토코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kusanagi motoko, ghost in the shell, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from chest height, held level, a 24mm lens, framing from the crown of her head to both shoes and a strip of the wet kerb; the fence wire above fixes the camera height.\n\nAn anime illustration of Kusanagi Motoko, a cool woman with a narrow face and flat cheekbones, a straight fringe over short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck. A lean athletic frame with square shoulders. The cable port at the back of her neck is her own signature piece on every card. She is Kusanagi Motoko from Ghost in the Shell. Her palette stays indigo, black and violet. 1.2::a narrow face, crimson-violet eyes and a blunt indigo bob with a straight fringe stay exactly the same::\n\nThe optical camouflage covering all but a seam of grey at the collar and one gloved hand. She passes the barrier as the outline of the suit dissolves into the fence.\n\nHer mouth warms into a small smile and her chin tips off the axis; her eyes turn aside and return.\n\nA checkpoint hut with the barrier down and the lamps sweeping the fence line. A clipboard left on the sill, past the frame corner. A clean margin sits above her.\n\nA sweeping lamp crosses the fence in slow turns, with the barrier metal returns a white flash; the light catches the port seam. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-MOTOKOB04",
    title: "모토코 전투 04 · 도약 · LoRA 0.5",
    category: "모토코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모토코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kusanagi motoko, ghost in the shell, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from just above her brow, tilted down, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the ledge stone, the ledge at her boots carrying the lens height.\n\nAn anime illustration of Kusanagi Motoko, a cool woman with a narrow face and flat cheekbones, a straight fringe over short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck. A lean athletic frame with square shoulders. The cable port at the back of her neck is her own signature piece on every card. She is Kusanagi Motoko from Ghost in the Shell. Her palette stays indigo, black and violet. 1.2::a narrow face, crimson-violet eyes and a blunt indigo bob with a straight fringe stay exactly the same::\n\nA close-fitting combat suit with the joints reinforced and light gloves, the collar sealed to the jaw. She drops from the ledge and catches the cradle cable one-handed.\n\nHer mouth holds through the silence while her chin swings to the right and her eyes rest in shadow.\n\nThe face of a tower with the window bands running down and the street far below. A window washer cradle swinging on its cable, along her shoulder line; the backdrop keeps its distance.\n\nCity light comes up the glass in a rising wash, while the window band throws her shadow back. A bright line runs along the port under her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-MOTOKOB05",
    title: "모토코 전투 05 · 근접 격투 · LoRA 0.5",
    category: "모토코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모토코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kusanagi motoko, ghost in the shell, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from just above her brow, tilted down, a 28mm lens, framing from the top of her hair to both boots with the wet concrete beneath them; the tunnel floor at her boots fixes the camera height.\n\nAn anime illustration of Kusanagi Motoko, a cool woman with a narrow face and flat cheekbones, a straight fringe over short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck. A lean athletic frame with square shoulders. The cable port at the back of her neck is her own signature piece on every card. She is Kusanagi Motoko from Ghost in the Shell. Her palette stays indigo, black and violet. 1.2::a narrow face, crimson-violet eyes and a blunt indigo bob with a straight fringe stay exactly the same::\n\nA sleeveless combat top with the straps crossed at her back, taped hands and low boots. She catches an arm at the elbow and turns it against the pipe run.\n\nHer mouth opens for a low answer while her chin turns half toward the light and her eyes stay wide and open.\n\nA service tunnel of raw concrete with the pipes running along the ceiling, a pipe bracket torn from the wall past the frame corner. The distance reads faint.\n\nA single strip light stutters along the tunnel, with the wet floor breaks the strip into pieces; the light catches the metal port. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-MOTOKOB06",
    title: "모토코 전투 06 · 해킹 · LoRA 0.5",
    category: "모토코",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모토코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kusanagi motoko, ghost in the shell, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from the floor, tilted upward, a 24mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the port panel at her hip giving the lens its height.\n\nAn anime illustration of Kusanagi Motoko, a cool woman with a narrow face and flat cheekbones, a straight fringe over short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck. A lean athletic frame with square shoulders. The cable port at the back of her neck is her own signature piece on every card. She is Kusanagi Motoko from Ghost in the Shell. Her palette stays indigo, black and violet. 1.2::a narrow face, crimson-violet eyes and a blunt indigo bob with a straight fringe stay exactly the same::\n\nA close grey bodysuit with the sleeves cut at the wrist and a cable running from the port at her neck. She lays one palm on the rack and the lights answer her in a ripple.\n\nHer mouth hardens into a line, chin holds an easy line, eyes rest on the lens.\n\nA server hall with the racks lit blue and the cooling pipes overhead. A spliced cable hanging from an open port, past the frame corner; the backdrop keeps its distance.\n\nRack lights pulse blue down the hall in a slow rhythm. The floor tiles hold a cold blue sheen, and the glow settles on the cable port at her neck. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-MOTOKOB07",
    title: "모토코 전투 07 · 전투 후 재기 · LoRA 0.5",
    category: "모토코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모토코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kusanagi motoko, ghost in the shell, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from just above her brow, tilted down, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the broken paving, the sign edge at her hip carrying the lens height.\n\nAn anime illustration of Kusanagi Motoko, a cool woman with a narrow face and flat cheekbones, a straight fringe over short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck. A lean athletic frame with square shoulders. The cable port at the back of her neck is her own signature piece on every card. She is Kusanagi Motoko from Ghost in the Shell. Her palette stays indigo, black and violet. 1.2::a narrow face, crimson-violet eyes and a blunt indigo bob with a straight fringe stay exactly the same::\n\nThe tactical suit torn at one shoulder and grey with dust, the duty belt hanging loose. She pushes up from the broken paving with the rifle braced against her knee.\n\nHer mouth closes with care; her chin turns half toward the light; her eyes travel off and back.\n\nA plaza with the paving broken and the smoke lying low over the rubble. A bent sign lying flat in the debris, between her and the light; depth thins out behind her.\n\nFires behind the smoke give a low orange light, and the wet rubble carries red points of it. The rim of it finds the cable port at her neck. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-MOTOKOB08",
    title: "모토코 전투 08 · 마무리 · LoRA 0.5",
    category: "모토코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "모토코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, kusanagi motoko, ghost in the shell, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from chest height, held level, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the broken tile, the open girder above carrying the lens height.\n\nAn anime illustration of Kusanagi Motoko, a cool woman with a narrow face and flat cheekbones, a straight fringe over short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck. A lean athletic frame with square shoulders. The cable port at the back of her neck is her own signature piece on every card. She is Kusanagi Motoko from Ghost in the Shell. Her palette stays indigo, black and violet. 1.2::a narrow face, crimson-violet eyes and a blunt indigo bob with a straight fringe stay exactly the same::\n\nThe combat suit dark with dust and the collar hanging open, the rifle held at her side. She stands in the broken wall with the rifle lowered and her breath slow.\n\nHer mouth drops open in surprise; her chin comes up level; her eyes hold clear and steady.\n\nA lobby with the glass wall gone and the reception desk split in two, a fallen ceiling panel lying across the tile just off her knee. Headroom stays generous.\n\nFirst light comes through the missing wall in a wide grey sheet. The wet tile keeps a long pale band. A bright line runs along the metal port. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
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
    id: "KA-V106-CAMELLYAO03",
    title: "카멜리아 원작 03 · 동백 드레스 · LoRA 0.5",
    category: "카멜리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카멜리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, camellya, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from a step above her, angled down, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the greenhouse tile at the bottom, with the iron rib above giving the lens its height.\n\nAn anime illustration of Camellya, a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear. A tall lean frame with a narrow waist. The single red camellia above her ear is her own signature piece on every card. She is Camellya from Wuthering Waves. Her palette stays bone white, crimson and black. 1.2::a narrow jaw, ruby red eyes and white hair tipped crimson stay exactly the same::\n\nA white dress with a high collar and long sleeves, a red sash at her waist and the hem brushing the tile. She walks the row with one hand lifted to the ferns.\n\nHer mouth stays even and still and her chin sits a little lower; her eyes rest on the foreground.\n\nA glasshouse of white iron ribs where the beds run in long rows under the panes, a watering can set down among the ferns at the frame edge. The upper third stays clear.\n\nA cold moon comes through the glass in white sheets. The wet tile keeps a pale broken copy, and the rim of it finds the flower above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-CAMELLYAO04",
    title: "카멜리아 원작 04 · 검은 코르셋 · LoRA 0.5",
    category: "카멜리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카멜리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, camellya, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from a step above her, angled down, an 85mm lens, framing from the top of her hair to both boots with the red carpet beneath them; the chandelier above fixes the camera height.\n\nAn anime illustration of Camellya, a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear. A tall lean frame with a narrow waist. The single red camellia above her ear is her own signature piece on every card. She is Camellya from Wuthering Waves. Her palette stays bone white, crimson and black. 1.2::a narrow jaw, ruby red eyes and white hair tipped crimson stay exactly the same::\n\nA black corset bodice laced at the front over wide white sleeves, a short dark skirt and heeled boots. She pauses at the stair foot with one glove on the rail.\n\nHer mouth keeps a patient set; her chin keeps a stubborn set; her eyes stay calm and closed.\n\nA theatre lobby of red carpet and gilded rails with the doors standing open, a playbill dropped at the foot of the stair behind her stance. The edges stay untroubled.\n\nChandelier light comes down in warm scattered points. The gilt rail keeps a long amber line, and the brightest edge falls on the crimson bloom at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-CAMELLYAO05",
    title: "카멜리아 원작 05 · 붕대 차림 · LoRA 0.5",
    category: "카멜리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카멜리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, camellya, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from a step above her, angled down, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the chapel stone at the bottom, with the pew end at her knee giving the lens its height.\n\nAn anime illustration of Camellya, a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear. A tall lean frame with a narrow waist. The single red camellia above her ear is her own signature piece on every card. She is Camellya from Wuthering Waves. Her palette stays bone white, crimson and black. 1.2::a narrow jaw, ruby red eyes and white hair tipped crimson stay exactly the same::\n\nA white bandage wrap crossing her midriff and spiralling down one thigh, a loose dark top and bare feet on the stone. She settles onto the pew end with one leg drawn up.\n\nHer mouth keeps a steady quiet while her chin settles into the collar and her eyes hold clear and steady.\n\nA chapel with the roof half fallen and the pews standing in the dust, a cracked bell lying in the aisle just off her knee. The upper frame stays open.\n\nDaylight drops through the broken roof in one white shaft. The wet flagstones carry a pale copy. The shine gathers at the camellia. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-CAMELLYAO06",
    title: "카멜리아 원작 06 · 붉은 망토 · LoRA 0.5",
    category: "카멜리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카멜리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, camellya, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from the floor, tilted upward, a 35mm lens; the crown of her head sits at the top of the frame and both boots with the dry grass beneath them at the bottom, with the open sky above giving the lens its height.\n\nAn anime illustration of Camellya, a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear. A tall lean frame with a narrow waist. The single red camellia above her ear is her own signature piece on every card. She is Camellya from Wuthering Waves. Her palette stays bone white, crimson and black. 1.2::a narrow jaw, ruby red eyes and white hair tipped crimson stay exactly the same::\n\nA crimson cloak clipped at the throat over a bone white gown, the hood down and boots laced to the calf. She stands at the cliff edge with the cloak streaming behind her.\n\nHer mouth stays gently shut, her chin is held level, and her eyes lower under the lashes.\n\nA cliff of pale rock with the sea running far below and the grass bent flat. A torn banner caught on the rocks, along her shoulder line. The backdrop falls away plain.\n\nThe wind carries a low white light off the water, while the wet rock holds a hot edge. A bright line runs along the flower above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-CAMELLYAO07",
    title: "카멜리아 원작 07 · 정원사 앞치마 · LoRA 0.5",
    category: "카멜리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카멜리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, camellya, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from the floor, tilted upward, a 35mm lens; the frame opens on the top of her hair and closes at both boots with the gravel path beneath them, the bench rail at her hip carrying the lens height.\n\nAn anime illustration of Camellya, a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear. A tall lean frame with a narrow waist. The single red camellia above her ear is her own signature piece on every card. She is Camellya from Wuthering Waves. Her palette stays bone white, crimson and black. 1.2::a narrow jaw, ruby red eyes and white hair tipped crimson stay exactly the same::\n\nA pale linen apron over a dark work dress with the sleeves tied back at the elbow, low boots. She stands at the bench with a cut stem held up to the light.\n\nHer mouth stays certain and firm, her chin falls with her breath, and her eyes settle into the quiet.\n\nA walled garden where the roses climb the stone and the path curves out of sight, a pair of pruning shears left on the bench at her trailing hand. The backdrop keeps its distance.\n\nLate daylight lies warm across the gravel, and the shears keep one hot point of it. The shine gathers at the flower above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-CAMELLYAO08",
    title: "카멜리아 원작 08 · 무대 예복 · LoRA 0.5",
    category: "카멜리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카멜리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, camellya, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from the floor, tilted upward, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the bare boards at the bottom, with the curtain weight at her hip giving the lens its height.\n\nAn anime illustration of Camellya, a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear. A tall lean frame with a narrow waist. The single red camellia above her ear is her own signature piece on every card. She is Camellya from Wuthering Waves. Her palette stays bone white, crimson and black. 1.2::a narrow jaw, ruby red eyes and white hair tipped crimson stay exactly the same::\n\nA long red gown with a boned bodice and a wide skirt slit at one side, gloves to the elbow. She stands at the centre mark with her arms opened wide.\n\nHer mouth opens on a slow breath; her chin carries high and proud; her eyes turn aside and return.\n\nA stage of dark boards with the curtain half raised and the footlights burning. A single red petal lying at the centre mark, between her and the light. The upper frame stays open.\n\nFootlights throw a warm cone straight up the boards, with the curtain velvet keeps a dull red glow; the light catches the camellia. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-CAMELLYAO09",
    title: "카멜리아 원작 09 · 새틴 로브 · LoRA 0.5",
    category: "카멜리아",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카멜리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, camellya, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, at eye level, an 85mm lens, framing from the crown of her head to the middle of her thigh; the table edge at her hip fixes the camera height.\n\nAn anime illustration of Camellya, a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear. A tall lean frame with a narrow waist. The single red camellia above her ear is her own signature piece on every card. She is Camellya from Wuthering Waves. Her palette stays bone white, crimson and black. 1.2::a narrow jaw, ruby red eyes and white hair tipped crimson stay exactly the same::\n\nA bone white satin robe tied at the waist over a dark gown, soft slippers on her feet. She stands at the tall window with one hand on the frame.\n\nHer mouth curves with old irony while her chin tilts back slightly and her eyes come home to the viewer.\n\nA hotel suite with tall windows and a low table of untouched fruit. A key card lying beside the tray, past her far shoulder. The backdrop keeps to itself.\n\nCity light comes up through the tall window, and the window glass holds the whole skyline. The brightest edge falls on the red petal. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-CAMELLYAO10",
    title: "카멜리아 원작 10 · 흰 여름 원피스 · LoRA 0.5",
    category: "카멜리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카멜리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, camellya, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from chest height, held level, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet sand at the bottom, with the wet sand at her feet giving the lens its height.\n\nAn anime illustration of Camellya, a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear. A tall lean frame with a narrow waist. The single red camellia above her ear is her own signature piece on every card. She is Camellya from Wuthering Waves. Her palette stays bone white, crimson and black. 1.2::a narrow jaw, ruby red eyes and white hair tipped crimson stay exactly the same::\n\nA white summer dress with a narrow strap at each shoulder and a red ribbon at the waist, sandals in one hand. She stands at the waterline with the hem lifted clear of the surf.\n\nHer mouth narrows in doubt and her chin draws down to her throat; her eyes stay wide and open.\n\nA pale beach where the surf comes in long and flat and the rocks run out into the water. A straw hat lying on the sand, a pace to her left; clear air sits above her.\n\nGrey light lies flat across the whole water. The wet sand holds the sky in a dull sheet, and a bright line runs along the red camellia at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-CAMELLYAO11",
    title: "카멜리아 원작 11 · 검은 장례 드레스 · LoRA 0.5",
    category: "카멜리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카멜리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, camellya, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the dusty stone, the aisle stone at her heels carrying the lens height.\n\nAn anime illustration of Camellya, a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear. A tall lean frame with a narrow waist. The single red camellia above her ear is her own signature piece on every card. She is Camellya from Wuthering Waves. Her palette stays bone white, crimson and black. 1.2::a narrow jaw, ruby red eyes and white hair tipped crimson stay exactly the same::\n\nA black dress buttoned to the throat with a long skirt and a black veil pinned at her hair. She stands in the aisle with both hands folded at her waist.\n\nHer mouth softens on the out breath while her chin swings to the right and her eyes rest on the lens.\n\nA cathedral with the windows blown out and the light falling through the empty frames, a burned candle lying in the sand of the aisle between her and the light. Open air fills the top of the frame.\n\nCold light drops through the empty windows in long blades, and the wet stone carries each blade a different way. The light catches the crimson bloom at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-CAMELLYAO12",
    title: "카멜리아 원작 12 · 승마복 · LoRA 0.5",
    category: "카멜리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카멜리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, camellya, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, level with her collarbone, an 85mm lens; the frame opens on the top of her hair and closes at both boots with the packed earth beneath them, the loft edge above carrying the lens height.\n\nAn anime illustration of Camellya, a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear. A tall lean frame with a narrow waist. The single red camellia above her ear is her own signature piece on every card. She is Camellya from Wuthering Waves. Her palette stays bone white, crimson and black. 1.2::a narrow jaw, ruby red eyes and white hair tipped crimson stay exactly the same::\n\nA fitted riding jacket in dark green with a high collar, cream breeches and tall boots. She stands at the fence with a bridle over one arm.\n\nHer mouth opens for a low answer, chin tucks against her neck, eyes soften at the corners.\n\nA stable yard of packed earth with the stalls open and the horses turned out, a saddle left over the fence rail a pace to her left. The depth behind her goes soft.\n\nAfternoon light comes over the roof in a long band, while the polished leather keeps a warm sheen. The highlight rests on the crimson bloom at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-CAMELLYAO13",
    title: "카멜리아 원작 13 · 레이스 블라우스 · LoRA 0.5",
    category: "카멜리아",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카멜리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, camellya, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from chest height, held level, a 24mm lens; the frame opens on the crown of her head and closes at mid-thigh, above the knee, the shelf top above carrying the lens height.\n\nAn anime illustration of Camellya, a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear. A tall lean frame with a narrow waist. The single red camellia above her ear is her own signature piece on every card. She is Camellya from Wuthering Waves. Her palette stays bone white, crimson and black. 1.2::a narrow jaw, ruby red eyes and white hair tipped crimson stay exactly the same::\n\nA cream lace blouse with a ribbon at the throat and a long dark skirt, soft shoes on the boards. She stands at the shelf with one finger on a spine.\n\nHer mouth holds a thoughtful pause, her chin dips toward her collar, and her eyes settle on the near corner.\n\nA study of tall shelves with a ladder on its rail and a lamp burning at the desk. An open book left face down on the desk, at her near side. Headroom stays generous.\n\nThe desk lamp lights the shelves in a warm band, while the book spines shine where the band touches. The shine gathers at the petal at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-CAMELLYAO14",
    title: "카멜리아 원작 14 · 가죽 재킷 · LoRA 0.5",
    category: "카멜리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카멜리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, camellya, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from knee height, angled up, an 85mm lens, framing from the top of her hair to both boots with the wet planks beneath them; the plank seam at her boots fixes the camera height.\n\nAn anime illustration of Camellya, a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear. A tall lean frame with a narrow waist. The single red camellia above her ear is her own signature piece on every card. She is Camellya from Wuthering Waves. Her palette stays bone white, crimson and black. 1.2::a narrow jaw, ruby red eyes and white hair tipped crimson stay exactly the same::\n\nA black leather jacket over a bone white top, dark trousers and boots wet to the ankle. She stands at the bollard with the wind pulling at her hair.\n\nHer mouth flickers with dry humour, chin turns away a touch, eyes lower under the lashes.\n\nA harbour pier of wet planks with a freighter standing at anchor beyond, a rope end frayed on the bollard just off her knee. The top of the picture stays empty.\n\nSea light lies flat and wide across the water. The wet planks carry it in long bands. The highlight rests on the petal at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-CAMELLYAO15",
    title: "카멜리아 원작 15 · 비옷 · LoRA 0.5",
    category: "카멜리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카멜리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, camellya, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, a 24mm lens; the top of her hair sits at the top of the frame and both boots with the wet gravel beneath them at the bottom, with the chair leg at her hip giving the lens its height.\n\nAn anime illustration of Camellya, a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear. A tall lean frame with a narrow waist. The single red camellia above her ear is her own signature piece on every card. She is Camellya from Wuthering Waves. Her palette stays bone white, crimson and black. 1.2::a narrow jaw, ruby red eyes and white hair tipped crimson stay exactly the same::\n\nA long waxed coat in dark red with the hood up and the front open, boots dark with water. She stands on the path with the rain running off the hood.\n\nHer mouth keeps a tired curl, her chin keeps a stubborn set, and her eyes hold an even line.\n\nA garden under heavy rain with the paths running and the leaves bent double. A garden chair tipped over on the gravel, past her far shoulder. The edges stay untroubled.\n\nGrey rain light lies over the whole garden at once, while the standing water holds the hedges upside down. The light pools on the red camellia at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-CAMELLYAO16",
    title: "카멜리아 원작 16 · 겨울 코트 · LoRA 0.5",
    category: "카멜리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카멜리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, camellya, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from knee height, angled up, a 24mm lens; the frame opens on the crown of her head and closes at both boots with the packed snow beneath them, the snow at her boots carrying the lens height.\n\nAn anime illustration of Camellya, a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear. A tall lean frame with a narrow waist. The single red camellia above her ear is her own signature piece on every card. She is Camellya from Wuthering Waves. Her palette stays bone white, crimson and black. 1.2::a narrow jaw, ruby red eyes and white hair tipped crimson stay exactly the same::\n\nA long white coat with a fur collar and a crimson scarf wound once, boots laced high. She stands by the fountain with one gloved hand on the rim.\n\nHer mouth stays lightly closed while her chin tips toward the shoulder and her eyes follow a slow curve.\n\nA formal garden under first snow with the hedges cut low and the fountain frozen. A stone bench with snow heaped on its seat, by her leading foot. The background rests flat.\n\nThe last light lies blue across the snow, with the ice on the fountain keeps a pale ring; the light pools on the camellia. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-CAMELLYAO17",
    title: "카멜리아 원작 17 · 다도복 · LoRA 0.5",
    category: "카멜리아",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카멜리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, camellya, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, at eye level, a 24mm lens, framing from the top of her hair to the middle of her thigh; the cushion at her knee fixes the camera height.\n\nAn anime illustration of Camellya, a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear. A tall lean frame with a narrow waist. The single red camellia above her ear is her own signature piece on every card. She is Camellya from Wuthering Waves. Her palette stays bone white, crimson and black. 1.2::a narrow jaw, ruby red eyes and white hair tipped crimson stay exactly the same::\n\nA plain dark robe with the sash tied at the front and the sleeves long, seated on the mat. She kneels at the table with both hands around the cup.\n\nHer mouth lifts into a full smile while her chin lifts with confidence and her eyes travel off and back.\n\nA quiet tea room with a low table and a screen of dark wood, a cup left steaming on the tray along her shoulder line. The top of the frame breathes.\n\nA lamp behind the screen lights the room in a soft gold, while the lacquer tray holds a small gold pool. The light catches the petal at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-CAMELLYAO18",
    title: "카멜리아 원작 18 · 공연장 백스테이지 · LoRA 0.5",
    category: "카멜리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카멜리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, camellya, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from knee height, angled up, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the corridor boards at the bottom, with the rack bar at her hip giving the lens its height.\n\nAn anime illustration of Camellya, a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear. A tall lean frame with a narrow waist. The single red camellia above her ear is her own signature piece on every card. She is Camellya from Wuthering Waves. Her palette stays bone white, crimson and black. 1.2::a narrow jaw, ruby red eyes and white hair tipped crimson stay exactly the same::\n\nA stage costume in white and crimson with the corset laced tight and a short train, heels on the boards. She stands at the mirror with one hand on the rail.\n\nHer mouth turns up all at once while her chin rests low and calm and her eyes hold the far edge.\n\nA backstage corridor with the costume rails along the wall and the call light burning red, a fallen rose left by the rail past her far shoulder. The frame holds its air at the top.\n\nOne bare bulb lights the corridor in a hard white, while the mirror glass repeats the rail of costumes. The light pools on the flower above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V106-CAMELLYAB01",
    title: "카멜리아 전투 01 · 덩굴 채찍 · LoRA 0.5",
    category: "카멜리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카멜리아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, camellya, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, level with her collarbone, a 50mm lens, framing from the crown of her head to both shoes and a strip of the leaf litter; the vine loop at her hip fixes the camera height.\n\nAn anime illustration of Camellya, a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear. A tall lean frame with a narrow waist. The single red camellia above her ear is her own signature piece on every card. She is Camellya from Wuthering Waves. Her palette stays bone white, crimson and black. 1.2::a narrow jaw, ruby red eyes and white hair tipped crimson stay exactly the same::\n\nThe white dress torn at one sleeve and the sash loose, the vines drawn taut around her forearms. She sweeps one arm and a vine whip cracks across the arch.\n\nHer mouth tightens for an instant while her chin lifts by a fraction and her eyes rest on the foreground.\n\nA garden swamped by red flowering vines that climb the walls and the arches, a snapped trellis lying in the leaves past the frame corner. The far field stays open.\n\nA red glow runs along the vines and lights her hands. The wet leaves carry the glow in patches. The rim of it finds the red petal. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-CAMELLYAB02",
    title: "카멜리아 전투 02 · 꽃잎 폭풍 · LoRA 0.5",
    category: "카멜리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카멜리아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, camellya, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from a step above her, angled down, an 85mm lens, framing from the crown of her head to both shoes and a strip of the dry grass; the churning sky above fixes the camera height.\n\nAn anime illustration of Camellya, a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear. A tall lean frame with a narrow waist. The single red camellia above her ear is her own signature piece on every card. She is Camellya from Wuthering Waves. Her palette stays bone white, crimson and black. 1.2::a narrow jaw, ruby red eyes and white hair tipped crimson stay exactly the same::\n\nThe crimson cloak gone from her shoulders and the white gown bright against the dust. She lifts both hands and a storm of red petals tears across the hill.\n\nHer mouth holds through the silence and her chin lifts by a fraction; her eyes drift toward the ground.\n\nA bare hill under a churning sky with the grass bent flat in one direction. A torn cloak caught on a stone, at her near side. The top of the frame breathes.\n\nThe sky breaks open in a red wash along the horizon, with the wet grass keeps a red sheen as it moves; the glow settles on the petal at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-CAMELLYAB03",
    title: "카멜리아 전투 03 · 낫 · LoRA 0.5",
    category: "카멜리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카멜리아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, camellya, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from just above her brow, tilted down, a 50mm lens; the crown of her head sits at the top of the frame and both boots with the dry field beneath them at the bottom, with the hard sky above giving the lens its height.\n\nAn anime illustration of Camellya, a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear. A tall lean frame with a narrow waist. The single red camellia above her ear is her own signature piece on every card. She is Camellya from Wuthering Waves. Her palette stays bone white, crimson and black. 1.2::a narrow jaw, ruby red eyes and white hair tipped crimson stay exactly the same::\n\nA dark battle dress with the sleeves bound back and the skirt caught at her thigh, boots braced wide. She swings the long scythe through the grass and the cut stems hang in the air.\n\nHer mouth holds a slant of amusement, chin angles off the centre, eyes narrow by a hair.\n\nA field of tall red grass that runs flat to the horizon. A broken harvest blade lying in the grass, by her leading foot; depth thins out behind her.\n\nLow sun cuts across the field in a long red band. The blade edge keeps one hot line, and the glow settles on the red camellia at her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-CAMELLYAB04",
    title: "카멜리아 전투 04 · 혈염 덩굴 · LoRA 0.5",
    category: "카멜리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카멜리아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, camellya, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from hip height, looking up, a 28mm lens, framing from the top of her hair to both shoes and a strip of the broken tile; the broken rib above fixes the camera height.\n\nAn anime illustration of Camellya, a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear. A tall lean frame with a narrow waist. The single red camellia above her ear is her own signature piece on every card. She is Camellya from Wuthering Waves. Her palette stays bone white, crimson and black. 1.2::a narrow jaw, ruby red eyes and white hair tipped crimson stay exactly the same::\n\nThe white dress stained dark at the hem and one sleeve missing, the vine tips red at her wrists. She drives one hand into the soil and red vines burst up through the tile.\n\nHer mouth stays open and quiet, her chin angles off the centre, and her eyes rest quietly forward.\n\nThe glasshouse with the panes fallen in and the beds torn up through the tile. A broken pane standing in the soil, past her far shoulder. The background rests flat.\n\nCold light falls through the empty frames in blades. The wet tile carries each blade a different way, and the light pools on the petal at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-CAMELLYAB05",
    title: "카멜리아 전투 05 · 속박 · LoRA 0.5",
    category: "카멜리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카멜리아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, camellya, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, level with her collarbone, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the wet path at the bottom, with the path at her boots giving the lens its height.\n\nAn anime illustration of Camellya, a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear. A tall lean frame with a narrow waist. The single red camellia above her ear is her own signature piece on every card. She is Camellya from Wuthering Waves. Her palette stays bone white, crimson and black. 1.2::a narrow jaw, ruby red eyes and white hair tipped crimson stay exactly the same::\n\nA close dark bodice with the bandage wrap at her ribs, the thorns bending toward her palms. She closes both fists and the hedges fold in across the path.\n\nHer mouth closes against the cold while her chin tucks against her neck and her eyes drift toward the ground.\n\nA path closed in by thorn hedges that lean from both sides. A torn ribbon caught on a thorn, at her trailing hand; depth thins out behind her.\n\nA pale light comes down the path and the thorns take it. The wet path keeps a thin bright line, and the highlight rests on the red petal. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-CAMELLYAB06",
    title: "카멜리아 전투 06 · 무대 결전 · LoRA 0.5",
    category: "카멜리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카멜리아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, camellya, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, at eye level, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the bare boards, the boards at her boots carrying the lens height.\n\nAn anime illustration of Camellya, a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear. A tall lean frame with a narrow waist. The single red camellia above her ear is her own signature piece on every card. She is Camellya from Wuthering Waves. Her palette stays bone white, crimson and black. 1.2::a narrow jaw, ruby red eyes and white hair tipped crimson stay exactly the same::\n\nThe red stage gown cut at the skirt for movement and the bodice unlaced at the top, gloves still on. She turns through the broken light with the scythe laid along her arm.\n\nHer mouth draws back from a laugh and her chin lifts with confidence; her eyes flick sideways.\n\nThe stage with the curtain torn and the footlights broken across the boards. A fallen prop sword lying in the wings, at the frame edge. A quiet band sits overhead.\n\nA single work lamp throws a long cone across the boards. The dusty boards carry it back in a dull gold, and the shine gathers at the red petal. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-CAMELLYAB07",
    title: "카멜리아 전투 07 · 전투 후 재기 · LoRA 0.5",
    category: "카멜리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카멜리아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, camellya, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from a step above her, angled down, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the broken paving, the sign edge at her hip carrying the lens height.\n\nAn anime illustration of Camellya, a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear. A tall lean frame with a narrow waist. The single red camellia above her ear is her own signature piece on every card. She is Camellya from Wuthering Waves. Her palette stays bone white, crimson and black. 1.2::a narrow jaw, ruby red eyes and white hair tipped crimson stay exactly the same::\n\nThe cloak torn from one shoulder and the white gown grey with dust. She rises out of the smoke with one hand on the vine at her wrist.\n\nHer mouth presses thin for a beat, chin draws down to her throat, eyes soften at the corners.\n\nA street with the shop fronts broken and the smoke lying low over the rubble. A bent sign lying flat in the debris, past her far shoulder. The upper band stays quiet.\n\nFires behind the smoke give a low orange light. The wet rubble carries red points of it. The rim of it finds the petal at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V106-CAMELLYAB08",
    title: "카멜리아 전투 08 · 개화 · LoRA 0.5",
    category: "카멜리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "카멜리아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, camellya, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from a step above her, angled down, an 85mm lens, framing from the top of her hair to both shoes and a strip of the petal-strewn ground; the branch at her hip fixes the camera height.\n\nAn anime illustration of Camellya, a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear. A tall lean frame with a narrow waist. The single red camellia above her ear is her own signature piece on every card. She is Camellya from Wuthering Waves. Her palette stays bone white, crimson and black. 1.2::a narrow jaw, ruby red eyes and white hair tipped crimson stay exactly the same::\n\nThe dark battle dress open at the collar and the bandages loose, the vines curling up her arms. She stands under the tree and the whole crown opens at once.\n\nHer mouth stays set in thought; her chin eases back to centre; her eyes turn aside and return.\n\nA single great camellia tree in full bloom with the petals falling on the ground. A fallen branch heavy with flowers, between her and the light; the frame leaves room at the top.\n\nA low red light gathers under the tree and steadies. The wet petals hold a soft glow. The light pools on the red petal. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  }
];
