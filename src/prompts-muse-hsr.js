// 뮤즈 전용 공간 — 붕괴: 스타레일 섹션 (반디 150장 + 제이드 150장).
// prompts-muse.js가 5.26MB에 달해 단일 스냅샷 푸시가 HTTP 413으로 실패해서 분리했다.
// 이 파일은 prompts-muse.js 다음에 로드되며, 토글 래퍼가 getPrompts 호출 시점에
// MUSE_PROMPT_CATALOG를 동적으로 조회하므로 나중에 할당해도 보인다.
// ID 규칙: MU-FIREFLY-001~100 / MU-FIREFLY-T001~050, MU-JADE-001~100 / MU-JADE-T001~050.
// 카라애니메 완매 100장(19금) + 티징 50장(21차 배치). 완매 DNA 정본: scripts/data/anime-identity.mjs `ruan-mei` 항목 1048행 (muse-space 브랜치 c82a0d1, 텍스트만 읽어 확인 — 클론 코드는 실행하지 않음). MINOR_KEYS에 없음, DNA 보고서 §4 성인 53명 목록 포함, scripts/data/anime-v96-adult.mjs에 'ruan-mei' 성인 섹션 있음 — 성인 캐릭터 확인됨. 참고: tests/studio.test.mjs에는 'ruan-mei'가 아예 없어, 해당 파일의 성인 로스터는 v96 이전 시점의 부분 로스터로 보인다. 웹 교차 확인: 공식 확정 나이 없음, 팬 추정 일관되게 35-40세(wotpack 생물학적 ~35세, Charlie INTEL 35-40, progameguides 36), 전승 기반 가이드는 실제 나이 50-120세·외모 20대 후반/30대 초반으로 추정, 지니어스 클럽 #81·생명과학 전문가·시뮬레이션 우주 공동 개발·얼음/화합 5성·1.6 버전 데뷔. 학생·미성년 지정 없음. 불일치 1건(보고서에만 기록, 카드는 정본 DNA 준수): 팬덤 위키는 터쿼이즈 눈·터쿼이즈 줄무늬가 있는 긴 갈색 머리와 황금 DNA 헤어핀으로 그리나, 정본표는 민트그린 눈과 매화 장식으로 반쯤 고정한 긴 밤색 머리이다.
MUSE_PROMPT_CATALOG["anime"]["work:붕괴: 스타레일"] = [
  {
    "id": "MU-FIREFLY-001",
    "title": "뮤즈 반디 01 · 사무실 거울 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the Penacony hotel pillar beside her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA white shirt open over a black camisole and white shorts. She stands before the tall Penacony hotel mirror wearing nothing, one hand sliding down her own stomach while the other cups her breast, her hips rocking slowly against her own touch.\n\nHer teeth sink into her lower lip, her chin stays low, and her pink-teal eyes lock on the camera.\n\nA late-night Penacony hotel bar with a long black counter, hanging teal lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-002",
    "title": "뮤즈 반디 02 · 샤워 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA teal ribbon tied at her collar. She stands under the running shower wearing nothing, clear water streaming down her bare body, one hand braced on the wet tiles while the other moves between her thighs, her head tilted back under the spray.\n\nHer mouth holds a composed level line, her chin stays level, and her pink-teal eyes look straight down the lens.\n\nA Penacony hotel room after midnight, a long black desk with stacked hotel brochures, a teal desk lamp, and a tall window over the dreamscape city lights.\n\nA single cool teal lamp against a cold spill from the street, and the desk keeps a long pale smear. Teal and black carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-003",
    "title": "뮤즈 반디 03 · 침대 위 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA teal silk camisole and black lace underwear. She lies on her back on the white bed wearing nothing, knees drawn up and falling open, one hand teasing her own breast while the other moves in a slow steady rhythm between her legs.\n\nHer lips tremble open, her head drops forward, and her pink-teal eyes lose focus.\n\nFirefly's Astral Express cabin at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-004",
    "title": "뮤즈 반디 04 · 소파 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black tailored suit with the jacket open over a white blouse. She sits astride the low sofa wearing nothing, her hands gripping the armrests as her hips roll in slow circles.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nAn Astral Express library at night, polished wooden floor, a rack of practice gear on the wall, and a single teal paper lantern glowing in the corner.\n\nDim teal lamplight from the paper lantern, and the library floor keeps a warm sheen. Black and teal carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-005",
    "title": "뮤즈 반디 05 · 욕조 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low teal desk lamp behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA loose white towel draped over her shoulders. She sinks into the warm bath wearing nothing, clear water around her bare shoulders, one hand sliding under the water while her head rests back on the rim.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale teal lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her silver-grey hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-006",
    "title": "뮤즈 반디 06 · 창가 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her silver-grey hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black pencil skirt and a white shirt with the buttons undone. She kneels on the window seat wearing nothing, one hand pressed to the glass while the other moves between her thighs.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a teal ribbon lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull teal line. Teal and black set the palette, and her teal ribbon keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-007",
    "title": "뮤즈 반디 07 · 의자 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA teal blouse and a black skirt. She sits astride the dark wooden chair wearing nothing, facing its back, her hands gripping the top rail as her hips roll in slow circles.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Penacony hotel bar with a long black counter, hanging teal lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-008",
    "title": "뮤즈 반디 08 · 바닥 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black Penacony hotel chair beside her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black silk camisole with thin straps. She lies on the dark rug wearing nothing, one arm thrown over her eyes, her free hand moving steadily while her hips lift off the floor.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Penacony hotel room after midnight, a long black desk with stacked hotel brochures, a teal desk lamp, and a tall window over the dreamscape city lights.\n\nA single cool teal lamp against a cold spill from the street, and the desk keeps a long pale smear. Teal and black carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-009",
    "title": "뮤즈 반디 09 · 침대 엎드린 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA teal knit sweater slipping off one shoulder. She lies face down on the bed wearing nothing, a white pillow clutched to her chest, her hips grinding slowly against the mattress edge.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nFirefly's Astral Express cabin at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-010",
    "title": "뮤즈 반디 10 · 화장대 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished Penacony hotel floor beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black lace bra and black stockings. She sits before the vanity mirror wearing nothing but the black stockings, one leg propped on the stool, her fingers moving while she watches herself in the glass.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nAn Astral Express library at night, polished wooden floor, a rack of practice gear on the wall, and a single teal paper lantern glowing in the corner.\n\nDim teal lamplight from the paper lantern, and the library floor keeps a warm sheen. Black and teal carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-011",
    "title": "뮤즈 반디 11 · 수건 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the hilltop railing behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA loose white towel wrapped around her body. She sits on the white bed wrapped only in the towel that has slipped open, one hand holding the towel to her chest while the other moves beneath it.\n\nHer lips part in a soft gasp, her head tilts back, and her pink-teal eyes half close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale teal lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her silver-grey hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-012",
    "title": "뮤즈 반디 12 · 베개 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Penacony hotel desk edge at her hip carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black satin slip dress. She lies on her stomach hugging a teal pillow wearing nothing, her hips pressing and rocking against the pillow in a slow rhythm.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her pink-teal eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a teal ribbon lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull teal line. Teal and black set the palette, and her teal ribbon keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-013",
    "title": "뮤즈 반디 13 · 세면대 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the Penacony hotel pillar beside her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA white shirt hanging open over bare skin. She leans against the white marble sink wearing nothing, one hand gripping the counter while the other moves between her legs.\n\nHer teeth sink into her lower lip, her chin stays low, and her pink-teal eyes lock on the camera.\n\nA late-night Penacony hotel bar with a long black counter, hanging teal lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-014",
    "title": "뮤즈 반디 14 · 침대 옆 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA teal silk robe. She kneels beside the bed wearing nothing, elbows on the mattress, one hand moving between her thighs while her forehead rests on her folded arms.\n\nHer mouth holds a composed level line, her chin stays level, and her pink-teal eyes look straight down the lens.\n\nA Penacony hotel room after midnight, a long black desk with stacked hotel brochures, a teal desk lamp, and a tall window over the dreamscape city lights.\n\nA single cool teal lamp against a cold spill from the street, and the desk keeps a long pale smear. Teal and black carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-015",
    "title": "뮤즈 반디 15 · 카운터 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black leather jacket over a teal camisole. She sits on the edge of the Penacony hotel desk wearing nothing, legs dangling, one hand braced behind her on the counter while the other moves in a steady rhythm.\n\nHer lips tremble open, her head drops forward, and her pink-teal eyes lose focus.\n\nFirefly's Astral Express cabin at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-016",
    "title": "뮤즈 반디 16 · 발코니 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA thin black nightdress. She leans on the balcony railing wearing nothing, the night air on her bare skin, one hand gripping the rail while the other moves between her legs.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nAn Astral Express library at night, polished wooden floor, a rack of practice gear on the wall, and a single teal paper lantern glowing in the corner.\n\nDim teal lamplight from the paper lantern, and the library floor keeps a warm sheen. Black and teal carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-017",
    "title": "뮤즈 반디 17 · 침대 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low teal desk lamp behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA white shirt open over a black silk camisole. She lies on her back on the white bed wearing nothing while a man in a black suit kneels between her legs, his hands holding her hips as he pushes into her in a slow deep rhythm, her legs wrapped around his waist.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale teal lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her silver-grey hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-018",
    "title": "뮤즈 반디 18 · 사무실 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her silver-grey hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black pencil skirt pushed up around her waist. She lies on her back on the Penacony hotel counter wearing nothing while a man leans over her, one arm braced beside her head, his hips moving against hers as she arches her back and clutches his shoulders.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a teal ribbon lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull teal line. Teal and black set the palette, and her teal ribbon keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-019",
    "title": "뮤즈 반디 19 · 소파 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA teal blouse with the buttons undone. She lies back on the low white sofa wearing nothing while a man kneels between her thighs, his hands photeling her wrists to the cushions as he thrusts into her.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Penacony hotel bar with a long black counter, hanging teal lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-020",
    "title": "뮤즈 반디 20 · 바닥 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black Penacony hotel chair beside her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black silk camisole slipping off her shoulders. She lies on the dark rug wearing nothing while a man lies over her, their bodies pressed together, his hips rolling against hers as her fingers dig into his back.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Penacony hotel room after midnight, a long black desk with stacked hotel brochures, a teal desk lamp, and a tall window over the dreamscape city lights.\n\nA single cool teal lamp against a cold spill from the street, and the desk keeps a long pale smear. Teal and black carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-021",
    "title": "뮤즈 반디 21 · 욕조 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA loose white towel fallen to the floor. She lies back in the warm bath wearing nothing, clear water lapping at her bare skin, while a man kneels between her legs and pushes into her under the water.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nFirefly's Astral Express cabin at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-022",
    "title": "뮤즈 반디 22 · 침대 다리 올린 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished Penacony hotel floor beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black lace bra unhooked and a teal skirt. She lies on her back with her legs hooked over a man's shoulders wearing nothing, his hands gripping her ankles as he drives into her.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nAn Astral Express library at night, polished wooden floor, a rack of practice gear on the wall, and a single teal paper lantern glowing in the corner.\n\nDim teal lamplight from the paper lantern, and the library floor keeps a warm sheen. Black and teal carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-023",
    "title": "뮤즈 반디 23 · 카운터 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the hilltop railing behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA white shirt with the sleeves rolled to the elbow. She lies back on the Penacony hotel desk wearing nothing, a man standing between her legs, his hands holding her thighs as he thrusts into her.\n\nHer lips part in a soft gasp, her head tilts back, and her pink-teal eyes half close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale teal lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her silver-grey hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-024",
    "title": "뮤즈 반디 24 · 카펫 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Penacony hotel desk edge at her hip carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA teal silk robe open at the front. She lies on the dark carpet wearing nothing while a man settles between her legs, his weight pressing her into the floor as their hips meet.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her pink-teal eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a teal ribbon lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull teal line. Teal and black set the palette, and her teal ribbon keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-025",
    "title": "뮤즈 반디 25 · 침대 이불 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the Penacony hotel pillar beside her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black satin slip dress pushed up to her waist. She lies half-buried in the tangled white sheets wearing nothing while a man moves over her, one hand tangled in her silver-grey hair, his hips working in a steady rhythm.\n\nHer teeth sink into her lower lip, her chin stays low, and her pink-teal eyes lock on the camera.\n\nA late-night Penacony hotel bar with a long black counter, hanging teal lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-026",
    "title": "뮤즈 반디 26 · 창가 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black leather jacket over bare skin. She lies on the window seat wearing nothing while a man kneels over her, his hands framing her face as he pushes into her.\n\nHer mouth holds a composed level line, her chin stays level, and her pink-teal eyes look straight down the lens.\n\nA Penacony hotel room after midnight, a long black desk with stacked hotel brochures, a teal desk lamp, and a tall window over the dreamscape city lights.\n\nA single cool teal lamp against a cold spill from the street, and the desk keeps a long pale smear. Teal and black carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-027",
    "title": "뮤즈 반디 27 · 침대 느린 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA teal knit sweater and black underwear. She lies on her back wearing nothing, a man moving over her in slow deep strokes, her hands sliding down his back as she lifts her hips to meet him.\n\nHer lips tremble open, her head drops forward, and her pink-teal eyes lose focus.\n\nFirefly's Astral Express cabin at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-028",
    "title": "뮤즈 반디 28 · 호텔 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black silk camisole and a white shirt. She lies across the hotel bed wearing nothing while a man stands between her legs, his hands on her waist as he thrusts into her.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nAn Astral Express library at night, polished wooden floor, a rack of practice gear on the wall, and a single teal paper lantern glowing in the corner.\n\nDim teal lamplight from the paper lantern, and the library floor keeps a warm sheen. Black and teal carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-029",
    "title": "뮤즈 반디 29 · 침대 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low teal desk lamp behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black silk camisole and a teal skirt. She rides on top of a man lying on the white bed wearing nothing, her hands braced on his chest as her hips roll in slow circles, her silver-grey hair swinging with each movement.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale teal lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her silver-grey hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-030",
    "title": "뮤즈 반디 30 · 소파 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her silver-grey hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA white shirt open at the front. She straddles a man sitting on the low sofa wearing nothing, her knees on either side of his hips, her hands gripping the backrest as she moves against him.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a teal ribbon lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull teal line. Teal and black set the palette, and her teal ribbon keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-031",
    "title": "뮤즈 반디 31 · 의자 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black pencil skirt and a white blouse. She sits astride a man in the Penacony hotel chair wearing nothing, facing him, her arms around his neck as her hips rise and fall.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Penacony hotel bar with a long black counter, hanging teal lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-032",
    "title": "뮤즈 반디 32 · 바닥 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black Penacony hotel chair beside her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA teal silk robe. She rides on top of a man lying on the dark rug wearing nothing, one hand pressed to his chest while the other grips his shoulder, her hips working in a steady rhythm.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Penacony hotel room after midnight, a long black desk with stacked hotel brochures, a teal desk lamp, and a tall window over the dreamscape city lights.\n\nA single cool teal lamp against a cold spill from the street, and the desk keeps a long pale smear. Teal and black carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-033",
    "title": "뮤즈 반디 33 · 욕조 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA loose white towel around her shoulders. She straddles a man sitting in the warm bath wearing nothing, clear water rippling around them, her hands on his shoulders as she moves against him.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nFirefly's Astral Express cabin at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-034",
    "title": "뮤즈 반디 34 · 침대 뒤돌아 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished Penacony hotel floor beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black lace bra and black stockings. She rides on top of a man on the bed wearing nothing, facing away from him, her hands braced on his knees as her hips roll back against him.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nAn Astral Express library at night, polished wooden floor, a rack of practice gear on the wall, and a single teal paper lantern glowing in the corner.\n\nDim teal lamplight from the paper lantern, and the library floor keeps a warm sheen. Black and teal carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-035",
    "title": "뮤즈 반디 35 · 카운터 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the hilltop railing behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA white shirt and a black skirt. She straddles a man leaning back against the Penacony hotel desk wearing nothing, her hands on his shoulders as she takes him in slow deep movements.\n\nHer lips part in a soft gasp, her head tilts back, and her pink-teal eyes half close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale teal lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her silver-grey hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-036",
    "title": "뮤즈 반디 36 · 호텔 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Penacony hotel desk edge at her hip carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black satin slip dress. She rides on top of a man on the hotel bed wearing nothing, her silver-grey hair falling forward over her shoulder, her hands flat on his chest as her hips move in fast circles.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her pink-teal eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a teal ribbon lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull teal line. Teal and black set the palette, and her teal ribbon keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-037",
    "title": "뮤즈 반디 37 · 소파 팔걸이 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the Penacony hotel pillar beside her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA teal sweater slipping off her shoulders. She sits astride a man on the sofa arm wearing nothing, her legs hooked behind his back, her hands tangled in his hair as she rides him.\n\nHer teeth sink into her lower lip, her chin stays low, and her pink-teal eyes lock on the camera.\n\nA late-night Penacony hotel bar with a long black counter, hanging teal lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-038",
    "title": "뮤즈 반디 38 · 침대 무릎 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA white camisole. She kneels over a man on the white bed wearing nothing, her hands gripping the headboard as her hips rise and fall in a steady rhythm.\n\nHer mouth holds a composed level line, her chin stays level, and her pink-teal eyes look straight down the lens.\n\nA Penacony hotel room after midnight, a long black desk with stacked hotel brochures, a teal desk lamp, and a tall window over the dreamscape city lights.\n\nA single cool teal lamp against a cold spill from the street, and the desk keeps a long pale smear. Teal and black carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-039",
    "title": "뮤즈 반디 39 · 발코니 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA thin black nightdress. She straddles a man sitting on the balcony chair wearing nothing, the night air around them, her arms around his neck as she moves against him.\n\nHer lips tremble open, her head drops forward, and her pink-teal eyes lose focus.\n\nFirefly's Astral Express cabin at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-040",
    "title": "뮤즈 반디 40 · 욕실 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA white towel wrapped around her hair. She rides on top of a man sitting on the bath edge wearing nothing, her hands braced on his shoulders, clear water dripping from her skin.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nAn Astral Express library at night, polished wooden floor, a rack of practice gear on the wall, and a single teal paper lantern glowing in the corner.\n\nDim teal lamplight from the paper lantern, and the library floor keeps a warm sheen. Black and teal carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-041",
    "title": "뮤즈 반디 41 · 침대 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low teal desk lamp behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black silk camisole pushed up to her waist. She kneels on the white bed wearing nothing, hands gripping the headboard, while a man kneels behind her, his hands on her hips as he pushes into her from behind.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale teal lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her silver-grey hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-042",
    "title": "뮤즈 반디 42 · 소파 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her silver-grey hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA teal skirt lifted over her hips. She bends over the low sofa wearing nothing, her hands braced on the armrest, while a man stands behind her and thrusts into her.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a teal ribbon lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull teal line. Teal and black set the palette, and her teal ribbon keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-043",
    "title": "뮤즈 반디 43 · 카운터 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA white shirt hanging open. She leans forward over the Penacony hotel desk wearing nothing, her palms flat on the scattered reports, while a man holds her hips and drives into her from behind.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Penacony hotel bar with a long black counter, hanging teal lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-044",
    "title": "뮤즈 반디 44 · 바닥 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black Penacony hotel chair beside her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black lace bra unhooked. She kneels on the dark rug wearing nothing, elbows on the floor, while a man kneels behind her, one hand gripping her silver-grey hair as he pushes into her.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Penacony hotel room after midnight, a long black desk with stacked hotel brochures, a teal desk lamp, and a tall window over the dreamscape city lights.\n\nA single cool teal lamp against a cold spill from the street, and the desk keeps a long pale smear. Teal and black carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-045",
    "title": "뮤즈 반디 45 · 욕조 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA loose white towel on the bath edge. She kneels in the warm bath wearing nothing, hands on the rim, while a man kneels behind her in the water and moves against her.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nFirefly's Astral Express cabin at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-046",
    "title": "뮤즈 반디 46 · 창가 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished Penacony hotel floor beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black pencil skirt around her waist. She bends over the window seat wearing nothing, her hands pressed to the glass, while a man stands behind her and thrusts into her in slow deep strokes.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nAn Astral Express library at night, polished wooden floor, a rack of practice gear on the wall, and a single teal paper lantern glowing in the corner.\n\nDim teal lamplight from the paper lantern, and the library floor keeps a warm sheen. Black and teal carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-047",
    "title": "뮤즈 반디 47 · 침대 엎드린 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the hilltop railing behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA teal knit sweater pushed up her back. She lies face down on the bed wearing nothing, a pillow under her hips, while a man lies over her from behind and pushes into her.\n\nHer lips part in a soft gasp, her head tilts back, and her pink-teal eyes half close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale teal lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her silver-grey hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-048",
    "title": "뮤즈 반디 48 · 호텔 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Penacony hotel desk edge at her hip carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black satin slip dress. She kneels on the hotel bed wearing nothing, hands gripping the pillows, while a man kneels behind her and drives into her.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her pink-teal eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a teal ribbon lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull teal line. Teal and black set the palette, and her teal ribbon keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-049",
    "title": "뮤즈 반디 49 · 의자 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the Penacony hotel pillar beside her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA white blouse and black skirt. She bends over the back of the dark wooden chair wearing nothing, her hands gripping the top rail, while a man stands behind her and moves against her.\n\nHer teeth sink into her lower lip, her chin stays low, and her pink-teal eyes lock on the camera.\n\nA late-night Penacony hotel bar with a long black counter, hanging teal lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-050",
    "title": "뮤즈 반디 50 · 계단 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA white shirt and black trousers. She leans on the stair railing wearing nothing, one foot on a higher step, while a man holds her waist and pushes into her from behind.\n\nHer mouth holds a composed level line, her chin stays level, and her pink-teal eyes look straight down the lens.\n\nA Penacony hotel room after midnight, a long black desk with stacked hotel brochures, a teal desk lamp, and a tall window over the dreamscape city lights.\n\nA single cool teal lamp against a cold spill from the street, and the desk keeps a long pale smear. Teal and black carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-051",
    "title": "뮤즈 반디 51 · 욕실 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black silk robe fallen open. She bends over the marble sink wearing nothing, her hands gripping the counter, while a man stands behind her and thrusts into her.\n\nHer lips tremble open, her head drops forward, and her pink-teal eyes lose focus.\n\nFirefly's Astral Express cabin at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-052",
    "title": "뮤즈 반디 52 · 소파 등받이 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black leather jacket over bare skin. She kneels on the low sofa facing the backrest wearing nothing, her hands gripping it, while a man kneels behind her and drives into her.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nAn Astral Express library at night, polished wooden floor, a rack of practice gear on the wall, and a single teal paper lantern glowing in the corner.\n\nDim teal lamplight from the paper lantern, and the library floor keeps a warm sheen. Black and teal carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-053",
    "title": "뮤즈 반디 53 · 벽 서서 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low teal desk lamp behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA white shirt with the buttons undone. She stands pressed against the Penacony hotel wall wearing nothing, one leg hooked around a man's waist, his hands holding her hips as he pushes into her.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale teal lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her silver-grey hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-054",
    "title": "뮤즈 반디 54 · 창가 서서 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her silver-grey hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black pencil skirt and a white blouse. She stands at the window wearing nothing, her back to the glass, a man in front of her, his hands on her thighs as their hips meet.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a teal ribbon lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull teal line. Teal and black set the palette, and her teal ribbon keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-055",
    "title": "뮤즈 반디 55 · 욕실 서서 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA loose white towel on the floor. She stands under the shower wearing nothing, a man behind her, clear water streaming down both of them as he moves against her from behind.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Penacony hotel bar with a long black counter, hanging teal lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-056",
    "title": "뮤즈 반디 56 · 침대 옆 서서 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black Penacony hotel chair beside her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA teal silk robe. She stands beside the bed wearing nothing, bent forward with her hands on the mattress, while a man stands behind her and thrusts into her.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Penacony hotel room after midnight, a long black desk with stacked hotel brochures, a teal desk lamp, and a tall window over the dreamscape city lights.\n\nA single cool teal lamp against a cold spill from the street, and the desk keeps a long pale smear. Teal and black carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-057",
    "title": "뮤즈 반디 57 · 문 서서 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black silk camisole. She stands pressed against the apartment door wearing nothing, her arms around a man's neck, one leg lifted and hooked over his hip as he pushes into her.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nFirefly's Astral Express cabin at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-058",
    "title": "뮤즈 반디 58 · 발코니 서서 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished Penacony hotel floor beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA thin black nightdress. She stands at the balcony railing wearing nothing, a man behind her, the night city below, his hands gripping the rail beside hers as he moves against her.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nAn Astral Express library at night, polished wooden floor, a rack of practice gear on the wall, and a single teal paper lantern glowing in the corner.\n\nDim teal lamplight from the paper lantern, and the library floor keeps a warm sheen. Black and teal carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-059",
    "title": "뮤즈 반디 59 · 카운터 서서 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the hilltop railing behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA white shirt hanging open over bare skin. She stands leaning back against the Penacony hotel desk wearing nothing, a man between her legs, his hands holding her waist as he drives into her.\n\nHer lips part in a soft gasp, her head tilts back, and her pink-teal eyes half close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale teal lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her silver-grey hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-060",
    "title": "뮤즈 반디 60 · 거울 서서 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Penacony hotel desk edge at her hip carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black lace bra and black stockings. She stands before the tall mirror wearing nothing but the stockings, a man behind her, both of them reflected in the glass as he pushes into her.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her pink-teal eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a teal ribbon lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull teal line. Teal and black set the palette, and her teal ribbon keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-061",
    "title": "뮤즈 반디 61 · 계단 서서 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the Penacony hotel pillar beside her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA teal sweater and black skirt. She stands on the stairs wearing nothing, one hand on the railing, a man below her on the lower step, his hands on her hips as he moves against her.\n\nHer teeth sink into her lower lip, her chin stays low, and her pink-teal eyes lock on the camera.\n\nA late-night Penacony hotel bar with a long black counter, hanging teal lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-062",
    "title": "뮤즈 반디 62 · 호텔 서서 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black satin slip dress pushed up. She stands against the hotel wall wearing nothing, a man pressing her into the wall, her legs wrapped around his waist as he thrusts into her.\n\nHer mouth holds a composed level line, her chin stays level, and her pink-teal eyes look straight down the lens.\n\nA Penacony hotel room after midnight, a long black desk with stacked hotel brochures, a teal desk lamp, and a tall window over the dreamscape city lights.\n\nA single cool teal lamp against a cold spill from the street, and the desk keeps a long pale smear. Teal and black carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-063",
    "title": "뮤즈 반디 63 · 침대 스푼 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black silk camisole. She lies on her side on the white bed wearing nothing, a man curled behind her, his arm around her waist as he pushes into her in a slow rhythm.\n\nHer lips tremble open, her head drops forward, and her pink-teal eyes lose focus.\n\nFirefly's Astral Express cabin at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-064",
    "title": "뮤즈 반디 64 · 소파 스푼 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA teal silk robe. She lies on her side on the low sofa wearing nothing, a man pressed against her back, his hand sliding over her hip as their bodies move together.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nAn Astral Express library at night, polished wooden floor, a rack of practice gear on the wall, and a single teal paper lantern glowing in the corner.\n\nDim teal lamplight from the paper lantern, and the library floor keeps a warm sheen. Black and teal carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-065",
    "title": "뮤즈 반디 65 · 바닥 스푼 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low teal desk lamp behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA white knit sweater. She lies on her side on the dark rug wearing nothing, a man behind her, his breath warm on her neck as he moves against her.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale teal lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her silver-grey hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-066",
    "title": "뮤즈 반디 66 · 욕조 스푼 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her silver-grey hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA loose white towel. She lies on her side in the warm bath wearing nothing, a man behind her in the water, his hands holding her close as he pushes into her.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a teal ribbon lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull teal line. Teal and black set the palette, and her teal ribbon keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-067",
    "title": "뮤즈 반디 67 · 호텔 스푼 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black satin slip dress. She lies on her side on the hotel bed wearing nothing, a man curled behind her, one hand cupping her breast as he moves in slow deep strokes.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Penacony hotel bar with a long black counter, hanging teal lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-068",
    "title": "뮤즈 반디 68 · 침대 이불 스푼 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black Penacony hotel chair beside her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA white shirt open at the front. She lies half-buried in the white sheets wearing nothing, a man behind her, their legs tangled as he thrusts into her from behind.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Penacony hotel room after midnight, a long black desk with stacked hotel brochures, a teal desk lamp, and a tall window over the dreamscape city lights.\n\nA single cool teal lamp against a cold spill from the street, and the desk keeps a long pale smear. Teal and black carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-069",
    "title": "뮤즈 반디 69 · 사무실 오랄 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black leather jacket over a white blouse. She kneels on the Penacony hotel floor wearing nothing but the open jacket, looking up at a man standing before her, her lips parted as she takes him into her mouth.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nFirefly's Astral Express cabin at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-070",
    "title": "뮤즈 반디 70 · 침대 오랄 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished Penacony hotel floor beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA teal silk robe open at the front. She kneels on the white bed wearing nothing, a man standing before her, her hands on his thighs as her mouth moves over him in a slow rhythm.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nAn Astral Express library at night, polished wooden floor, a rack of practice gear on the wall, and a single teal paper lantern glowing in the corner.\n\nDim teal lamplight from the paper lantern, and the library floor keeps a warm sheen. Black and teal carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-071",
    "title": "뮤즈 반디 71 · 소파 오랄 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the hilltop railing behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA white shirt with the collar open. She kneels on the dark rug before the low sofa wearing nothing, a man sitting with his legs apart, her tongue and lips working over him as he grips her silver-grey hair.\n\nHer lips part in a soft gasp, her head tilts back, and her pink-teal eyes half close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale teal lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her silver-grey hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-072",
    "title": "뮤즈 반디 72 · 욕실 오랄 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Penacony hotel desk edge at her hip carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA loose white towel around her shoulders. She kneels on the wet bathroom tiles wearing nothing, clear water dripping from her hair, her mouth moving over a man standing under the shower.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her pink-teal eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a teal ribbon lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull teal line. Teal and black set the palette, and her teal ribbon keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-073",
    "title": "뮤즈 반디 73 · 호텔 오랄 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the Penacony hotel pillar beside her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black silk camisole slipping off her shoulders. She kneels on the hotel bed wearing nothing, a man standing on the floor before her, her hands on his hips as she takes him deep.\n\nHer teeth sink into her lower lip, her chin stays low, and her pink-teal eyes lock on the camera.\n\nA late-night Penacony hotel bar with a long black counter, hanging teal lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-074",
    "title": "뮤즈 반디 74 · 카운터 오랄 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black pencil skirt and a white shirt. She kneels under the Penacony hotel desk wearing nothing, a man sitting in the chair above her, her mouth working over him while her hands rest on his knees.\n\nHer mouth holds a composed level line, her chin stays level, and her pink-teal eyes look straight down the lens.\n\nA Penacony hotel room after midnight, a long black desk with stacked hotel brochures, a teal desk lamp, and a tall window over the dreamscape city lights.\n\nA single cool teal lamp against a cold spill from the street, and the desk keeps a long pale smear. Teal and black carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-075",
    "title": "뮤즈 반디 75 · 침대 단체 두 명 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black silk camisole and teal underwear. She lies on the white bed wearing nothing between two men in black suits, one kissing her neck while the other holds her hips, their hands moving over her body as she arches between them.\n\nHer lips tremble open, her head drops forward, and her pink-teal eyes lose focus.\n\nFirefly's Astral Express cabin at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-076",
    "title": "뮤즈 반디 76 · 소파 단체 두 명 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA white shirt open over bare skin. She sits on the low sofa wearing nothing between two men, one behind her with his hands on her breasts while the other kneels before her and pushes into her.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nAn Astral Express library at night, polished wooden floor, a rack of practice gear on the wall, and a single teal paper lantern glowing in the corner.\n\nDim teal lamplight from the paper lantern, and the library floor keeps a warm sheen. Black and teal carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-077",
    "title": "뮤즈 반디 77 · 욕조 단체 두 명 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low teal desk lamp behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA loose white towel fallen open. She kneels in the warm bath wearing nothing between two men, one behind her thrusting into her while the other stands before her and she takes him into her mouth.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale teal lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her silver-grey hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-078",
    "title": "뮤즈 반디 78 · 사무실 단체 두 명 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her silver-grey hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black pencil skirt pushed up. She lies back on the Penacony hotel counter wearing nothing while two men take turns, one holding her legs apart as he pushes into her while the other kisses her neck.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a teal ribbon lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull teal line. Teal and black set the palette, and her teal ribbon keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-079",
    "title": "뮤즈 반디 79 · 호텔 단체 두 명 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black satin slip dress. She rides on top of one man on the hotel bed wearing nothing while a second man kneels behind her, his hands on her hips as he pushes into her from behind.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Penacony hotel bar with a long black counter, hanging teal lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-080",
    "title": "뮤즈 반디 80 · 바닥 단체 두 명 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black Penacony hotel chair beside her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA teal silk robe. She lies on the dark rug wearing nothing between two men, one moving over her while the other kneels beside her head and she takes him into her mouth.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Penacony hotel room after midnight, a long black desk with stacked hotel brochures, a teal desk lamp, and a tall window over the dreamscape city lights.\n\nA single cool teal lamp against a cold spill from the street, and the desk keeps a long pale smear. Teal and black carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-081",
    "title": "뮤즈 반디 81 · 침대 뒤돌아 단체 두 명 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black lace bra unhooked. She kneels on the bed wearing nothing, facing away from one man behind her who thrusts into her, while a second man stands before her and holds her head.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nFirefly's Astral Express cabin at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-082",
    "title": "뮤즈 반디 82 · 욕실 단체 두 명 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished Penacony hotel floor beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA loose white towel. She stands under the shower wearing nothing between two men, clear water streaming down all three, one kissing her shoulder while the other moves against her from behind.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nAn Astral Express library at night, polished wooden floor, a rack of practice gear on the wall, and a single teal paper lantern glowing in the corner.\n\nDim teal lamplight from the paper lantern, and the library floor keeps a warm sheen. Black and teal carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-083",
    "title": "뮤즈 반디 83 · 창가 단체 두 명 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the hilltop railing behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA white knit sweater pushed up. She stands at the window wearing nothing between two men, one in front of her and one behind her, their hands holding her hips as they move against her together.\n\nHer lips part in a soft gasp, her head tilts back, and her pink-teal eyes half close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale teal lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her silver-grey hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-084",
    "title": "뮤즈 반디 84 · 카운터 단체 두 명 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Penacony hotel desk edge at her hip carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA white shirt and black skirt. She sits on the edge of the Penacony hotel desk wearing nothing while two men stand on either side, one guiding her mouth while the other pushes into her.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her pink-teal eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a teal ribbon lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull teal line. Teal and black set the palette, and her teal ribbon keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-085",
    "title": "뮤즈 반디 85 · 침대 단체 세 명 이상 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the Penacony hotel pillar beside her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black silk camisole torn open. She lies on the white bed wearing nothing surrounded by three men in dark suits, one pushing into her while another takes her mouth and the third holds her hands above her head.\n\nHer teeth sink into her lower lip, her chin stays low, and her pink-teal eyes lock on the camera.\n\nA late-night Penacony hotel bar with a long black counter, hanging teal lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-086",
    "title": "뮤즈 반디 86 · 호텔 단체 세 명 이상 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA teal silk robe fallen to the floor. She kneels on the hotel bed wearing nothing between three men, one behind her thrusting into her, one before her, and one kissing her neck as she moans.\n\nHer mouth holds a composed level line, her chin stays level, and her pink-teal eyes look straight down the lens.\n\nA Penacony hotel room after midnight, a long black desk with stacked hotel brochures, a teal desk lamp, and a tall window over the dreamscape city lights.\n\nA single cool teal lamp against a cold spill from the street, and the desk keeps a long pale smear. Teal and black carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-087",
    "title": "뮤즈 반디 87 · 사무실 단체 세 명 이상 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA white shirt hanging open. She lies back on the Penacony hotel counter wearing nothing while three men surround her, hands all over her body, one moving inside her as the others kiss her breasts and neck.\n\nHer lips tremble open, her head drops forward, and her pink-teal eyes lose focus.\n\nFirefly's Astral Express cabin at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-088",
    "title": "뮤즈 반디 88 · 욕조 단체 세 명 이상 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA loose white towel in the water. She sits in the warm bath wearing nothing between three men, clear water rippling around them, one behind her and two at her sides as they move against her.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nAn Astral Express library at night, polished wooden floor, a rack of practice gear on the wall, and a single teal paper lantern glowing in the corner.\n\nDim teal lamplight from the paper lantern, and the library floor keeps a warm sheen. Black and teal carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-089",
    "title": "뮤즈 반디 89 · 소파 단체 세 명 이상 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low teal desk lamp behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black satin slip dress pushed up. She rides on top of one man on the low sofa wearing nothing while two more men kneel on either side, one guiding her mouth and the other holding her hips.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale teal lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her silver-grey hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-090",
    "title": "뮤즈 반디 90 · 바닥 단체 세 명 이상 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her silver-grey hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black lace bra and black underwear. She lies on the dark rug wearing nothing surrounded by three men, one between her legs thrusting into her while the others press close and kiss her shoulders.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a teal ribbon lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull teal line. Teal and black set the palette, and her teal ribbon keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-091",
    "title": "뮤즈 반디 91 · 사무실 란제리 유혹 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black lace bra and matching black underwear under an open white shirt. She sits back on the corner of the Penacony hotel counter, her legs crossed, one finger tracing the edge of her bra as she looks down the lens.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Penacony hotel bar with a long black counter, hanging teal lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-092",
    "title": "뮤즈 반디 92 · 침대 란제리 유혹 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black Penacony hotel chair beside her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA teal silk camisole and black lace underwear. She lies on her side on the white bed, one hand resting on her hip, the camisole strap slipping off her shoulder.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Penacony hotel room after midnight, a long black desk with stacked hotel brochures, a teal desk lamp, and a tall window over the dreamscape city lights.\n\nA single cool teal lamp against a cold spill from the street, and the desk keeps a long pale smear. Teal and black carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-093",
    "title": "뮤즈 반디 93 · 소파 란제리 유혹 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black satin slip dress with thin straps. She reclines on the low sofa, one leg bent and raised, the hem of the dress riding up her thigh.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nFirefly's Astral Express cabin at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-094",
    "title": "뮤즈 반디 94 · 욕실 란제리 유혹 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished Penacony hotel floor beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black lace bra and a loose white towel around her waist. She stands in the bathroom doorway, steam curling around her, one hand holding the towel in place.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nAn Astral Express library at night, polished wooden floor, a rack of practice gear on the wall, and a single teal paper lantern glowing in the corner.\n\nDim teal lamplight from the paper lantern, and the library floor keeps a warm sheen. Black and teal carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-095",
    "title": "뮤즈 반디 95 · 호텔 란제리 유혹 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the hilltop railing behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA teal silk robe open over black lace underwear. She stands beside the hotel bed, the robe slipping from one shoulder, her silver-grey hair falling forward over her chest.\n\nHer lips part in a soft gasp, her head tilts back, and her pink-teal eyes half close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale teal lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her silver-grey hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-096",
    "title": "뮤즈 반디 96 · 창가 란제리 유혹 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Penacony hotel desk edge at her hip carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA white shirt with only the middle buttons fastened and black underwear. She sits on the window seat, her knees drawn up, the shirt falling open at the collar.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her pink-teal eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a teal ribbon lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull teal line. Teal and black set the palette, and her teal ribbon keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-097",
    "title": "뮤즈 반디 97 · 카운터 란제리 유혹 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the Penacony hotel pillar beside her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black pencil skirt and a black lace bra under an open leather jacket. She leans back against the Penacony hotel desk, her hands braced behind her, her chest pushed forward.\n\nHer teeth sink into her lower lip, her chin stays low, and her pink-teal eyes lock on the camera.\n\nA late-night Penacony hotel bar with a long black counter, hanging teal lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-098",
    "title": "뮤즈 반디 98 · 발코니 란제리 유혹 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA thin black nightdress with lace trim. She leans on the balcony railing at night, the nightdress clinging to her figure, her silver-grey hair blowing in the wind.\n\nHer mouth holds a composed level line, her chin stays level, and her pink-teal eyes look straight down the lens.\n\nA Penacony hotel room after midnight, a long black desk with stacked hotel brochures, a teal desk lamp, and a tall window over the dreamscape city lights.\n\nA single cool teal lamp against a cold spill from the street, and the desk keeps a long pale smear. Teal and black carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-099",
    "title": "뮤즈 반디 99 · 욕조 란제리 유혹 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA black lace bra and a white towel draped over her shoulders. She sits on the edge of the warm bath, one foot in the water, droplets running down her legs.\n\nHer lips tremble open, her head drops forward, and her pink-teal eyes lose focus.\n\nFirefly's Astral Express cabin at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-100",
    "title": "뮤즈 반디 100 · 거울 란제리 유혹 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "firefly",
    "tags": [
      "성인",
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nA teal silk camisole and black stockings. She stands before the tall mirror, one hand lifting her silver-grey hair, the camisole strap hanging loose on her arm.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nAn Astral Express library at night, polished wooden floor, a rack of practice gear on the wall, and a single teal paper lantern glowing in the corner.\n\nDim teal lamplight from the paper lantern, and the library floor keeps a warm sheen. Black and teal carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T001",
    "title": "뮤즈 반디 T01 · 욕조 뒷모습·어깨 너머 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her silver-grey hair falling down her back.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Penacony hotel bar with a long black counter, hanging teal lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T002",
    "title": "뮤즈 반디 T02 · 욕조 뒷모습·로우앵글 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black Penacony hotel chair beside her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her silver-grey hair falling down her back.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Penacony hotel room after midnight, a long black desk with stacked hotel brochures, a teal desk lamp, and a tall window over the dreamscape city lights.\n\nA single cool teal lamp against a cold spill from the street, and the desk keeps a long pale smear. Teal and black carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T003",
    "title": "뮤즈 반디 T03 · 욕조 뒷모습·클로즈업 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her silver-grey hair falling down her back.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nFirefly's Astral Express cabin at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T004",
    "title": "뮤즈 반디 T04 · 욕조 뒷모습·삼사분면 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished Penacony hotel floor beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her silver-grey hair falling down her back.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nAn Astral Express library at night, polished wooden floor, a rack of practice gear on the wall, and a single teal paper lantern glowing in the corner.\n\nDim teal lamplight from the paper lantern, and the library floor keeps a warm sheen. Black and teal carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T005",
    "title": "뮤즈 반디 T05 · 욕조 뒷모습·거울 앞 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the hilltop railing behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her silver-grey hair falling down her back.\n\nHer lips part in a soft gasp, her head tilts back, and her pink-teal eyes half close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale teal lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her silver-grey hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T006",
    "title": "뮤즈 반디 T06 · 라텍스 뒷모습·어깨 너머 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Penacony hotel desk edge at her hip carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She is seen from behind in a glossy black latex suit, the tight material catching the light, her silver-grey hair over one shoulder, one hand resting on her hip.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her pink-teal eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a teal ribbon lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull teal line. Teal and black set the palette, and her teal ribbon keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T007",
    "title": "뮤즈 반디 T07 · 라텍스 뒷모습·로우앵글 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the Penacony hotel pillar beside her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She is seen from behind in a glossy black latex suit, the tight material catching the light, her silver-grey hair over one shoulder, one hand resting on her hip.\n\nHer teeth sink into her lower lip, her chin stays low, and her pink-teal eyes lock on the camera.\n\nA late-night Penacony hotel bar with a long black counter, hanging teal lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T008",
    "title": "뮤즈 반디 T08 · 라텍스 뒷모습·클로즈업 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She is seen from behind in a glossy black latex suit, the tight material catching the light, her silver-grey hair over one shoulder, one hand resting on her hip.\n\nHer mouth holds a composed level line, her chin stays level, and her pink-teal eyes look straight down the lens.\n\nA Penacony hotel room after midnight, a long black desk with stacked hotel brochures, a teal desk lamp, and a tall window over the dreamscape city lights.\n\nA single cool teal lamp against a cold spill from the street, and the desk keeps a long pale smear. Teal and black carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T009",
    "title": "뮤즈 반디 T09 · 라텍스 뒷모습·삼사분면 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She is seen from behind in a glossy black latex suit, the tight material catching the light, her silver-grey hair over one shoulder, one hand resting on her hip.\n\nHer lips tremble open, her head drops forward, and her pink-teal eyes lose focus.\n\nFirefly's Astral Express cabin at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T010",
    "title": "뮤즈 반디 T10 · 라텍스 뒷모습·거울 앞 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She is seen from behind in a glossy black latex suit, the tight material catching the light, her silver-grey hair over one shoulder, one hand resting on her hip.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nAn Astral Express library at night, polished wooden floor, a rack of practice gear on the wall, and a single teal paper lantern glowing in the corner.\n\nDim teal lamplight from the paper lantern, and the library floor keeps a warm sheen. Black and teal carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T011",
    "title": "뮤즈 반디 T11 · 경기 수영복·어깨 너머 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low teal desk lamp behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She stands in a dark competition swimsuit with pale teal side panels, one arm raised, water droplets running down her arm and shoulder.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale teal lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her silver-grey hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T012",
    "title": "뮤즈 반디 T12 · 경기 수영복·로우앵글 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her silver-grey hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She stands in a dark competition swimsuit with pale teal side panels, one arm raised, water droplets running down her arm and shoulder.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a teal ribbon lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull teal line. Teal and black set the palette, and her teal ribbon keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T013",
    "title": "뮤즈 반디 T13 · 경기 수영복·클로즈업 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She stands in a dark competition swimsuit with pale teal side panels, one arm raised, water droplets running down her arm and shoulder.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Penacony hotel bar with a long black counter, hanging teal lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T014",
    "title": "뮤즈 반디 T14 · 경기 수영복·삼사분면 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black Penacony hotel chair beside her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She stands in a dark competition swimsuit with pale teal side panels, one arm raised, water droplets running down her arm and shoulder.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Penacony hotel room after midnight, a long black desk with stacked hotel brochures, a teal desk lamp, and a tall window over the dreamscape city lights.\n\nA single cool teal lamp against a cold spill from the street, and the desk keeps a long pale smear. Teal and black carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T015",
    "title": "뮤즈 반디 T15 · 경기 수영복·거울 앞 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She stands in a dark competition swimsuit with pale teal side panels, one arm raised, water droplets running down her arm and shoulder.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nFirefly's Astral Express cabin at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T016",
    "title": "뮤즈 반디 T16 · 옷 갈아입기 뒷모습·어깨 너머 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished Penacony hotel floor beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nAn Astral Express library at night, polished wooden floor, a rack of practice gear on the wall, and a single teal paper lantern glowing in the corner.\n\nDim teal lamplight from the paper lantern, and the library floor keeps a warm sheen. Black and teal carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T017",
    "title": "뮤즈 반디 T17 · 옷 갈아입기 뒷모습·로우앵글 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the hilltop railing behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist.\n\nHer lips part in a soft gasp, her head tilts back, and her pink-teal eyes half close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale teal lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her silver-grey hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T018",
    "title": "뮤즈 반디 T18 · 옷 갈아입기 뒷모습·클로즈업 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Penacony hotel desk edge at her hip carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her pink-teal eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a teal ribbon lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull teal line. Teal and black set the palette, and her teal ribbon keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T019",
    "title": "뮤즈 반디 T19 · 옷 갈아입기 뒷모습·삼사분면 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the Penacony hotel pillar beside her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist.\n\nHer teeth sink into her lower lip, her chin stays low, and her pink-teal eyes lock on the camera.\n\nA late-night Penacony hotel bar with a long black counter, hanging teal lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T020",
    "title": "뮤즈 반디 T20 · 옷 갈아입기 뒷모습·거울 앞 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist.\n\nHer mouth holds a composed level line, her chin stays level, and her pink-teal eyes look straight down the lens.\n\nA Penacony hotel room after midnight, a long black desk with stacked hotel brochures, a teal desk lamp, and a tall window over the dreamscape city lights.\n\nA single cool teal lamp against a cold spill from the street, and the desk keeps a long pale smear. Teal and black carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T021",
    "title": "뮤즈 반디 T21 · 자전거 뒷모습·어깨 너머 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her silver-grey hair tucked under a small cap.\n\nHer lips tremble open, her head drops forward, and her pink-teal eyes lose focus.\n\nFirefly's Astral Express cabin at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T022",
    "title": "뮤즈 반디 T22 · 자전거 뒷모습·로우앵글 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her silver-grey hair tucked under a small cap.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nAn Astral Express library at night, polished wooden floor, a rack of practice gear on the wall, and a single teal paper lantern glowing in the corner.\n\nDim teal lamplight from the paper lantern, and the library floor keeps a warm sheen. Black and teal carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T023",
    "title": "뮤즈 반디 T23 · 자전거 뒷모습·클로즈업 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low teal desk lamp behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her silver-grey hair tucked under a small cap.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale teal lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her silver-grey hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T024",
    "title": "뮤즈 반디 T24 · 자전거 뒷모습·삼사분면 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her silver-grey hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her silver-grey hair tucked under a small cap.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a teal ribbon lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull teal line. Teal and black set the palette, and her teal ribbon keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T025",
    "title": "뮤즈 반디 T25 · 자전거 뒷모습·거울 앞 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her silver-grey hair tucked under a small cap.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Penacony hotel bar with a long black counter, hanging teal lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T026",
    "title": "뮤즈 반디 T26 · 얼굴 클로즈업·어깨 너머 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black Penacony hotel chair beside her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, A close crop on her face, pink-teal eyes looking up, a large dark can held close in the foreground, her cheeks flushed.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Penacony hotel room after midnight, a long black desk with stacked hotel brochures, a teal desk lamp, and a tall window over the dreamscape city lights.\n\nA single cool teal lamp against a cold spill from the street, and the desk keeps a long pale smear. Teal and black carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T027",
    "title": "뮤즈 반디 T27 · 얼굴 클로즈업·로우앵글 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, A close crop on her face, pink-teal eyes looking up, a large dark can held close in the foreground, her cheeks flushed.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nFirefly's Astral Express cabin at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T028",
    "title": "뮤즈 반디 T28 · 얼굴 클로즈업·클로즈업 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished Penacony hotel floor beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, A close crop on her face, pink-teal eyes looking up, a large dark can held close in the foreground, her cheeks flushed.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nAn Astral Express library at night, polished wooden floor, a rack of practice gear on the wall, and a single teal paper lantern glowing in the corner.\n\nDim teal lamplight from the paper lantern, and the library floor keeps a warm sheen. Black and teal carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T029",
    "title": "뮤즈 반디 T29 · 얼굴 클로즈업·삼사분면 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the hilltop railing behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, A close crop on her face, pink-teal eyes looking up, a large dark can held close in the foreground, her cheeks flushed.\n\nHer lips part in a soft gasp, her head tilts back, and her pink-teal eyes half close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale teal lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her silver-grey hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T030",
    "title": "뮤즈 반디 T30 · 얼굴 클로즈업·거울 앞 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Penacony hotel desk edge at her hip carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, A close crop on her face, pink-teal eyes looking up, a large dark can held close in the foreground, her cheeks flushed.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her pink-teal eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a teal ribbon lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull teal line. Teal and black set the palette, and her teal ribbon keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T031",
    "title": "뮤즈 반디 T31 · 서핑보드 가리기·어깨 너머 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the Penacony hotel pillar beside her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board.\n\nHer teeth sink into her lower lip, her chin stays low, and her pink-teal eyes lock on the camera.\n\nA late-night Penacony hotel bar with a long black counter, hanging teal lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T032",
    "title": "뮤즈 반디 T32 · 서핑보드 가리기·로우앵글 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board.\n\nHer mouth holds a composed level line, her chin stays level, and her pink-teal eyes look straight down the lens.\n\nA Penacony hotel room after midnight, a long black desk with stacked hotel brochures, a teal desk lamp, and a tall window over the dreamscape city lights.\n\nA single cool teal lamp against a cold spill from the street, and the desk keeps a long pale smear. Teal and black carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T033",
    "title": "뮤즈 반디 T33 · 서핑보드 가리기·클로즈업 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board.\n\nHer lips tremble open, her head drops forward, and her pink-teal eyes lose focus.\n\nFirefly's Astral Express cabin at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T034",
    "title": "뮤즈 반디 T34 · 서핑보드 가리기·삼사분면 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nAn Astral Express library at night, polished wooden floor, a rack of practice gear on the wall, and a single teal paper lantern glowing in the corner.\n\nDim teal lamplight from the paper lantern, and the library floor keeps a warm sheen. Black and teal carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T035",
    "title": "뮤즈 반디 T35 · 서핑보드 가리기·거울 앞 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low teal desk lamp behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale teal lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her silver-grey hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T036",
    "title": "뮤즈 반디 T36 · 라운저 비키니·어깨 너머 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her silver-grey hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with a teal flower shading her face, her legs stretched out and crossed at the ankles.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a teal ribbon lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull teal line. Teal and black set the palette, and her teal ribbon keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T037",
    "title": "뮤즈 반디 T37 · 라운저 비키니·로우앵글 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with a teal flower shading her face, her legs stretched out and crossed at the ankles.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Penacony hotel bar with a long black counter, hanging teal lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T038",
    "title": "뮤즈 반디 T38 · 라운저 비키니·클로즈업 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black Penacony hotel chair beside her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with a teal flower shading her face, her legs stretched out and crossed at the ankles.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Penacony hotel room after midnight, a long black desk with stacked hotel brochures, a teal desk lamp, and a tall window over the dreamscape city lights.\n\nA single cool teal lamp against a cold spill from the street, and the desk keeps a long pale smear. Teal and black carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T039",
    "title": "뮤즈 반디 T39 · 라운저 비키니·삼사분면 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with a teal flower shading her face, her legs stretched out and crossed at the ankles.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nFirefly's Astral Express cabin at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T040",
    "title": "뮤즈 반디 T40 · 라운저 비키니·거울 앞 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished Penacony hotel floor beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with a teal flower shading her face, her legs stretched out and crossed at the ankles.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nAn Astral Express library at night, polished wooden floor, a rack of practice gear on the wall, and a single teal paper lantern glowing in the corner.\n\nDim teal lamplight from the paper lantern, and the library floor keeps a warm sheen. Black and teal carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T041",
    "title": "뮤즈 반디 T41 · 책으로 가리기·어깨 너머 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the hilltop railing behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it.\n\nHer lips part in a soft gasp, her head tilts back, and her pink-teal eyes half close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale teal lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her silver-grey hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T042",
    "title": "뮤즈 반디 T42 · 책으로 가리기·로우앵글 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Penacony hotel desk edge at her hip carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her pink-teal eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a teal ribbon lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull teal line. Teal and black set the palette, and her teal ribbon keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T043",
    "title": "뮤즈 반디 T43 · 책으로 가리기·클로즈업 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the Penacony hotel pillar beside her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it.\n\nHer teeth sink into her lower lip, her chin stays low, and her pink-teal eyes lock on the camera.\n\nA late-night Penacony hotel bar with a long black counter, hanging teal lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T044",
    "title": "뮤즈 반디 T44 · 책으로 가리기·삼사분면 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it.\n\nHer mouth holds a composed level line, her chin stays level, and her pink-teal eyes look straight down the lens.\n\nA Penacony hotel room after midnight, a long black desk with stacked hotel brochures, a teal desk lamp, and a tall window over the dreamscape city lights.\n\nA single cool teal lamp against a cold spill from the street, and the desk keeps a long pale smear. Teal and black carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T045",
    "title": "뮤즈 반디 T45 · 책으로 가리기·거울 앞 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it.\n\nHer lips tremble open, her head drops forward, and her pink-teal eyes lose focus.\n\nFirefly's Astral Express cabin at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T046",
    "title": "뮤즈 반디 T46 · 팔로 가리기 비키니·어깨 너머 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She stands on the beach in a teal bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her silver-grey hair blowing in the sea wind.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nAn Astral Express library at night, polished wooden floor, a rack of practice gear on the wall, and a single teal paper lantern glowing in the corner.\n\nDim teal lamplight from the paper lantern, and the library floor keeps a warm sheen. Black and teal carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T047",
    "title": "뮤즈 반디 T47 · 팔로 가리기 비키니·로우앵글 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low teal desk lamp behind her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She stands on the beach in a teal bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her silver-grey hair blowing in the sea wind.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale teal lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her silver-grey hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T048",
    "title": "뮤즈 반디 T48 · 팔로 가리기 비키니·클로즈업 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her silver-grey hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She stands on the beach in a teal bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her silver-grey hair blowing in the sea wind.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a teal ribbon lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull teal line. Teal and black set the palette, and her teal ribbon keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T049",
    "title": "뮤즈 반디 T49 · 팔로 가리기 비키니·삼사분면 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She stands on the beach in a teal bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her silver-grey hair blowing in the sea wind.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Penacony hotel bar with a long black counter, hanging teal lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and teal carry the frame, and her silver-grey hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-FIREFLY-T050",
    "title": "뮤즈 반디 T50 · 팔로 가리기 비키니·거울 앞 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "firefly",
    "tags": [
      "카라 애니메",
      "반디",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black Penacony hotel chair beside her carrying the lens height\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She stands on the beach in a teal bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her silver-grey hair blowing in the sea wind.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Penacony hotel room after midnight, a long black desk with stacked hotel brochures, a teal desk lamp, and a tall window over the dreamscape city lights.\n\nA single cool teal lamp against a cold spill from the street, and the desk keeps a long pale smear. Teal and black carry the frame, and her teal ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-001",
    "title": "뮤즈 제이드 01 · 사무실 거울 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA white shirt open over a black camisole and white shorts. She stands before the tall Bonajade Exchange mirror wearing nothing, one hand sliding down her own stomach while the other cups her breast, her hips rocking slowly against her own touch.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Bonajade Exchange bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-002",
    "title": "뮤즈 제이드 02 · 샤워 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black IPC office chair beside her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA emerald ribbon tied at her collar. She stands under the running shower wearing nothing, clear water streaming down her bare body, one hand braced on the wet tiles while the other moves between her thighs, her head tilted back under the spray.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Bonajade Exchange pawnshop office after midnight, a long black ledger desk with stacked loan contracts, an emerald desk lamp, and a tall window over the Penacony city lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-003",
    "title": "뮤즈 제이드 03 · 침대 위 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA emerald silk camisole and black lace underwear. She lies on her back on the white bed wearing nothing, knees drawn up and falling open, one hand teasing her own breast while the other moves in a slow steady rhythm between her legs.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nJade's IPC office at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-004",
    "title": "뮤즈 제이드 04 · 소파 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished Bonajade Exchange marble floor beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black tailored suit with the jacket open over a white blouse. She sits astride the low sofa wearing nothing, her hands gripping the armrests as her hips roll in slow circles.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nAn IPC archive room at night, polished wooden floor, a rack of sealed ledgers on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-005",
    "title": "뮤즈 제이드 05 · 욕조 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the IPC rooftop railing behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA loose white towel draped over her shoulders. She sinks into the warm bath wearing nothing, clear water around her bare shoulders, one hand sliding under the water while her head rests back on the rim.\n\nHer lips part in a soft gasp, her head tilts back, and her violet eyes half close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long dark hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-006",
    "title": "뮤즈 제이드 06 · 창가 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Bonajade Exchange ledger desk edge at her hip carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black pencil skirt and a white shirt with the buttons undone. She kneels on the window seat wearing nothing, one hand pressed to the glass while the other moves between her thighs.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her violet eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a jade ring lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her jade ring keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-007",
    "title": "뮤즈 제이드 07 · 의자 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the Bonajade Exchange pillar beside her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA emerald blouse and a black skirt. She sits astride the dark wooden chair wearing nothing, facing its back, her hands gripping the top rail as her hips roll in slow circles.\n\nHer teeth sink into her lower lip, her chin stays low, and her violet eyes lock on the camera.\n\nA late-night Bonajade Exchange bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-008",
    "title": "뮤즈 제이드 08 · 바닥 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black silk camisole with thin straps. She lies on the dark rug wearing nothing, one arm thrown over her eyes, her free hand moving steadily while her hips lift off the floor.\n\nHer mouth holds a composed level line, her chin stays level, and her violet eyes look straight down the lens.\n\nA Bonajade Exchange pawnshop office after midnight, a long black ledger desk with stacked loan contracts, an emerald desk lamp, and a tall window over the Penacony city lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-009",
    "title": "뮤즈 제이드 09 · 침대 엎드린 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA emerald knit sweater slipping off one shoulder. She lies face down on the bed wearing nothing, a white pillow clutched to her chest, her hips grinding slowly against the mattress edge.\n\nHer lips tremble open, her head drops forward, and her violet eyes lose focus.\n\nJade's IPC office at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-010",
    "title": "뮤즈 제이드 10 · 화장대 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black lace bra and black stockings. She sits before the vanity mirror wearing nothing but the black stockings, one leg propped on the stool, her fingers moving while she watches herself in the glass.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nAn IPC archive room at night, polished wooden floor, a rack of sealed ledgers on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-011",
    "title": "뮤즈 제이드 11 · 수건 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low emerald desk lamp behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA loose white towel wrapped around her body. She sits on the white bed wrapped only in the towel that has slipped open, one hand holding the towel to her chest while the other moves beneath it.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long dark hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-012",
    "title": "뮤즈 제이드 12 · 베개 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her long dark hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black satin slip dress. She lies on her stomach hugging a emerald pillow wearing nothing, her hips pressing and rocking against the pillow in a slow rhythm.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a jade ring lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her jade ring keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-013",
    "title": "뮤즈 제이드 13 · 세면대 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA white shirt hanging open over bare skin. She leans against the white marble sink wearing nothing, one hand gripping the counter while the other moves between her legs.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Bonajade Exchange bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-014",
    "title": "뮤즈 제이드 14 · 침대 옆 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black IPC office chair beside her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA emerald silk robe. She kneels beside the bed wearing nothing, elbows on the mattress, one hand moving between her thighs while her forehead rests on her folded arms.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Bonajade Exchange pawnshop office after midnight, a long black ledger desk with stacked loan contracts, an emerald desk lamp, and a tall window over the Penacony city lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-015",
    "title": "뮤즈 제이드 15 · 카운터 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black leather jacket over a emerald camisole. She sits on the edge of the Bonajade Exchange desk wearing nothing, legs dangling, one hand braced behind her on the counter while the other moves in a steady rhythm.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nJade's IPC office at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-016",
    "title": "뮤즈 제이드 16 · 발코니 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished Bonajade Exchange marble floor beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA thin black nightdress. She leans on the balcony railing wearing nothing, the night air on her bare skin, one hand gripping the rail while the other moves between her legs.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nAn IPC archive room at night, polished wooden floor, a rack of sealed ledgers on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-017",
    "title": "뮤즈 제이드 17 · 침대 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the IPC rooftop railing behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA white shirt open over a black silk camisole. She lies on her back on the white bed wearing nothing while a man in a black suit kneels between her legs, his hands holding her hips as he pushes into her in a slow deep rhythm, her legs wrapped around his waist.\n\nHer lips part in a soft gasp, her head tilts back, and her violet eyes half close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long dark hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-018",
    "title": "뮤즈 제이드 18 · 사무실 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Bonajade Exchange ledger desk edge at her hip carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black pencil skirt pushed up around her waist. She lies on her back on the Bonajade Exchange counter wearing nothing while a man leans over her, one arm braced beside her head, his hips moving against hers as she arches her back and clutches his shoulders.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her violet eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a jade ring lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her jade ring keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-019",
    "title": "뮤즈 제이드 19 · 소파 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the Bonajade Exchange pillar beside her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA emerald blouse with the buttons undone. She lies back on the low white sofa wearing nothing while a man kneels between her thighs, his hands photeling her wrists to the cushions as he thrusts into her.\n\nHer teeth sink into her lower lip, her chin stays low, and her violet eyes lock on the camera.\n\nA late-night Bonajade Exchange bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-020",
    "title": "뮤즈 제이드 20 · 바닥 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black silk camisole slipping off her shoulders. She lies on the dark rug wearing nothing while a man lies over her, their bodies pressed together, his hips rolling against hers as her fingers dig into his back.\n\nHer mouth holds a composed level line, her chin stays level, and her violet eyes look straight down the lens.\n\nA Bonajade Exchange pawnshop office after midnight, a long black ledger desk with stacked loan contracts, an emerald desk lamp, and a tall window over the Penacony city lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-021",
    "title": "뮤즈 제이드 21 · 욕조 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA loose white towel fallen to the floor. She lies back in the warm bath wearing nothing, clear water lapping at her bare skin, while a man kneels between her legs and pushes into her under the water.\n\nHer lips tremble open, her head drops forward, and her violet eyes lose focus.\n\nJade's IPC office at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-022",
    "title": "뮤즈 제이드 22 · 침대 다리 올린 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black lace bra unhooked and a emerald skirt. She lies on her back with her legs hooked over a man's shoulders wearing nothing, his hands gripping her ankles as he drives into her.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nAn IPC archive room at night, polished wooden floor, a rack of sealed ledgers on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-023",
    "title": "뮤즈 제이드 23 · 카운터 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low emerald desk lamp behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA white shirt with the sleeves rolled to the elbow. She lies back on the Bonajade Exchange desk wearing nothing, a man standing between her legs, his hands holding her thighs as he thrusts into her.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long dark hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-024",
    "title": "뮤즈 제이드 24 · 카펫 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her long dark hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA emerald silk robe open at the front. She lies on the dark carpet wearing nothing while a man settles between her legs, his weight pressing her into the floor as their hips meet.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a jade ring lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her jade ring keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-025",
    "title": "뮤즈 제이드 25 · 침대 이불 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black satin slip dress pushed up to her waist. She lies half-buried in the tangled white sheets wearing nothing while a man moves over her, one hand tangled in her long dark hair, his hips working in a steady rhythm.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Bonajade Exchange bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-026",
    "title": "뮤즈 제이드 26 · 창가 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black IPC office chair beside her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black leather jacket over bare skin. She lies on the window seat wearing nothing while a man kneels over her, his hands framing her face as he pushes into her.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Bonajade Exchange pawnshop office after midnight, a long black ledger desk with stacked loan contracts, an emerald desk lamp, and a tall window over the Penacony city lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-027",
    "title": "뮤즈 제이드 27 · 침대 느린 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA emerald knit sweater and black underwear. She lies on her back wearing nothing, a man moving over her in slow deep strokes, her hands sliding down his back as she lifts her hips to meet him.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nJade's IPC office at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-028",
    "title": "뮤즈 제이드 28 · 호텔 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished Bonajade Exchange marble floor beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black silk camisole and a white shirt. She lies across the hotel bed wearing nothing while a man stands between her legs, his hands on her waist as he thrusts into her.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nAn IPC archive room at night, polished wooden floor, a rack of sealed ledgers on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-029",
    "title": "뮤즈 제이드 29 · 침대 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the IPC rooftop railing behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black silk camisole and a emerald skirt. She rides on top of a man lying on the white bed wearing nothing, her hands braced on his chest as her hips roll in slow circles, her long dark hair swinging with each movement.\n\nHer lips part in a soft gasp, her head tilts back, and her violet eyes half close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long dark hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-030",
    "title": "뮤즈 제이드 30 · 소파 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Bonajade Exchange ledger desk edge at her hip carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA white shirt open at the front. She straddles a man sitting on the low sofa wearing nothing, her knees on either side of his hips, her hands gripping the backrest as she moves against him.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her violet eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a jade ring lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her jade ring keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-031",
    "title": "뮤즈 제이드 31 · 의자 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the Bonajade Exchange pillar beside her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black pencil skirt and a white blouse. She sits astride a man in the Bonajade Exchange chair wearing nothing, facing him, her arms around his neck as her hips rise and fall.\n\nHer teeth sink into her lower lip, her chin stays low, and her violet eyes lock on the camera.\n\nA late-night Bonajade Exchange bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-032",
    "title": "뮤즈 제이드 32 · 바닥 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA emerald silk robe. She rides on top of a man lying on the dark rug wearing nothing, one hand pressed to his chest while the other grips his shoulder, her hips working in a steady rhythm.\n\nHer mouth holds a composed level line, her chin stays level, and her violet eyes look straight down the lens.\n\nA Bonajade Exchange pawnshop office after midnight, a long black ledger desk with stacked loan contracts, an emerald desk lamp, and a tall window over the Penacony city lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-033",
    "title": "뮤즈 제이드 33 · 욕조 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA loose white towel around her shoulders. She straddles a man sitting in the warm bath wearing nothing, clear water rippling around them, her hands on his shoulders as she moves against him.\n\nHer lips tremble open, her head drops forward, and her violet eyes lose focus.\n\nJade's IPC office at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-034",
    "title": "뮤즈 제이드 34 · 침대 뒤돌아 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black lace bra and black stockings. She rides on top of a man on the bed wearing nothing, facing away from him, her hands braced on his knees as her hips roll back against him.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nAn IPC archive room at night, polished wooden floor, a rack of sealed ledgers on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-035",
    "title": "뮤즈 제이드 35 · 카운터 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low emerald desk lamp behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA white shirt and a black skirt. She straddles a man leaning back against the Bonajade Exchange desk wearing nothing, her hands on his shoulders as she takes him in slow deep movements.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long dark hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-036",
    "title": "뮤즈 제이드 36 · 호텔 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her long dark hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black satin slip dress. She rides on top of a man on the hotel bed wearing nothing, her long dark hair falling forward over her shoulder, her hands flat on his chest as her hips move in fast circles.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a jade ring lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her jade ring keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-037",
    "title": "뮤즈 제이드 37 · 소파 팔걸이 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA emerald sweater slipping off her shoulders. She sits astride a man on the sofa arm wearing nothing, her legs hooked behind his back, her hands tangled in his hair as she rides him.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Bonajade Exchange bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-038",
    "title": "뮤즈 제이드 38 · 침대 무릎 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black IPC office chair beside her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA white camisole. She kneels over a man on the white bed wearing nothing, her hands gripping the headboard as her hips rise and fall in a steady rhythm.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Bonajade Exchange pawnshop office after midnight, a long black ledger desk with stacked loan contracts, an emerald desk lamp, and a tall window over the Penacony city lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-039",
    "title": "뮤즈 제이드 39 · 발코니 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA thin black nightdress. She straddles a man sitting on the balcony chair wearing nothing, the night air around them, her arms around his neck as she moves against him.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nJade's IPC office at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-040",
    "title": "뮤즈 제이드 40 · 욕실 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished Bonajade Exchange marble floor beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA white towel wrapped around her hair. She rides on top of a man sitting on the bath edge wearing nothing, her hands braced on his shoulders, clear water dripping from her skin.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nAn IPC archive room at night, polished wooden floor, a rack of sealed ledgers on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-041",
    "title": "뮤즈 제이드 41 · 침대 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the IPC rooftop railing behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black silk camisole pushed up to her waist. She kneels on the white bed wearing nothing, hands gripping the headboard, while a man kneels behind her, his hands on her hips as he pushes into her from behind.\n\nHer lips part in a soft gasp, her head tilts back, and her violet eyes half close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long dark hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-042",
    "title": "뮤즈 제이드 42 · 소파 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Bonajade Exchange ledger desk edge at her hip carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA emerald skirt lifted over her hips. She bends over the low sofa wearing nothing, her hands braced on the armrest, while a man stands behind her and thrusts into her.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her violet eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a jade ring lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her jade ring keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-043",
    "title": "뮤즈 제이드 43 · 카운터 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the Bonajade Exchange pillar beside her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA white shirt hanging open. She leans forward over the Bonajade Exchange desk wearing nothing, her palms flat on the scattered reports, while a man holds her hips and drives into her from behind.\n\nHer teeth sink into her lower lip, her chin stays low, and her violet eyes lock on the camera.\n\nA late-night Bonajade Exchange bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-044",
    "title": "뮤즈 제이드 44 · 바닥 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black lace bra unhooked. She kneels on the dark rug wearing nothing, elbows on the floor, while a man kneels behind her, one hand gripping her long dark hair as he pushes into her.\n\nHer mouth holds a composed level line, her chin stays level, and her violet eyes look straight down the lens.\n\nA Bonajade Exchange pawnshop office after midnight, a long black ledger desk with stacked loan contracts, an emerald desk lamp, and a tall window over the Penacony city lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-045",
    "title": "뮤즈 제이드 45 · 욕조 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA loose white towel on the bath edge. She kneels in the warm bath wearing nothing, hands on the rim, while a man kneels behind her in the water and moves against her.\n\nHer lips tremble open, her head drops forward, and her violet eyes lose focus.\n\nJade's IPC office at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-046",
    "title": "뮤즈 제이드 46 · 창가 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black pencil skirt around her waist. She bends over the window seat wearing nothing, her hands pressed to the glass, while a man stands behind her and thrusts into her in slow deep strokes.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nAn IPC archive room at night, polished wooden floor, a rack of sealed ledgers on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-047",
    "title": "뮤즈 제이드 47 · 침대 엎드린 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low emerald desk lamp behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA emerald knit sweater pushed up her back. She lies face down on the bed wearing nothing, a pillow under her hips, while a man lies over her from behind and pushes into her.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long dark hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-048",
    "title": "뮤즈 제이드 48 · 호텔 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her long dark hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black satin slip dress. She kneels on the hotel bed wearing nothing, hands gripping the pillows, while a man kneels behind her and drives into her.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a jade ring lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her jade ring keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-049",
    "title": "뮤즈 제이드 49 · 의자 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA white blouse and black skirt. She bends over the back of the dark wooden chair wearing nothing, her hands gripping the top rail, while a man stands behind her and moves against her.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Bonajade Exchange bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-050",
    "title": "뮤즈 제이드 50 · 계단 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black IPC office chair beside her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA white shirt and black trousers. She leans on the stair railing wearing nothing, one foot on a higher step, while a man holds her waist and pushes into her from behind.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Bonajade Exchange pawnshop office after midnight, a long black ledger desk with stacked loan contracts, an emerald desk lamp, and a tall window over the Penacony city lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-051",
    "title": "뮤즈 제이드 51 · 욕실 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black silk robe fallen open. She bends over the marble sink wearing nothing, her hands gripping the counter, while a man stands behind her and thrusts into her.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nJade's IPC office at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-052",
    "title": "뮤즈 제이드 52 · 소파 등받이 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished Bonajade Exchange marble floor beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black leather jacket over bare skin. She kneels on the low sofa facing the backrest wearing nothing, her hands gripping it, while a man kneels behind her and drives into her.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nAn IPC archive room at night, polished wooden floor, a rack of sealed ledgers on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-053",
    "title": "뮤즈 제이드 53 · 벽 서서 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the IPC rooftop railing behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA white shirt with the buttons undone. She stands pressed against the Bonajade Exchange wall wearing nothing, one leg hooked around a man's waist, his hands holding her hips as he pushes into her.\n\nHer lips part in a soft gasp, her head tilts back, and her violet eyes half close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long dark hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-054",
    "title": "뮤즈 제이드 54 · 창가 서서 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Bonajade Exchange ledger desk edge at her hip carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black pencil skirt and a white blouse. She stands at the window wearing nothing, her back to the glass, a man in front of her, his hands on her thighs as their hips meet.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her violet eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a jade ring lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her jade ring keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-055",
    "title": "뮤즈 제이드 55 · 욕실 서서 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the Bonajade Exchange pillar beside her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA loose white towel on the floor. She stands under the shower wearing nothing, a man behind her, clear water streaming down both of them as he moves against her from behind.\n\nHer teeth sink into her lower lip, her chin stays low, and her violet eyes lock on the camera.\n\nA late-night Bonajade Exchange bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-056",
    "title": "뮤즈 제이드 56 · 침대 옆 서서 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA emerald silk robe. She stands beside the bed wearing nothing, bent forward with her hands on the mattress, while a man stands behind her and thrusts into her.\n\nHer mouth holds a composed level line, her chin stays level, and her violet eyes look straight down the lens.\n\nA Bonajade Exchange pawnshop office after midnight, a long black ledger desk with stacked loan contracts, an emerald desk lamp, and a tall window over the Penacony city lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-057",
    "title": "뮤즈 제이드 57 · 문 서서 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black silk camisole. She stands pressed against the apartment door wearing nothing, her arms around a man's neck, one leg lifted and hooked over his hip as he pushes into her.\n\nHer lips tremble open, her head drops forward, and her violet eyes lose focus.\n\nJade's IPC office at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-058",
    "title": "뮤즈 제이드 58 · 발코니 서서 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA thin black nightdress. She stands at the balcony railing wearing nothing, a man behind her, the night city below, his hands gripping the rail beside hers as he moves against her.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nAn IPC archive room at night, polished wooden floor, a rack of sealed ledgers on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-059",
    "title": "뮤즈 제이드 59 · 카운터 서서 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low emerald desk lamp behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA white shirt hanging open over bare skin. She stands leaning back against the Bonajade Exchange desk wearing nothing, a man between her legs, his hands holding her waist as he drives into her.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long dark hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-060",
    "title": "뮤즈 제이드 60 · 거울 서서 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her long dark hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black lace bra and black stockings. She stands before the tall mirror wearing nothing but the stockings, a man behind her, both of them reflected in the glass as he pushes into her.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a jade ring lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her jade ring keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-061",
    "title": "뮤즈 제이드 61 · 계단 서서 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA emerald sweater and black skirt. She stands on the stairs wearing nothing, one hand on the railing, a man below her on the lower step, his hands on her hips as he moves against her.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Bonajade Exchange bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-062",
    "title": "뮤즈 제이드 62 · 호텔 서서 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black IPC office chair beside her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black satin slip dress pushed up. She stands against the hotel wall wearing nothing, a man pressing her into the wall, her legs wrapped around his waist as he thrusts into her.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Bonajade Exchange pawnshop office after midnight, a long black ledger desk with stacked loan contracts, an emerald desk lamp, and a tall window over the Penacony city lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-063",
    "title": "뮤즈 제이드 63 · 침대 스푼 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black silk camisole. She lies on her side on the white bed wearing nothing, a man curled behind her, his arm around her waist as he pushes into her in a slow rhythm.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nJade's IPC office at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-064",
    "title": "뮤즈 제이드 64 · 소파 스푼 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished Bonajade Exchange marble floor beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA emerald silk robe. She lies on her side on the low sofa wearing nothing, a man pressed against her back, his hand sliding over her hip as their bodies move together.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nAn IPC archive room at night, polished wooden floor, a rack of sealed ledgers on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-065",
    "title": "뮤즈 제이드 65 · 바닥 스푼 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the IPC rooftop railing behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA white knit sweater. She lies on her side on the dark rug wearing nothing, a man behind her, his breath warm on her neck as he moves against her.\n\nHer lips part in a soft gasp, her head tilts back, and her violet eyes half close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long dark hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-066",
    "title": "뮤즈 제이드 66 · 욕조 스푼 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Bonajade Exchange ledger desk edge at her hip carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA loose white towel. She lies on her side in the warm bath wearing nothing, a man behind her in the water, his hands holding her close as he pushes into her.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her violet eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a jade ring lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her jade ring keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-067",
    "title": "뮤즈 제이드 67 · 호텔 스푼 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the Bonajade Exchange pillar beside her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black satin slip dress. She lies on her side on the hotel bed wearing nothing, a man curled behind her, one hand cupping her breast as he moves in slow deep strokes.\n\nHer teeth sink into her lower lip, her chin stays low, and her violet eyes lock on the camera.\n\nA late-night Bonajade Exchange bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-068",
    "title": "뮤즈 제이드 68 · 침대 이불 스푼 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA white shirt open at the front. She lies half-buried in the white sheets wearing nothing, a man behind her, their legs tangled as he thrusts into her from behind.\n\nHer mouth holds a composed level line, her chin stays level, and her violet eyes look straight down the lens.\n\nA Bonajade Exchange pawnshop office after midnight, a long black ledger desk with stacked loan contracts, an emerald desk lamp, and a tall window over the Penacony city lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-069",
    "title": "뮤즈 제이드 69 · 사무실 오랄 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black leather jacket over a white blouse. She kneels on the Bonajade Exchange floor wearing nothing but the open jacket, looking up at a man standing before her, her lips parted as she takes him into her mouth.\n\nHer lips tremble open, her head drops forward, and her violet eyes lose focus.\n\nJade's IPC office at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-070",
    "title": "뮤즈 제이드 70 · 침대 오랄 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA emerald silk robe open at the front. She kneels on the white bed wearing nothing, a man standing before her, her hands on his thighs as her mouth moves over him in a slow rhythm.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nAn IPC archive room at night, polished wooden floor, a rack of sealed ledgers on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-071",
    "title": "뮤즈 제이드 71 · 소파 오랄 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low emerald desk lamp behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA white shirt with the collar open. She kneels on the dark rug before the low sofa wearing nothing, a man sitting with his legs apart, her tongue and lips working over him as he grips her long dark hair.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long dark hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-072",
    "title": "뮤즈 제이드 72 · 욕실 오랄 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her long dark hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA loose white towel around her shoulders. She kneels on the wet bathroom tiles wearing nothing, clear water dripping from her hair, her mouth moving over a man standing under the shower.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a jade ring lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her jade ring keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-073",
    "title": "뮤즈 제이드 73 · 호텔 오랄 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black silk camisole slipping off her shoulders. She kneels on the hotel bed wearing nothing, a man standing on the floor before her, her hands on his hips as she takes him deep.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Bonajade Exchange bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-074",
    "title": "뮤즈 제이드 74 · 카운터 오랄 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black IPC office chair beside her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black pencil skirt and a white shirt. She kneels under the Bonajade Exchange desk wearing nothing, a man sitting in the chair above her, her mouth working over him while her hands rest on his knees.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Bonajade Exchange pawnshop office after midnight, a long black ledger desk with stacked loan contracts, an emerald desk lamp, and a tall window over the Penacony city lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-075",
    "title": "뮤즈 제이드 75 · 침대 단체 두 명 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black silk camisole and emerald underwear. She lies on the white bed wearing nothing between two men in black suits, one kissing her neck while the other holds her hips, their hands moving over her body as she arches between them.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nJade's IPC office at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-076",
    "title": "뮤즈 제이드 76 · 소파 단체 두 명 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished Bonajade Exchange marble floor beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA white shirt open over bare skin. She sits on the low sofa wearing nothing between two men, one behind her with his hands on her breasts while the other kneels before her and pushes into her.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nAn IPC archive room at night, polished wooden floor, a rack of sealed ledgers on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-077",
    "title": "뮤즈 제이드 77 · 욕조 단체 두 명 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the IPC rooftop railing behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA loose white towel fallen open. She kneels in the warm bath wearing nothing between two men, one behind her thrusting into her while the other stands before her and she takes him into her mouth.\n\nHer lips part in a soft gasp, her head tilts back, and her violet eyes half close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long dark hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-078",
    "title": "뮤즈 제이드 78 · 사무실 단체 두 명 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Bonajade Exchange ledger desk edge at her hip carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black pencil skirt pushed up. She lies back on the Bonajade Exchange counter wearing nothing while two men take turns, one holding her legs apart as he pushes into her while the other kisses her neck.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her violet eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a jade ring lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her jade ring keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-079",
    "title": "뮤즈 제이드 79 · 호텔 단체 두 명 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the Bonajade Exchange pillar beside her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black satin slip dress. She rides on top of one man on the hotel bed wearing nothing while a second man kneels behind her, his hands on her hips as he pushes into her from behind.\n\nHer teeth sink into her lower lip, her chin stays low, and her violet eyes lock on the camera.\n\nA late-night Bonajade Exchange bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-080",
    "title": "뮤즈 제이드 80 · 바닥 단체 두 명 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA emerald silk robe. She lies on the dark rug wearing nothing between two men, one moving over her while the other kneels beside her head and she takes him into her mouth.\n\nHer mouth holds a composed level line, her chin stays level, and her violet eyes look straight down the lens.\n\nA Bonajade Exchange pawnshop office after midnight, a long black ledger desk with stacked loan contracts, an emerald desk lamp, and a tall window over the Penacony city lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-081",
    "title": "뮤즈 제이드 81 · 침대 뒤돌아 단체 두 명 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black lace bra unhooked. She kneels on the bed wearing nothing, facing away from one man behind her who thrusts into her, while a second man stands before her and holds her head.\n\nHer lips tremble open, her head drops forward, and her violet eyes lose focus.\n\nJade's IPC office at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-082",
    "title": "뮤즈 제이드 82 · 욕실 단체 두 명 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA loose white towel. She stands under the shower wearing nothing between two men, clear water streaming down all three, one kissing her shoulder while the other moves against her from behind.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nAn IPC archive room at night, polished wooden floor, a rack of sealed ledgers on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-083",
    "title": "뮤즈 제이드 83 · 창가 단체 두 명 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low emerald desk lamp behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA white knit sweater pushed up. She stands at the window wearing nothing between two men, one in front of her and one behind her, their hands holding her hips as they move against her together.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long dark hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-084",
    "title": "뮤즈 제이드 84 · 카운터 단체 두 명 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her long dark hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA white shirt and black skirt. She sits on the edge of the Bonajade Exchange desk wearing nothing while two men stand on either side, one guiding her mouth while the other pushes into her.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a jade ring lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her jade ring keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-085",
    "title": "뮤즈 제이드 85 · 침대 단체 세 명 이상 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black silk camisole torn open. She lies on the white bed wearing nothing surrounded by three men in dark suits, one pushing into her while another takes her mouth and the third holds her hands above her head.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Bonajade Exchange bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-086",
    "title": "뮤즈 제이드 86 · 호텔 단체 세 명 이상 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black IPC office chair beside her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA emerald silk robe fallen to the floor. She kneels on the hotel bed wearing nothing between three men, one behind her thrusting into her, one before her, and one kissing her neck as she moans.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Bonajade Exchange pawnshop office after midnight, a long black ledger desk with stacked loan contracts, an emerald desk lamp, and a tall window over the Penacony city lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-087",
    "title": "뮤즈 제이드 87 · 사무실 단체 세 명 이상 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA white shirt hanging open. She lies back on the Bonajade Exchange counter wearing nothing while three men surround her, hands all over her body, one moving inside her as the others kiss her breasts and neck.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nJade's IPC office at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-088",
    "title": "뮤즈 제이드 88 · 욕조 단체 세 명 이상 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished Bonajade Exchange marble floor beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA loose white towel in the water. She sits in the warm bath wearing nothing between three men, clear water rippling around them, one behind her and two at her sides as they move against her.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nAn IPC archive room at night, polished wooden floor, a rack of sealed ledgers on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-089",
    "title": "뮤즈 제이드 89 · 소파 단체 세 명 이상 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the IPC rooftop railing behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black satin slip dress pushed up. She rides on top of one man on the low sofa wearing nothing while two more men kneel on either side, one guiding her mouth and the other holding her hips.\n\nHer lips part in a soft gasp, her head tilts back, and her violet eyes half close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long dark hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-090",
    "title": "뮤즈 제이드 90 · 바닥 단체 세 명 이상 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Bonajade Exchange ledger desk edge at her hip carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black lace bra and black underwear. She lies on the dark rug wearing nothing surrounded by three men, one between her legs thrusting into her while the others press close and kiss her shoulders.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her violet eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a jade ring lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her jade ring keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-091",
    "title": "뮤즈 제이드 91 · 사무실 란제리 유혹 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the Bonajade Exchange pillar beside her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black lace bra and matching black underwear under an open white shirt. She sits back on the corner of the Bonajade Exchange counter, her legs crossed, one finger tracing the edge of her bra as she looks down the lens.\n\nHer teeth sink into her lower lip, her chin stays low, and her violet eyes lock on the camera.\n\nA late-night Bonajade Exchange bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-092",
    "title": "뮤즈 제이드 92 · 침대 란제리 유혹 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA emerald silk camisole and black lace underwear. She lies on her side on the white bed, one hand resting on her hip, the camisole strap slipping off her shoulder.\n\nHer mouth holds a composed level line, her chin stays level, and her violet eyes look straight down the lens.\n\nA Bonajade Exchange pawnshop office after midnight, a long black ledger desk with stacked loan contracts, an emerald desk lamp, and a tall window over the Penacony city lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-093",
    "title": "뮤즈 제이드 93 · 소파 란제리 유혹 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black satin slip dress with thin straps. She reclines on the low sofa, one leg bent and raised, the hem of the dress riding up her thigh.\n\nHer lips tremble open, her head drops forward, and her violet eyes lose focus.\n\nJade's IPC office at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-094",
    "title": "뮤즈 제이드 94 · 욕실 란제리 유혹 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black lace bra and a loose white towel around her waist. She stands in the bathroom doorway, steam curling around her, one hand holding the towel in place.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nAn IPC archive room at night, polished wooden floor, a rack of sealed ledgers on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-095",
    "title": "뮤즈 제이드 95 · 호텔 란제리 유혹 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low emerald desk lamp behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA emerald silk robe open over black lace underwear. She stands beside the hotel bed, the robe slipping from one shoulder, her long dark hair falling forward over her chest.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long dark hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-096",
    "title": "뮤즈 제이드 96 · 창가 란제리 유혹 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her long dark hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA white shirt with only the middle buttons fastened and black underwear. She sits on the window seat, her knees drawn up, the shirt falling open at the collar.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a jade ring lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her jade ring keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-097",
    "title": "뮤즈 제이드 97 · 카운터 란제리 유혹 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black pencil skirt and a black lace bra under an open leather jacket. She leans back against the Bonajade Exchange desk, her hands braced behind her, her chest pushed forward.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Bonajade Exchange bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-098",
    "title": "뮤즈 제이드 98 · 발코니 란제리 유혹 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black IPC office chair beside her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA thin black nightdress with lace trim. She leans on the balcony railing at night, the nightdress clinging to her figure, her long dark hair blowing in the wind.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Bonajade Exchange pawnshop office after midnight, a long black ledger desk with stacked loan contracts, an emerald desk lamp, and a tall window over the Penacony city lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-099",
    "title": "뮤즈 제이드 99 · 욕조 란제리 유혹 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA black lace bra and a white towel draped over her shoulders. She sits on the edge of the warm bath, one foot in the water, droplets running down her legs.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nJade's IPC office at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-100",
    "title": "뮤즈 제이드 100 · 거울 란제리 유혹 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "jade",
    "tags": [
      "성인",
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished Bonajade Exchange marble floor beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nA emerald silk camisole and black stockings. She stands before the tall mirror, one hand lifting her long dark hair, the camisole strap hanging loose on her arm.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nAn IPC archive room at night, polished wooden floor, a rack of sealed ledgers on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T001",
    "title": "뮤즈 제이드 T01 · 욕조 뒷모습·어깨 너머 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the Bonajade Exchange pillar beside her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her long dark hair falling down her back.\n\nHer teeth sink into her lower lip, her chin stays low, and her violet eyes lock on the camera.\n\nA late-night Bonajade Exchange bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T002",
    "title": "뮤즈 제이드 T02 · 욕조 뒷모습·로우앵글 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her long dark hair falling down her back.\n\nHer mouth holds a composed level line, her chin stays level, and her violet eyes look straight down the lens.\n\nA Bonajade Exchange pawnshop office after midnight, a long black ledger desk with stacked loan contracts, an emerald desk lamp, and a tall window over the Penacony city lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T003",
    "title": "뮤즈 제이드 T03 · 욕조 뒷모습·클로즈업 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her long dark hair falling down her back.\n\nHer lips tremble open, her head drops forward, and her violet eyes lose focus.\n\nJade's IPC office at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T004",
    "title": "뮤즈 제이드 T04 · 욕조 뒷모습·삼사분면 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her long dark hair falling down her back.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nAn IPC archive room at night, polished wooden floor, a rack of sealed ledgers on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T005",
    "title": "뮤즈 제이드 T05 · 욕조 뒷모습·거울 앞 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low emerald desk lamp behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her long dark hair falling down her back.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long dark hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T006",
    "title": "뮤즈 제이드 T06 · 라텍스 뒷모습·어깨 너머 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her long dark hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She is seen from behind in a glossy black latex suit, the tight material catching the light, her long dark hair over one shoulder, one hand resting on her hip.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a jade ring lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her jade ring keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T007",
    "title": "뮤즈 제이드 T07 · 라텍스 뒷모습·로우앵글 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She is seen from behind in a glossy black latex suit, the tight material catching the light, her long dark hair over one shoulder, one hand resting on her hip.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Bonajade Exchange bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T008",
    "title": "뮤즈 제이드 T08 · 라텍스 뒷모습·클로즈업 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black IPC office chair beside her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She is seen from behind in a glossy black latex suit, the tight material catching the light, her long dark hair over one shoulder, one hand resting on her hip.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Bonajade Exchange pawnshop office after midnight, a long black ledger desk with stacked loan contracts, an emerald desk lamp, and a tall window over the Penacony city lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T009",
    "title": "뮤즈 제이드 T09 · 라텍스 뒷모습·삼사분면 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She is seen from behind in a glossy black latex suit, the tight material catching the light, her long dark hair over one shoulder, one hand resting on her hip.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nJade's IPC office at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T010",
    "title": "뮤즈 제이드 T10 · 라텍스 뒷모습·거울 앞 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished Bonajade Exchange marble floor beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She is seen from behind in a glossy black latex suit, the tight material catching the light, her long dark hair over one shoulder, one hand resting on her hip.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nAn IPC archive room at night, polished wooden floor, a rack of sealed ledgers on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T011",
    "title": "뮤즈 제이드 T11 · 경기 수영복·어깨 너머 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the IPC rooftop railing behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She stands in a dark competition swimsuit with pale emerald side panels, one arm raised, water droplets running down her arm and shoulder.\n\nHer lips part in a soft gasp, her head tilts back, and her violet eyes half close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long dark hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T012",
    "title": "뮤즈 제이드 T12 · 경기 수영복·로우앵글 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Bonajade Exchange ledger desk edge at her hip carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She stands in a dark competition swimsuit with pale emerald side panels, one arm raised, water droplets running down her arm and shoulder.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her violet eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a jade ring lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her jade ring keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T013",
    "title": "뮤즈 제이드 T13 · 경기 수영복·클로즈업 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the Bonajade Exchange pillar beside her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She stands in a dark competition swimsuit with pale emerald side panels, one arm raised, water droplets running down her arm and shoulder.\n\nHer teeth sink into her lower lip, her chin stays low, and her violet eyes lock on the camera.\n\nA late-night Bonajade Exchange bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T014",
    "title": "뮤즈 제이드 T14 · 경기 수영복·삼사분면 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She stands in a dark competition swimsuit with pale emerald side panels, one arm raised, water droplets running down her arm and shoulder.\n\nHer mouth holds a composed level line, her chin stays level, and her violet eyes look straight down the lens.\n\nA Bonajade Exchange pawnshop office after midnight, a long black ledger desk with stacked loan contracts, an emerald desk lamp, and a tall window over the Penacony city lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T015",
    "title": "뮤즈 제이드 T15 · 경기 수영복·거울 앞 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She stands in a dark competition swimsuit with pale emerald side panels, one arm raised, water droplets running down her arm and shoulder.\n\nHer lips tremble open, her head drops forward, and her violet eyes lose focus.\n\nJade's IPC office at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T016",
    "title": "뮤즈 제이드 T16 · 옷 갈아입기 뒷모습·어깨 너머 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nAn IPC archive room at night, polished wooden floor, a rack of sealed ledgers on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T017",
    "title": "뮤즈 제이드 T17 · 옷 갈아입기 뒷모습·로우앵글 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low emerald desk lamp behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long dark hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T018",
    "title": "뮤즈 제이드 T18 · 옷 갈아입기 뒷모습·클로즈업 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her long dark hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a jade ring lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her jade ring keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T019",
    "title": "뮤즈 제이드 T19 · 옷 갈아입기 뒷모습·삼사분면 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Bonajade Exchange bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T020",
    "title": "뮤즈 제이드 T20 · 옷 갈아입기 뒷모습·거울 앞 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black IPC office chair beside her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Bonajade Exchange pawnshop office after midnight, a long black ledger desk with stacked loan contracts, an emerald desk lamp, and a tall window over the Penacony city lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T021",
    "title": "뮤즈 제이드 T21 · 자전거 뒷모습·어깨 너머 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her long dark hair tucked under a small cap.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nJade's IPC office at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T022",
    "title": "뮤즈 제이드 T22 · 자전거 뒷모습·로우앵글 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished Bonajade Exchange marble floor beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her long dark hair tucked under a small cap.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nAn IPC archive room at night, polished wooden floor, a rack of sealed ledgers on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T023",
    "title": "뮤즈 제이드 T23 · 자전거 뒷모습·클로즈업 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the IPC rooftop railing behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her long dark hair tucked under a small cap.\n\nHer lips part in a soft gasp, her head tilts back, and her violet eyes half close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long dark hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T024",
    "title": "뮤즈 제이드 T24 · 자전거 뒷모습·삼사분면 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Bonajade Exchange ledger desk edge at her hip carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her long dark hair tucked under a small cap.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her violet eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a jade ring lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her jade ring keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T025",
    "title": "뮤즈 제이드 T25 · 자전거 뒷모습·거울 앞 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the Bonajade Exchange pillar beside her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her long dark hair tucked under a small cap.\n\nHer teeth sink into her lower lip, her chin stays low, and her violet eyes lock on the camera.\n\nA late-night Bonajade Exchange bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T026",
    "title": "뮤즈 제이드 T26 · 얼굴 클로즈업·어깨 너머 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, A close crop on her face, violet eyes looking up, a large dark can held close in the foreground, her cheeks flushed.\n\nHer mouth holds a composed level line, her chin stays level, and her violet eyes look straight down the lens.\n\nA Bonajade Exchange pawnshop office after midnight, a long black ledger desk with stacked loan contracts, an emerald desk lamp, and a tall window over the Penacony city lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T027",
    "title": "뮤즈 제이드 T27 · 얼굴 클로즈업·로우앵글 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, A close crop on her face, violet eyes looking up, a large dark can held close in the foreground, her cheeks flushed.\n\nHer lips tremble open, her head drops forward, and her violet eyes lose focus.\n\nJade's IPC office at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T028",
    "title": "뮤즈 제이드 T28 · 얼굴 클로즈업·클로즈업 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, A close crop on her face, violet eyes looking up, a large dark can held close in the foreground, her cheeks flushed.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nAn IPC archive room at night, polished wooden floor, a rack of sealed ledgers on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T029",
    "title": "뮤즈 제이드 T29 · 얼굴 클로즈업·삼사분면 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low emerald desk lamp behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, A close crop on her face, violet eyes looking up, a large dark can held close in the foreground, her cheeks flushed.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long dark hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T030",
    "title": "뮤즈 제이드 T30 · 얼굴 클로즈업·거울 앞 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her long dark hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, A close crop on her face, violet eyes looking up, a large dark can held close in the foreground, her cheeks flushed.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a jade ring lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her jade ring keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T031",
    "title": "뮤즈 제이드 T31 · 서핑보드 가리기·어깨 너머 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Bonajade Exchange bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T032",
    "title": "뮤즈 제이드 T32 · 서핑보드 가리기·로우앵글 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black IPC office chair beside her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Bonajade Exchange pawnshop office after midnight, a long black ledger desk with stacked loan contracts, an emerald desk lamp, and a tall window over the Penacony city lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T033",
    "title": "뮤즈 제이드 T33 · 서핑보드 가리기·클로즈업 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nJade's IPC office at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T034",
    "title": "뮤즈 제이드 T34 · 서핑보드 가리기·삼사분면 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished Bonajade Exchange marble floor beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nAn IPC archive room at night, polished wooden floor, a rack of sealed ledgers on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T035",
    "title": "뮤즈 제이드 T35 · 서핑보드 가리기·거울 앞 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the IPC rooftop railing behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board.\n\nHer lips part in a soft gasp, her head tilts back, and her violet eyes half close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long dark hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T036",
    "title": "뮤즈 제이드 T36 · 라운저 비키니·어깨 너머 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Bonajade Exchange ledger desk edge at her hip carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with an emerald flower shading her face, her legs stretched out and crossed at the ankles.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her violet eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a jade ring lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her jade ring keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T037",
    "title": "뮤즈 제이드 T37 · 라운저 비키니·로우앵글 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the Bonajade Exchange pillar beside her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with an emerald flower shading her face, her legs stretched out and crossed at the ankles.\n\nHer teeth sink into her lower lip, her chin stays low, and her violet eyes lock on the camera.\n\nA late-night Bonajade Exchange bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T038",
    "title": "뮤즈 제이드 T38 · 라운저 비키니·클로즈업 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with an emerald flower shading her face, her legs stretched out and crossed at the ankles.\n\nHer mouth holds a composed level line, her chin stays level, and her violet eyes look straight down the lens.\n\nA Bonajade Exchange pawnshop office after midnight, a long black ledger desk with stacked loan contracts, an emerald desk lamp, and a tall window over the Penacony city lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T039",
    "title": "뮤즈 제이드 T39 · 라운저 비키니·삼사분면 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with an emerald flower shading her face, her legs stretched out and crossed at the ankles.\n\nHer lips tremble open, her head drops forward, and her violet eyes lose focus.\n\nJade's IPC office at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T040",
    "title": "뮤즈 제이드 T40 · 라운저 비키니·거울 앞 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with an emerald flower shading her face, her legs stretched out and crossed at the ankles.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.\n\nAn IPC archive room at night, polished wooden floor, a rack of sealed ledgers on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T041",
    "title": "뮤즈 제이드 T41 · 책으로 가리기·어깨 너머 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low emerald desk lamp behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long dark hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T042",
    "title": "뮤즈 제이드 T42 · 책으로 가리기·로우앵글 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her long dark hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim hotel room with a rumpled white bed, a jade ring lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her jade ring keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T043",
    "title": "뮤즈 제이드 T43 · 책으로 가리기·클로즈업 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Bonajade Exchange bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T044",
    "title": "뮤즈 제이드 T44 · 책으로 가리기·삼사분면 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her hair and closes at her waist, the black IPC office chair beside her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her eyes stay level and calm.\n\nA Bonajade Exchange pawnshop office after midnight, a long black ledger desk with stacked loan contracts, an emerald desk lamp, and a tall window over the Penacony city lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T045",
    "title": "뮤즈 제이드 T45 · 책으로 가리기·거울 앞 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.\n\nJade's IPC office at night, a low white sofa, a black silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T046",
    "title": "뮤즈 제이드 T46 · 팔로 가리기 비키니·어깨 너머 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her hair and closes at her hips, the polished Bonajade Exchange marble floor beneath her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She stands on the beach in an emerald bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her long dark hair blowing in the sea wind.\n\nHer mouth holds a teasing smile, her chin lifts, and her eyes narrow with quiet amusement.\n\nAn IPC archive room at night, polished wooden floor, a rack of sealed ledgers on the wall, and a single emerald paper lantern glowing in the corner.\n\nDim emerald lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and emerald carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T047",
    "title": "뮤즈 제이드 T47 · 팔로 가리기 비키니·로우앵글 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her hair and closes at her ankles, the IPC rooftop railing behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She stands on the beach in an emerald bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her long dark hair blowing in the sea wind.\n\nHer lips part in a soft gasp, her head tilts back, and her violet eyes half close.\n\nA Penacony rooftop late at night with a black railing, a glowing route sign on the wall, and the dreamscape city lights laid out below.\n\nCool overhead tubes and one pale emerald lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long dark hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T048",
    "title": "뮤즈 제이드 T48 · 팔로 가리기 비키니·클로즈업 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the Bonajade Exchange ledger desk edge at her hip carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She stands on the beach in an emerald bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her long dark hair blowing in the sea wind.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her violet eyes stay half-lidded.\n\nA dim hotel room with a rumpled white bed, a jade ring lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the rooftop stone, and the water tank throws a dull emerald line. Emerald and black set the palette, and her jade ring keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T049",
    "title": "뮤즈 제이드 T49 · 팔로 가리기 비키니·삼사분면 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her hair and closes at her knees, the Bonajade Exchange pillar beside her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She stands on the beach in an emerald bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her long dark hair blowing in the sea wind.\n\nHer teeth sink into her lower lip, her chin stays low, and her violet eyes lock on the camera.\n\nA late-night Bonajade Exchange bar with a long black counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and emerald carry the frame, and her long dark hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-JADE-T050",
    "title": "뮤즈 제이드 T50 · 팔로 가리기 비키니·거울 앞 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "jade",
    "tags": [
      "카라 애니메",
      "제이드",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the black filing cabinet behind her carrying the lens height\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She stands on the beach in an emerald bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her long dark hair blowing in the sea wind.\n\nHer mouth holds a composed level line, her chin stays level, and her violet eyes look straight down the lens.\n\nA Bonajade Exchange pawnshop office after midnight, a long black ledger desk with stacked loan contracts, an emerald desk lamp, and a tall window over the Penacony city lights.\n\nA single cool emerald lamp against a cold spill from the street, and the desk keeps a long pale smear. Emerald and black carry the frame, and her jade ring catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-001",
    "title": "뮤즈 완매 01 · 사무실 거울 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her half-pinned hair and closes at her ankles, the observatory railing behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA white shirt open over a black camisole and white shorts. She stands before the tall Herta Space Station hotel mirror wearing nothing, one hand sliding down her own stomach while the other cups her breast, her hips rocking slowly against her own touch.\n\nHer lips tremble open, her head drops forward, and her mint-green eyes lose focus.\n\nA quiet tea room on the Herta Space Station at night, a low white sofa, a pale green silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-002",
    "title": "뮤즈 완매 02 · 샤워 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at a point just above her knees, the space station lab bench edge at her hip carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA mint green ribbon tied at her collar. She stands under the running shower wearing nothing, clear water streaming down her bare body, one hand braced on the wet tiles while the other moves between her thighs, her head tilted back under the spray.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her mint-green eyes narrow the smallest amount.\n\nA Simulated Universe archive room at night, polished wooden floor, a rack of sealed research notes on the wall, and a single mint green paper lantern glowing in the corner.\n\nDim mint green lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and mint green carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-003",
    "title": "뮤즈 완매 03 · 침대 위 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her knees, the specimen cabinet pillar beside her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA mint green silk camisole and black lace underwear. She lies on her back on the white bed wearing nothing, knees drawn up and falling open, one hand teasing her own breast while the other moves in a slow steady rhythm between her legs.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Herta Space Station observatory deck late at night with a black railing, a glowing route sign on the wall, and the starfield laid out below.\n\nCool overhead tubes and one pale mint green lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long chestnut-brown hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-004",
    "title": "뮤즈 완매 04 · 소파 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the dark specimen cabinet behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black tailored suit with the jacket open over a white blouse. She sits astride the low sofa wearing nothing, her hands gripping the armrests as her hips roll in slow circles.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim space station hotel room with a rumpled white bed, a plum blossom ornament lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the observatory stone, and the water tank throws a dull mint green line. Mint green and ivory set the palette, and her plum blossom ornament keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-005",
    "title": "뮤즈 완매 05 · 욕조 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA loose white towel draped over her shoulders. She sinks into the warm bath wearing nothing, clear water around her bare shoulders, one hand sliding under the water while her head rests back on the rim.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Herta Space Station lounge bar with a long white counter, hanging mint green lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-006",
    "title": "뮤즈 완매 06 · 창가 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black pencil skirt and a white shirt with the buttons undone. She kneels on the window seat wearing nothing, one hand pressed to the glass while the other moves between her thighs.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her mint-green eyes stay level and calm.\n\nRuan Mei's research laboratory on the Herta Space Station after midnight, a long white bench with stacked specimen jars, a mint green desk lamp, and a tall window over the starfield.\n\nA single cool mint green lamp against a cold spill from the station corridor, and the bench keeps a long pale smear. Mint green and ivory carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-007",
    "title": "뮤즈 완매 07 · 의자 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low mint green desk lamp behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA mint green blouse and a black skirt. She sits astride the dark wooden chair wearing nothing, facing its back, her hands gripping the top rail as her hips roll in slow circles.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her mint-green eyes stay on the lens without blinking.\n\nA quiet tea room on the Herta Space Station at night, a low white sofa, a pale green silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-008",
    "title": "뮤즈 완매 08 · 바닥 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her long chestnut-brown hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black silk camisole with thin straps. She lies on the dark rug wearing nothing, one arm thrown over her eyes, her free hand moving steadily while her hips lift off the floor.\n\nHer mouth holds a teasing smile, her chin lifts, and her mint-green eyes narrow with quiet amusement.\n\nA Simulated Universe archive room at night, polished wooden floor, a rack of sealed research notes on the wall, and a single mint green paper lantern glowing in the corner.\n\nDim mint green lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and mint green carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-009",
    "title": "뮤즈 완매 09 · 침대 엎드린 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA mint green knit sweater slipping off one shoulder. She lies face down on the bed wearing nothing, a white pillow clutched to her chest, her hips grinding slowly against the mattress edge.\n\nHer lips part in a soft gasp, her head tilts back, and her mint-green eyes half close.\n\nA Herta Space Station observatory deck late at night with a black railing, a glowing route sign on the wall, and the starfield laid out below.\n\nCool overhead tubes and one pale mint green lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long chestnut-brown hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-010",
    "title": "뮤즈 완매 10 · 화장대 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her waist, the white laboratory chair beside her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black lace bra and black stockings. She sits before the vanity mirror wearing nothing but the black stockings, one leg propped on the stool, her fingers moving while she watches herself in the glass.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her mint-green eyes stay half-lidded.\n\nA dim space station hotel room with a rumpled white bed, a plum blossom ornament lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the observatory stone, and the water tank throws a dull mint green line. Mint green and ivory set the palette, and her plum blossom ornament keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-011",
    "title": "뮤즈 완매 11 · 수건 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA loose white towel wrapped around her body. She sits on the white bed wrapped only in the towel that has slipped open, one hand holding the towel to her chest while the other moves beneath it.\n\nHer teeth sink into her lower lip, her chin stays low, and her mint-green eyes lock on the camera.\n\nA late-night Herta Space Station lounge bar with a long white counter, hanging mint green lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-012",
    "title": "뮤즈 완매 12 · 베개 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her hips, the polished laboratory floor beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black satin slip dress. She lies on her stomach hugging a mint green pillow wearing nothing, her hips pressing and rocking against the pillow in a slow rhythm.\n\nHer mouth holds a composed level line, her chin stays level, and her mint-green eyes look straight down the lens.\n\nRuan Mei's research laboratory on the Herta Space Station after midnight, a long white bench with stacked specimen jars, a mint green desk lamp, and a tall window over the starfield.\n\nA single cool mint green lamp against a cold spill from the station corridor, and the bench keeps a long pale smear. Mint green and ivory carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-013",
    "title": "뮤즈 완매 13 · 세면대 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her half-pinned hair and closes at her ankles, the observatory railing behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA white shirt hanging open over bare skin. She leans against the white marble sink wearing nothing, one hand gripping the counter while the other moves between her legs.\n\nHer lips tremble open, her head drops forward, and her mint-green eyes lose focus.\n\nA quiet tea room on the Herta Space Station at night, a low white sofa, a pale green silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-014",
    "title": "뮤즈 완매 14 · 침대 옆 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at a point just above her knees, the space station lab bench edge at her hip carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA mint green silk robe. She kneels beside the bed wearing nothing, elbows on the mattress, one hand moving between her thighs while her forehead rests on her folded arms.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her mint-green eyes narrow the smallest amount.\n\nA Simulated Universe archive room at night, polished wooden floor, a rack of sealed research notes on the wall, and a single mint green paper lantern glowing in the corner.\n\nDim mint green lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and mint green carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-015",
    "title": "뮤즈 완매 15 · 카운터 자기만족 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her knees, the specimen cabinet pillar beside her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black leather jacket over a mint green camisole. She sits on the edge of the Herta Space Station hotel desk wearing nothing, legs dangling, one hand braced behind her on the counter while the other moves in a steady rhythm.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Herta Space Station observatory deck late at night with a black railing, a glowing route sign on the wall, and the starfield laid out below.\n\nCool overhead tubes and one pale mint green lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long chestnut-brown hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-016",
    "title": "뮤즈 완매 16 · 발코니 자기만족 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "혼자 하는 상황",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "유사성행위"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the dark specimen cabinet behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA thin black nightdress. She leans on the balcony railing wearing nothing, the night air on her bare skin, one hand gripping the rail while the other moves between her legs.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim space station hotel room with a rumpled white bed, a plum blossom ornament lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the observatory stone, and the water tank throws a dull mint green line. Mint green and ivory set the palette, and her plum blossom ornament keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-017",
    "title": "뮤즈 완매 17 · 침대 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA white shirt open over a black silk camisole. She lies on her back on the white bed wearing nothing while a man in a black suit kneels between her legs, his hands holding her hips as he pushes into her in a slow deep rhythm, her legs wrapped around his waist.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Herta Space Station lounge bar with a long white counter, hanging mint green lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-018",
    "title": "뮤즈 완매 18 · 사무실 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black pencil skirt pushed up around her waist. She lies on her back on the Herta Space Station hotel counter wearing nothing while a man leans over her, one arm braced beside her head, his hips moving against hers as she arches her back and clutches his shoulders.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her mint-green eyes stay level and calm.\n\nRuan Mei's research laboratory on the Herta Space Station after midnight, a long white bench with stacked specimen jars, a mint green desk lamp, and a tall window over the starfield.\n\nA single cool mint green lamp against a cold spill from the station corridor, and the bench keeps a long pale smear. Mint green and ivory carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-019",
    "title": "뮤즈 완매 19 · 소파 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low mint green desk lamp behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA mint green blouse with the buttons undone. She lies back on the low white sofa wearing nothing while a man kneels between her thighs, his hands photeling her wrists to the cushions as he thrusts into her.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her mint-green eyes stay on the lens without blinking.\n\nA quiet tea room on the Herta Space Station at night, a low white sofa, a pale green silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-020",
    "title": "뮤즈 완매 20 · 바닥 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her long chestnut-brown hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black silk camisole slipping off her shoulders. She lies on the dark rug wearing nothing while a man lies over her, their bodies pressed together, his hips rolling against hers as her fingers dig into his back.\n\nHer mouth holds a teasing smile, her chin lifts, and her mint-green eyes narrow with quiet amusement.\n\nA Simulated Universe archive room at night, polished wooden floor, a rack of sealed research notes on the wall, and a single mint green paper lantern glowing in the corner.\n\nDim mint green lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and mint green carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-021",
    "title": "뮤즈 완매 21 · 욕조 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA loose white towel fallen to the floor. She lies back in the warm bath wearing nothing, clear water lapping at her bare skin, while a man kneels between her legs and pushes into her under the water.\n\nHer lips part in a soft gasp, her head tilts back, and her mint-green eyes half close.\n\nA Herta Space Station observatory deck late at night with a black railing, a glowing route sign on the wall, and the starfield laid out below.\n\nCool overhead tubes and one pale mint green lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long chestnut-brown hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-022",
    "title": "뮤즈 완매 22 · 침대 다리 올린 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her waist, the white laboratory chair beside her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black lace bra unhooked and a mint green skirt. She lies on her back with her legs hooked over a man's shoulders wearing nothing, his hands gripping her ankles as he drives into her.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her mint-green eyes stay half-lidded.\n\nA dim space station hotel room with a rumpled white bed, a plum blossom ornament lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the observatory stone, and the water tank throws a dull mint green line. Mint green and ivory set the palette, and her plum blossom ornament keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-023",
    "title": "뮤즈 완매 23 · 카운터 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA white shirt with the sleeves rolled to the elbow. She lies back on the Herta Space Station hotel desk wearing nothing, a man standing between her legs, his hands holding her thighs as he thrusts into her.\n\nHer teeth sink into her lower lip, her chin stays low, and her mint-green eyes lock on the camera.\n\nA late-night Herta Space Station lounge bar with a long white counter, hanging mint green lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-024",
    "title": "뮤즈 완매 24 · 카펫 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her hips, the polished laboratory floor beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA mint green silk robe open at the front. She lies on the dark carpet wearing nothing while a man settles between her legs, his weight pressing her into the floor as their hips meet.\n\nHer mouth holds a composed level line, her chin stays level, and her mint-green eyes look straight down the lens.\n\nRuan Mei's research laboratory on the Herta Space Station after midnight, a long white bench with stacked specimen jars, a mint green desk lamp, and a tall window over the starfield.\n\nA single cool mint green lamp against a cold spill from the station corridor, and the bench keeps a long pale smear. Mint green and ivory carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-025",
    "title": "뮤즈 완매 25 · 침대 이불 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her half-pinned hair and closes at her ankles, the observatory railing behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black satin slip dress pushed up to her waist. She lies half-buried in the tangled white sheets wearing nothing while a man moves over her, one hand tangled in her long chestnut-brown hair, his hips working in a steady rhythm.\n\nHer lips tremble open, her head drops forward, and her mint-green eyes lose focus.\n\nA quiet tea room on the Herta Space Station at night, a low white sofa, a pale green silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-026",
    "title": "뮤즈 완매 26 · 창가 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at a point just above her knees, the space station lab bench edge at her hip carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black leather jacket over bare skin. She lies on the window seat wearing nothing while a man kneels over her, his hands framing her face as he pushes into her.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her mint-green eyes narrow the smallest amount.\n\nA Simulated Universe archive room at night, polished wooden floor, a rack of sealed research notes on the wall, and a single mint green paper lantern glowing in the corner.\n\nDim mint green lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and mint green carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-027",
    "title": "뮤즈 완매 27 · 침대 느린 정상위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her knees, the specimen cabinet pillar beside her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA mint green knit sweater and black underwear. She lies on her back wearing nothing, a man moving over her in slow deep strokes, her hands sliding down his back as she lifts her hips to meet him.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Herta Space Station observatory deck late at night with a black railing, a glowing route sign on the wall, and the starfield laid out below.\n\nCool overhead tubes and one pale mint green lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long chestnut-brown hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-028",
    "title": "뮤즈 완매 28 · 호텔 정상위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "정상위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the dark specimen cabinet behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black silk camisole and a white shirt. She lies across the hotel bed wearing nothing while a man stands between her legs, his hands on her waist as he thrusts into her.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim space station hotel room with a rumpled white bed, a plum blossom ornament lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the observatory stone, and the water tank throws a dull mint green line. Mint green and ivory set the palette, and her plum blossom ornament keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-029",
    "title": "뮤즈 완매 29 · 침대 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black silk camisole and a mint green skirt. She rides on top of a man lying on the white bed wearing nothing, her hands braced on his chest as her hips roll in slow circles, her long chestnut-brown hair swinging with each movement.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Herta Space Station lounge bar with a long white counter, hanging mint green lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-030",
    "title": "뮤즈 완매 30 · 소파 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA white shirt open at the front. She straddles a man sitting on the low sofa wearing nothing, her knees on either side of his hips, her hands gripping the backrest as she moves against him.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her mint-green eyes stay level and calm.\n\nRuan Mei's research laboratory on the Herta Space Station after midnight, a long white bench with stacked specimen jars, a mint green desk lamp, and a tall window over the starfield.\n\nA single cool mint green lamp against a cold spill from the station corridor, and the bench keeps a long pale smear. Mint green and ivory carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-031",
    "title": "뮤즈 완매 31 · 의자 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low mint green desk lamp behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black pencil skirt and a white blouse. She sits astride a man in the Herta Space Station hotel chair wearing nothing, facing him, her arms around his neck as her hips rise and fall.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her mint-green eyes stay on the lens without blinking.\n\nA quiet tea room on the Herta Space Station at night, a low white sofa, a pale green silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-032",
    "title": "뮤즈 완매 32 · 바닥 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her long chestnut-brown hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA mint green silk robe. She rides on top of a man lying on the dark rug wearing nothing, one hand pressed to his chest while the other grips his shoulder, her hips working in a steady rhythm.\n\nHer mouth holds a teasing smile, her chin lifts, and her mint-green eyes narrow with quiet amusement.\n\nA Simulated Universe archive room at night, polished wooden floor, a rack of sealed research notes on the wall, and a single mint green paper lantern glowing in the corner.\n\nDim mint green lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and mint green carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-033",
    "title": "뮤즈 완매 33 · 욕조 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA loose white towel around her shoulders. She straddles a man sitting in the warm bath wearing nothing, clear water rippling around them, her hands on his shoulders as she moves against him.\n\nHer lips part in a soft gasp, her head tilts back, and her mint-green eyes half close.\n\nA Herta Space Station observatory deck late at night with a black railing, a glowing route sign on the wall, and the starfield laid out below.\n\nCool overhead tubes and one pale mint green lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long chestnut-brown hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-034",
    "title": "뮤즈 완매 34 · 침대 뒤돌아 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her waist, the white laboratory chair beside her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black lace bra and black stockings. She rides on top of a man on the bed wearing nothing, facing away from him, her hands braced on his knees as her hips roll back against him.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her mint-green eyes stay half-lidded.\n\nA dim space station hotel room with a rumpled white bed, a plum blossom ornament lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the observatory stone, and the water tank throws a dull mint green line. Mint green and ivory set the palette, and her plum blossom ornament keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-035",
    "title": "뮤즈 완매 35 · 카운터 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA white shirt and a black skirt. She straddles a man leaning back against the Herta Space Station hotel desk wearing nothing, her hands on his shoulders as she takes him in slow deep movements.\n\nHer teeth sink into her lower lip, her chin stays low, and her mint-green eyes lock on the camera.\n\nA late-night Herta Space Station lounge bar with a long white counter, hanging mint green lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-036",
    "title": "뮤즈 완매 36 · 호텔 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her hips, the polished laboratory floor beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black satin slip dress. She rides on top of a man on the hotel bed wearing nothing, her long chestnut-brown hair falling forward over her shoulder, her hands flat on his chest as her hips move in fast circles.\n\nHer mouth holds a composed level line, her chin stays level, and her mint-green eyes look straight down the lens.\n\nRuan Mei's research laboratory on the Herta Space Station after midnight, a long white bench with stacked specimen jars, a mint green desk lamp, and a tall window over the starfield.\n\nA single cool mint green lamp against a cold spill from the station corridor, and the bench keeps a long pale smear. Mint green and ivory carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-037",
    "title": "뮤즈 완매 37 · 소파 팔걸이 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her half-pinned hair and closes at her ankles, the observatory railing behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA mint green sweater slipping off her shoulders. She sits astride a man on the sofa arm wearing nothing, her legs hooked behind his back, her hands tangled in his hair as she rides him.\n\nHer lips tremble open, her head drops forward, and her mint-green eyes lose focus.\n\nA quiet tea room on the Herta Space Station at night, a low white sofa, a pale green silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-038",
    "title": "뮤즈 완매 38 · 침대 무릎 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at a point just above her knees, the space station lab bench edge at her hip carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA white camisole. She kneels over a man on the white bed wearing nothing, her hands gripping the headboard as her hips rise and fall in a steady rhythm.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her mint-green eyes narrow the smallest amount.\n\nA Simulated Universe archive room at night, polished wooden floor, a rack of sealed research notes on the wall, and a single mint green paper lantern glowing in the corner.\n\nDim mint green lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and mint green carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-039",
    "title": "뮤즈 완매 39 · 발코니 기승위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her knees, the specimen cabinet pillar beside her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA thin black nightdress. She straddles a man sitting on the balcony chair wearing nothing, the night air around them, her arms around his neck as she moves against him.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Herta Space Station observatory deck late at night with a black railing, a glowing route sign on the wall, and the starfield laid out below.\n\nCool overhead tubes and one pale mint green lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long chestnut-brown hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-040",
    "title": "뮤즈 완매 40 · 욕실 기승위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "기승위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the dark specimen cabinet behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA white towel wrapped around her hair. She rides on top of a man sitting on the bath edge wearing nothing, her hands braced on his shoulders, clear water dripping from her skin.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim space station hotel room with a rumpled white bed, a plum blossom ornament lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the observatory stone, and the water tank throws a dull mint green line. Mint green and ivory set the palette, and her plum blossom ornament keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-041",
    "title": "뮤즈 완매 41 · 침대 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black silk camisole pushed up to her waist. She kneels on the white bed wearing nothing, hands gripping the headboard, while a man kneels behind her, his hands on her hips as he pushes into her from behind.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Herta Space Station lounge bar with a long white counter, hanging mint green lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-042",
    "title": "뮤즈 완매 42 · 소파 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA mint green skirt lifted over her hips. She bends over the low sofa wearing nothing, her hands braced on the armrest, while a man stands behind her and thrusts into her.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her mint-green eyes stay level and calm.\n\nRuan Mei's research laboratory on the Herta Space Station after midnight, a long white bench with stacked specimen jars, a mint green desk lamp, and a tall window over the starfield.\n\nA single cool mint green lamp against a cold spill from the station corridor, and the bench keeps a long pale smear. Mint green and ivory carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-043",
    "title": "뮤즈 완매 43 · 카운터 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low mint green desk lamp behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA white shirt hanging open. She leans forward over the Herta Space Station hotel desk wearing nothing, her palms flat on the scattered reports, while a man holds her hips and drives into her from behind.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her mint-green eyes stay on the lens without blinking.\n\nA quiet tea room on the Herta Space Station at night, a low white sofa, a pale green silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-044",
    "title": "뮤즈 완매 44 · 바닥 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her long chestnut-brown hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black lace bra unhooked. She kneels on the dark rug wearing nothing, elbows on the floor, while a man kneels behind her, one hand gripping her long chestnut-brown hair as he pushes into her.\n\nHer mouth holds a teasing smile, her chin lifts, and her mint-green eyes narrow with quiet amusement.\n\nA Simulated Universe archive room at night, polished wooden floor, a rack of sealed research notes on the wall, and a single mint green paper lantern glowing in the corner.\n\nDim mint green lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and mint green carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-045",
    "title": "뮤즈 완매 45 · 욕조 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA loose white towel on the bath edge. She kneels in the warm bath wearing nothing, hands on the rim, while a man kneels behind her in the water and moves against her.\n\nHer lips part in a soft gasp, her head tilts back, and her mint-green eyes half close.\n\nA Herta Space Station observatory deck late at night with a black railing, a glowing route sign on the wall, and the starfield laid out below.\n\nCool overhead tubes and one pale mint green lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long chestnut-brown hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-046",
    "title": "뮤즈 완매 46 · 창가 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her waist, the white laboratory chair beside her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black pencil skirt around her waist. She bends over the window seat wearing nothing, her hands pressed to the glass, while a man stands behind her and thrusts into her in slow deep strokes.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her mint-green eyes stay half-lidded.\n\nA dim space station hotel room with a rumpled white bed, a plum blossom ornament lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the observatory stone, and the water tank throws a dull mint green line. Mint green and ivory set the palette, and her plum blossom ornament keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-047",
    "title": "뮤즈 완매 47 · 침대 엎드린 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA mint green knit sweater pushed up her back. She lies face down on the bed wearing nothing, a pillow under her hips, while a man lies over her from behind and pushes into her.\n\nHer teeth sink into her lower lip, her chin stays low, and her mint-green eyes lock on the camera.\n\nA late-night Herta Space Station lounge bar with a long white counter, hanging mint green lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-048",
    "title": "뮤즈 완매 48 · 호텔 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her hips, the polished laboratory floor beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black satin slip dress. She kneels on the hotel bed wearing nothing, hands gripping the pillows, while a man kneels behind her and drives into her.\n\nHer mouth holds a composed level line, her chin stays level, and her mint-green eyes look straight down the lens.\n\nRuan Mei's research laboratory on the Herta Space Station after midnight, a long white bench with stacked specimen jars, a mint green desk lamp, and a tall window over the starfield.\n\nA single cool mint green lamp against a cold spill from the station corridor, and the bench keeps a long pale smear. Mint green and ivory carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-049",
    "title": "뮤즈 완매 49 · 의자 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her half-pinned hair and closes at her ankles, the observatory railing behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA white blouse and black skirt. She bends over the back of the dark wooden chair wearing nothing, her hands gripping the top rail, while a man stands behind her and moves against her.\n\nHer lips tremble open, her head drops forward, and her mint-green eyes lose focus.\n\nA quiet tea room on the Herta Space Station at night, a low white sofa, a pale green silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-050",
    "title": "뮤즈 완매 50 · 계단 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at a point just above her knees, the space station lab bench edge at her hip carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA white shirt and black trousers. She leans on the stair railing wearing nothing, one foot on a higher step, while a man holds her waist and pushes into her from behind.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her mint-green eyes narrow the smallest amount.\n\nA Simulated Universe archive room at night, polished wooden floor, a rack of sealed research notes on the wall, and a single mint green paper lantern glowing in the corner.\n\nDim mint green lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and mint green carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-051",
    "title": "뮤즈 완매 51 · 욕실 후배위 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her knees, the specimen cabinet pillar beside her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black silk robe fallen open. She bends over the marble sink wearing nothing, her hands gripping the counter, while a man stands behind her and thrusts into her.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Herta Space Station observatory deck late at night with a black railing, a glowing route sign on the wall, and the starfield laid out below.\n\nCool overhead tubes and one pale mint green lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long chestnut-brown hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-052",
    "title": "뮤즈 완매 52 · 소파 등받이 후배위 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "후배위",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the dark specimen cabinet behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black leather jacket over bare skin. She kneels on the low sofa facing the backrest wearing nothing, her hands gripping it, while a man kneels behind her and drives into her.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim space station hotel room with a rumpled white bed, a plum blossom ornament lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the observatory stone, and the water tank throws a dull mint green line. Mint green and ivory set the palette, and her plum blossom ornament keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-053",
    "title": "뮤즈 완매 53 · 벽 서서 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA white shirt with the buttons undone. She stands pressed against the Herta Space Station hotel wall wearing nothing, one leg hooked around a man's waist, his hands holding her hips as he pushes into her.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Herta Space Station lounge bar with a long white counter, hanging mint green lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-054",
    "title": "뮤즈 완매 54 · 창가 서서 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black pencil skirt and a white blouse. She stands at the window wearing nothing, her back to the glass, a man in front of her, his hands on her thighs as their hips meet.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her mint-green eyes stay level and calm.\n\nRuan Mei's research laboratory on the Herta Space Station after midnight, a long white bench with stacked specimen jars, a mint green desk lamp, and a tall window over the starfield.\n\nA single cool mint green lamp against a cold spill from the station corridor, and the bench keeps a long pale smear. Mint green and ivory carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-055",
    "title": "뮤즈 완매 55 · 욕실 서서 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low mint green desk lamp behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA loose white towel on the floor. She stands under the shower wearing nothing, a man behind her, clear water streaming down both of them as he moves against her from behind.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her mint-green eyes stay on the lens without blinking.\n\nA quiet tea room on the Herta Space Station at night, a low white sofa, a pale green silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-056",
    "title": "뮤즈 완매 56 · 침대 옆 서서 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her long chestnut-brown hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA mint green silk robe. She stands beside the bed wearing nothing, bent forward with her hands on the mattress, while a man stands behind her and thrusts into her.\n\nHer mouth holds a teasing smile, her chin lifts, and her mint-green eyes narrow with quiet amusement.\n\nA Simulated Universe archive room at night, polished wooden floor, a rack of sealed research notes on the wall, and a single mint green paper lantern glowing in the corner.\n\nDim mint green lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and mint green carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-057",
    "title": "뮤즈 완매 57 · 문 서서 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black silk camisole. She stands pressed against the apartment door wearing nothing, her arms around a man's neck, one leg lifted and hooked over his hip as he pushes into her.\n\nHer lips part in a soft gasp, her head tilts back, and her mint-green eyes half close.\n\nA Herta Space Station observatory deck late at night with a black railing, a glowing route sign on the wall, and the starfield laid out below.\n\nCool overhead tubes and one pale mint green lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long chestnut-brown hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-058",
    "title": "뮤즈 완매 58 · 발코니 서서 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her waist, the white laboratory chair beside her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA thin black nightdress. She stands at the balcony railing wearing nothing, a man behind her, the night city below, his hands gripping the rail beside hers as he moves against her.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her mint-green eyes stay half-lidded.\n\nA dim space station hotel room with a rumpled white bed, a plum blossom ornament lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the observatory stone, and the water tank throws a dull mint green line. Mint green and ivory set the palette, and her plum blossom ornament keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-059",
    "title": "뮤즈 완매 59 · 카운터 서서 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA white shirt hanging open over bare skin. She stands leaning back against the Herta Space Station hotel desk wearing nothing, a man between her legs, his hands holding her waist as he drives into her.\n\nHer teeth sink into her lower lip, her chin stays low, and her mint-green eyes lock on the camera.\n\nA late-night Herta Space Station lounge bar with a long white counter, hanging mint green lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-060",
    "title": "뮤즈 완매 60 · 거울 서서 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her hips, the polished laboratory floor beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black lace bra and black stockings. She stands before the tall mirror wearing nothing but the stockings, a man behind her, both of them reflected in the glass as he pushes into her.\n\nHer mouth holds a composed level line, her chin stays level, and her mint-green eyes look straight down the lens.\n\nRuan Mei's research laboratory on the Herta Space Station after midnight, a long white bench with stacked specimen jars, a mint green desk lamp, and a tall window over the starfield.\n\nA single cool mint green lamp against a cold spill from the station corridor, and the bench keeps a long pale smear. Mint green and ivory carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-061",
    "title": "뮤즈 완매 61 · 계단 서서 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L6",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her half-pinned hair and closes at her ankles, the observatory railing behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA mint green sweater and black skirt. She stands on the stairs wearing nothing, one hand on the railing, a man below her on the lower step, his hands on her hips as he moves against her.\n\nHer lips tremble open, her head drops forward, and her mint-green eyes lose focus.\n\nA quiet tea room on the Herta Space Station at night, a low white sofa, a pale green silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-062",
    "title": "뮤즈 완매 62 · 호텔 서서 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "서서 하는 상황",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at a point just above her knees, the space station lab bench edge at her hip carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black satin slip dress pushed up. She stands against the hotel wall wearing nothing, a man pressing her into the wall, her legs wrapped around his waist as he thrusts into her.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her mint-green eyes narrow the smallest amount.\n\nA Simulated Universe archive room at night, polished wooden floor, a rack of sealed research notes on the wall, and a single mint green paper lantern glowing in the corner.\n\nDim mint green lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and mint green carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-063",
    "title": "뮤즈 완매 63 · 침대 스푼 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her knees, the specimen cabinet pillar beside her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black silk camisole. She lies on her side on the white bed wearing nothing, a man curled behind her, his arm around her waist as he pushes into her in a slow rhythm.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Herta Space Station observatory deck late at night with a black railing, a glowing route sign on the wall, and the starfield laid out below.\n\nCool overhead tubes and one pale mint green lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long chestnut-brown hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-064",
    "title": "뮤즈 완매 64 · 소파 스푼 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the dark specimen cabinet behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA mint green silk robe. She lies on her side on the low sofa wearing nothing, a man pressed against her back, his hand sliding over her hip as their bodies move together.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim space station hotel room with a rumpled white bed, a plum blossom ornament lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the observatory stone, and the water tank throws a dull mint green line. Mint green and ivory set the palette, and her plum blossom ornament keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-065",
    "title": "뮤즈 완매 65 · 바닥 스푼 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA white knit sweater. She lies on her side on the dark rug wearing nothing, a man behind her, his breath warm on her neck as he moves against her.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Herta Space Station lounge bar with a long white counter, hanging mint green lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-066",
    "title": "뮤즈 완매 66 · 욕조 스푼 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA loose white towel. She lies on her side in the warm bath wearing nothing, a man behind her in the water, his hands holding her close as he pushes into her.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her mint-green eyes stay level and calm.\n\nRuan Mei's research laboratory on the Herta Space Station after midnight, a long white bench with stacked specimen jars, a mint green desk lamp, and a tall window over the starfield.\n\nA single cool mint green lamp against a cold spill from the station corridor, and the bench keeps a long pale smear. Mint green and ivory carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-067",
    "title": "뮤즈 완매 67 · 호텔 스푼 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low mint green desk lamp behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black satin slip dress. She lies on her side on the hotel bed wearing nothing, a man curled behind her, one hand cupping her breast as he moves in slow deep strokes.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her mint-green eyes stay on the lens without blinking.\n\nA quiet tea room on the Herta Space Station at night, a low white sofa, a pale green silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-068",
    "title": "뮤즈 완매 68 · 침대 이불 스푼 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "스푼·옆 자세",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her long chestnut-brown hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA white shirt open at the front. She lies half-buried in the white sheets wearing nothing, a man behind her, their legs tangled as he thrusts into her from behind.\n\nHer mouth holds a teasing smile, her chin lifts, and her mint-green eyes narrow with quiet amusement.\n\nA Simulated Universe archive room at night, polished wooden floor, a rack of sealed research notes on the wall, and a single mint green paper lantern glowing in the corner.\n\nDim mint green lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and mint green carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-069",
    "title": "뮤즈 완매 69 · 사무실 오랄 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black leather jacket over a white blouse. She kneels on the Herta Space Station hotel floor wearing nothing but the open jacket, looking up at a man standing before her, her lips parted as she takes him into her mouth.\n\nHer lips part in a soft gasp, her head tilts back, and her mint-green eyes half close.\n\nA Herta Space Station observatory deck late at night with a black railing, a glowing route sign on the wall, and the starfield laid out below.\n\nCool overhead tubes and one pale mint green lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long chestnut-brown hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-070",
    "title": "뮤즈 완매 70 · 침대 오랄 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her waist, the white laboratory chair beside her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA mint green silk robe open at the front. She kneels on the white bed wearing nothing, a man standing before her, her hands on his thighs as her mouth moves over him in a slow rhythm.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her mint-green eyes stay half-lidded.\n\nA dim space station hotel room with a rumpled white bed, a plum blossom ornament lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the observatory stone, and the water tank throws a dull mint green line. Mint green and ivory set the palette, and her plum blossom ornament keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-071",
    "title": "뮤즈 완매 71 · 소파 오랄 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA white shirt with the collar open. She kneels on the dark rug before the low sofa wearing nothing, a man sitting with his legs apart, her tongue and lips working over him as he grips her long chestnut-brown hair.\n\nHer teeth sink into her lower lip, her chin stays low, and her mint-green eyes lock on the camera.\n\nA late-night Herta Space Station lounge bar with a long white counter, hanging mint green lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-072",
    "title": "뮤즈 완매 72 · 욕실 오랄 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her hips, the polished laboratory floor beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA loose white towel around her shoulders. She kneels on the wet bathroom tiles wearing nothing, clear water dripping from her hair, her mouth moving over a man standing under the shower.\n\nHer mouth holds a composed level line, her chin stays level, and her mint-green eyes look straight down the lens.\n\nRuan Mei's research laboratory on the Herta Space Station after midnight, a long white bench with stacked specimen jars, a mint green desk lamp, and a tall window over the starfield.\n\nA single cool mint green lamp against a cold spill from the station corridor, and the bench keeps a long pale smear. Mint green and ivory carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-073",
    "title": "뮤즈 완매 73 · 호텔 오랄 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her half-pinned hair and closes at her ankles, the observatory railing behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black silk camisole slipping off her shoulders. She kneels on the hotel bed wearing nothing, a man standing on the floor before her, her hands on his hips as she takes him deep.\n\nHer lips tremble open, her head drops forward, and her mint-green eyes lose focus.\n\nA quiet tea room on the Herta Space Station at night, a low white sofa, a pale green silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-074",
    "title": "뮤즈 완매 74 · 카운터 오랄 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "오랄",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "오랄암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at a point just above her knees, the space station lab bench edge at her hip carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black pencil skirt and a white shirt. She kneels under the Herta Space Station hotel desk wearing nothing, a man sitting in the chair above her, her mouth working over him while her hands rest on his knees.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her mint-green eyes narrow the smallest amount.\n\nA Simulated Universe archive room at night, polished wooden floor, a rack of sealed research notes on the wall, and a single mint green paper lantern glowing in the corner.\n\nDim mint green lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and mint green carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-075",
    "title": "뮤즈 완매 75 · 침대 단체 두 명 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her knees, the specimen cabinet pillar beside her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black silk camisole and mint green underwear. She lies on the white bed wearing nothing between two men in black suits, one kissing her neck while the other holds her hips, their hands moving over her body as she arches between them.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Herta Space Station observatory deck late at night with a black railing, a glowing route sign on the wall, and the starfield laid out below.\n\nCool overhead tubes and one pale mint green lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long chestnut-brown hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-076",
    "title": "뮤즈 완매 76 · 소파 단체 두 명 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the dark specimen cabinet behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA white shirt open over bare skin. She sits on the low sofa wearing nothing between two men, one behind her with his hands on her breasts while the other kneels before her and pushes into her.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim space station hotel room with a rumpled white bed, a plum blossom ornament lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the observatory stone, and the water tank throws a dull mint green line. Mint green and ivory set the palette, and her plum blossom ornament keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-077",
    "title": "뮤즈 완매 77 · 욕조 단체 두 명 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA loose white towel fallen open. She kneels in the warm bath wearing nothing between two men, one behind her thrusting into her while the other stands before her and she takes him into her mouth.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Herta Space Station lounge bar with a long white counter, hanging mint green lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-078",
    "title": "뮤즈 완매 78 · 사무실 단체 두 명 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black pencil skirt pushed up. She lies back on the Herta Space Station hotel counter wearing nothing while two men take turns, one holding her legs apart as he pushes into her while the other kisses her neck.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her mint-green eyes stay level and calm.\n\nRuan Mei's research laboratory on the Herta Space Station after midnight, a long white bench with stacked specimen jars, a mint green desk lamp, and a tall window over the starfield.\n\nA single cool mint green lamp against a cold spill from the station corridor, and the bench keeps a long pale smear. Mint green and ivory carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-079",
    "title": "뮤즈 완매 79 · 호텔 단체 두 명 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low mint green desk lamp behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black satin slip dress. She rides on top of one man on the hotel bed wearing nothing while a second man kneels behind her, his hands on her hips as he pushes into her from behind.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her mint-green eyes stay on the lens without blinking.\n\nA quiet tea room on the Herta Space Station at night, a low white sofa, a pale green silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-080",
    "title": "뮤즈 완매 80 · 바닥 단체 두 명 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her long chestnut-brown hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA mint green silk robe. She lies on the dark rug wearing nothing between two men, one moving over her while the other kneels beside her head and she takes him into her mouth.\n\nHer mouth holds a teasing smile, her chin lifts, and her mint-green eyes narrow with quiet amusement.\n\nA Simulated Universe archive room at night, polished wooden floor, a rack of sealed research notes on the wall, and a single mint green paper lantern glowing in the corner.\n\nDim mint green lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and mint green carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-081",
    "title": "뮤즈 완매 81 · 침대 뒤돌아 단체 두 명 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black lace bra unhooked. She kneels on the bed wearing nothing, facing away from one man behind her who thrusts into her, while a second man stands before her and holds her head.\n\nHer lips part in a soft gasp, her head tilts back, and her mint-green eyes half close.\n\nA Herta Space Station observatory deck late at night with a black railing, a glowing route sign on the wall, and the starfield laid out below.\n\nCool overhead tubes and one pale mint green lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long chestnut-brown hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-082",
    "title": "뮤즈 완매 82 · 욕실 단체 두 명 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her waist, the white laboratory chair beside her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA loose white towel. She stands under the shower wearing nothing between two men, clear water streaming down all three, one kissing her shoulder while the other moves against her from behind.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her mint-green eyes stay half-lidded.\n\nA dim space station hotel room with a rumpled white bed, a plum blossom ornament lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the observatory stone, and the water tank throws a dull mint green line. Mint green and ivory set the palette, and her plum blossom ornament keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-083",
    "title": "뮤즈 완매 83 · 창가 단체 두 명 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA white knit sweater pushed up. She stands at the window wearing nothing between two men, one in front of her and one behind her, their hands holding her hips as they move against her together.\n\nHer teeth sink into her lower lip, her chin stays low, and her mint-green eyes lock on the camera.\n\nA late-night Herta Space Station lounge bar with a long white counter, hanging mint green lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-084",
    "title": "뮤즈 완매 84 · 카운터 단체 두 명 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·두 명",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her hips, the polished laboratory floor beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA white shirt and black skirt. She sits on the edge of the Herta Space Station hotel desk wearing nothing while two men stand on either side, one guiding her mouth while the other pushes into her.\n\nHer mouth holds a composed level line, her chin stays level, and her mint-green eyes look straight down the lens.\n\nRuan Mei's research laboratory on the Herta Space Station after midnight, a long white bench with stacked specimen jars, a mint green desk lamp, and a tall window over the starfield.\n\nA single cool mint green lamp against a cold spill from the station corridor, and the bench keeps a long pale smear. Mint green and ivory carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-085",
    "title": "뮤즈 완매 85 · 침대 단체 세 명 이상 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her half-pinned hair and closes at her ankles, the observatory railing behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black silk camisole torn open. She lies on the white bed wearing nothing surrounded by three men in dark suits, one pushing into her while another takes her mouth and the third holds her hands above her head.\n\nHer lips tremble open, her head drops forward, and her mint-green eyes lose focus.\n\nA quiet tea room on the Herta Space Station at night, a low white sofa, a pale green silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-086",
    "title": "뮤즈 완매 86 · 호텔 단체 세 명 이상 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at a point just above her knees, the space station lab bench edge at her hip carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA mint green silk robe fallen to the floor. She kneels on the hotel bed wearing nothing between three men, one behind her thrusting into her, one before her, and one kissing her neck as she moans.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her mint-green eyes narrow the smallest amount.\n\nA Simulated Universe archive room at night, polished wooden floor, a rack of sealed research notes on the wall, and a single mint green paper lantern glowing in the corner.\n\nDim mint green lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and mint green carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-087",
    "title": "뮤즈 완매 87 · 사무실 단체 세 명 이상 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her knees, the specimen cabinet pillar beside her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA white shirt hanging open. She lies back on the Herta Space Station hotel counter wearing nothing while three men surround her, hands all over her body, one moving inside her as the others kiss her breasts and neck.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Herta Space Station observatory deck late at night with a black railing, a glowing route sign on the wall, and the starfield laid out below.\n\nCool overhead tubes and one pale mint green lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long chestnut-brown hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-088",
    "title": "뮤즈 완매 88 · 욕조 단체 세 명 이상 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the dark specimen cabinet behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA loose white towel in the water. She sits in the warm bath wearing nothing between three men, clear water rippling around them, one behind her and two at her sides as they move against her.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim space station hotel room with a rumpled white bed, a plum blossom ornament lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the observatory stone, and the water tank throws a dull mint green line. Mint green and ivory set the palette, and her plum blossom ornament keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-089",
    "title": "뮤즈 완매 89 · 소파 단체 세 명 이상 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black satin slip dress pushed up. She rides on top of one man on the low sofa wearing nothing while two more men kneel on either side, one guiding her mouth and the other holding her hips.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Herta Space Station lounge bar with a long white counter, hanging mint green lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-090",
    "title": "뮤즈 완매 90 · 바닥 단체 세 명 이상 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "단체·세 명 이상",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L5",
      "관계암시"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black lace bra and black underwear. She lies on the dark rug wearing nothing surrounded by three men, one between her legs thrusting into her while the others press close and kiss her shoulders.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her mint-green eyes stay level and calm.\n\nRuan Mei's research laboratory on the Herta Space Station after midnight, a long white bench with stacked specimen jars, a mint green desk lamp, and a tall window over the starfield.\n\nA single cool mint green lamp against a cold spill from the station corridor, and the bench keeps a long pale smear. Mint green and ivory carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-091",
    "title": "뮤즈 완매 91 · 사무실 란제리 유혹 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low mint green desk lamp behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black lace bra and matching black underwear under an open white shirt. She sits back on the corner of the Herta Space Station hotel counter, her legs crossed, one finger tracing the edge of her bra as she looks down the lens.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her mint-green eyes stay on the lens without blinking.\n\nA quiet tea room on the Herta Space Station at night, a low white sofa, a pale green silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-092",
    "title": "뮤즈 완매 92 · 침대 란제리 유혹 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her long chestnut-brown hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA mint green silk camisole and black lace underwear. She lies on her side on the white bed, one hand resting on her hip, the camisole strap slipping off her shoulder.\n\nHer mouth holds a teasing smile, her chin lifts, and her mint-green eyes narrow with quiet amusement.\n\nA Simulated Universe archive room at night, polished wooden floor, a rack of sealed research notes on the wall, and a single mint green paper lantern glowing in the corner.\n\nDim mint green lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and mint green carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-093",
    "title": "뮤즈 완매 93 · 소파 란제리 유혹 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black satin slip dress with thin straps. She reclines on the low sofa, one leg bent and raised, the hem of the dress riding up her thigh.\n\nHer lips part in a soft gasp, her head tilts back, and her mint-green eyes half close.\n\nA Herta Space Station observatory deck late at night with a black railing, a glowing route sign on the wall, and the starfield laid out below.\n\nCool overhead tubes and one pale mint green lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long chestnut-brown hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-094",
    "title": "뮤즈 완매 94 · 욕실 란제리 유혹 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her waist, the white laboratory chair beside her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black lace bra and a loose white towel around her waist. She stands in the bathroom doorway, steam curling around her, one hand holding the towel in place.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her mint-green eyes stay half-lidded.\n\nA dim space station hotel room with a rumpled white bed, a plum blossom ornament lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the observatory stone, and the water tank throws a dull mint green line. Mint green and ivory set the palette, and her plum blossom ornament keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-095",
    "title": "뮤즈 완매 95 · 호텔 란제리 유혹 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA mint green silk robe open over black lace underwear. She stands beside the hotel bed, the robe slipping from one shoulder, her long chestnut-brown hair falling forward over her chest.\n\nHer teeth sink into her lower lip, her chin stays low, and her mint-green eyes lock on the camera.\n\nA late-night Herta Space Station lounge bar with a long white counter, hanging mint green lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-096",
    "title": "뮤즈 완매 96 · 창가 란제리 유혹 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her hips, the polished laboratory floor beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA white shirt with only the middle buttons fastened and black underwear. She sits on the window seat, her knees drawn up, the shirt falling open at the collar.\n\nHer mouth holds a composed level line, her chin stays level, and her mint-green eyes look straight down the lens.\n\nRuan Mei's research laboratory on the Herta Space Station after midnight, a long white bench with stacked specimen jars, a mint green desk lamp, and a tall window over the starfield.\n\nA single cool mint green lamp against a cold spill from the station corridor, and the bench keeps a long pale smear. Mint green and ivory carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-097",
    "title": "뮤즈 완매 97 · 카운터 란제리 유혹 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her half-pinned hair and closes at her ankles, the observatory railing behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black pencil skirt and a black lace bra under an open leather jacket. She leans back against the Herta Space Station hotel desk, her hands braced behind her, her chest pushed forward.\n\nHer lips tremble open, her head drops forward, and her mint-green eyes lose focus.\n\nA quiet tea room on the Herta Space Station at night, a low white sofa, a pale green silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-098",
    "title": "뮤즈 완매 98 · 발코니 란제리 유혹 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at a point just above her knees, the space station lab bench edge at her hip carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA thin black nightdress with lace trim. She leans on the balcony railing at night, the nightdress clinging to her figure, her long chestnut-brown hair blowing in the wind.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her mint-green eyes narrow the smallest amount.\n\nA Simulated Universe archive room at night, polished wooden floor, a rack of sealed research notes on the wall, and a single mint green paper lantern glowing in the corner.\n\nDim mint green lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and mint green carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-099",
    "title": "뮤즈 완매 99 · 욕조 란제리 유혹 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her knees, the specimen cabinet pillar beside her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA black lace bra and a white towel draped over her shoulders. She sits on the edge of the warm bath, one foot in the water, droplets running down her legs.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Herta Space Station observatory deck late at night with a black railing, a glowing route sign on the wall, and the starfield laid out below.\n\nCool overhead tubes and one pale mint green lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long chestnut-brown hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-100",
    "title": "뮤즈 완매 100 · 거울 란제리 유혹 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "유혹·란제리",
    "characterKey": "ruan-mei",
    "tags": [
      "성인",
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the dark specimen cabinet behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nA mint green silk camisole and black stockings. She stands before the tall mirror, one hand lifting her long chestnut-brown hair, the camisole strap hanging loose on her arm.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim space station hotel room with a rumpled white bed, a plum blossom ornament lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the observatory stone, and the water tank throws a dull mint green line. Mint green and ivory set the palette, and her plum blossom ornament keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T001",
    "title": "뮤즈 완매 T01 · 욕조 뒷모습·어깨 너머 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low mint green desk lamp behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her long chestnut-brown hair falling down her back.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her mint-green eyes stay on the lens without blinking.\n\nA quiet tea room on the Herta Space Station at night, a low white sofa, a pale green silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T002",
    "title": "뮤즈 완매 T02 · 욕조 뒷모습·로우앵글 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her long chestnut-brown hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her long chestnut-brown hair falling down her back.\n\nHer mouth holds a teasing smile, her chin lifts, and her mint-green eyes narrow with quiet amusement.\n\nA Simulated Universe archive room at night, polished wooden floor, a rack of sealed research notes on the wall, and a single mint green paper lantern glowing in the corner.\n\nDim mint green lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and mint green carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T003",
    "title": "뮤즈 완매 T03 · 욕조 뒷모습·클로즈업 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her long chestnut-brown hair falling down her back.\n\nHer lips part in a soft gasp, her head tilts back, and her mint-green eyes half close.\n\nA Herta Space Station observatory deck late at night with a black railing, a glowing route sign on the wall, and the starfield laid out below.\n\nCool overhead tubes and one pale mint green lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long chestnut-brown hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T004",
    "title": "뮤즈 완매 T04 · 욕조 뒷모습·삼사분면 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her waist, the white laboratory chair beside her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her long chestnut-brown hair falling down her back.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her mint-green eyes stay half-lidded.\n\nA dim space station hotel room with a rumpled white bed, a plum blossom ornament lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the observatory stone, and the water tank throws a dull mint green line. Mint green and ivory set the palette, and her plum blossom ornament keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T005",
    "title": "뮤즈 완매 T05 · 욕조 뒷모습·거울 앞 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her long chestnut-brown hair falling down her back.\n\nHer teeth sink into her lower lip, her chin stays low, and her mint-green eyes lock on the camera.\n\nA late-night Herta Space Station lounge bar with a long white counter, hanging mint green lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T006",
    "title": "뮤즈 완매 T06 · 라텍스 뒷모습·어깨 너머 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her hips, the polished laboratory floor beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She is seen from behind in a glossy black latex suit, the tight material catching the light, her long chestnut-brown hair over one shoulder, one hand resting on her hip.\n\nHer mouth holds a composed level line, her chin stays level, and her mint-green eyes look straight down the lens.\n\nRuan Mei's research laboratory on the Herta Space Station after midnight, a long white bench with stacked specimen jars, a mint green desk lamp, and a tall window over the starfield.\n\nA single cool mint green lamp against a cold spill from the station corridor, and the bench keeps a long pale smear. Mint green and ivory carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T007",
    "title": "뮤즈 완매 T07 · 라텍스 뒷모습·로우앵글 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her half-pinned hair and closes at her ankles, the observatory railing behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She is seen from behind in a glossy black latex suit, the tight material catching the light, her long chestnut-brown hair over one shoulder, one hand resting on her hip.\n\nHer lips tremble open, her head drops forward, and her mint-green eyes lose focus.\n\nA quiet tea room on the Herta Space Station at night, a low white sofa, a pale green silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T008",
    "title": "뮤즈 완매 T08 · 라텍스 뒷모습·클로즈업 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at a point just above her knees, the space station lab bench edge at her hip carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She is seen from behind in a glossy black latex suit, the tight material catching the light, her long chestnut-brown hair over one shoulder, one hand resting on her hip.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her mint-green eyes narrow the smallest amount.\n\nA Simulated Universe archive room at night, polished wooden floor, a rack of sealed research notes on the wall, and a single mint green paper lantern glowing in the corner.\n\nDim mint green lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and mint green carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T009",
    "title": "뮤즈 완매 T09 · 라텍스 뒷모습·삼사분면 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her knees, the specimen cabinet pillar beside her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She is seen from behind in a glossy black latex suit, the tight material catching the light, her long chestnut-brown hair over one shoulder, one hand resting on her hip.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Herta Space Station observatory deck late at night with a black railing, a glowing route sign on the wall, and the starfield laid out below.\n\nCool overhead tubes and one pale mint green lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long chestnut-brown hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T010",
    "title": "뮤즈 완매 T10 · 라텍스 뒷모습·거울 앞 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the dark specimen cabinet behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She is seen from behind in a glossy black latex suit, the tight material catching the light, her long chestnut-brown hair over one shoulder, one hand resting on her hip.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim space station hotel room with a rumpled white bed, a plum blossom ornament lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the observatory stone, and the water tank throws a dull mint green line. Mint green and ivory set the palette, and her plum blossom ornament keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T011",
    "title": "뮤즈 완매 T11 · 경기 수영복·어깨 너머 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She stands in a dark competition swimsuit with pale mint green side panels, one arm raised, water droplets running down her arm and shoulder.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Herta Space Station lounge bar with a long white counter, hanging mint green lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T012",
    "title": "뮤즈 완매 T12 · 경기 수영복·로우앵글 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She stands in a dark competition swimsuit with pale mint green side panels, one arm raised, water droplets running down her arm and shoulder.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her mint-green eyes stay level and calm.\n\nRuan Mei's research laboratory on the Herta Space Station after midnight, a long white bench with stacked specimen jars, a mint green desk lamp, and a tall window over the starfield.\n\nA single cool mint green lamp against a cold spill from the station corridor, and the bench keeps a long pale smear. Mint green and ivory carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T013",
    "title": "뮤즈 완매 T13 · 경기 수영복·클로즈업 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low mint green desk lamp behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She stands in a dark competition swimsuit with pale mint green side panels, one arm raised, water droplets running down her arm and shoulder.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her mint-green eyes stay on the lens without blinking.\n\nA quiet tea room on the Herta Space Station at night, a low white sofa, a pale green silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T014",
    "title": "뮤즈 완매 T14 · 경기 수영복·삼사분면 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her long chestnut-brown hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She stands in a dark competition swimsuit with pale mint green side panels, one arm raised, water droplets running down her arm and shoulder.\n\nHer mouth holds a teasing smile, her chin lifts, and her mint-green eyes narrow with quiet amusement.\n\nA Simulated Universe archive room at night, polished wooden floor, a rack of sealed research notes on the wall, and a single mint green paper lantern glowing in the corner.\n\nDim mint green lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and mint green carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T015",
    "title": "뮤즈 완매 T15 · 경기 수영복·거울 앞 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She stands in a dark competition swimsuit with pale mint green side panels, one arm raised, water droplets running down her arm and shoulder.\n\nHer lips part in a soft gasp, her head tilts back, and her mint-green eyes half close.\n\nA Herta Space Station observatory deck late at night with a black railing, a glowing route sign on the wall, and the starfield laid out below.\n\nCool overhead tubes and one pale mint green lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long chestnut-brown hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T016",
    "title": "뮤즈 완매 T16 · 옷 갈아입기 뒷모습·어깨 너머 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her waist, the white laboratory chair beside her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her mint-green eyes stay half-lidded.\n\nA dim space station hotel room with a rumpled white bed, a plum blossom ornament lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the observatory stone, and the water tank throws a dull mint green line. Mint green and ivory set the palette, and her plum blossom ornament keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T017",
    "title": "뮤즈 완매 T17 · 옷 갈아입기 뒷모습·로우앵글 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist.\n\nHer teeth sink into her lower lip, her chin stays low, and her mint-green eyes lock on the camera.\n\nA late-night Herta Space Station lounge bar with a long white counter, hanging mint green lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T018",
    "title": "뮤즈 완매 T18 · 옷 갈아입기 뒷모습·클로즈업 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her hips, the polished laboratory floor beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist.\n\nHer mouth holds a composed level line, her chin stays level, and her mint-green eyes look straight down the lens.\n\nRuan Mei's research laboratory on the Herta Space Station after midnight, a long white bench with stacked specimen jars, a mint green desk lamp, and a tall window over the starfield.\n\nA single cool mint green lamp against a cold spill from the station corridor, and the bench keeps a long pale smear. Mint green and ivory carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T019",
    "title": "뮤즈 완매 T19 · 옷 갈아입기 뒷모습·삼사분면 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her half-pinned hair and closes at her ankles, the observatory railing behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist.\n\nHer lips tremble open, her head drops forward, and her mint-green eyes lose focus.\n\nA quiet tea room on the Herta Space Station at night, a low white sofa, a pale green silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T020",
    "title": "뮤즈 완매 T20 · 옷 갈아입기 뒷모습·거울 앞 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at a point just above her knees, the space station lab bench edge at her hip carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her mint-green eyes narrow the smallest amount.\n\nA Simulated Universe archive room at night, polished wooden floor, a rack of sealed research notes on the wall, and a single mint green paper lantern glowing in the corner.\n\nDim mint green lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and mint green carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T021",
    "title": "뮤즈 완매 T21 · 자전거 뒷모습·어깨 너머 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her knees, the specimen cabinet pillar beside her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her long chestnut-brown hair tucked under a small cap.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Herta Space Station observatory deck late at night with a black railing, a glowing route sign on the wall, and the starfield laid out below.\n\nCool overhead tubes and one pale mint green lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long chestnut-brown hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T022",
    "title": "뮤즈 완매 T22 · 자전거 뒷모습·로우앵글 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the dark specimen cabinet behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her long chestnut-brown hair tucked under a small cap.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim space station hotel room with a rumpled white bed, a plum blossom ornament lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the observatory stone, and the water tank throws a dull mint green line. Mint green and ivory set the palette, and her plum blossom ornament keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T023",
    "title": "뮤즈 완매 T23 · 자전거 뒷모습·클로즈업 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her long chestnut-brown hair tucked under a small cap.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Herta Space Station lounge bar with a long white counter, hanging mint green lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T024",
    "title": "뮤즈 완매 T24 · 자전거 뒷모습·삼사분면 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her long chestnut-brown hair tucked under a small cap.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her mint-green eyes stay level and calm.\n\nRuan Mei's research laboratory on the Herta Space Station after midnight, a long white bench with stacked specimen jars, a mint green desk lamp, and a tall window over the starfield.\n\nA single cool mint green lamp against a cold spill from the station corridor, and the bench keeps a long pale smear. Mint green and ivory carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T025",
    "title": "뮤즈 완매 T25 · 자전거 뒷모습·거울 앞 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low mint green desk lamp behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her long chestnut-brown hair tucked under a small cap.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her mint-green eyes stay on the lens without blinking.\n\nA quiet tea room on the Herta Space Station at night, a low white sofa, a pale green silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T026",
    "title": "뮤즈 완매 T26 · 얼굴 클로즈업·어깨 너머 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her long chestnut-brown hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, A close crop on her face, mint-green eyes looking up, a large dark can held close in the foreground, her cheeks flushed.\n\nHer mouth holds a teasing smile, her chin lifts, and her mint-green eyes narrow with quiet amusement.\n\nA Simulated Universe archive room at night, polished wooden floor, a rack of sealed research notes on the wall, and a single mint green paper lantern glowing in the corner.\n\nDim mint green lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and mint green carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T027",
    "title": "뮤즈 완매 T27 · 얼굴 클로즈업·로우앵글 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, A close crop on her face, mint-green eyes looking up, a large dark can held close in the foreground, her cheeks flushed.\n\nHer lips part in a soft gasp, her head tilts back, and her mint-green eyes half close.\n\nA Herta Space Station observatory deck late at night with a black railing, a glowing route sign on the wall, and the starfield laid out below.\n\nCool overhead tubes and one pale mint green lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long chestnut-brown hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T028",
    "title": "뮤즈 완매 T28 · 얼굴 클로즈업·클로즈업 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her waist, the white laboratory chair beside her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, A close crop on her face, mint-green eyes looking up, a large dark can held close in the foreground, her cheeks flushed.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her mint-green eyes stay half-lidded.\n\nA dim space station hotel room with a rumpled white bed, a plum blossom ornament lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the observatory stone, and the water tank throws a dull mint green line. Mint green and ivory set the palette, and her plum blossom ornament keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T029",
    "title": "뮤즈 완매 T29 · 얼굴 클로즈업·삼사분면 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, A close crop on her face, mint-green eyes looking up, a large dark can held close in the foreground, her cheeks flushed.\n\nHer teeth sink into her lower lip, her chin stays low, and her mint-green eyes lock on the camera.\n\nA late-night Herta Space Station lounge bar with a long white counter, hanging mint green lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T030",
    "title": "뮤즈 완매 T30 · 얼굴 클로즈업·거울 앞 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her hips, the polished laboratory floor beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, A close crop on her face, mint-green eyes looking up, a large dark can held close in the foreground, her cheeks flushed.\n\nHer mouth holds a composed level line, her chin stays level, and her mint-green eyes look straight down the lens.\n\nRuan Mei's research laboratory on the Herta Space Station after midnight, a long white bench with stacked specimen jars, a mint green desk lamp, and a tall window over the starfield.\n\nA single cool mint green lamp against a cold spill from the station corridor, and the bench keeps a long pale smear. Mint green and ivory carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T031",
    "title": "뮤즈 완매 T31 · 서핑보드 가리기·어깨 너머 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her half-pinned hair and closes at her ankles, the observatory railing behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board.\n\nHer lips tremble open, her head drops forward, and her mint-green eyes lose focus.\n\nA quiet tea room on the Herta Space Station at night, a low white sofa, a pale green silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T032",
    "title": "뮤즈 완매 T32 · 서핑보드 가리기·로우앵글 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at a point just above her knees, the space station lab bench edge at her hip carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her mint-green eyes narrow the smallest amount.\n\nA Simulated Universe archive room at night, polished wooden floor, a rack of sealed research notes on the wall, and a single mint green paper lantern glowing in the corner.\n\nDim mint green lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and mint green carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T033",
    "title": "뮤즈 완매 T33 · 서핑보드 가리기·클로즈업 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her knees, the specimen cabinet pillar beside her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Herta Space Station observatory deck late at night with a black railing, a glowing route sign on the wall, and the starfield laid out below.\n\nCool overhead tubes and one pale mint green lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long chestnut-brown hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T034",
    "title": "뮤즈 완매 T34 · 서핑보드 가리기·삼사분면 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the dark specimen cabinet behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim space station hotel room with a rumpled white bed, a plum blossom ornament lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the observatory stone, and the water tank throws a dull mint green line. Mint green and ivory set the palette, and her plum blossom ornament keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T035",
    "title": "뮤즈 완매 T35 · 서핑보드 가리기·거울 앞 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Herta Space Station lounge bar with a long white counter, hanging mint green lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T036",
    "title": "뮤즈 완매 T36 · 라운저 비키니·어깨 너머 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with a mint green flower shading her face, her legs stretched out and crossed at the ankles.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her mint-green eyes stay level and calm.\n\nRuan Mei's research laboratory on the Herta Space Station after midnight, a long white bench with stacked specimen jars, a mint green desk lamp, and a tall window over the starfield.\n\nA single cool mint green lamp against a cold spill from the station corridor, and the bench keeps a long pale smear. Mint green and ivory carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T037",
    "title": "뮤즈 완매 T37 · 라운저 비키니·로우앵글 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low mint green desk lamp behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with a mint green flower shading her face, her legs stretched out and crossed at the ankles.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her mint-green eyes stay on the lens without blinking.\n\nA quiet tea room on the Herta Space Station at night, a low white sofa, a pale green silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T038",
    "title": "뮤즈 완매 T38 · 라운저 비키니·클로즈업 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her long chestnut-brown hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with a mint green flower shading her face, her legs stretched out and crossed at the ankles.\n\nHer mouth holds a teasing smile, her chin lifts, and her mint-green eyes narrow with quiet amusement.\n\nA Simulated Universe archive room at night, polished wooden floor, a rack of sealed research notes on the wall, and a single mint green paper lantern glowing in the corner.\n\nDim mint green lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and mint green carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T039",
    "title": "뮤즈 완매 T39 · 라운저 비키니·삼사분면 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her thighs, the dark wooden floor beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with a mint green flower shading her face, her legs stretched out and crossed at the ankles.\n\nHer lips part in a soft gasp, her head tilts back, and her mint-green eyes half close.\n\nA Herta Space Station observatory deck late at night with a black railing, a glowing route sign on the wall, and the starfield laid out below.\n\nCool overhead tubes and one pale mint green lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long chestnut-brown hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T040",
    "title": "뮤즈 완매 T40 · 라운저 비키니·거울 앞 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her waist, the white laboratory chair beside her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with a mint green flower shading her face, her legs stretched out and crossed at the ankles.\n\nHer mouth curves in a slow satisfied smile, her chin rests low, and her mint-green eyes stay half-lidded.\n\nA dim space station hotel room with a rumpled white bed, a plum blossom ornament lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the observatory stone, and the water tank throws a dull mint green line. Mint green and ivory set the palette, and her plum blossom ornament keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T041",
    "title": "뮤즈 완매 T41 · 책으로 가리기·어깨 너머 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her hips, the plain white wall behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it.\n\nHer teeth sink into her lower lip, her chin stays low, and her mint-green eyes lock on the camera.\n\nA late-night Herta Space Station lounge bar with a long white counter, hanging mint green lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T042",
    "title": "뮤즈 완매 T42 · 책으로 가리기·로우앵글 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her hips, the polished laboratory floor beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it.\n\nHer mouth holds a composed level line, her chin stays level, and her mint-green eyes look straight down the lens.\n\nRuan Mei's research laboratory on the Herta Space Station after midnight, a long white bench with stacked specimen jars, a mint green desk lamp, and a tall window over the starfield.\n\nA single cool mint green lamp against a cold spill from the station corridor, and the bench keeps a long pale smear. Mint green and ivory carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T043",
    "title": "뮤즈 완매 T43 · 책으로 가리기·클로즈업 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on the top of her half-pinned hair and closes at her ankles, the observatory railing behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it.\n\nHer lips tremble open, her head drops forward, and her mint-green eyes lose focus.\n\nA quiet tea room on the Herta Space Station at night, a low white sofa, a pale green silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T044",
    "title": "뮤즈 완매 T44 · 책으로 가리기·삼사분면 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at a point just above her knees, the space station lab bench edge at her hip carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it.\n\nHer mouth curves at one corner, her chin lifts with the wind, and her mint-green eyes narrow the smallest amount.\n\nA Simulated Universe archive room at night, polished wooden floor, a rack of sealed research notes on the wall, and a single mint green paper lantern glowing in the corner.\n\nDim mint green lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and mint green carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T045",
    "title": "뮤즈 완매 T45 · 책으로 가리기·거울 앞 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on the top of her half-pinned hair and closes at her knees, the specimen cabinet pillar beside her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it.\n\nHer lips part on a breathless cry, her throat arches, and her eyes close.\n\nA Herta Space Station observatory deck late at night with a black railing, a glowing route sign on the wall, and the starfield laid out below.\n\nCool overhead tubes and one pale mint green lamp at the far end. The table surface returns a pale ceiling strip. The frame holds white and black; her long chestnut-brown hair picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T046",
    "title": "뮤즈 완매 T46 · 팔로 가리기 비키니·어깨 너머 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the dark specimen cabinet behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is seen over one shoulder, her head turned back toward the camera, She stands on the beach in a mint green bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her long chestnut-brown hair blowing in the sea wind.\n\nHer mouth opens in a silent moan, her eyes squeeze shut, and her head falls back.\n\nA dim space station hotel room with a rumpled white bed, a plum blossom ornament lying on the nightstand, and the curtains half drawn.\n\nSoft afternoon light across the observatory stone, and the water tank throws a dull mint green line. Mint green and ivory set the palette, and her plum blossom ornament keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T047",
    "title": "뮤즈 완매 T47 · 팔로 가리기 비키니·로우앵글 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on an 85mm lens; the frame opens on the top of her half-pinned hair and closes at her calves, the doorway behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is seen from a low angle below, the camera looking up at her, She stands on the beach in a mint green bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her long chestnut-brown hair blowing in the sea wind.\n\nHer lips press together then part, her head turns away, and her eyes glance back over her shoulder.\n\nA late-night Herta Space Station lounge bar with a long white counter, hanging mint green lanterns, rows of small cups, and a narrow table lit by one lamp.\n\nLow lamplight from the bedside lamp, and the rumpled sheets keep a soft glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T048",
    "title": "뮤즈 완매 T48 · 팔로 가리기 비키니·클로즈업 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the carved bedpost behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe is framed in a close crop on her upper body and face, She stands on the beach in a mint green bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her long chestnut-brown hair blowing in the sea wind.\n\nHer mouth rests in a calm half smile, her head tilts to one side, and her mint-green eyes stay level and calm.\n\nRuan Mei's research laboratory on the Herta Space Station after midnight, a long white bench with stacked specimen jars, a mint green desk lamp, and a tall window over the starfield.\n\nA single cool mint green lamp against a cold spill from the station corridor, and the bench keeps a long pale smear. Mint green and ivory carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T049",
    "title": "뮤즈 완매 T49 · 팔로 가리기 비키니·삼사분면 · LoRA 0.5",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the low mint green desk lamp behind her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe stands in a three-quarter angle, her body turned halfway toward the camera, She stands on the beach in a mint green bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her long chestnut-brown hair blowing in the sea wind.\n\nHer mouth parts on a slow breath, her chin turns over one shoulder, and her mint-green eyes stay on the lens without blinking.\n\nA quiet tea room on the Herta Space Station at night, a low white sofa, a pale green silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window.\n\nSoft morning daylight through the half-drawn curtains, and the white sofa keeps a pale glow. White and mint green carry the frame, and her long chestnut-brown hair catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-RUANMEI-T050",
    "title": "뮤즈 완매 T50 · 팔로 가리기 비키니·거울 앞 · LoRA 0.5",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    "category": "티징",
    "characterKey": "ruan-mei",
    "tags": [
      "카라 애니메",
      "완매",
      "뮤즈",
      "L4",
      "TEASE",
      "유혹구도"
    ],
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ruan mei, honkai star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her long chestnut-brown hair spread across the bed and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Ruan Mei, a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders. A slim frame with a gentle slope to the shoulders. The plum blossom ornament in her half-pinned hair is her own signature piece on every card. She is Ruan Mei from Honkai: Star Rail. Her palette stays chestnut brown, mint green and ivory. 1.2::a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin stay exactly the same::\n\nShe stands before the tall mirror, her reflection caught in the glass, She stands on the beach in a mint green bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her long chestnut-brown hair blowing in the sea wind.\n\nHer mouth holds a teasing smile, her chin lifts, and her mint-green eyes narrow with quiet amusement.\n\nA Simulated Universe archive room at night, polished wooden floor, a rack of sealed research notes on the wall, and a single mint green paper lantern glowing in the corner.\n\nDim mint green lamplight from the paper lantern, and the archive floor keeps a warm sheen. Black and mint green carry the frame, and her plum blossom ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  }
];
