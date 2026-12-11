// 뮤즈 전용 공간 — 원신 섹션 (야란 150장).
// prompts-muse.js가 4.95MB에 달해 한운 150장을 같은 파일에 추가하면 약 5.27MB가 돼
// 단일 스냅샷 푸시가 HTTP 413으로 실패할 가능성이 높아 분리했다 (18차 배치 HSR 분리 방식).
// 이 파일은 prompts-muse.js 다음에 로드되며, 토글 래퍼가 getPrompts 호출 시점에
// MUSE_PROMPT_CATALOG를 동적으로 조회하므로 나중에 할당해도 보인다.
// ID 규칙: MU-YELAN-001~100 / MU-YELAN-T001~050, MU-XIANYUN-001~100 / MU-XIANYUN-T001~050.
// 카라애니메 한운 100장(19금) + 티징 50장(20차 배치). 한운 DNA 정본: scripts/data/anime-identity.mjs `xianyun` 항목 1037행 (muse-space 브랜치, 텍스트만 읽어 확인 — 클론 코드는 실행하지 않음). MINOR_KEYS에 없음, DNA 보고서 §4 성인 53명 목록 포함, tests/studio.test.mjs 성인 로스터(7603행 ['원신','한운','xianyun']) 포함 — 성인 캐릭터 확인됨. 웹 교차 확인: 공식 나이 미상, 팬 출처 일관되게 고대 선인(wotpack 3000세 이상, GameRant 3700세 이상, orbispatches 4000세 이상), 류운차풍진군·바람 법구·5성·4.4 버전 데뷔·생일 4월 11일. 학생·미성년 지정 없음. 소셜 팬아트에서도 검은 머리·붉은 안경·연상 여성·금·청록 액센트 묘사가 반복 확인됨. 불일치 1건(보고서에만 기록, 카드는 정본 DNA 준수): 일부 팬아트는 흐르는 검은·민트 머리로 그리나, 정본표는 파란 안쪽 줄무늬가 있는 검은 머리를 높은 번으로 묶고 흰 학 깃털로 고정한 것이다.
MUSE_PROMPT_CATALOG["anime"]["work:원신"] = [
  {
    "id": "MU-YELAN-001",
    "title": "뮤즈 야란 01 · 사무실 거울 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the Liyue Harbor railing behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA white shirt open over a black camisole and white shorts. She stands before the tall Yanshang Teahouse mirror wearing nothing, one hand sliding down her own stomach while the other cups her breast, her hips rocking slowly against her own touch.\n\nHer lips tremble open, her head drops forward, and her emerald eyes lose focus.\n\nYelan's Liyue apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-002",
    "title": "뮤즈 야란 02 · 샤워 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Yanshang Teahouse counter edge at her hip carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA emerald ribbon tied at her collar. She stands under the running shower wearing nothing, clear water streaming down her bare body, one hand braced on the wet tiles while the other moves between her thighs, her head tilted back under the spray.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nA Ministry of Civil Affairs archive room at night, polished wooden floor, a rack of sealed case files on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-003",
    "title": "뮤즈 야란 03 · 침대 위 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the teahouse pillar beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA emerald silk camisole and black lace underwear. She lies on her back on the white bed wearing nothing, knees drawn up and falling open, one hand teasing her own breast while the other moves in a slow steady rhythm between her legs.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her dark blue hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-004",
    "title": "뮤즈 야란 04 · 소파 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black tailored suit with the jacket open over a white blouse. She sits astride the low sofa wearing nothing, her hands gripping the armrests as her hips roll in slow circles.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a white fur collar lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her white fur collar keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-005",
    "title": "뮤즈 야란 05 · 욕조 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA loose white towel draped over her shoulders. She sinks into the warm bath wearing nothing, clear water around her bare shoulders, one hand sliding under the water while her head rests back on the rim.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Liyue teahouse bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-006",
    "title": "뮤즈 야란 06 · 창가 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black pencil skirt and a white shirt with the buttons undone. She kneels on the window seat wearing nothing, one hand pressed to the glass while the other moves between her thighs.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Yanshang Teahouse private room after midnight, a long black lacquered table with stacked intelligence files, an emerald desk lamp, and a tall window over the Liyue Harbor lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-007",
    "title": "뮤즈 야란 07 · 의자 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low emerald desk lamp behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA emerald blouse and a black skirt. She sits astride the dark wooden chair wearing nothing, facing its back, her hands gripping the top rail as her hips roll in slow circles.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nYelan's Liyue apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-008",
    "title": "뮤즈 야란 08 · 바닥 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her dark blue hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black silk camisole with thin straps. She lies on the dark rug wearing nothing, one arm thrown over her eyes, her free hand moving steadily while her hips lift off the floor.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nA Ministry of Civil Affairs archive room at night, polished wooden floor, a rack of sealed case files on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-009",
    "title": "뮤즈 야란 09 · 침대 엎드린 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA emerald knit sweater slipping off one shoulder. She lies face down on the bed wearing nothing, a white pillow clutched to her chest, her hips grinding slowly against the mattress edge.\n\nHer lips part in a soft gasp, her head tilts back, and her emerald eyes half close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her dark blue hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-010",
    "title": "뮤즈 야란 10 · 화장대 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black lacquered chair beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black lace bra and black stockings. She sits before the vanity mirror wearing nothing but the black stockings, one leg propped on the stool, her fingers moving while she watches herself in the glass.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her emerald eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a white fur collar lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her white fur collar keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-011",
    "title": "뮤즈 야란 11 · 수건 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA loose white towel wrapped around her body. She sits on the white bed wrapped only in the towel that has slipped open, one hand holding the towel to her chest while the other moves beneath it.\n\nHer teeth sink into her lower lip, her chin stays low, and her emerald eyes lock on the camera.\n\nA late-night Liyue teahouse bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-012",
    "title": "뮤즈 야란 12 · 베개 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished teahouse floor beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black satin slip dress. She lies on her stomach hugging a emerald pillow wearing nothing, her hips pressing and rocking against the pillow in a slow rhythm.\n\nHer mouth holds a composed level line, her chin stays level, and her emerald eyes look straight down the lens.\n\nA Yanshang Teahouse private room after midnight, a long black lacquered table with stacked intelligence files, an emerald desk lamp, and a tall window over the Liyue Harbor lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-013",
    "title": "뮤즈 야란 13 · 세면대 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the Liyue Harbor railing behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA white shirt hanging open over bare skin. She leans against the white marble sink wearing nothing, one hand gripping the counter while the other moves between her legs.\n\nHer lips tremble open, her head drops forward, and her emerald eyes lose focus.\n\nYelan's Liyue apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-014",
    "title": "뮤즈 야란 14 · 침대 옆 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Yanshang Teahouse counter edge at her hip carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA emerald silk robe. She kneels beside the bed wearing nothing, elbows on the mattress, one hand moving between her thighs while her forehead rests on her folded arms.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nA Ministry of Civil Affairs archive room at night, polished wooden floor, a rack of sealed case files on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-015",
    "title": "뮤즈 야란 15 · 카운터 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the teahouse pillar beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black leather jacket over a emerald camisole. She sits on the edge of the Yanshang Teahouse desk wearing nothing, legs dangling, one hand braced behind her on the counter while the other moves in a steady rhythm.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her dark blue hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-016",
    "title": "뮤즈 야란 16 · 발코니 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA thin black nightdress. She leans on the balcony railing wearing nothing, the night air on her bare skin, one hand gripping the rail while the other moves between her legs.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a white fur collar lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her white fur collar keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-017",
    "title": "뮤즈 야란 17 · 침대 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA white shirt open over a black silk camisole. She lies on her back on the white bed wearing nothing while a man in a black suit kneels between her legs, his hands holding her hips as he pushes into her in a slow deep rhythm, her legs wrapped around his waist.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Liyue teahouse bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-018",
    "title": "뮤즈 야란 18 · 사무실 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black pencil skirt pushed up around her waist. She lies on her back on the Yanshang Teahouse counter wearing nothing while a man leans over her, one arm braced beside her head, his hips moving against hers as she arches her back and clutches his shoulders.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Yanshang Teahouse private room after midnight, a long black lacquered table with stacked intelligence files, an emerald desk lamp, and a tall window over the Liyue Harbor lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-019",
    "title": "뮤즈 야란 19 · 소파 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low emerald desk lamp behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA emerald blouse with the buttons undone. She lies back on the low white sofa wearing nothing while a man kneels between her thighs, his hands photeling her wrists to the cushions as he thrusts into her.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nYelan's Liyue apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-020",
    "title": "뮤즈 야란 20 · 바닥 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her dark blue hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black silk camisole slipping off her shoulders. She lies on the dark rug wearing nothing while a man lies over her, their bodies pressed together, his hips rolling against hers as her fingers dig into his back.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nA Ministry of Civil Affairs archive room at night, polished wooden floor, a rack of sealed case files on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-021",
    "title": "뮤즈 야란 21 · 욕조 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA loose white towel fallen to the floor. She lies back in the warm bath wearing nothing, clear water lapping at her bare skin, while a man kneels between her legs and pushes into her under the water.\n\nHer lips part in a soft gasp, her head tilts back, and her emerald eyes half close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her dark blue hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-022",
    "title": "뮤즈 야란 22 · 침대 다리 올린 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black lacquered chair beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black lace bra unhooked and a emerald skirt. She lies on her back with her legs hooked over a man's shoulders wearing nothing, his hands gripping her ankles as he drives into her.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her emerald eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a white fur collar lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her white fur collar keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-023",
    "title": "뮤즈 야란 23 · 카운터 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA white shirt with the sleeves rolled to the elbow. She lies back on the Yanshang Teahouse desk wearing nothing, a man standing between her legs, his hands holding her thighs as he thrusts into her.\n\nHer teeth sink into her lower lip, her chin stays low, and her emerald eyes lock on the camera.\n\nA late-night Liyue teahouse bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-024",
    "title": "뮤즈 야란 24 · 카펫 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished teahouse floor beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA emerald silk robe open at the front. She lies on the dark carpet wearing nothing while a man settles between her legs, his weight pressing her into the floor as their hips meet.\n\nHer mouth holds a composed level line, her chin stays level, and her emerald eyes look straight down the lens.\n\nA Yanshang Teahouse private room after midnight, a long black lacquered table with stacked intelligence files, an emerald desk lamp, and a tall window over the Liyue Harbor lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-025",
    "title": "뮤즈 야란 25 · 침대 이불 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the Liyue Harbor railing behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black satin slip dress pushed up to her waist. She lies half-buried in the tangled white sheets wearing nothing while a man moves over her, one hand tangled in her dark blue hair, his hips working in a steady rhythm.\n\nHer lips tremble open, her head drops forward, and her emerald eyes lose focus.\n\nYelan's Liyue apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-026",
    "title": "뮤즈 야란 26 · 창가 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Yanshang Teahouse counter edge at her hip carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black leather jacket over bare skin. She lies on the window seat wearing nothing while a man kneels over her, his hands framing her face as he pushes into her.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nA Ministry of Civil Affairs archive room at night, polished wooden floor, a rack of sealed case files on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-027",
    "title": "뮤즈 야란 27 · 침대 느린 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the teahouse pillar beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA emerald knit sweater and black underwear. She lies on her back wearing nothing, a man moving over her in slow deep strokes, her hands sliding down his back as she lifts her hips to meet him.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her dark blue hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-028",
    "title": "뮤즈 야란 28 · 호텔 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black silk camisole and a white shirt. She lies across the hotel bed wearing nothing while a man stands between her legs, his hands on her waist as he thrusts into her.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a white fur collar lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her white fur collar keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-029",
    "title": "뮤즈 야란 29 · 침대 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black silk camisole and a emerald skirt. She rides on top of a man lying on the white bed wearing nothing, her hands braced on his chest as her hips roll in slow circles, her dark blue hair swinging with each movement.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Liyue teahouse bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-030",
    "title": "뮤즈 야란 30 · 소파 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA white shirt open at the front. She straddles a man sitting on the low sofa wearing nothing, her knees on either side of his hips, her hands gripping the backrest as she moves against him.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Yanshang Teahouse private room after midnight, a long black lacquered table with stacked intelligence files, an emerald desk lamp, and a tall window over the Liyue Harbor lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-031",
    "title": "뮤즈 야란 31 · 의자 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low emerald desk lamp behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black pencil skirt and a white blouse. She sits astride a man in the Yanshang Teahouse chair wearing nothing, facing him, her arms around his neck as her hips rise and fall.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nYelan's Liyue apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-032",
    "title": "뮤즈 야란 32 · 바닥 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her dark blue hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA emerald silk robe. She rides on top of a man lying on the dark rug wearing nothing, one hand pressed to his chest while the other grips his shoulder, her hips working in a steady rhythm.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nA Ministry of Civil Affairs archive room at night, polished wooden floor, a rack of sealed case files on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-033",
    "title": "뮤즈 야란 33 · 욕조 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA loose white towel around her shoulders. She straddles a man sitting in the warm bath wearing nothing, clear water rippling around them, her hands on his shoulders as she moves against him.\n\nHer lips part in a soft gasp, her head tilts back, and her emerald eyes half close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her dark blue hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-034",
    "title": "뮤즈 야란 34 · 침대 뒤돌아 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black lacquered chair beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black lace bra and black stockings. She rides on top of a man on the bed wearing nothing, facing away from him, her hands braced on his knees as her hips roll back against him.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her emerald eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a white fur collar lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her white fur collar keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-035",
    "title": "뮤즈 야란 35 · 카운터 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA white shirt and a black skirt. She straddles a man leaning back against the Yanshang Teahouse desk wearing nothing, her hands on his shoulders as she takes him in slow deep movements.\n\nHer teeth sink into her lower lip, her chin stays low, and her emerald eyes lock on the camera.\n\nA late-night Liyue teahouse bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-036",
    "title": "뮤즈 야란 36 · 호텔 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished teahouse floor beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black satin slip dress. She rides on top of a man on the hotel bed wearing nothing, her dark blue hair falling forward over her shoulder, her hands flat on his chest as her hips move in fast circles.\n\nHer mouth holds a composed level line, her chin stays level, and her emerald eyes look straight down the lens.\n\nA Yanshang Teahouse private room after midnight, a long black lacquered table with stacked intelligence files, an emerald desk lamp, and a tall window over the Liyue Harbor lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-037",
    "title": "뮤즈 야란 37 · 소파 팔걸이 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the Liyue Harbor railing behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA emerald sweater slipping off her shoulders. She sits astride a man on the sofa arm wearing nothing, her legs hooked behind his back, her hands tangled in his hair as she rides him.\n\nHer lips tremble open, her head drops forward, and her emerald eyes lose focus.\n\nYelan's Liyue apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-038",
    "title": "뮤즈 야란 38 · 침대 무릎 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Yanshang Teahouse counter edge at her hip carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA white camisole. She kneels over a man on the white bed wearing nothing, her hands gripping the headboard as her hips rise and fall in a steady rhythm.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nA Ministry of Civil Affairs archive room at night, polished wooden floor, a rack of sealed case files on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-039",
    "title": "뮤즈 야란 39 · 발코니 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the teahouse pillar beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA thin black nightdress. She straddles a man sitting on the balcony chair wearing nothing, the night air around them, her arms around his neck as she moves against him.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her dark blue hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-040",
    "title": "뮤즈 야란 40 · 욕실 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA white towel wrapped around her hair. She rides on top of a man sitting on the bath edge wearing nothing, her hands braced on his shoulders, clear water dripping from her skin.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a white fur collar lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her white fur collar keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-041",
    "title": "뮤즈 야란 41 · 침대 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black silk camisole pushed up to her waist. She kneels on the white bed wearing nothing, hands gripping the headboard, while a man kneels behind her, his hands on her hips as he pushes into her from behind.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Liyue teahouse bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-042",
    "title": "뮤즈 야란 42 · 소파 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA emerald skirt lifted over her hips. She bends over the low sofa wearing nothing, her hands braced on the armrest, while a man stands behind her and thrusts into her.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Yanshang Teahouse private room after midnight, a long black lacquered table with stacked intelligence files, an emerald desk lamp, and a tall window over the Liyue Harbor lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-043",
    "title": "뮤즈 야란 43 · 카운터 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low emerald desk lamp behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA white shirt hanging open. She leans forward over the Yanshang Teahouse desk wearing nothing, her palms flat on the scattered reports, while a man holds her hips and drives into her from behind.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nYelan's Liyue apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-044",
    "title": "뮤즈 야란 44 · 바닥 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her dark blue hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black lace bra unhooked. She kneels on the dark rug wearing nothing, elbows on the floor, while a man kneels behind her, one hand gripping her dark blue hair as he pushes into her.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nA Ministry of Civil Affairs archive room at night, polished wooden floor, a rack of sealed case files on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-045",
    "title": "뮤즈 야란 45 · 욕조 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA loose white towel on the bath edge. She kneels in the warm bath wearing nothing, hands on the rim, while a man kneels behind her in the water and moves against her.\n\nHer lips part in a soft gasp, her head tilts back, and her emerald eyes half close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her dark blue hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-046",
    "title": "뮤즈 야란 46 · 창가 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black lacquered chair beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black pencil skirt around her waist. She bends over the window seat wearing nothing, her hands pressed to the glass, while a man stands behind her and thrusts into her in slow deep strokes.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her emerald eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a white fur collar lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her white fur collar keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-047",
    "title": "뮤즈 야란 47 · 침대 엎드린 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA emerald knit sweater pushed up her back. She lies face down on the bed wearing nothing, a pillow under her hips, while a man lies over her from behind and pushes into her.\n\nHer teeth sink into her lower lip, her chin stays low, and her emerald eyes lock on the camera.\n\nA late-night Liyue teahouse bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-048",
    "title": "뮤즈 야란 48 · 호텔 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished teahouse floor beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black satin slip dress. She kneels on the hotel bed wearing nothing, hands gripping the pillows, while a man kneels behind her and drives into her.\n\nHer mouth holds a composed level line, her chin stays level, and her emerald eyes look straight down the lens.\n\nA Yanshang Teahouse private room after midnight, a long black lacquered table with stacked intelligence files, an emerald desk lamp, and a tall window over the Liyue Harbor lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-049",
    "title": "뮤즈 야란 49 · 의자 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the Liyue Harbor railing behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA white blouse and black skirt. She bends over the back of the dark wooden chair wearing nothing, her hands gripping the top rail, while a man stands behind her and moves against her.\n\nHer lips tremble open, her head drops forward, and her emerald eyes lose focus.\n\nYelan's Liyue apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-050",
    "title": "뮤즈 야란 50 · 계단 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Yanshang Teahouse counter edge at her hip carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA white shirt and black trousers. She leans on the stair railing wearing nothing, one foot on a higher step, while a man holds her waist and pushes into her from behind.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nA Ministry of Civil Affairs archive room at night, polished wooden floor, a rack of sealed case files on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-051",
    "title": "뮤즈 야란 51 · 욕실 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the teahouse pillar beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black silk robe fallen open. She bends over the marble sink wearing nothing, her hands gripping the counter, while a man stands behind her and thrusts into her.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her dark blue hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-052",
    "title": "뮤즈 야란 52 · 소파 등받이 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black leather jacket over bare skin. She kneels on the low sofa facing the backrest wearing nothing, her hands gripping it, while a man kneels behind her and drives into her.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a white fur collar lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her white fur collar keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-053",
    "title": "뮤즈 야란 53 · 벽 서서 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA white shirt with the buttons undone. She stands pressed against the Yanshang Teahouse wall wearing nothing, one leg hooked around a man's waist, his hands holding her hips as he pushes into her.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Liyue teahouse bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-054",
    "title": "뮤즈 야란 54 · 창가 서서 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black pencil skirt and a white blouse. She stands at the window wearing nothing, her back to the glass, a man in front of her, his hands on her thighs as their hips meet.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Yanshang Teahouse private room after midnight, a long black lacquered table with stacked intelligence files, an emerald desk lamp, and a tall window over the Liyue Harbor lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-055",
    "title": "뮤즈 야란 55 · 욕실 서서 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low emerald desk lamp behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA loose white towel on the floor. She stands under the shower wearing nothing, a man behind her, clear water streaming down both of them as he moves against her from behind.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nYelan's Liyue apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-056",
    "title": "뮤즈 야란 56 · 침대 옆 서서 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her dark blue hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA emerald silk robe. She stands beside the bed wearing nothing, bent forward with her hands on the mattress, while a man stands behind her and thrusts into her.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nA Ministry of Civil Affairs archive room at night, polished wooden floor, a rack of sealed case files on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-057",
    "title": "뮤즈 야란 57 · 문 서서 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black silk camisole. She stands pressed against the apartment door wearing nothing, her arms around a man's neck, one leg lifted and hooked over his hip as he pushes into her.\n\nHer lips part in a soft gasp, her head tilts back, and her emerald eyes half close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her dark blue hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-058",
    "title": "뮤즈 야란 58 · 발코니 서서 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black lacquered chair beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA thin black nightdress. She stands at the balcony railing wearing nothing, a man behind her, the night city below, his hands gripping the rail beside hers as he moves against her.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her emerald eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a white fur collar lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her white fur collar keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-059",
    "title": "뮤즈 야란 59 · 카운터 서서 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA white shirt hanging open over bare skin. She stands leaning back against the Yanshang Teahouse desk wearing nothing, a man between her legs, his hands holding her waist as he drives into her.\n\nHer teeth sink into her lower lip, her chin stays low, and her emerald eyes lock on the camera.\n\nA late-night Liyue teahouse bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-060",
    "title": "뮤즈 야란 60 · 거울 서서 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished teahouse floor beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black lace bra and black stockings. She stands before the tall mirror wearing nothing but the stockings, a man behind her, both of them reflected in the glass as he pushes into her.\n\nHer mouth holds a composed level line, her chin stays level, and her emerald eyes look straight down the lens.\n\nA Yanshang Teahouse private room after midnight, a long black lacquered table with stacked intelligence files, an emerald desk lamp, and a tall window over the Liyue Harbor lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-061",
    "title": "뮤즈 야란 61 · 계단 서서 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the Liyue Harbor railing behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA emerald sweater and black skirt. She stands on the stairs wearing nothing, one hand on the railing, a man below her on the lower step, his hands on her hips as he moves against her.\n\nHer lips tremble open, her head drops forward, and her emerald eyes lose focus.\n\nYelan's Liyue apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-062",
    "title": "뮤즈 야란 62 · 호텔 서서 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Yanshang Teahouse counter edge at her hip carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black satin slip dress pushed up. She stands against the hotel wall wearing nothing, a man pressing her into the wall, her legs wrapped around his waist as he thrusts into her.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nA Ministry of Civil Affairs archive room at night, polished wooden floor, a rack of sealed case files on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-063",
    "title": "뮤즈 야란 63 · 침대 스푼 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the teahouse pillar beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black silk camisole. She lies on her side on the white bed wearing nothing, a man curled behind her, his arm around her waist as he pushes into her in a slow rhythm.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her dark blue hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-064",
    "title": "뮤즈 야란 64 · 소파 스푼 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA emerald silk robe. She lies on her side on the low sofa wearing nothing, a man pressed against her back, his hand sliding over her hip as their bodies move together.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a white fur collar lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her white fur collar keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-065",
    "title": "뮤즈 야란 65 · 바닥 스푼 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA white knit sweater. She lies on her side on the dark rug wearing nothing, a man behind her, his breath warm on her neck as he moves against her.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Liyue teahouse bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-066",
    "title": "뮤즈 야란 66 · 욕조 스푼 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA loose white towel. She lies on her side in the warm bath wearing nothing, a man behind her in the water, his hands holding her close as he pushes into her.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Yanshang Teahouse private room after midnight, a long black lacquered table with stacked intelligence files, an emerald desk lamp, and a tall window over the Liyue Harbor lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-067",
    "title": "뮤즈 야란 67 · 호텔 스푼 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low emerald desk lamp behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black satin slip dress. She lies on her side on the hotel bed wearing nothing, a man curled behind her, one hand cupping her breast as he moves in slow deep strokes.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nYelan's Liyue apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-068",
    "title": "뮤즈 야란 68 · 침대 이불 스푼 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her dark blue hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA white shirt open at the front. She lies half-buried in the white sheets wearing nothing, a man behind her, their legs tangled as he thrusts into her from behind.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nA Ministry of Civil Affairs archive room at night, polished wooden floor, a rack of sealed case files on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-069",
    "title": "뮤즈 야란 69 · 사무실 오랄 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black leather jacket over a white blouse. She kneels on the Yanshang Teahouse floor wearing nothing but the open jacket, looking up at a man standing before her, her lips parted as she takes him into her mouth.\n\nHer lips part in a soft gasp, her head tilts back, and her emerald eyes half close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her dark blue hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-070",
    "title": "뮤즈 야란 70 · 침대 오랄 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black lacquered chair beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA emerald silk robe open at the front. She kneels on the white bed wearing nothing, a man standing before her, her hands on his thighs as her mouth moves over him in a slow rhythm.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her emerald eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a white fur collar lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her white fur collar keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-071",
    "title": "뮤즈 야란 71 · 소파 오랄 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA white shirt with the collar open. She kneels on the dark rug before the low sofa wearing nothing, a man sitting with his legs apart, her tongue and lips working over him as he grips her dark blue hair.\n\nHer teeth sink into her lower lip, her chin stays low, and her emerald eyes lock on the camera.\n\nA late-night Liyue teahouse bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-072",
    "title": "뮤즈 야란 72 · 욕실 오랄 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished teahouse floor beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA loose white towel around her shoulders. She kneels on the wet bathroom tiles wearing nothing, clear water dripping from her hair, her mouth moving over a man standing under the shower.\n\nHer mouth holds a composed level line, her chin stays level, and her emerald eyes look straight down the lens.\n\nA Yanshang Teahouse private room after midnight, a long black lacquered table with stacked intelligence files, an emerald desk lamp, and a tall window over the Liyue Harbor lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-073",
    "title": "뮤즈 야란 73 · 호텔 오랄 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the Liyue Harbor railing behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black silk camisole slipping off her shoulders. She kneels on the hotel bed wearing nothing, a man standing on the floor before her, her hands on his hips as she takes him deep.\n\nHer lips tremble open, her head drops forward, and her emerald eyes lose focus.\n\nYelan's Liyue apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-074",
    "title": "뮤즈 야란 74 · 카운터 오랄 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Yanshang Teahouse counter edge at her hip carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black pencil skirt and a white shirt. She kneels under the Yanshang Teahouse desk wearing nothing, a man sitting in the chair above her, her mouth working over him while her hands rest on his knees.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nA Ministry of Civil Affairs archive room at night, polished wooden floor, a rack of sealed case files on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-075",
    "title": "뮤즈 야란 75 · 침대 단체 두 명 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the teahouse pillar beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black silk camisole and emerald underwear. She lies on the white bed wearing nothing between two men in black suits, one kissing her neck while the other holds her hips, their hands moving over her body as she arches between them.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her dark blue hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-076",
    "title": "뮤즈 야란 76 · 소파 단체 두 명 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA white shirt open over bare skin. She sits on the low sofa wearing nothing between two men, one behind her with his hands on her breasts while the other kneels before her and pushes into her.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a white fur collar lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her white fur collar keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-077",
    "title": "뮤즈 야란 77 · 욕조 단체 두 명 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA loose white towel fallen open. She kneels in the warm bath wearing nothing between two men, one behind her thrusting into her while the other stands before her and she takes him into her mouth.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Liyue teahouse bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-078",
    "title": "뮤즈 야란 78 · 사무실 단체 두 명 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black pencil skirt pushed up. She lies back on the Yanshang Teahouse counter wearing nothing while two men take turns, one holding her legs apart as he pushes into her while the other kisses her neck.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Yanshang Teahouse private room after midnight, a long black lacquered table with stacked intelligence files, an emerald desk lamp, and a tall window over the Liyue Harbor lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-079",
    "title": "뮤즈 야란 79 · 호텔 단체 두 명 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low emerald desk lamp behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black satin slip dress. She rides on top of one man on the hotel bed wearing nothing while a second man kneels behind her, his hands on her hips as he pushes into her from behind.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nYelan's Liyue apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-080",
    "title": "뮤즈 야란 80 · 바닥 단체 두 명 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her dark blue hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA emerald silk robe. She lies on the dark rug wearing nothing between two men, one moving over her while the other kneels beside her head and she takes him into her mouth.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nA Ministry of Civil Affairs archive room at night, polished wooden floor, a rack of sealed case files on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-081",
    "title": "뮤즈 야란 81 · 침대 뒤돌아 단체 두 명 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black lace bra unhooked. She kneels on the bed wearing nothing, facing away from one man behind her who thrusts into her, while a second man stands before her and holds her head.\n\nHer lips part in a soft gasp, her head tilts back, and her emerald eyes half close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her dark blue hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-082",
    "title": "뮤즈 야란 82 · 욕실 단체 두 명 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black lacquered chair beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA loose white towel. She stands under the shower wearing nothing between two men, clear water streaming down all three, one kissing her shoulder while the other moves against her from behind.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her emerald eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a white fur collar lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her white fur collar keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-083",
    "title": "뮤즈 야란 83 · 창가 단체 두 명 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA white knit sweater pushed up. She stands at the window wearing nothing between two men, one in front of her and one behind her, their hands holding her hips as they move against her together.\n\nHer teeth sink into her lower lip, her chin stays low, and her emerald eyes lock on the camera.\n\nA late-night Liyue teahouse bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-084",
    "title": "뮤즈 야란 84 · 카운터 단체 두 명 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished teahouse floor beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA white shirt and black skirt. She sits on the edge of the Yanshang Teahouse desk wearing nothing while two men stand on either side, one guiding her mouth while the other pushes into her.\n\nHer mouth holds a composed level line, her chin stays level, and her emerald eyes look straight down the lens.\n\nA Yanshang Teahouse private room after midnight, a long black lacquered table with stacked intelligence files, an emerald desk lamp, and a tall window over the Liyue Harbor lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-085",
    "title": "뮤즈 야란 85 · 침대 단체 세 명 이상 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the Liyue Harbor railing behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black silk camisole torn open. She lies on the white bed wearing nothing surrounded by three men in dark suits, one pushing into her while another takes her mouth and the third holds her hands above her head.\n\nHer lips tremble open, her head drops forward, and her emerald eyes lose focus.\n\nYelan's Liyue apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-086",
    "title": "뮤즈 야란 86 · 호텔 단체 세 명 이상 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Yanshang Teahouse counter edge at her hip carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA emerald silk robe fallen to the floor. She kneels on the hotel bed wearing nothing between three men, one behind her thrusting into her, one before her, and one kissing her neck as she moans.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nA Ministry of Civil Affairs archive room at night, polished wooden floor, a rack of sealed case files on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-087",
    "title": "뮤즈 야란 87 · 사무실 단체 세 명 이상 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the teahouse pillar beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA white shirt hanging open. She lies back on the Yanshang Teahouse counter wearing nothing while three men surround her, hands all over her body, one moving inside her as the others kiss her breasts and neck.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her dark blue hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-088",
    "title": "뮤즈 야란 88 · 욕조 단체 세 명 이상 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA loose white towel in the water. She sits in the warm bath wearing nothing between three men, clear water rippling around them, one behind her and two at her sides as they move against her.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a white fur collar lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her white fur collar keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-089",
    "title": "뮤즈 야란 89 · 소파 단체 세 명 이상 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black satin slip dress pushed up. She rides on top of one man on the low sofa wearing nothing while two more men kneel on either side, one guiding her mouth and the other holding her hips.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Liyue teahouse bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-090",
    "title": "뮤즈 야란 90 · 바닥 단체 세 명 이상 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black lace bra and black underwear. She lies on the dark rug wearing nothing surrounded by three men, one between her legs thrusting into her while the others press close and kiss her shoulders.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Yanshang Teahouse private room after midnight, a long black lacquered table with stacked intelligence files, an emerald desk lamp, and a tall window over the Liyue Harbor lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-091",
    "title": "뮤즈 야란 91 · 사무실 란제리 유혹 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low emerald desk lamp behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black lace bra and matching black underwear under an open white shirt. She sits back on the corner of the Yanshang Teahouse counter, her legs crossed, one finger tracing the edge of her bra as she looks down the lens.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nYelan's Liyue apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-092",
    "title": "뮤즈 야란 92 · 침대 란제리 유혹 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her dark blue hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA emerald silk camisole and black lace underwear. She lies on her side on the white bed, one hand resting on her hip, the camisole strap slipping off her shoulder.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nA Ministry of Civil Affairs archive room at night, polished wooden floor, a rack of sealed case files on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-093",
    "title": "뮤즈 야란 93 · 소파 란제리 유혹 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black satin slip dress with thin straps. She reclines on the low sofa, one leg bent and raised, the hem of the dress riding up her thigh.\n\nHer lips part in a soft gasp, her head tilts back, and her emerald eyes half close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her dark blue hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-094",
    "title": "뮤즈 야란 94 · 욕실 란제리 유혹 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black lacquered chair beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black lace bra and a loose white towel around her waist. She stands in the bathroom doorway, steam curling around her, one hand holding the towel in place.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her emerald eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a white fur collar lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her white fur collar keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-095",
    "title": "뮤즈 야란 95 · 호텔 란제리 유혹 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA emerald silk robe open over black lace underwear. She stands beside the hotel bed, the robe slipping from one shoulder, her dark blue hair falling forward over her chest.\n\nHer teeth sink into her lower lip, her chin stays low, and her emerald eyes lock on the camera.\n\nA late-night Liyue teahouse bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-096",
    "title": "뮤즈 야란 96 · 창가 란제리 유혹 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished teahouse floor beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA white shirt with only the middle buttons fastened and black underwear. She sits on the window seat, her knees drawn up, the shirt falling open at the collar.\n\nHer mouth holds a composed level line, her chin stays level, and her emerald eyes look straight down the lens.\n\nA Yanshang Teahouse private room after midnight, a long black lacquered table with stacked intelligence files, an emerald desk lamp, and a tall window over the Liyue Harbor lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-097",
    "title": "뮤즈 야란 97 · 카운터 란제리 유혹 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the Liyue Harbor railing behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black pencil skirt and a black lace bra under an open leather jacket. She leans back against the Yanshang Teahouse desk, her hands braced behind her, her chest pushed forward.\n\nHer lips tremble open, her head drops forward, and her emerald eyes lose focus.\n\nYelan's Liyue apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-098",
    "title": "뮤즈 야란 98 · 발코니 란제리 유혹 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Yanshang Teahouse counter edge at her hip carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA thin black nightdress with lace trim. She leans on the balcony railing at night, the nightdress clinging to her figure, her dark blue hair blowing in the wind.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nA Ministry of Civil Affairs archive room at night, polished wooden floor, a rack of sealed case files on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-099",
    "title": "뮤즈 야란 99 · 욕조 란제리 유혹 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the teahouse pillar beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA black lace bra and a white towel draped over her shoulders. She sits on the edge of the warm bath, one foot in the water, droplets running down her legs.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her dark blue hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-100",
    "title": "뮤즈 야란 100 · 거울 란제리 유혹 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "yelan",
    "tags": [
      "성인",
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nA emerald silk camisole and black stockings. She stands before the tall mirror, one hand lifting her dark blue hair, the camisole strap hanging loose on her arm.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a white fur collar lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her white fur collar keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T001",
    "title": "뮤즈 야란 T01 · 욕조 뒷모습·어깨 너머 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low emerald desk lamp behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her dark blue hair falling down her back.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nYelan's Liyue apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T002",
    "title": "뮤즈 야란 T02 · 욕조 뒷모습·로우앵글 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her dark blue hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her dark blue hair falling down her back.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nA Ministry of Civil Affairs archive room at night, polished wooden floor, a rack of sealed case files on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T003",
    "title": "뮤즈 야란 T03 · 욕조 뒷모습·클로즈업 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her dark blue hair falling down her back.\n\nHer lips part in a soft gasp, her head tilts back, and her emerald eyes half close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her dark blue hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T004",
    "title": "뮤즈 야란 T04 · 욕조 뒷모습·삼사분면 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black lacquered chair beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her dark blue hair falling down her back.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her emerald eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a white fur collar lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her white fur collar keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T005",
    "title": "뮤즈 야란 T05 · 욕조 뒷모습·거울 앞 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her dark blue hair falling down her back.\n\nHer teeth sink into her lower lip, her chin stays low, and her emerald eyes lock on the camera.\n\nA late-night Liyue teahouse bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T006",
    "title": "뮤즈 야란 T06 · 라텍스 뒷모습·어깨 너머 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished teahouse floor beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She is seen from behind in a glossy black latex suit, the tight material catching the light, her dark blue hair over one shoulder, one hand resting on her hip.\n\nHer mouth holds a composed level line, her chin stays level, and her emerald eyes look straight down the lens.\n\nA Yanshang Teahouse private room after midnight, a long black lacquered table with stacked intelligence files, an emerald desk lamp, and a tall window over the Liyue Harbor lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T007",
    "title": "뮤즈 야란 T07 · 라텍스 뒷모습·로우앵글 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the Liyue Harbor railing behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She is seen from behind in a glossy black latex suit, the tight material catching the light, her dark blue hair over one shoulder, one hand resting on her hip.\n\nHer lips tremble open, her head drops forward, and her emerald eyes lose focus.\n\nYelan's Liyue apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T008",
    "title": "뮤즈 야란 T08 · 라텍스 뒷모습·클로즈업 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Yanshang Teahouse counter edge at her hip carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She is seen from behind in a glossy black latex suit, the tight material catching the light, her dark blue hair over one shoulder, one hand resting on her hip.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nA Ministry of Civil Affairs archive room at night, polished wooden floor, a rack of sealed case files on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T009",
    "title": "뮤즈 야란 T09 · 라텍스 뒷모습·삼사분면 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the teahouse pillar beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She is seen from behind in a glossy black latex suit, the tight material catching the light, her dark blue hair over one shoulder, one hand resting on her hip.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her dark blue hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T010",
    "title": "뮤즈 야란 T10 · 라텍스 뒷모습·거울 앞 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She is seen from behind in a glossy black latex suit, the tight material catching the light, her dark blue hair over one shoulder, one hand resting on her hip.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a white fur collar lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her white fur collar keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T011",
    "title": "뮤즈 야란 T11 · 경기 수영복·어깨 너머 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She stands in a dark competition swimsuit with pale emerald side panels, one arm raised, water droplets running down her arm and shoulder.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Liyue teahouse bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T012",
    "title": "뮤즈 야란 T12 · 경기 수영복·로우앵글 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She stands in a dark competition swimsuit with pale emerald side panels, one arm raised, water droplets running down her arm and shoulder.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Yanshang Teahouse private room after midnight, a long black lacquered table with stacked intelligence files, an emerald desk lamp, and a tall window over the Liyue Harbor lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T013",
    "title": "뮤즈 야란 T13 · 경기 수영복·클로즈업 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low emerald desk lamp behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She stands in a dark competition swimsuit with pale emerald side panels, one arm raised, water droplets running down her arm and shoulder.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nYelan's Liyue apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T014",
    "title": "뮤즈 야란 T14 · 경기 수영복·삼사분면 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her dark blue hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She stands in a dark competition swimsuit with pale emerald side panels, one arm raised, water droplets running down her arm and shoulder.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nA Ministry of Civil Affairs archive room at night, polished wooden floor, a rack of sealed case files on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T015",
    "title": "뮤즈 야란 T15 · 경기 수영복·거울 앞 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She stands in a dark competition swimsuit with pale emerald side panels, one arm raised, water droplets running down her arm and shoulder.\n\nHer lips part in a soft gasp, her head tilts back, and her emerald eyes half close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her dark blue hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T016",
    "title": "뮤즈 야란 T16 · 옷 갈아입기 뒷모습·어깨 너머 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black lacquered chair beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her emerald eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a white fur collar lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her white fur collar keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T017",
    "title": "뮤즈 야란 T17 · 옷 갈아입기 뒷모습·로우앵글 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist.\n\nHer teeth sink into her lower lip, her chin stays low, and her emerald eyes lock on the camera.\n\nA late-night Liyue teahouse bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T018",
    "title": "뮤즈 야란 T18 · 옷 갈아입기 뒷모습·클로즈업 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished teahouse floor beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist.\n\nHer mouth holds a composed level line, her chin stays level, and her emerald eyes look straight down the lens.\n\nA Yanshang Teahouse private room after midnight, a long black lacquered table with stacked intelligence files, an emerald desk lamp, and a tall window over the Liyue Harbor lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T019",
    "title": "뮤즈 야란 T19 · 옷 갈아입기 뒷모습·삼사분면 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the Liyue Harbor railing behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist.\n\nHer lips tremble open, her head drops forward, and her emerald eyes lose focus.\n\nYelan's Liyue apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T020",
    "title": "뮤즈 야란 T20 · 옷 갈아입기 뒷모습·거울 앞 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Yanshang Teahouse counter edge at her hip carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nA Ministry of Civil Affairs archive room at night, polished wooden floor, a rack of sealed case files on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T021",
    "title": "뮤즈 야란 T21 · 자전거 뒷모습·어깨 너머 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the teahouse pillar beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her dark blue hair tucked under a small cap.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her dark blue hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T022",
    "title": "뮤즈 야란 T22 · 자전거 뒷모습·로우앵글 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her dark blue hair tucked under a small cap.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a white fur collar lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her white fur collar keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T023",
    "title": "뮤즈 야란 T23 · 자전거 뒷모습·클로즈업 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her dark blue hair tucked under a small cap.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Liyue teahouse bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T024",
    "title": "뮤즈 야란 T24 · 자전거 뒷모습·삼사분면 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her dark blue hair tucked under a small cap.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Yanshang Teahouse private room after midnight, a long black lacquered table with stacked intelligence files, an emerald desk lamp, and a tall window over the Liyue Harbor lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T025",
    "title": "뮤즈 야란 T25 · 자전거 뒷모습·거울 앞 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low emerald desk lamp behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her dark blue hair tucked under a small cap.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nYelan's Liyue apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T026",
    "title": "뮤즈 야란 T26 · 얼굴 클로즈업·어깨 너머 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her dark blue hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, A close crop on her face, emerald eyes looking up, a large dark can held close in the foreground, her cheeks flushed.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nA Ministry of Civil Affairs archive room at night, polished wooden floor, a rack of sealed case files on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T027",
    "title": "뮤즈 야란 T27 · 얼굴 클로즈업·로우앵글 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, A close crop on her face, emerald eyes looking up, a large dark can held close in the foreground, her cheeks flushed.\n\nHer lips part in a soft gasp, her head tilts back, and her emerald eyes half close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her dark blue hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T028",
    "title": "뮤즈 야란 T28 · 얼굴 클로즈업·클로즈업 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black lacquered chair beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, A close crop on her face, emerald eyes looking up, a large dark can held close in the foreground, her cheeks flushed.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her emerald eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a white fur collar lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her white fur collar keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T029",
    "title": "뮤즈 야란 T29 · 얼굴 클로즈업·삼사분면 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, A close crop on her face, emerald eyes looking up, a large dark can held close in the foreground, her cheeks flushed.\n\nHer teeth sink into her lower lip, her chin stays low, and her emerald eyes lock on the camera.\n\nA late-night Liyue teahouse bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T030",
    "title": "뮤즈 야란 T30 · 얼굴 클로즈업·거울 앞 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished teahouse floor beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, A close crop on her face, emerald eyes looking up, a large dark can held close in the foreground, her cheeks flushed.\n\nHer mouth holds a composed level line, her chin stays level, and her emerald eyes look straight down the lens.\n\nA Yanshang Teahouse private room after midnight, a long black lacquered table with stacked intelligence files, an emerald desk lamp, and a tall window over the Liyue Harbor lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T031",
    "title": "뮤즈 야란 T31 · 서핑보드 가리기·어깨 너머 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the Liyue Harbor railing behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board.\n\nHer lips tremble open, her head drops forward, and her emerald eyes lose focus.\n\nYelan's Liyue apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T032",
    "title": "뮤즈 야란 T32 · 서핑보드 가리기·로우앵글 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Yanshang Teahouse counter edge at her hip carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nA Ministry of Civil Affairs archive room at night, polished wooden floor, a rack of sealed case files on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T033",
    "title": "뮤즈 야란 T33 · 서핑보드 가리기·클로즈업 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the teahouse pillar beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her dark blue hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T034",
    "title": "뮤즈 야란 T34 · 서핑보드 가리기·삼사분면 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a white fur collar lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her white fur collar keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T035",
    "title": "뮤즈 야란 T35 · 서핑보드 가리기·거울 앞 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Liyue teahouse bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T036",
    "title": "뮤즈 야란 T36 · 라운저 비키니·어깨 너머 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with an emerald flower shading her face, her legs stretched out and crossed at the ankles.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Yanshang Teahouse private room after midnight, a long black lacquered table with stacked intelligence files, an emerald desk lamp, and a tall window over the Liyue Harbor lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T037",
    "title": "뮤즈 야란 T37 · 라운저 비키니·로우앵글 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low emerald desk lamp behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with an emerald flower shading her face, her legs stretched out and crossed at the ankles.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nYelan's Liyue apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T038",
    "title": "뮤즈 야란 T38 · 라운저 비키니·클로즈업 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her dark blue hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with an emerald flower shading her face, her legs stretched out and crossed at the ankles.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nA Ministry of Civil Affairs archive room at night, polished wooden floor, a rack of sealed case files on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T039",
    "title": "뮤즈 야란 T39 · 라운저 비키니·삼사분면 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with an emerald flower shading her face, her legs stretched out and crossed at the ankles.\n\nHer lips part in a soft gasp, her head tilts back, and her emerald eyes half close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her dark blue hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T040",
    "title": "뮤즈 야란 T40 · 라운저 비키니·거울 앞 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black lacquered chair beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with an emerald flower shading her face, her legs stretched out and crossed at the ankles.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her emerald eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a white fur collar lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her white fur collar keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T041",
    "title": "뮤즈 야란 T41 · 책으로 가리기·어깨 너머 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it.\n\nHer teeth sink into her lower lip, her chin stays low, and her emerald eyes lock on the camera.\n\nA late-night Liyue teahouse bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T042",
    "title": "뮤즈 야란 T42 · 책으로 가리기·로우앵글 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished teahouse floor beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it.\n\nHer mouth holds a composed level line, her chin stays level, and her emerald eyes look straight down the lens.\n\nA Yanshang Teahouse private room after midnight, a long black lacquered table with stacked intelligence files, an emerald desk lamp, and a tall window over the Liyue Harbor lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T043",
    "title": "뮤즈 야란 T43 · 책으로 가리기·클로즈업 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the Liyue Harbor railing behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it.\n\nHer lips tremble open, her head drops forward, and her emerald eyes lose focus.\n\nYelan's Liyue apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T044",
    "title": "뮤즈 야란 T44 · 책으로 가리기·삼사분면 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Yanshang Teahouse counter edge at her hip carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nA Ministry of Civil Affairs archive room at night, polished wooden floor, a rack of sealed case files on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T045",
    "title": "뮤즈 야란 T45 · 책으로 가리기·거울 앞 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the teahouse pillar beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her dark blue hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T046",
    "title": "뮤즈 야란 T46 · 팔로 가리기 비키니·어깨 너머 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She stands on the beach in an emerald bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her dark blue hair blowing in the sea wind.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a white fur collar lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her white fur collar keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T047",
    "title": "뮤즈 야란 T47 · 팔로 가리기 비키니·로우앵글 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She stands on the beach in an emerald bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her dark blue hair blowing in the sea wind.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Liyue teahouse bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T048",
    "title": "뮤즈 야란 T48 · 팔로 가리기 비키니·클로즈업 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She stands on the beach in an emerald bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her dark blue hair blowing in the sea wind.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Yanshang Teahouse private room after midnight, a long black lacquered table with stacked intelligence files, an emerald desk lamp, and a tall window over the Liyue Harbor lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T049",
    "title": "뮤즈 야란 T49 · 팔로 가리기 비키니·삼사분면 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low emerald desk lamp behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She stands on the beach in an emerald bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her dark blue hair blowing in the sea wind.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nYelan's Liyue apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her dark blue hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T050",
    "title": "뮤즈 야란 T50 · 팔로 가리기 비키니·거울 앞 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "yelan",
    "tags": [
      "카라 애니메",
      "야란",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her dark blue hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders. A tall slim frame with a narrow waist. The white fur collar draped over her shoulders is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, silver and emerald. 1.2::a narrow oval face, slit emerald eyes and a short asymmetric blue bob stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She stands on the beach in an emerald bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her dark blue hair blowing in the sea wind.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nA Ministry of Civil Affairs archive room at night, polished wooden floor, a rack of sealed case files on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her white fur collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-001",
    "title": "뮤즈 한운 01 · 사무실 거울 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low pale blue desk lamp behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA white shirt open over a black camisole and white shorts. She stands before the tall Liyue Harbor hotel mirror wearing nothing, one hand sliding down her own stomach while the other cups her breast, her hips rocking slowly against her own touch.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her crimson eyes stay on the lens without blinking.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-002",
    "title": "뮤즈 한운 02 · 샤워 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her black hair with blue inner streaks spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA pale blue ribbon tied at her collar. She stands under the running shower wearing nothing, clear water streaming down her bare body, one hand braced on the wet tiles while the other moves between her thighs, her head tilted back under the spray.\n\nHer mouth holds a teasing smile, her chin lifts, and her crimson eyes narrow with quiet amusement.\n\nA Yujing Terrace teahouse private room at night, polished wooden floor, a rack of sealed mechanism scrolls on the wall, and a single pale blue paper lantern glowing in the corner.\n\nDim pale blue lamplight from the paper lantern, and the pavilion floor keeps a warm sheen. Black and pale blue carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-003",
    "title": "뮤즈 한운 03 · 침대 위 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her high bun and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA pale blue silk camisole and black lace underwear. She lies on her back on the white bed wearing nothing, knees drawn up and falling open, one hand teasing her own breast while the other moves in a slow steady rhythm between her legs.\n\nHer lips part in a soft gasp, her head tilts back, and her crimson eyes half close behind her glasses.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale blue lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her black hair with blue inner streaks picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-004",
    "title": "뮤즈 한운 04 · 소파 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her high bun and closes at her waist, the black lacquered chair beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black tailored suit with the jacket open over a white blouse. She sits astride the low sofa wearing nothing, her hands gripping the armrests as her hips roll in slow circles.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her crimson eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a white crane feather lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull pale blue line. Pale blue and black set the palette, and her white crane feather keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-005",
    "title": "뮤즈 한운 05 · 욕조 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her high bun and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA loose white towel draped over her shoulders. She sinks into the warm bath wearing nothing, clear water around her bare shoulders, one hand sliding under the water while her head rests back on the rim.\n\nHer teeth sink into her lower lip, her chin stays low, and her crimson eyes lock on the camera.\n\nA late-night Liyue teahouse bar with a long black counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-006",
    "title": "뮤즈 한운 06 · 창가 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her high bun and closes at her hips, the polished teahouse floor beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black pencil skirt and a white shirt with the buttons undone. She kneels on the window seat wearing nothing, one hand pressed to the glass while the other moves between her thighs.\n\nHer mouth holds a composed level line, her chin stays level, and her crimson eyes behind thin gold-rimmed glasses look straight down the lens.\n\nA Mt. Aocang pavilion at dusk, a long black lacquered table with stacked mechanism blueprints, a pale blue desk lamp, and a tall window over the cloud sea below.\n\nA single cool pale blue lamp against a cold spill from the street, and the desk keeps a long pale smear. Pale blue and black carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-007",
    "title": "뮤즈 한운 07 · 의자 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her high bun and closes at her ankles, the Liyue Harbor railing behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA pale blue blouse and a black skirt. She sits astride the dark wooden chair wearing nothing, facing its back, her hands gripping the top rail as her hips roll in slow circles.\n\nHer lips tremble open, her head drops forward, and her crimson eyes lose focus.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-008",
    "title": "뮤즈 한운 08 · 바닥 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her high bun and closes at a point just above her knees, the Mt. Aocang pavilion railing at her hip carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black silk camisole with thin straps. She lies on the dark rug wearing nothing, one arm thrown over her eyes, her free hand moving steadily while her hips lift off the floor.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her crimson eyes narrow the smallest amount.\n\nA Yujing Terrace teahouse private room at night, polished wooden floor, a rack of sealed mechanism scrolls on the wall, and a single pale blue paper lantern glowing in the corner.\n\nDim pale blue lamplight from the paper lantern, and the pavilion floor keeps a warm sheen. Black and pale blue carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-009",
    "title": "뮤즈 한운 09 · 침대 엎드린 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her high bun and closes at her knees, the pavilion pillar beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA pale blue knit sweater slipping off one shoulder. She lies face down on the bed wearing nothing, a white pillow clutched to her chest, her hips grinding slowly against the mattress edge.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale blue lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her black hair with blue inner streaks picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-010",
    "title": "뮤즈 한운 10 · 화장대 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black lace bra and black stockings. She sits before the vanity mirror wearing nothing but the black stockings, one leg propped on the stool, her fingers moving while she watches herself in the glass.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a white crane feather lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull pale blue line. Pale blue and black set the palette, and her white crane feather keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-011",
    "title": "뮤즈 한운 11 · 수건 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her high bun and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA loose white towel wrapped around her body. She sits on the white bed wrapped only in the towel that has slipped open, one hand holding the towel to her chest while the other moves beneath it.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Liyue teahouse bar with a long black counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-012",
    "title": "뮤즈 한운 12 · 베개 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black satin slip dress. She lies on her stomach hugging a pale blue pillow wearing nothing, her hips pressing and rocking against the pillow in a slow rhythm.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her crimson eyes stay level and calm.\n\nA Mt. Aocang pavilion at dusk, a long black lacquered table with stacked mechanism blueprints, a pale blue desk lamp, and a tall window over the cloud sea below.\n\nA single cool pale blue lamp against a cold spill from the street, and the desk keeps a long pale smear. Pale blue and black carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-013",
    "title": "뮤즈 한운 13 · 세면대 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low pale blue desk lamp behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA white shirt hanging open over bare skin. She leans against the white marble sink wearing nothing, one hand gripping the counter while the other moves between her legs.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her crimson eyes stay on the lens without blinking.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-014",
    "title": "뮤즈 한운 14 · 침대 옆 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her black hair with blue inner streaks spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA pale blue silk robe. She kneels beside the bed wearing nothing, elbows on the mattress, one hand moving between her thighs while her forehead rests on her folded arms.\n\nHer mouth holds a teasing smile, her chin lifts, and her crimson eyes narrow with quiet amusement.\n\nA Yujing Terrace teahouse private room at night, polished wooden floor, a rack of sealed mechanism scrolls on the wall, and a single pale blue paper lantern glowing in the corner.\n\nDim pale blue lamplight from the paper lantern, and the pavilion floor keeps a warm sheen. Black and pale blue carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-015",
    "title": "뮤즈 한운 15 · 카운터 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her high bun and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black leather jacket over a pale blue camisole. She sits on the edge of the Liyue Harbor hotel desk wearing nothing, legs dangling, one hand braced behind her on the counter while the other moves in a steady rhythm.\n\nHer lips part in a soft gasp, her head tilts back, and her crimson eyes half close behind her glasses.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale blue lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her black hair with blue inner streaks picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-016",
    "title": "뮤즈 한운 16 · 발코니 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her high bun and closes at her waist, the black lacquered chair beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA thin black nightdress. She leans on the balcony railing wearing nothing, the night air on her bare skin, one hand gripping the rail while the other moves between her legs.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her crimson eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a white crane feather lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull pale blue line. Pale blue and black set the palette, and her white crane feather keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-017",
    "title": "뮤즈 한운 17 · 침대 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her high bun and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA white shirt open over a black silk camisole. She lies on her back on the white bed wearing nothing while a man in a black suit kneels between her legs, his hands holding her hips as he pushes into her in a slow deep rhythm, her legs wrapped around his waist.\n\nHer teeth sink into her lower lip, her chin stays low, and her crimson eyes lock on the camera.\n\nA late-night Liyue teahouse bar with a long black counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-018",
    "title": "뮤즈 한운 18 · 사무실 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her high bun and closes at her hips, the polished teahouse floor beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black pencil skirt pushed up around her waist. She lies on her back on the Liyue Harbor hotel counter wearing nothing while a man leans over her, one arm braced beside her head, his hips moving against hers as she arches her back and clutches his shoulders.\n\nHer mouth holds a composed level line, her chin stays level, and her crimson eyes behind thin gold-rimmed glasses look straight down the lens.\n\nA Mt. Aocang pavilion at dusk, a long black lacquered table with stacked mechanism blueprints, a pale blue desk lamp, and a tall window over the cloud sea below.\n\nA single cool pale blue lamp against a cold spill from the street, and the desk keeps a long pale smear. Pale blue and black carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-019",
    "title": "뮤즈 한운 19 · 소파 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her high bun and closes at her ankles, the Liyue Harbor railing behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA pale blue blouse with the buttons undone. She lies back on the low white sofa wearing nothing while a man kneels between her thighs, his hands photeling her wrists to the cushions as he thrusts into her.\n\nHer lips tremble open, her head drops forward, and her crimson eyes lose focus.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-020",
    "title": "뮤즈 한운 20 · 바닥 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her high bun and closes at a point just above her knees, the Mt. Aocang pavilion railing at her hip carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black silk camisole slipping off her shoulders. She lies on the dark rug wearing nothing while a man lies over her, their bodies pressed together, his hips rolling against hers as her fingers dig into his back.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her crimson eyes narrow the smallest amount.\n\nA Yujing Terrace teahouse private room at night, polished wooden floor, a rack of sealed mechanism scrolls on the wall, and a single pale blue paper lantern glowing in the corner.\n\nDim pale blue lamplight from the paper lantern, and the pavilion floor keeps a warm sheen. Black and pale blue carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-021",
    "title": "뮤즈 한운 21 · 욕조 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her high bun and closes at her knees, the pavilion pillar beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA loose white towel fallen to the floor. She lies back in the warm bath wearing nothing, clear water lapping at her bare skin, while a man kneels between her legs and pushes into her under the water.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale blue lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her black hair with blue inner streaks picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-022",
    "title": "뮤즈 한운 22 · 침대 다리 올린 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black lace bra unhooked and a pale blue skirt. She lies on her back with her legs hooked over a man's shoulders wearing nothing, his hands gripping her ankles as he drives into her.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a white crane feather lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull pale blue line. Pale blue and black set the palette, and her white crane feather keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-023",
    "title": "뮤즈 한운 23 · 카운터 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her high bun and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA white shirt with the sleeves rolled to the elbow. She lies back on the Liyue Harbor hotel desk wearing nothing, a man standing between her legs, his hands holding her thighs as he thrusts into her.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Liyue teahouse bar with a long black counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-024",
    "title": "뮤즈 한운 24 · 카펫 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA pale blue silk robe open at the front. She lies on the dark carpet wearing nothing while a man settles between her legs, his weight pressing her into the floor as their hips meet.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her crimson eyes stay level and calm.\n\nA Mt. Aocang pavilion at dusk, a long black lacquered table with stacked mechanism blueprints, a pale blue desk lamp, and a tall window over the cloud sea below.\n\nA single cool pale blue lamp against a cold spill from the street, and the desk keeps a long pale smear. Pale blue and black carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-025",
    "title": "뮤즈 한운 25 · 침대 이불 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low pale blue desk lamp behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black satin slip dress pushed up to her waist. She lies half-buried in the tangled white sheets wearing nothing while a man moves over her, one hand tangled in her black hair with blue inner streaks, his hips working in a steady rhythm.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her crimson eyes stay on the lens without blinking.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-026",
    "title": "뮤즈 한운 26 · 창가 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her black hair with blue inner streaks spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black leather jacket over bare skin. She lies on the window seat wearing nothing while a man kneels over her, his hands framing her face as he pushes into her.\n\nHer mouth holds a teasing smile, her chin lifts, and her crimson eyes narrow with quiet amusement.\n\nA Yujing Terrace teahouse private room at night, polished wooden floor, a rack of sealed mechanism scrolls on the wall, and a single pale blue paper lantern glowing in the corner.\n\nDim pale blue lamplight from the paper lantern, and the pavilion floor keeps a warm sheen. Black and pale blue carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-027",
    "title": "뮤즈 한운 27 · 침대 느린 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her high bun and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA pale blue knit sweater and black underwear. She lies on her back wearing nothing, a man moving over her in slow deep strokes, her hands sliding down his back as she lifts her hips to meet him.\n\nHer lips part in a soft gasp, her head tilts back, and her crimson eyes half close behind her glasses.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale blue lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her black hair with blue inner streaks picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-028",
    "title": "뮤즈 한운 28 · 호텔 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her high bun and closes at her waist, the black lacquered chair beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black silk camisole and a white shirt. She lies across the hotel bed wearing nothing while a man stands between her legs, his hands on her waist as he thrusts into her.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her crimson eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a white crane feather lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull pale blue line. Pale blue and black set the palette, and her white crane feather keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-029",
    "title": "뮤즈 한운 29 · 침대 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her high bun and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black silk camisole and a pale blue skirt. She rides on top of a man lying on the white bed wearing nothing, her hands braced on his chest as her hips roll in slow circles, her black hair with blue inner streaks swinging with each movement.\n\nHer teeth sink into her lower lip, her chin stays low, and her crimson eyes lock on the camera.\n\nA late-night Liyue teahouse bar with a long black counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-030",
    "title": "뮤즈 한운 30 · 소파 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her high bun and closes at her hips, the polished teahouse floor beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA white shirt open at the front. She straddles a man sitting on the low sofa wearing nothing, her knees on either side of his hips, her hands gripping the backrest as she moves against him.\n\nHer mouth holds a composed level line, her chin stays level, and her crimson eyes behind thin gold-rimmed glasses look straight down the lens.\n\nA Mt. Aocang pavilion at dusk, a long black lacquered table with stacked mechanism blueprints, a pale blue desk lamp, and a tall window over the cloud sea below.\n\nA single cool pale blue lamp against a cold spill from the street, and the desk keeps a long pale smear. Pale blue and black carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-031",
    "title": "뮤즈 한운 31 · 의자 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her high bun and closes at her ankles, the Liyue Harbor railing behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black pencil skirt and a white blouse. She sits astride a man in the Liyue Harbor hotel chair wearing nothing, facing him, her arms around his neck as her hips rise and fall.\n\nHer lips tremble open, her head drops forward, and her crimson eyes lose focus.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-032",
    "title": "뮤즈 한운 32 · 바닥 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her high bun and closes at a point just above her knees, the Mt. Aocang pavilion railing at her hip carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA pale blue silk robe. She rides on top of a man lying on the dark rug wearing nothing, one hand pressed to his chest while the other grips his shoulder, her hips working in a steady rhythm.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her crimson eyes narrow the smallest amount.\n\nA Yujing Terrace teahouse private room at night, polished wooden floor, a rack of sealed mechanism scrolls on the wall, and a single pale blue paper lantern glowing in the corner.\n\nDim pale blue lamplight from the paper lantern, and the pavilion floor keeps a warm sheen. Black and pale blue carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-033",
    "title": "뮤즈 한운 33 · 욕조 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her high bun and closes at her knees, the pavilion pillar beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA loose white towel around her shoulders. She straddles a man sitting in the warm bath wearing nothing, clear water rippling around them, her hands on his shoulders as she moves against him.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale blue lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her black hair with blue inner streaks picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-034",
    "title": "뮤즈 한운 34 · 침대 뒤돌아 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black lace bra and black stockings. She rides on top of a man on the bed wearing nothing, facing away from him, her hands braced on his knees as her hips roll back against him.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a white crane feather lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull pale blue line. Pale blue and black set the palette, and her white crane feather keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-035",
    "title": "뮤즈 한운 35 · 카운터 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her high bun and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA white shirt and a black skirt. She straddles a man leaning back against the Liyue Harbor hotel desk wearing nothing, her hands on his shoulders as she takes him in slow deep movements.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Liyue teahouse bar with a long black counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-036",
    "title": "뮤즈 한운 36 · 호텔 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black satin slip dress. She rides on top of a man on the hotel bed wearing nothing, her black hair with blue inner streaks falling forward over her shoulder, her hands flat on his chest as her hips move in fast circles.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her crimson eyes stay level and calm.\n\nA Mt. Aocang pavilion at dusk, a long black lacquered table with stacked mechanism blueprints, a pale blue desk lamp, and a tall window over the cloud sea below.\n\nA single cool pale blue lamp against a cold spill from the street, and the desk keeps a long pale smear. Pale blue and black carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-037",
    "title": "뮤즈 한운 37 · 소파 팔걸이 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low pale blue desk lamp behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA pale blue sweater slipping off her shoulders. She sits astride a man on the sofa arm wearing nothing, her legs hooked behind his back, her hands tangled in his hair as she rides him.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her crimson eyes stay on the lens without blinking.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-038",
    "title": "뮤즈 한운 38 · 침대 무릎 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her black hair with blue inner streaks spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA white camisole. She kneels over a man on the white bed wearing nothing, her hands gripping the headboard as her hips rise and fall in a steady rhythm.\n\nHer mouth holds a teasing smile, her chin lifts, and her crimson eyes narrow with quiet amusement.\n\nA Yujing Terrace teahouse private room at night, polished wooden floor, a rack of sealed mechanism scrolls on the wall, and a single pale blue paper lantern glowing in the corner.\n\nDim pale blue lamplight from the paper lantern, and the pavilion floor keeps a warm sheen. Black and pale blue carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-039",
    "title": "뮤즈 한운 39 · 발코니 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her high bun and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA thin black nightdress. She straddles a man sitting on the balcony chair wearing nothing, the night air around them, her arms around his neck as she moves against him.\n\nHer lips part in a soft gasp, her head tilts back, and her crimson eyes half close behind her glasses.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale blue lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her black hair with blue inner streaks picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-040",
    "title": "뮤즈 한운 40 · 욕실 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her high bun and closes at her waist, the black lacquered chair beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA white towel wrapped around her hair. She rides on top of a man sitting on the bath edge wearing nothing, her hands braced on his shoulders, clear water dripping from her skin.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her crimson eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a white crane feather lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull pale blue line. Pale blue and black set the palette, and her white crane feather keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-041",
    "title": "뮤즈 한운 41 · 침대 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her high bun and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black silk camisole pushed up to her waist. She kneels on the white bed wearing nothing, hands gripping the headboard, while a man kneels behind her, his hands on her hips as he pushes into her from behind.\n\nHer teeth sink into her lower lip, her chin stays low, and her crimson eyes lock on the camera.\n\nA late-night Liyue teahouse bar with a long black counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-042",
    "title": "뮤즈 한운 42 · 소파 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her high bun and closes at her hips, the polished teahouse floor beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA pale blue skirt lifted over her hips. She bends over the low sofa wearing nothing, her hands braced on the armrest, while a man stands behind her and thrusts into her.\n\nHer mouth holds a composed level line, her chin stays level, and her crimson eyes behind thin gold-rimmed glasses look straight down the lens.\n\nA Mt. Aocang pavilion at dusk, a long black lacquered table with stacked mechanism blueprints, a pale blue desk lamp, and a tall window over the cloud sea below.\n\nA single cool pale blue lamp against a cold spill from the street, and the desk keeps a long pale smear. Pale blue and black carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-043",
    "title": "뮤즈 한운 43 · 카운터 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her high bun and closes at her ankles, the Liyue Harbor railing behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA white shirt hanging open. She leans forward over the Liyue Harbor hotel desk wearing nothing, her palms flat on the scattered reports, while a man holds her hips and drives into her from behind.\n\nHer lips tremble open, her head drops forward, and her crimson eyes lose focus.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-044",
    "title": "뮤즈 한운 44 · 바닥 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her high bun and closes at a point just above her knees, the Mt. Aocang pavilion railing at her hip carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black lace bra unhooked. She kneels on the dark rug wearing nothing, elbows on the floor, while a man kneels behind her, one hand gripping her black hair with blue inner streaks as he pushes into her.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her crimson eyes narrow the smallest amount.\n\nA Yujing Terrace teahouse private room at night, polished wooden floor, a rack of sealed mechanism scrolls on the wall, and a single pale blue paper lantern glowing in the corner.\n\nDim pale blue lamplight from the paper lantern, and the pavilion floor keeps a warm sheen. Black and pale blue carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-045",
    "title": "뮤즈 한운 45 · 욕조 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her high bun and closes at her knees, the pavilion pillar beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA loose white towel on the bath edge. She kneels in the warm bath wearing nothing, hands on the rim, while a man kneels behind her in the water and moves against her.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale blue lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her black hair with blue inner streaks picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-046",
    "title": "뮤즈 한운 46 · 창가 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black pencil skirt around her waist. She bends over the window seat wearing nothing, her hands pressed to the glass, while a man stands behind her and thrusts into her in slow deep strokes.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a white crane feather lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull pale blue line. Pale blue and black set the palette, and her white crane feather keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-047",
    "title": "뮤즈 한운 47 · 침대 엎드린 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her high bun and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA pale blue knit sweater pushed up her back. She lies face down on the bed wearing nothing, a pillow under her hips, while a man lies over her from behind and pushes into her.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Liyue teahouse bar with a long black counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-048",
    "title": "뮤즈 한운 48 · 호텔 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black satin slip dress. She kneels on the hotel bed wearing nothing, hands gripping the pillows, while a man kneels behind her and drives into her.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her crimson eyes stay level and calm.\n\nA Mt. Aocang pavilion at dusk, a long black lacquered table with stacked mechanism blueprints, a pale blue desk lamp, and a tall window over the cloud sea below.\n\nA single cool pale blue lamp against a cold spill from the street, and the desk keeps a long pale smear. Pale blue and black carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-049",
    "title": "뮤즈 한운 49 · 의자 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low pale blue desk lamp behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA white blouse and black skirt. She bends over the back of the dark wooden chair wearing nothing, her hands gripping the top rail, while a man stands behind her and moves against her.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her crimson eyes stay on the lens without blinking.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-050",
    "title": "뮤즈 한운 50 · 계단 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her black hair with blue inner streaks spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA white shirt and black trousers. She leans on the stair railing wearing nothing, one foot on a higher step, while a man holds her waist and pushes into her from behind.\n\nHer mouth holds a teasing smile, her chin lifts, and her crimson eyes narrow with quiet amusement.\n\nA Yujing Terrace teahouse private room at night, polished wooden floor, a rack of sealed mechanism scrolls on the wall, and a single pale blue paper lantern glowing in the corner.\n\nDim pale blue lamplight from the paper lantern, and the pavilion floor keeps a warm sheen. Black and pale blue carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-051",
    "title": "뮤즈 한운 51 · 욕실 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her high bun and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black silk robe fallen open. She bends over the marble sink wearing nothing, her hands gripping the counter, while a man stands behind her and thrusts into her.\n\nHer lips part in a soft gasp, her head tilts back, and her crimson eyes half close behind her glasses.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale blue lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her black hair with blue inner streaks picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-052",
    "title": "뮤즈 한운 52 · 소파 등받이 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her high bun and closes at her waist, the black lacquered chair beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black leather jacket over bare skin. She kneels on the low sofa facing the backrest wearing nothing, her hands gripping it, while a man kneels behind her and drives into her.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her crimson eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a white crane feather lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull pale blue line. Pale blue and black set the palette, and her white crane feather keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-053",
    "title": "뮤즈 한운 53 · 벽 서서 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her high bun and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA white shirt with the buttons undone. She stands pressed against the Liyue Harbor hotel wall wearing nothing, one leg hooked around a man's waist, his hands holding her hips as he pushes into her.\n\nHer teeth sink into her lower lip, her chin stays low, and her crimson eyes lock on the camera.\n\nA late-night Liyue teahouse bar with a long black counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-054",
    "title": "뮤즈 한운 54 · 창가 서서 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her high bun and closes at her hips, the polished teahouse floor beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black pencil skirt and a white blouse. She stands at the window wearing nothing, her back to the glass, a man in front of her, his hands on her thighs as their hips meet.\n\nHer mouth holds a composed level line, her chin stays level, and her crimson eyes behind thin gold-rimmed glasses look straight down the lens.\n\nA Mt. Aocang pavilion at dusk, a long black lacquered table with stacked mechanism blueprints, a pale blue desk lamp, and a tall window over the cloud sea below.\n\nA single cool pale blue lamp against a cold spill from the street, and the desk keeps a long pale smear. Pale blue and black carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-055",
    "title": "뮤즈 한운 55 · 욕실 서서 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her high bun and closes at her ankles, the Liyue Harbor railing behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA loose white towel on the floor. She stands under the shower wearing nothing, a man behind her, clear water streaming down both of them as he moves against her from behind.\n\nHer lips tremble open, her head drops forward, and her crimson eyes lose focus.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-056",
    "title": "뮤즈 한운 56 · 침대 옆 서서 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her high bun and closes at a point just above her knees, the Mt. Aocang pavilion railing at her hip carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA pale blue silk robe. She stands beside the bed wearing nothing, bent forward with her hands on the mattress, while a man stands behind her and thrusts into her.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her crimson eyes narrow the smallest amount.\n\nA Yujing Terrace teahouse private room at night, polished wooden floor, a rack of sealed mechanism scrolls on the wall, and a single pale blue paper lantern glowing in the corner.\n\nDim pale blue lamplight from the paper lantern, and the pavilion floor keeps a warm sheen. Black and pale blue carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-057",
    "title": "뮤즈 한운 57 · 문 서서 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her high bun and closes at her knees, the pavilion pillar beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black silk camisole. She stands pressed against the apartment door wearing nothing, her arms around a man's neck, one leg lifted and hooked over his hip as he pushes into her.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale blue lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her black hair with blue inner streaks picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-058",
    "title": "뮤즈 한운 58 · 발코니 서서 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA thin black nightdress. She stands at the balcony railing wearing nothing, a man behind her, the night city below, his hands gripping the rail beside hers as he moves against her.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a white crane feather lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull pale blue line. Pale blue and black set the palette, and her white crane feather keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-059",
    "title": "뮤즈 한운 59 · 카운터 서서 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her high bun and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA white shirt hanging open over bare skin. She stands leaning back against the Liyue Harbor hotel desk wearing nothing, a man between her legs, his hands holding her waist as he drives into her.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Liyue teahouse bar with a long black counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-060",
    "title": "뮤즈 한운 60 · 거울 서서 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black lace bra and black stockings. She stands before the tall mirror wearing nothing but the stockings, a man behind her, both of them reflected in the glass as he pushes into her.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her crimson eyes stay level and calm.\n\nA Mt. Aocang pavilion at dusk, a long black lacquered table with stacked mechanism blueprints, a pale blue desk lamp, and a tall window over the cloud sea below.\n\nA single cool pale blue lamp against a cold spill from the street, and the desk keeps a long pale smear. Pale blue and black carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-061",
    "title": "뮤즈 한운 61 · 계단 서서 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low pale blue desk lamp behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA pale blue sweater and black skirt. She stands on the stairs wearing nothing, one hand on the railing, a man below her on the lower step, his hands on her hips as he moves against her.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her crimson eyes stay on the lens without blinking.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-062",
    "title": "뮤즈 한운 62 · 호텔 서서 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her black hair with blue inner streaks spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black satin slip dress pushed up. She stands against the hotel wall wearing nothing, a man pressing her into the wall, her legs wrapped around his waist as he thrusts into her.\n\nHer mouth holds a teasing smile, her chin lifts, and her crimson eyes narrow with quiet amusement.\n\nA Yujing Terrace teahouse private room at night, polished wooden floor, a rack of sealed mechanism scrolls on the wall, and a single pale blue paper lantern glowing in the corner.\n\nDim pale blue lamplight from the paper lantern, and the pavilion floor keeps a warm sheen. Black and pale blue carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-063",
    "title": "뮤즈 한운 63 · 침대 스푼 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her high bun and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black silk camisole. She lies on her side on the white bed wearing nothing, a man curled behind her, his arm around her waist as he pushes into her in a slow rhythm.\n\nHer lips part in a soft gasp, her head tilts back, and her crimson eyes half close behind her glasses.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale blue lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her black hair with blue inner streaks picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-064",
    "title": "뮤즈 한운 64 · 소파 스푼 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her high bun and closes at her waist, the black lacquered chair beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA pale blue silk robe. She lies on her side on the low sofa wearing nothing, a man pressed against her back, his hand sliding over her hip as their bodies move together.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her crimson eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a white crane feather lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull pale blue line. Pale blue and black set the palette, and her white crane feather keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-065",
    "title": "뮤즈 한운 65 · 바닥 스푼 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her high bun and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA white knit sweater. She lies on her side on the dark rug wearing nothing, a man behind her, his breath warm on her neck as he moves against her.\n\nHer teeth sink into her lower lip, her chin stays low, and her crimson eyes lock on the camera.\n\nA late-night Liyue teahouse bar with a long black counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-066",
    "title": "뮤즈 한운 66 · 욕조 스푼 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her high bun and closes at her hips, the polished teahouse floor beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA loose white towel. She lies on her side in the warm bath wearing nothing, a man behind her in the water, his hands holding her close as he pushes into her.\n\nHer mouth holds a composed level line, her chin stays level, and her crimson eyes behind thin gold-rimmed glasses look straight down the lens.\n\nA Mt. Aocang pavilion at dusk, a long black lacquered table with stacked mechanism blueprints, a pale blue desk lamp, and a tall window over the cloud sea below.\n\nA single cool pale blue lamp against a cold spill from the street, and the desk keeps a long pale smear. Pale blue and black carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-067",
    "title": "뮤즈 한운 67 · 호텔 스푼 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her high bun and closes at her ankles, the Liyue Harbor railing behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black satin slip dress. She lies on her side on the hotel bed wearing nothing, a man curled behind her, one hand cupping her breast as he moves in slow deep strokes.\n\nHer lips tremble open, her head drops forward, and her crimson eyes lose focus.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-068",
    "title": "뮤즈 한운 68 · 침대 이불 스푼 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her high bun and closes at a point just above her knees, the Mt. Aocang pavilion railing at her hip carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA white shirt open at the front. She lies half-buried in the white sheets wearing nothing, a man behind her, their legs tangled as he thrusts into her from behind.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her crimson eyes narrow the smallest amount.\n\nA Yujing Terrace teahouse private room at night, polished wooden floor, a rack of sealed mechanism scrolls on the wall, and a single pale blue paper lantern glowing in the corner.\n\nDim pale blue lamplight from the paper lantern, and the pavilion floor keeps a warm sheen. Black and pale blue carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-069",
    "title": "뮤즈 한운 69 · 사무실 오랄 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her high bun and closes at her knees, the pavilion pillar beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black leather jacket over a white blouse. She kneels on the Liyue Harbor hotel floor wearing nothing but the open jacket, looking up at a man standing before her, her lips parted as she takes him into her mouth.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale blue lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her black hair with blue inner streaks picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-070",
    "title": "뮤즈 한운 70 · 침대 오랄 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA pale blue silk robe open at the front. She kneels on the white bed wearing nothing, a man standing before her, her hands on his thighs as her mouth moves over him in a slow rhythm.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a white crane feather lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull pale blue line. Pale blue and black set the palette, and her white crane feather keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-071",
    "title": "뮤즈 한운 71 · 소파 오랄 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her high bun and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA white shirt with the collar open. She kneels on the dark rug before the low sofa wearing nothing, a man sitting with his legs apart, her tongue and lips working over him as he grips her black hair with blue inner streaks.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Liyue teahouse bar with a long black counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-072",
    "title": "뮤즈 한운 72 · 욕실 오랄 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA loose white towel around her shoulders. She kneels on the wet bathroom tiles wearing nothing, clear water dripping from her hair, her mouth moving over a man standing under the shower.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her crimson eyes stay level and calm.\n\nA Mt. Aocang pavilion at dusk, a long black lacquered table with stacked mechanism blueprints, a pale blue desk lamp, and a tall window over the cloud sea below.\n\nA single cool pale blue lamp against a cold spill from the street, and the desk keeps a long pale smear. Pale blue and black carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-073",
    "title": "뮤즈 한운 73 · 호텔 오랄 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low pale blue desk lamp behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black silk camisole slipping off her shoulders. She kneels on the hotel bed wearing nothing, a man standing on the floor before her, her hands on his hips as she takes him deep.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her crimson eyes stay on the lens without blinking.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-074",
    "title": "뮤즈 한운 74 · 카운터 오랄 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her black hair with blue inner streaks spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black pencil skirt and a white shirt. She kneels under the Liyue Harbor hotel desk wearing nothing, a man sitting in the chair above her, her mouth working over him while her hands rest on his knees.\n\nHer mouth holds a teasing smile, her chin lifts, and her crimson eyes narrow with quiet amusement.\n\nA Yujing Terrace teahouse private room at night, polished wooden floor, a rack of sealed mechanism scrolls on the wall, and a single pale blue paper lantern glowing in the corner.\n\nDim pale blue lamplight from the paper lantern, and the pavilion floor keeps a warm sheen. Black and pale blue carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-075",
    "title": "뮤즈 한운 75 · 침대 단체 두 명 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her high bun and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black silk camisole and pale blue underwear. She lies on the white bed wearing nothing between two men in black suits, one kissing her neck while the other holds her hips, their hands moving over her body as she arches between them.\n\nHer lips part in a soft gasp, her head tilts back, and her crimson eyes half close behind her glasses.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale blue lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her black hair with blue inner streaks picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-076",
    "title": "뮤즈 한운 76 · 소파 단체 두 명 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her high bun and closes at her waist, the black lacquered chair beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA white shirt open over bare skin. She sits on the low sofa wearing nothing between two men, one behind her with his hands on her breasts while the other kneels before her and pushes into her.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her crimson eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a white crane feather lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull pale blue line. Pale blue and black set the palette, and her white crane feather keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-077",
    "title": "뮤즈 한운 77 · 욕조 단체 두 명 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her high bun and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA loose white towel fallen open. She kneels in the warm bath wearing nothing between two men, one behind her thrusting into her while the other stands before her and she takes him into her mouth.\n\nHer teeth sink into her lower lip, her chin stays low, and her crimson eyes lock on the camera.\n\nA late-night Liyue teahouse bar with a long black counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-078",
    "title": "뮤즈 한운 78 · 사무실 단체 두 명 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her high bun and closes at her hips, the polished teahouse floor beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black pencil skirt pushed up. She lies back on the Liyue Harbor hotel counter wearing nothing while two men take turns, one holding her legs apart as he pushes into her while the other kisses her neck.\n\nHer mouth holds a composed level line, her chin stays level, and her crimson eyes behind thin gold-rimmed glasses look straight down the lens.\n\nA Mt. Aocang pavilion at dusk, a long black lacquered table with stacked mechanism blueprints, a pale blue desk lamp, and a tall window over the cloud sea below.\n\nA single cool pale blue lamp against a cold spill from the street, and the desk keeps a long pale smear. Pale blue and black carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-079",
    "title": "뮤즈 한운 79 · 호텔 단체 두 명 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her high bun and closes at her ankles, the Liyue Harbor railing behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black satin slip dress. She rides on top of one man on the hotel bed wearing nothing while a second man kneels behind her, his hands on her hips as he pushes into her from behind.\n\nHer lips tremble open, her head drops forward, and her crimson eyes lose focus.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-080",
    "title": "뮤즈 한운 80 · 바닥 단체 두 명 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her high bun and closes at a point just above her knees, the Mt. Aocang pavilion railing at her hip carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA pale blue silk robe. She lies on the dark rug wearing nothing between two men, one moving over her while the other kneels beside her head and she takes him into her mouth.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her crimson eyes narrow the smallest amount.\n\nA Yujing Terrace teahouse private room at night, polished wooden floor, a rack of sealed mechanism scrolls on the wall, and a single pale blue paper lantern glowing in the corner.\n\nDim pale blue lamplight from the paper lantern, and the pavilion floor keeps a warm sheen. Black and pale blue carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-081",
    "title": "뮤즈 한운 81 · 침대 뒤돌아 단체 두 명 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her high bun and closes at her knees, the pavilion pillar beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black lace bra unhooked. She kneels on the bed wearing nothing, facing away from one man behind her who thrusts into her, while a second man stands before her and holds her head.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale blue lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her black hair with blue inner streaks picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-082",
    "title": "뮤즈 한운 82 · 욕실 단체 두 명 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA loose white towel. She stands under the shower wearing nothing between two men, clear water streaming down all three, one kissing her shoulder while the other moves against her from behind.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a white crane feather lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull pale blue line. Pale blue and black set the palette, and her white crane feather keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-083",
    "title": "뮤즈 한운 83 · 창가 단체 두 명 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her high bun and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA white knit sweater pushed up. She stands at the window wearing nothing between two men, one in front of her and one behind her, their hands holding her hips as they move against her together.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Liyue teahouse bar with a long black counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-084",
    "title": "뮤즈 한운 84 · 카운터 단체 두 명 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA white shirt and black skirt. She sits on the edge of the Liyue Harbor hotel desk wearing nothing while two men stand on either side, one guiding her mouth while the other pushes into her.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her crimson eyes stay level and calm.\n\nA Mt. Aocang pavilion at dusk, a long black lacquered table with stacked mechanism blueprints, a pale blue desk lamp, and a tall window over the cloud sea below.\n\nA single cool pale blue lamp against a cold spill from the street, and the desk keeps a long pale smear. Pale blue and black carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-085",
    "title": "뮤즈 한운 85 · 침대 단체 세 명 이상 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low pale blue desk lamp behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black silk camisole torn open. She lies on the white bed wearing nothing surrounded by three men in dark suits, one pushing into her while another takes her mouth and the third holds her hands above her head.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her crimson eyes stay on the lens without blinking.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-086",
    "title": "뮤즈 한운 86 · 호텔 단체 세 명 이상 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her black hair with blue inner streaks spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA pale blue silk robe fallen to the floor. She kneels on the hotel bed wearing nothing between three men, one behind her thrusting into her, one before her, and one kissing her neck as she moans.\n\nHer mouth holds a teasing smile, her chin lifts, and her crimson eyes narrow with quiet amusement.\n\nA Yujing Terrace teahouse private room at night, polished wooden floor, a rack of sealed mechanism scrolls on the wall, and a single pale blue paper lantern glowing in the corner.\n\nDim pale blue lamplight from the paper lantern, and the pavilion floor keeps a warm sheen. Black and pale blue carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-087",
    "title": "뮤즈 한운 87 · 사무실 단체 세 명 이상 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her high bun and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA white shirt hanging open. She lies back on the Liyue Harbor hotel counter wearing nothing while three men surround her, hands all over her body, one moving inside her as the others kiss her breasts and neck.\n\nHer lips part in a soft gasp, her head tilts back, and her crimson eyes half close behind her glasses.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale blue lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her black hair with blue inner streaks picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-088",
    "title": "뮤즈 한운 88 · 욕조 단체 세 명 이상 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her high bun and closes at her waist, the black lacquered chair beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA loose white towel in the water. She sits in the warm bath wearing nothing between three men, clear water rippling around them, one behind her and two at her sides as they move against her.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her crimson eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a white crane feather lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull pale blue line. Pale blue and black set the palette, and her white crane feather keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-089",
    "title": "뮤즈 한운 89 · 소파 단체 세 명 이상 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her high bun and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black satin slip dress pushed up. She rides on top of one man on the low sofa wearing nothing while two more men kneel on either side, one guiding her mouth and the other holding her hips.\n\nHer teeth sink into her lower lip, her chin stays low, and her crimson eyes lock on the camera.\n\nA late-night Liyue teahouse bar with a long black counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-090",
    "title": "뮤즈 한운 90 · 바닥 단체 세 명 이상 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her high bun and closes at her hips, the polished teahouse floor beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black lace bra and black underwear. She lies on the dark rug wearing nothing surrounded by three men, one between her legs thrusting into her while the others press close and kiss her shoulders.\n\nHer mouth holds a composed level line, her chin stays level, and her crimson eyes behind thin gold-rimmed glasses look straight down the lens.\n\nA Mt. Aocang pavilion at dusk, a long black lacquered table with stacked mechanism blueprints, a pale blue desk lamp, and a tall window over the cloud sea below.\n\nA single cool pale blue lamp against a cold spill from the street, and the desk keeps a long pale smear. Pale blue and black carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-091",
    "title": "뮤즈 한운 91 · 사무실 란제리 유혹 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her high bun and closes at her ankles, the Liyue Harbor railing behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black lace bra and matching black underwear under an open white shirt. She sits back on the corner of the Liyue Harbor hotel counter, her legs crossed, one finger tracing the edge of her bra as she looks down the lens.\n\nHer lips tremble open, her head drops forward, and her crimson eyes lose focus.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-092",
    "title": "뮤즈 한운 92 · 침대 란제리 유혹 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her high bun and closes at a point just above her knees, the Mt. Aocang pavilion railing at her hip carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA pale blue silk camisole and black lace underwear. She lies on her side on the white bed, one hand resting on her hip, the camisole strap slipping off her shoulder.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her crimson eyes narrow the smallest amount.\n\nA Yujing Terrace teahouse private room at night, polished wooden floor, a rack of sealed mechanism scrolls on the wall, and a single pale blue paper lantern glowing in the corner.\n\nDim pale blue lamplight from the paper lantern, and the pavilion floor keeps a warm sheen. Black and pale blue carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-093",
    "title": "뮤즈 한운 93 · 소파 란제리 유혹 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her high bun and closes at her knees, the pavilion pillar beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black satin slip dress with thin straps. She reclines on the low sofa, one leg bent and raised, the hem of the dress riding up her thigh.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale blue lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her black hair with blue inner streaks picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-094",
    "title": "뮤즈 한운 94 · 욕실 란제리 유혹 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black lace bra and a loose white towel around her waist. She stands in the bathroom doorway, steam curling around her, one hand holding the towel in place.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a white crane feather lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull pale blue line. Pale blue and black set the palette, and her white crane feather keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-095",
    "title": "뮤즈 한운 95 · 호텔 란제리 유혹 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her high bun and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA pale blue silk robe open over black lace underwear. She stands beside the hotel bed, the robe slipping from one shoulder, her black hair with blue inner streaks falling forward over her chest.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Liyue teahouse bar with a long black counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-096",
    "title": "뮤즈 한운 96 · 창가 란제리 유혹 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA white shirt with only the middle buttons fastened and black underwear. She sits on the window seat, her knees drawn up, the shirt falling open at the collar.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her crimson eyes stay level and calm.\n\nA Mt. Aocang pavilion at dusk, a long black lacquered table with stacked mechanism blueprints, a pale blue desk lamp, and a tall window over the cloud sea below.\n\nA single cool pale blue lamp against a cold spill from the street, and the desk keeps a long pale smear. Pale blue and black carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-097",
    "title": "뮤즈 한운 97 · 카운터 란제리 유혹 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low pale blue desk lamp behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black pencil skirt and a black lace bra under an open leather jacket. She leans back against the Liyue Harbor hotel desk, her hands braced behind her, her chest pushed forward.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her crimson eyes stay on the lens without blinking.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-098",
    "title": "뮤즈 한운 98 · 발코니 란제리 유혹 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her black hair with blue inner streaks spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA thin black nightdress with lace trim. She leans on the balcony railing at night, the nightdress clinging to her figure, her black hair with blue inner streaks blowing in the wind.\n\nHer mouth holds a teasing smile, her chin lifts, and her crimson eyes narrow with quiet amusement.\n\nA Yujing Terrace teahouse private room at night, polished wooden floor, a rack of sealed mechanism scrolls on the wall, and a single pale blue paper lantern glowing in the corner.\n\nDim pale blue lamplight from the paper lantern, and the pavilion floor keeps a warm sheen. Black and pale blue carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-099",
    "title": "뮤즈 한운 99 · 욕조 란제리 유혹 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her high bun and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA black lace bra and a white towel draped over her shoulders. She sits on the edge of the warm bath, one foot in the water, droplets running down her legs.\n\nHer lips part in a soft gasp, her head tilts back, and her crimson eyes half close behind her glasses.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale blue lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her black hair with blue inner streaks picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-100",
    "title": "뮤즈 한운 100 · 거울 란제리 유혹 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "xianyun",
    "tags": [
      "성인",
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her high bun and closes at her waist, the black lacquered chair beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nA pale blue silk camisole and black stockings. She stands before the tall mirror, one hand lifting her black hair with blue inner streaks, the camisole strap hanging loose on her arm.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her crimson eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a white crane feather lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull pale blue line. Pale blue and black set the palette, and her white crane feather keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T001",
    "title": "뮤즈 한운 T01 · 욕조 뒷모습·어깨 너머 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her high bun and closes at her ankles, the Liyue Harbor railing behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her black hair with blue inner streaks falling down her back.\n\nHer lips tremble open, her head drops forward, and her crimson eyes lose focus.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T002",
    "title": "뮤즈 한운 T02 · 욕조 뒷모습·로우앵글 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her high bun and closes at a point just above her knees, the Mt. Aocang pavilion railing at her hip carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her black hair with blue inner streaks falling down her back.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her crimson eyes narrow the smallest amount.\n\nA Yujing Terrace teahouse private room at night, polished wooden floor, a rack of sealed mechanism scrolls on the wall, and a single pale blue paper lantern glowing in the corner.\n\nDim pale blue lamplight from the paper lantern, and the pavilion floor keeps a warm sheen. Black and pale blue carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T003",
    "title": "뮤즈 한운 T03 · 욕조 뒷모습·클로즈업 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her high bun and closes at her knees, the pavilion pillar beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her black hair with blue inner streaks falling down her back.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale blue lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her black hair with blue inner streaks picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T004",
    "title": "뮤즈 한운 T04 · 욕조 뒷모습·삼사분면 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her black hair with blue inner streaks falling down her back.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a white crane feather lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull pale blue line. Pale blue and black set the palette, and her white crane feather keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T005",
    "title": "뮤즈 한운 T05 · 욕조 뒷모습·거울 앞 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her high bun and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her black hair with blue inner streaks falling down her back.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Liyue teahouse bar with a long black counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T006",
    "title": "뮤즈 한운 T06 · 라텍스 뒷모습·어깨 너머 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She is seen from behind in a glossy black latex suit, the tight material catching the light, her black hair with blue inner streaks over one shoulder, one hand resting on her hip.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her crimson eyes stay level and calm.\n\nA Mt. Aocang pavilion at dusk, a long black lacquered table with stacked mechanism blueprints, a pale blue desk lamp, and a tall window over the cloud sea below.\n\nA single cool pale blue lamp against a cold spill from the street, and the desk keeps a long pale smear. Pale blue and black carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T007",
    "title": "뮤즈 한운 T07 · 라텍스 뒷모습·로우앵글 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low pale blue desk lamp behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She is seen from behind in a glossy black latex suit, the tight material catching the light, her black hair with blue inner streaks over one shoulder, one hand resting on her hip.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her crimson eyes stay on the lens without blinking.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T008",
    "title": "뮤즈 한운 T08 · 라텍스 뒷모습·클로즈업 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her black hair with blue inner streaks spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She is seen from behind in a glossy black latex suit, the tight material catching the light, her black hair with blue inner streaks over one shoulder, one hand resting on her hip.\n\nHer mouth holds a teasing smile, her chin lifts, and her crimson eyes narrow with quiet amusement.\n\nA Yujing Terrace teahouse private room at night, polished wooden floor, a rack of sealed mechanism scrolls on the wall, and a single pale blue paper lantern glowing in the corner.\n\nDim pale blue lamplight from the paper lantern, and the pavilion floor keeps a warm sheen. Black and pale blue carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T009",
    "title": "뮤즈 한운 T09 · 라텍스 뒷모습·삼사분면 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her high bun and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She is seen from behind in a glossy black latex suit, the tight material catching the light, her black hair with blue inner streaks over one shoulder, one hand resting on her hip.\n\nHer lips part in a soft gasp, her head tilts back, and her crimson eyes half close behind her glasses.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale blue lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her black hair with blue inner streaks picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T010",
    "title": "뮤즈 한운 T10 · 라텍스 뒷모습·거울 앞 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her high bun and closes at her waist, the black lacquered chair beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She is seen from behind in a glossy black latex suit, the tight material catching the light, her black hair with blue inner streaks over one shoulder, one hand resting on her hip.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her crimson eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a white crane feather lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull pale blue line. Pale blue and black set the palette, and her white crane feather keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T011",
    "title": "뮤즈 한운 T11 · 경기 수영복·어깨 너머 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her high bun and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She stands in a dark competition swimsuit with pale blue side panels, one arm raised, water droplets running down her arm and shoulder.\n\nHer teeth sink into her lower lip, her chin stays low, and her crimson eyes lock on the camera.\n\nA late-night Liyue teahouse bar with a long black counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T012",
    "title": "뮤즈 한운 T12 · 경기 수영복·로우앵글 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her high bun and closes at her hips, the polished teahouse floor beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She stands in a dark competition swimsuit with pale blue side panels, one arm raised, water droplets running down her arm and shoulder.\n\nHer mouth holds a composed level line, her chin stays level, and her crimson eyes behind thin gold-rimmed glasses look straight down the lens.\n\nA Mt. Aocang pavilion at dusk, a long black lacquered table with stacked mechanism blueprints, a pale blue desk lamp, and a tall window over the cloud sea below.\n\nA single cool pale blue lamp against a cold spill from the street, and the desk keeps a long pale smear. Pale blue and black carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T013",
    "title": "뮤즈 한운 T13 · 경기 수영복·클로즈업 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her high bun and closes at her ankles, the Liyue Harbor railing behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She stands in a dark competition swimsuit with pale blue side panels, one arm raised, water droplets running down her arm and shoulder.\n\nHer lips tremble open, her head drops forward, and her crimson eyes lose focus.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T014",
    "title": "뮤즈 한운 T14 · 경기 수영복·삼사분면 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her high bun and closes at a point just above her knees, the Mt. Aocang pavilion railing at her hip carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She stands in a dark competition swimsuit with pale blue side panels, one arm raised, water droplets running down her arm and shoulder.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her crimson eyes narrow the smallest amount.\n\nA Yujing Terrace teahouse private room at night, polished wooden floor, a rack of sealed mechanism scrolls on the wall, and a single pale blue paper lantern glowing in the corner.\n\nDim pale blue lamplight from the paper lantern, and the pavilion floor keeps a warm sheen. Black and pale blue carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T015",
    "title": "뮤즈 한운 T15 · 경기 수영복·거울 앞 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her high bun and closes at her knees, the pavilion pillar beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She stands in a dark competition swimsuit with pale blue side panels, one arm raised, water droplets running down her arm and shoulder.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale blue lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her black hair with blue inner streaks picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T016",
    "title": "뮤즈 한운 T16 · 옷 갈아입기 뒷모습·어깨 너머 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a white crane feather lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull pale blue line. Pale blue and black set the palette, and her white crane feather keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T017",
    "title": "뮤즈 한운 T17 · 옷 갈아입기 뒷모습·로우앵글 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her high bun and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Liyue teahouse bar with a long black counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T018",
    "title": "뮤즈 한운 T18 · 옷 갈아입기 뒷모습·클로즈업 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her crimson eyes stay level and calm.\n\nA Mt. Aocang pavilion at dusk, a long black lacquered table with stacked mechanism blueprints, a pale blue desk lamp, and a tall window over the cloud sea below.\n\nA single cool pale blue lamp against a cold spill from the street, and the desk keeps a long pale smear. Pale blue and black carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T019",
    "title": "뮤즈 한운 T19 · 옷 갈아입기 뒷모습·삼사분면 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low pale blue desk lamp behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her crimson eyes stay on the lens without blinking.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T020",
    "title": "뮤즈 한운 T20 · 옷 갈아입기 뒷모습·거울 앞 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her black hair with blue inner streaks spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist.\n\nHer mouth holds a teasing smile, her chin lifts, and her crimson eyes narrow with quiet amusement.\n\nA Yujing Terrace teahouse private room at night, polished wooden floor, a rack of sealed mechanism scrolls on the wall, and a single pale blue paper lantern glowing in the corner.\n\nDim pale blue lamplight from the paper lantern, and the pavilion floor keeps a warm sheen. Black and pale blue carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T021",
    "title": "뮤즈 한운 T21 · 자전거 뒷모습·어깨 너머 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her high bun and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her black hair with blue inner streaks tucked under a small cap.\n\nHer lips part in a soft gasp, her head tilts back, and her crimson eyes half close behind her glasses.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale blue lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her black hair with blue inner streaks picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T022",
    "title": "뮤즈 한운 T22 · 자전거 뒷모습·로우앵글 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her high bun and closes at her waist, the black lacquered chair beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her black hair with blue inner streaks tucked under a small cap.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her crimson eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a white crane feather lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull pale blue line. Pale blue and black set the palette, and her white crane feather keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T023",
    "title": "뮤즈 한운 T23 · 자전거 뒷모습·클로즈업 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her high bun and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her black hair with blue inner streaks tucked under a small cap.\n\nHer teeth sink into her lower lip, her chin stays low, and her crimson eyes lock on the camera.\n\nA late-night Liyue teahouse bar with a long black counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T024",
    "title": "뮤즈 한운 T24 · 자전거 뒷모습·삼사분면 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her high bun and closes at her hips, the polished teahouse floor beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her black hair with blue inner streaks tucked under a small cap.\n\nHer mouth holds a composed level line, her chin stays level, and her crimson eyes behind thin gold-rimmed glasses look straight down the lens.\n\nA Mt. Aocang pavilion at dusk, a long black lacquered table with stacked mechanism blueprints, a pale blue desk lamp, and a tall window over the cloud sea below.\n\nA single cool pale blue lamp against a cold spill from the street, and the desk keeps a long pale smear. Pale blue and black carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T025",
    "title": "뮤즈 한운 T25 · 자전거 뒷모습·거울 앞 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her high bun and closes at her ankles, the Liyue Harbor railing behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her black hair with blue inner streaks tucked under a small cap.\n\nHer lips tremble open, her head drops forward, and her crimson eyes lose focus.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T026",
    "title": "뮤즈 한운 T26 · 얼굴 클로즈업·어깨 너머 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her high bun and closes at a point just above her knees, the Mt. Aocang pavilion railing at her hip carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, A close crop on her face, crimson eyes behind thin gold-rimmed glasses looking up, a large dark can held close in the foreground, her cheeks flushed.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her crimson eyes narrow the smallest amount.\n\nA Yujing Terrace teahouse private room at night, polished wooden floor, a rack of sealed mechanism scrolls on the wall, and a single pale blue paper lantern glowing in the corner.\n\nDim pale blue lamplight from the paper lantern, and the pavilion floor keeps a warm sheen. Black and pale blue carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T027",
    "title": "뮤즈 한운 T27 · 얼굴 클로즈업·로우앵글 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her high bun and closes at her knees, the pavilion pillar beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, A close crop on her face, crimson eyes behind thin gold-rimmed glasses looking up, a large dark can held close in the foreground, her cheeks flushed.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale blue lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her black hair with blue inner streaks picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T028",
    "title": "뮤즈 한운 T28 · 얼굴 클로즈업·클로즈업 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, A close crop on her face, crimson eyes behind thin gold-rimmed glasses looking up, a large dark can held close in the foreground, her cheeks flushed.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a white crane feather lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull pale blue line. Pale blue and black set the palette, and her white crane feather keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T029",
    "title": "뮤즈 한운 T29 · 얼굴 클로즈업·삼사분면 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her high bun and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, A close crop on her face, crimson eyes behind thin gold-rimmed glasses looking up, a large dark can held close in the foreground, her cheeks flushed.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Liyue teahouse bar with a long black counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T030",
    "title": "뮤즈 한운 T30 · 얼굴 클로즈업·거울 앞 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, A close crop on her face, crimson eyes behind thin gold-rimmed glasses looking up, a large dark can held close in the foreground, her cheeks flushed.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her crimson eyes stay level and calm.\n\nA Mt. Aocang pavilion at dusk, a long black lacquered table with stacked mechanism blueprints, a pale blue desk lamp, and a tall window over the cloud sea below.\n\nA single cool pale blue lamp against a cold spill from the street, and the desk keeps a long pale smear. Pale blue and black carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T031",
    "title": "뮤즈 한운 T31 · 서핑보드 가리기·어깨 너머 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low pale blue desk lamp behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her crimson eyes stay on the lens without blinking.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T032",
    "title": "뮤즈 한운 T32 · 서핑보드 가리기·로우앵글 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her black hair with blue inner streaks spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board.\n\nHer mouth holds a teasing smile, her chin lifts, and her crimson eyes narrow with quiet amusement.\n\nA Yujing Terrace teahouse private room at night, polished wooden floor, a rack of sealed mechanism scrolls on the wall, and a single pale blue paper lantern glowing in the corner.\n\nDim pale blue lamplight from the paper lantern, and the pavilion floor keeps a warm sheen. Black and pale blue carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T033",
    "title": "뮤즈 한운 T33 · 서핑보드 가리기·클로즈업 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her high bun and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board.\n\nHer lips part in a soft gasp, her head tilts back, and her crimson eyes half close behind her glasses.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale blue lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her black hair with blue inner streaks picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T034",
    "title": "뮤즈 한운 T34 · 서핑보드 가리기·삼사분면 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her high bun and closes at her waist, the black lacquered chair beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her crimson eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a white crane feather lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull pale blue line. Pale blue and black set the palette, and her white crane feather keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T035",
    "title": "뮤즈 한운 T35 · 서핑보드 가리기·거울 앞 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her high bun and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board.\n\nHer teeth sink into her lower lip, her chin stays low, and her crimson eyes lock on the camera.\n\nA late-night Liyue teahouse bar with a long black counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T036",
    "title": "뮤즈 한운 T36 · 라운저 비키니·어깨 너머 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her high bun and closes at her hips, the polished teahouse floor beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with a pale blue flower shading her face, her legs stretched out and crossed at the ankles.\n\nHer mouth holds a composed level line, her chin stays level, and her crimson eyes behind thin gold-rimmed glasses look straight down the lens.\n\nA Mt. Aocang pavilion at dusk, a long black lacquered table with stacked mechanism blueprints, a pale blue desk lamp, and a tall window over the cloud sea below.\n\nA single cool pale blue lamp against a cold spill from the street, and the desk keeps a long pale smear. Pale blue and black carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T037",
    "title": "뮤즈 한운 T37 · 라운저 비키니·로우앵글 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her high bun and closes at her ankles, the Liyue Harbor railing behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with a pale blue flower shading her face, her legs stretched out and crossed at the ankles.\n\nHer lips tremble open, her head drops forward, and her crimson eyes lose focus.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T038",
    "title": "뮤즈 한운 T38 · 라운저 비키니·클로즈업 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her high bun and closes at a point just above her knees, the Mt. Aocang pavilion railing at her hip carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with a pale blue flower shading her face, her legs stretched out and crossed at the ankles.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her crimson eyes narrow the smallest amount.\n\nA Yujing Terrace teahouse private room at night, polished wooden floor, a rack of sealed mechanism scrolls on the wall, and a single pale blue paper lantern glowing in the corner.\n\nDim pale blue lamplight from the paper lantern, and the pavilion floor keeps a warm sheen. Black and pale blue carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T039",
    "title": "뮤즈 한운 T39 · 라운저 비키니·삼사분면 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her high bun and closes at her knees, the pavilion pillar beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with a pale blue flower shading her face, her legs stretched out and crossed at the ankles.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale blue lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her black hair with blue inner streaks picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T040",
    "title": "뮤즈 한운 T40 · 라운저 비키니·거울 앞 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with a pale blue flower shading her face, her legs stretched out and crossed at the ankles.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a white crane feather lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull pale blue line. Pale blue and black set the palette, and her white crane feather keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T041",
    "title": "뮤즈 한운 T41 · 책으로 가리기·어깨 너머 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her high bun and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Liyue teahouse bar with a long black counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T042",
    "title": "뮤즈 한운 T42 · 책으로 가리기·로우앵글 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her crimson eyes stay level and calm.\n\nA Mt. Aocang pavilion at dusk, a long black lacquered table with stacked mechanism blueprints, a pale blue desk lamp, and a tall window over the cloud sea below.\n\nA single cool pale blue lamp against a cold spill from the street, and the desk keeps a long pale smear. Pale blue and black carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T043",
    "title": "뮤즈 한운 T43 · 책으로 가리기·클로즈업 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low pale blue desk lamp behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her crimson eyes stay on the lens without blinking.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T044",
    "title": "뮤즈 한운 T44 · 책으로 가리기·삼사분면 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her black hair with blue inner streaks spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it.\n\nHer mouth holds a teasing smile, her chin lifts, and her crimson eyes narrow with quiet amusement.\n\nA Yujing Terrace teahouse private room at night, polished wooden floor, a rack of sealed mechanism scrolls on the wall, and a single pale blue paper lantern glowing in the corner.\n\nDim pale blue lamplight from the paper lantern, and the pavilion floor keeps a warm sheen. Black and pale blue carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T045",
    "title": "뮤즈 한운 T45 · 책으로 가리기·거울 앞 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her high bun and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it.\n\nHer lips part in a soft gasp, her head tilts back, and her crimson eyes half close behind her glasses.\n\nA Liyue Harbor rooftop late at night with a black railing, a glowing route sign on the wall, and the harbor city lights laid out below.\n\nCool overhead tubes and one pale blue lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her black hair with blue inner streaks picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T046",
    "title": "뮤즈 한운 T46 · 팔로 가리기 비키니·어깨 너머 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her high bun and closes at her waist, the black lacquered chair beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She stands on the beach in a pale blue bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her black hair with blue inner streaks blowing in the sea wind.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her crimson eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a white crane feather lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull pale blue line. Pale blue and black set the palette, and her white crane feather keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T047",
    "title": "뮤즈 한운 T47 · 팔로 가리기 비키니·로우앵글 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her high bun and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She stands on the beach in a pale blue bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her black hair with blue inner streaks blowing in the sea wind.\n\nHer teeth sink into her lower lip, her chin stays low, and her crimson eyes lock on the camera.\n\nA late-night Liyue teahouse bar with a long black counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T048",
    "title": "뮤즈 한운 T48 · 팔로 가리기 비키니·클로즈업 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her high bun and closes at her hips, the polished teahouse floor beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She stands on the beach in a pale blue bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her black hair with blue inner streaks blowing in the sea wind.\n\nHer mouth holds a composed level line, her chin stays level, and her crimson eyes behind thin gold-rimmed glasses look straight down the lens.\n\nA Mt. Aocang pavilion at dusk, a long black lacquered table with stacked mechanism blueprints, a pale blue desk lamp, and a tall window over the cloud sea below.\n\nA single cool pale blue lamp against a cold spill from the street, and the desk keeps a long pale smear. Pale blue and black carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T049",
    "title": "뮤즈 한운 T49 · 팔로 가리기 비키니·삼사분면 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her high bun and closes at her ankles, the Liyue Harbor railing behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She stands on the beach in a pale blue bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her black hair with blue inner streaks blowing in the sea wind.\n\nHer lips tremble open, her head drops forward, and her crimson eyes lose focus.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and pale blue carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T050",
    "title": "뮤즈 한운 T50 · 팔로 가리기 비키니·거울 앞 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "xianyun",
    "tags": [
      "카라 애니메",
      "한운",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her high bun and closes at a point just above her knees, the Mt. Aocang pavilion railing at her hip carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist. A tall slender frame with level shoulders. The white crane feather pinned in her high bun is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays pale blue, black and ivory. 1.2::a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She stands on the beach in a pale blue bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her black hair with blue inner streaks blowing in the sea wind.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her crimson eyes narrow the smallest amount.\n\nA Yujing Terrace teahouse private room at night, polished wooden floor, a rack of sealed mechanism scrolls on the wall, and a single pale blue paper lantern glowing in the corner.\n\nDim pale blue lamplight from the paper lantern, and the pavilion floor keeps a warm sheen. Black and pale blue carry the frame, and her white crane feather catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  }
];
