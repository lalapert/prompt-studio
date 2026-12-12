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
    "title": "뮤즈 야란 01 · 사무실 거울 자기만족 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, completely nude, head back, parted lips, looking at mirror, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on a 28mm lens; the frame opens on her bare feet and closes at her shoulders, the tall mirror behind her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe stands before the tall Yanshang Teahouse mirror, one hand sliding down her own stomach while the other cups her breast, her hips rocking slowly against her own touch. Her teardrop earring catches the lamplight as she turns before the mirror.\n\nHer lips tremble open, her head tilts back, and her light emerald eyes half close.\n\nA quiet room in Liyue Harbor at night, with a tall mirror and half-drawn curtains, a small table with the emerald lamp, a soft rug underfoot, and a chair by the wall. The rug muffles every step, and the mirror holds the lamplight.\n\nLow lamplight from the emerald lamp, and the mirror keeps a soft glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-002",
    "title": "뮤즈 야란 02 · 샤워 자기만족 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, completely nude, head back, biting own lip, blank eyes, shower (place), top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on a 50mm lens; the frame opens on her bare feet and closes at her shoulders, the wet tiles beneath her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe stands under the running shower, clear water streaming down her bare body, one hand braced on the wet tiles while the other moves between her thighs, her head tilted back under the spray. Water runs down her skin, and her dark blue hair in a short asymmetric bob clings wet to her shoulders.\n\nHer teeth catch her lower lip, her head tilts back, and her light emerald eyes lose focus.\n\nA bathroom in Liyue Harbor at night, with a wide shower and wet tiles, a rain shower head, a tiled floor, and a folded towel on the rail. The shower head drips once, and the wet tiles catch the lamplight. A teardrop earring rests nearby, catching the lamplight.\n\nCool light from the night sky through the window, and the wet tiles keep a pale sheen. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-003",
    "title": "뮤즈 야란 03 · 침대 위 자기만족 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, completely nude, over shoulder, on back, parted lips, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 35mm lens; the frame opens on her calves and closes at her shoulders, the white sheets beneath her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies on her back on the white bed, knees drawn up and falling open, one hand teasing her own breast while the other moves in a slow steady rhythm between her legs. Her dark blue hair in a short asymmetric bob fans out over the white sheets, and her breathing slows.\n\nHer lips part on a slow breath, her head bows low, and her light emerald eyes stay half-lidded.\n\nA dim bedroom in Liyue Harbor at night, with a wide bed and half-drawn curtains, a blanket folded at the foot of the bed, white sheets, and a lamp on the nightstand. The curtains stir once, and the bed keeps a pale glow. A teardrop earring rests nearby, catching the lamplight.\n\nSoft light from the emerald paper lantern, and the bedspread keeps a soft glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-004",
    "title": "뮤즈 야란 04 · 소파 자기만족 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, completely nude, sitting on person, parted lips, blank eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 35mm lens; the frame opens on her bare feet and closes at her chest, the counter beside her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe sits astride the low sofa, her hands gripping the armrests as her hips roll in slow circles. The tea set catches the lamplight, and her dark blue hair in a short asymmetric bob falls over her shoulders.\n\nHer mouth opens on a soft gasp, her head bows low, and her light emerald eyes lose focus.\n\nA lounge bar in Liyue Harbor late at night, a low sofa, a emerald silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The lanterns burn low, and the tea set catches the light.\n\nWarm light from the emerald lantern, and the bookshelf keeps a dark glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-005",
    "title": "뮤즈 야란 05 · 욕조 자기만족 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, completely nude, over shoulder, parted lips, heavy breathing, tearing up, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 85mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her waist, the white towel draped over the bathtub rim carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe sinks into the warm bath, clear water around her bare shoulders, one hand sliding under the water while her head rests back on the rim. Her dark blue hair in a short asymmetric bob floats on the clear water as steam rises around her shoulders.\n\nHer lips part on an uneven breath, her head bows low, and tears gather in her light emerald eyes.\n\nA bathhouse bathroom in Liyue Harbor at night, with a stone bathtub, a folded towel on the rim, steam rising from the water, and a bath mat on the floor. Steam hangs in the warm air, and the water keeps a soft glow. A teardrop earring rests nearby, catching the lamplight.\n\nA single candle on the table, and the wet tiles keep a pale sheen. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-006",
    "title": "뮤즈 야란 06 · 창가 자기만족 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, completely nude, over shoulder, biting own lip, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 50mm lens; the frame opens on her bare feet and closes at her chest, the low sofa beside her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe kneels on the window seat, one hand pressed to the glass while the other moves between her thighs. Her teardrop earring catches the lamplight, and her dark blue hair in a short asymmetric bob keeps a soft edge.\n\nHer teeth catch her lower lip, her shoulders tremble, and her light emerald eyes half close.\n\nA hotel room in Liyue Harbor after midnight, a low sofa, a emerald silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nLow lamplight from the emerald lamp, and the bookshelf keeps a dark glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-007",
    "title": "뮤즈 야란 07 · 의자 자기만족 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, completely nude, sitting on person, parted lips, heavy breathing, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her ankles, the low sofa beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe sits astride the dark wooden chair, facing its back, her hands gripping the top rail as her hips roll in slow circles. The tea set catches the lamplight, and her dark blue hair in a short asymmetric bob falls over her shoulders.\n\nHer lips part as she breathes harder, her head drops forward, and her light emerald eyes close.\n\nA lounge bar in Liyue Harbor late at night, a low sofa, a bookshelf by the window, and the emerald lamp on the side table. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nCool light from the night sky through the window, and the low table keeps a soft sheen. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-008",
    "title": "뮤즈 야란 08 · 바닥 자기만족 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, completely nude, parted lips, tearing up, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on a 28mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at a point just above her knees, the counter beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies on the dark rug, one arm thrown over her eyes, her free hand moving steadily while her hips lift off the floor. The tea set catches the lamplight, and her dark blue hair in a short asymmetric bob falls over her shoulders.\n\nHer lips part on a slow breath, her breath comes slow and uneven, and tears gather in her light emerald eyes.\n\nA lounge bar in Liyue Harbor late at night, a low white sofa, a dark silk throw over the armrest, and a tea set on the low table. The sofa keeps a pale glow, and the room stays quiet. A teardrop earring rests nearby, catching the lamplight.\n\nA single candle on the table, and the sofa keeps a pale glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-009",
    "title": "뮤즈 야란 09 · 침대 엎드린 자기만족 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, completely nude, over shoulder, parted lips, heavy breathing, blank eyes, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her ankles, the pillow beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies face down on the bed, a white pillow clutched to her chest, her hips grinding slowly against the mattress edge. Her dark blue hair in a short asymmetric bob spreads across the pillow, and the sheets keep a soft glow.\n\nHer lips part as she breathes harder, her shoulders tremble, and her light emerald eyes lose focus.\n\nA bedroom in Liyue Harbor at night, with a wide bed, a pillow at the head of the bed, a folded robe on the chair, and the curtains half drawn. The nightstand lamp burns low, and the sheets stay white in the dark. A teardrop earring rests nearby, catching the lamplight.\n\nWarm light from the emerald lantern, and the bedspread keeps a soft glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-010",
    "title": "뮤즈 야란 10 · 화장대 자기만족 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, completely nude, over shoulder, parted lips, looking at mirror, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 85mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her ankles, the mirror frame beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe sits before the vanity mirror but the black stockings, one leg propped on the stool, her fingers moving while she watches herself in the glass. Her dark blue hair in a short asymmetric bob frames her face in the glass, and her light emerald eyes stay on her own reflection.\n\nHer lips tremble open, her head bows low, and her light emerald eyes stay half-lidded.\n\nA dressing room in Liyue Harbor at night, with a tall mirror, a small table with the emerald lamp, a soft rug underfoot, and a chair by the wall. The rug muffles every step, and the mirror holds the lamplight.\n\nWarm light from the emerald lantern, and the rug keeps a soft glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-011",
    "title": "뮤즈 야란 11 · 수건 자기만족 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, parted lips, heavy breathing, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 28mm lens; the frame opens on her calves and closes at her shoulders, the pillow beside her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nA loose white towel wrapped around her body. She sits on the white bed wrapped only in the towel that has slipped open, one hand holding the towel to her chest while the other moves beneath it. Her dark blue hair in a short asymmetric bob spills over the pillow as the sheets twist around her.\n\nHer lips part as she breathes harder, her shoulders tremble, and her light emerald eyes half close.\n\nThe bedroom of Yelan's Liyue apartment at night, with a wide bed and a nightstand, a pillow at the head of the bed, a folded robe on the chair, and the curtains half drawn. The curtains stir once, and the bed keeps a pale glow. A teardrop earring rests nearby, catching the lamplight.\n\nA single candle on the table, and the bedspread keeps a soft glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-012",
    "title": "뮤즈 야란 12 · 베개 자기만족 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, completely nude, over shoulder, on stomach, parted lips, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 24mm lens; the frame opens on her bare feet and closes at her chest, the white sheets beneath her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies on her stomach hugging a emerald pillow, her hips pressing and rocking against the pillow in a slow rhythm. Her dark blue hair in a short asymmetric bob fans out over the white sheets, and her breathing slows.\n\nHer lips tremble open, her breath comes slow and uneven, and her light emerald eyes half close.\n\nThe bedroom of Yelan's Liyue apartment at night, with a wide bed and a nightstand, a pillow at the head of the bed, a folded robe on the chair, and the curtains half drawn. The nightstand lamp burns low, and the sheets stay white in the dark. A teardrop earring rests nearby, catching the lamplight.\n\nDim light from the corridor lamp, and the bedspread keeps a soft glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-013",
    "title": "뮤즈 야란 13 · 세면대 자기만족 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, completely nude, over shoulder, parted lips, blank eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her thighs, the low sofa beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe leans against the white marble sink, one hand gripping the counter while the other moves between her legs. Her dark blue hair in a short asymmetric bob slips over one shoulder as the room stays quiet around her.\n\nHer lips part on a slow breath, her breath comes slow and uneven, and her light emerald eyes lose focus.\n\nA tea house in Liyue Harbor late at night, a low sofa, a bookshelf by the window, and the emerald lamp on the side table. The lanterns burn low, and the tea set catches the light.\n\nPale light from the ceiling lamp, and the sofa keeps a pale glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-014",
    "title": "뮤즈 야란 14 · 침대 옆 자기만족 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, completely nude, parted lips, heavy breathing, blank eyes, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on a 28mm lens; the frame opens on her bare feet and closes at her shoulders, the pillow beside her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe kneels beside the bed, elbows on the mattress, one hand moving between her thighs while her forehead rests on her folded arms. Her teardrop earring catches the lamplight on the nightstand beside the bed.\n\nHer lips part on an uneven breath, her breath comes slow and uneven, and her light emerald eyes lose focus.\n\nA bedroom in Liyue Harbor at night, with a wide bed, a blanket folded at the foot of the bed, white sheets, and a lamp on the nightstand. The curtains stir once, and the bed keeps a pale glow. A teardrop earring rests nearby, catching the lamplight.\n\nDim light from the corridor lamp, and the white sheets keep a soft glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-015",
    "title": "뮤즈 야란 15 · 카운터 자기만족 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, completely nude, over shoulder, parted lips, heavy breathing, desk lamp, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 35mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her ankles, the stacked papers on the desk carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe sits on the edge of the Yanshang Teahouse desk, legs dangling, one hand braced behind her on the counter while the other moves in a steady rhythm. Her dark blue hair in a short asymmetric bob slips over one shoulder, and the office stays silent around her.\n\nHer lips part as she breathes harder, her breath comes slow and uneven, and her light emerald eyes half close.\n\nAn office in Liyue Harbor after midnight, with a tall window over the night city, a long desk with stacked papers, the emerald desk lamp, and shelves of binders on the wall. The window shows the night city, and the papers stay where they fell.\n\nSoft light from the emerald paper lantern, and the papers keep a soft glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-016",
    "title": "뮤즈 야란 16 · 발코니 자기만족 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, completely nude, parted lips, balcony, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her shoulders, the stone railing at her side carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe leans on the balcony railing, the night air on her bare skin, one hand gripping the rail while the other moves between her legs. Her dark blue hair in a short asymmetric bob moves in the night air, and the city lights glow below.\n\nHer lips part on a slow breath, her head drops forward, and her light emerald eyes half close.\n\nA rooftop terrace in Liyue Harbor late at night, a stone railing, the night sky above the city, and a small lantern on the wall. The starfield spreads above, and the railing keeps a pale edge. A teardrop earring rests nearby, catching the lamplight.\n\nSoft light from the emerald lamp on the wall, and the night sky keeps a cold glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-017",
    "title": "뮤즈 야란 17 · 침대 정상위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, missionary, on back, parted lips, heavy breathing, blank eyes, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the pillow beside her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies on her back on the white bed while a man in a black suit kneels between her legs, his hands holding her hips as he pushes into her in a slow deep rhythm, her legs wrapped around his waist. Her dark blue hair in a short asymmetric bob fans out over the white sheets, and her breathing slows.\n\nHer mouth falls open on a low moan, her body trembles, and her light emerald eyes lose focus.\n\nThe bedroom of Yelan's Liyue apartment at night, with a wide bed and a nightstand, a soft blanket on the bed, a teardrop earring on the nightstand, and the curtains half drawn. The sheets keep a soft glow, and the room stays quiet.\n\nLow lamplight from the emerald lamp, and the pillow keeps a pale glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-018",
    "title": "뮤즈 야란 18 · 사무실 정상위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, missionary, on back, parted lips, heavy breathing, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on a 24mm lens; the frame opens on her bare feet and closes at her shoulders, the tea table beside her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies on her back on the Yanshang Teahouse counter while a man leans over her, one arm braced beside her head, his hips moving against hers as she arches her back and clutches his shoulders. The tea set catches the lamplight, and her dark blue hair in a short asymmetric bob falls over her shoulders.\n\nHer mouth falls open on a low moan, her head drops forward, and her light emerald eyes close.\n\nA lounge bar in Liyue Harbor late at night, a low sofa, a bookshelf by the window, and the emerald lamp on the side table. The sofa keeps a pale glow, and the room stays quiet.\n\nDim light from the corridor lamp, and the bookshelf keeps a dark glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-019",
    "title": "뮤즈 야란 19 · 소파 정상위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, missionary, parted lips, blank eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her ankles, the counter beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies back on the low white sofa while a man kneels between her thighs, his hands photeling her wrists to the cushions as he thrusts into her. The tea set catches the lamplight, and her dark blue hair in a short asymmetric bob falls over her shoulders.\n\nHer lips tremble open, her throat arches, and her light emerald eyes lose focus.\n\nA hotel room in Liyue Harbor after midnight, a long counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nSoft light from the emerald paper lantern, and the sofa keeps a pale glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-020",
    "title": "뮤즈 야란 20 · 바닥 정상위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, missionary, over shoulder, parted lips, heavy breathing, blank eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 85mm lens; the frame opens on her bare feet and closes at her shoulders, the tea table beside her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies on the dark rug while a man lies over her, their bodies pressed together, his hips rolling against hers as her fingers dig into his back. The tea set catches the lamplight, and her dark blue hair in a short asymmetric bob falls over her shoulders.\n\nHer lips part as her breath turns ragged, her hips tremble, and her light emerald eyes lose focus.\n\nA tea house in Liyue Harbor late at night, a long counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp. The sofa keeps a pale glow, and the room stays quiet.\n\nPale light from the ceiling lamp, and the low table keeps a soft sheen. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-021",
    "title": "뮤즈 야란 21 · 욕조 정상위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, missionary, parted lips, blank eyes, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her ankles, the water surface beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies back in the warm bath, clear water lapping at her bare skin, while a man kneels between her legs and pushes into her under the water. Her dark blue hair in a short asymmetric bob falls loose down her back, and the water keeps a soft glow around her.\n\nHer lips tremble open, her body trembles, and her light emerald eyes lose focus.\n\nA bathhouse bathroom in Liyue Harbor at night, with a stone bathtub, a white towel on the rim, a small mirror on the wall, and soap on the ledge. The mirror catches the lamplight, and the room smells faintly of soap. A teardrop earring rests nearby, catching the lamplight.\n\nDim light from the corridor lamp, and the wet tiles keep a pale sheen. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-022",
    "title": "뮤즈 야란 22 · 침대 다리 올린 정상위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, missionary, on back, parted lips, heavy breathing, blank eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on a 35mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her shoulders, the tea table beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies on her back with her legs hooked over a man's shoulders, his hands gripping her ankles as he drives into her. Her teardrop earring catches the lamplight, and her dark blue hair in a short asymmetric bob keeps a soft edge.\n\nHer mouth falls open on a low moan, her head drops forward, and her light emerald eyes lose focus.\n\nA hotel room in Liyue Harbor after midnight, a low sofa, a emerald silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The sofa keeps a pale glow, and the room stays quiet.\n\nWarm light from the emerald lantern, and the sofa keeps a pale glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-023",
    "title": "뮤즈 야란 23 · 카운터 정상위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, missionary, parted lips, heavy breathing, desk lamp, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on a 28mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at a point just above her knees, the office desk behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies back on the Yanshang Teahouse desk, a man standing between her legs, his hands holding her thighs as he thrusts into her. Her dark blue hair in a short asymmetric bob slips over one shoulder, and the office stays silent around her.\n\nHer mouth falls open on a low moan, her head drops forward, and her light emerald eyes half close.\n\nA laboratory in Liyue Harbor after midnight, a long desk with stacked papers, the emerald desk lamp, and shelves of binders on the wall. The room hums faintly, and the desk keeps a pool of lamplight.\n\nSoft light from the emerald paper lantern, and the desk surface keeps a pale sheen. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-024",
    "title": "뮤즈 야란 24 · 카펫 정상위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, missionary, over shoulder, head back, parted lips, heavy breathing, rolling eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 50mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her ankles, the low sofa beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies on the dark carpet while a man settles between her legs, his weight pressing her into the floor as their hips meet. Her dark blue hair in a short asymmetric bob slips over one shoulder as the room stays quiet around her.\n\nHer mouth opens on a shuddering breath, her head tilts back, and her light emerald eyes roll back.\n\nYelan's Liyue apartment at night, a low sofa, a emerald silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nA single candle on the table, and the bookshelf keeps a dark glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-025",
    "title": "뮤즈 야란 25 · 침대 이불 정상위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, missionary, biting own lip, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the white sheets beneath her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies half-buried in the tangled white sheets while a man moves over her, one hand tangled in her dark blue hair, his hips working in a steady rhythm. Her teardrop earring catches the lamplight on the nightstand beside the bed.\n\nHer teeth sink into her lower lip, her body trembles, and her light emerald eyes close.\n\nThe bedroom of Yelan's Liyue apartment at night, with a wide bed and a nightstand, a teardrop earring lying on the nightstand, a soft blanket on the bed, and the curtains half drawn. The sheets keep a soft glow, and the room stays quiet.\n\nDim light from the corridor lamp, and the pillow keeps a pale glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-026",
    "title": "뮤즈 야란 26 · 창가 정상위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, missionary, head back, parted lips, heavy breathing, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at a point just above her knees, the counter beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies on the window seat while a man kneels over her, his hands framing her face as he pushes into her. Her dark blue hair in a short asymmetric bob falls loose over her shoulders, and the lamplight catches her teardrop earring.\n\nHer mouth falls open on a low moan, her head tilts back, and her light emerald eyes close.\n\nYelan's Liyue apartment at night, a low sofa, a bookshelf by the window, and the emerald lamp on the side table. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nSoft light from the emerald lamp on the wall, and the bookshelf keeps a dark glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-027",
    "title": "뮤즈 야란 27 · 침대 느린 정상위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, missionary, from side, on back, parted lips, heavy breathing, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 24mm lens; the frame opens on her bare feet and closes at her shoulders, the low sofa beside her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies on her back, a man moving over her in slow deep strokes, her hands sliding down his back as she lifts her hips to meet him. Her dark blue hair in a short asymmetric bob slips over one shoulder as the room stays quiet around her.\n\nHer lips part as her breath turns ragged, her throat arches, and her light emerald eyes close.\n\nA lounge bar in Liyue Harbor late at night, a long counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp. The lanterns burn low, and the tea set catches the light.\n\nWarm light from the emerald lantern, and the low table keeps a soft sheen. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-028",
    "title": "뮤즈 야란 28 · 호텔 정상위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, missionary, head back, parted lips, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 24mm lens; the frame opens on her bare feet and closes at her shoulders, the white sheets beneath her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies across the hotel bed while a man stands between her legs, his hands on her waist as he thrusts into her. Her dark blue hair in a short asymmetric bob spills over the pillow as the sheets twist around her.\n\nHer lips part in a soft gasp, her head falls back, and her light emerald eyes half close.\n\nA bedroom in Liyue Harbor at night, with a wide bed, a pillow at the head of the bed, a folded robe on the chair, and the curtains half drawn. The curtains stir once, and the bed keeps a pale glow. A teardrop earring rests nearby, catching the lamplight.\n\nSoft light from the emerald lamp on the wall, and the pillow keeps a pale glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-029",
    "title": "뮤즈 야란 29 · 침대 기승위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, reverse cowgirl position, from side, lying on person, parted lips, rolling eyes, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on her bare feet and closes at her shoulders, the bedpost behind her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe rides on top of a man lying on the white bed, her hands braced on his chest as her hips roll in slow circles, her dark blue hair swinging with each movement. Her teardrop earring catches the lamplight on the nightstand beside the bed.\n\nHer lips part in a soft gasp, her body trembles, and her light emerald eyes roll back.\n\nThe bedroom of Yelan's Liyue apartment at night, with a wide bed and a nightstand, a soft blanket on the bed, a teardrop earring on the nightstand, and the curtains half drawn. The curtains stir once, and the bed keeps a pale glow.\n\nCool light from the night sky through the window, and the bedspread keeps a soft glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-030",
    "title": "뮤즈 야란 30 · 소파 기승위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, reverse cowgirl position, sitting on person, head back, parted lips, heavy breathing, blank eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 85mm lens; the frame opens on her bare feet and closes at her shoulders, the tall bookshelf by the window carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe straddles a man sitting on the low sofa, her knees on either side of his hips, her hands gripping the backrest as she moves against him. Her dark blue hair in a short asymmetric bob falls loose over her shoulders, and the lamplight catches her teardrop earring.\n\nHer mouth falls open on a low moan, her head tilts back, and her light emerald eyes lose focus.\n\nYelan's Liyue apartment at night, a low white sofa, a dark silk throw over the armrest, and a tea set on the low table. The sofa keeps a pale glow, and the room stays quiet. A teardrop earring rests nearby, catching the lamplight.\n\nDim light from the corridor lamp, and the bookshelf keeps a dark glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-031",
    "title": "뮤즈 야란 31 · 의자 기승위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, reverse cowgirl position, sitting on person, head back, parted lips, blank eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 50mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her hips, the tall bookshelf by the window carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe sits astride a man in the Yanshang Teahouse chair, facing him, her arms around his neck as her hips rise and fall. Her teardrop earring catches the lamplight, and her dark blue hair in a short asymmetric bob keeps a soft edge.\n\nHer lips tremble open, her head tilts back, and her light emerald eyes lose focus.\n\nA lounge bar in Liyue Harbor late at night, a low white sofa, a dark silk throw over the armrest, and a tea set on the low table. The lanterns burn low, and the tea set catches the light. A teardrop earring rests nearby, catching the lamplight.\n\nLow lamplight from the emerald lamp, and the sofa keeps a pale glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-032",
    "title": "뮤즈 야란 32 · 바닥 기승위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, squatting cowgirl position, lying on person, parted lips, blank eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 28mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her knees, the tall bookshelf by the window carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe rides on top of a man lying on the dark rug, one hand pressed to his chest while the other grips his shoulder, her hips working in a steady rhythm. Her dark blue hair in a short asymmetric bob falls loose over her shoulders, and the lamplight catches her teardrop earring.\n\nHer lips tremble open, her hips tremble, and her light emerald eyes lose focus.\n\nA lounge bar in Liyue Harbor late at night, a low white sofa, a dark silk throw over the armrest, and a tea set on the low table. The bookshelf stands dark, and the lamp keeps a soft pool of light. A teardrop earring rests nearby, catching the lamplight.\n\nA single candle on the table, and the low table keeps a soft sheen. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-033",
    "title": "뮤즈 야란 33 · 욕조 기승위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, amazon position, sitting on person, parted lips, heavy breathing, blank eyes, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 28mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her ankles, the bathtub rim beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe straddles a man sitting in the warm bath, clear water rippling around them, her hands on his shoulders as she moves against him. Her teardrop earring catches the lamplight as steam rises from the water.\n\nHer lips part on a ragged breath, her head drops forward, and her light emerald eyes drift out of focus.\n\nA bathroom in Liyue Harbor at night, with a deep bathtub, a white towel on the rim, a small mirror on the wall, and soap on the ledge. The mirror catches the lamplight, and the room smells faintly of soap. A teardrop earring rests nearby, catching the lamplight.\n\nA single candle on the table, and the wet tiles keep a pale sheen. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-034",
    "title": "뮤즈 야란 34 · 침대 뒤돌아 기승위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, amazon position, lying on person, parted lips, heavy breathing, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 85mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her thighs, the folded blanket beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe rides on top of a man on the bed, facing away from him, her hands braced on his knees as her hips roll back against him. Her dark blue hair in a short asymmetric bob spreads across the pillow, and the sheets keep a soft glow.\n\nHer lips part as her breath turns ragged, her hips tremble, and her light emerald eyes close.\n\nA dim bedroom in Liyue Harbor at night, with a wide bed and half-drawn curtains, a blanket folded at the foot of the bed, white sheets, and a lamp on the nightstand. The nightstand lamp burns low, and the sheets stay white in the dark. A teardrop earring rests nearby, catching the lamplight.\n\nPale light from the ceiling lamp, and the bedspread keeps a soft glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-035",
    "title": "뮤즈 야란 35 · 카운터 기승위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, reverse cowgirl position, sitting on person, biting own lip, blank eyes, desk lamp, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her waist, the stacked papers on the desk carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe straddles a man leaning back against the Yanshang Teahouse desk, her hands on his shoulders as she takes him in slow deep movements. Her teardrop earring catches the lamplight, and the papers shift under her hands.\n\nHer teeth sink into her lower lip, her hips tremble, and her light emerald eyes drift out of focus.\n\nA laboratory in Liyue Harbor after midnight, a long desk with stacked papers, the emerald desk lamp, and shelves of binders on the wall. The desk lamp burns low, and the corridor stays silent.\n\nWarm light from the emerald lantern, and the desk surface keeps a pale sheen. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-036",
    "title": "뮤즈 야란 36 · 호텔 기승위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, reverse cowgirl position, lying on person, head back, parted lips, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 50mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her knees, the pillow beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe rides on top of a man on the hotel bed, her dark blue hair falling forward over her shoulder, her hands flat on his chest as her hips move in fast circles. Her dark blue hair in a short asymmetric bob fans out over the white sheets, and her breathing slows.\n\nHer lips part in a soft gasp, her head falls back, and her light emerald eyes close.\n\nA bedroom in Liyue Harbor at night, with a wide bed, a soft blanket on the bed, a teardrop earring on the nightstand, and the curtains half drawn. The sheets keep a soft glow, and the room stays quiet.\n\nSoft light from the emerald lamp on the wall, and the bedspread keeps a soft glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-037",
    "title": "뮤즈 야란 37 · 소파 팔걸이 기승위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, amazon position, sitting on person, head back, parted lips, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 85mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her thighs, the low sofa beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe sits astride a man on the sofa arm, her legs hooked behind his back, her hands tangled in his hair as she rides him. The tea set catches the lamplight, and her dark blue hair in a short asymmetric bob falls over her shoulders.\n\nHer mouth opens in a silent moan, her head tilts back, and her light emerald eyes half close.\n\nA hotel room in Liyue Harbor after midnight, a low sofa, a bookshelf by the window, and the emerald lamp on the side table. The lanterns burn low, and the tea set catches the light.\n\nWarm light from the emerald lantern, and the sofa keeps a pale glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-038",
    "title": "뮤즈 야란 38 · 침대 무릎 기승위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, amazon position, parted lips, heavy breathing, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on a 35mm lens; the frame opens on her dark blue hair in a short asymmetric bob spread across the bed and closes at her knees, the pillow beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe kneels over a man on the white bed, her hands gripping the headboard as her hips rise and fall in a steady rhythm. Her teardrop earring catches the lamplight on the nightstand beside the bed.\n\nHer mouth falls open on a low moan, her body trembles, and her light emerald eyes squeeze shut.\n\nA bedroom in Liyue Harbor at night, with a wide bed, a teardrop earring lying on the nightstand, a soft blanket on the bed, and the curtains half drawn. The nightstand lamp burns low, and the sheets stay white in the dark.\n\nWarm light from the emerald lantern, and the white sheets keep a soft glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-039",
    "title": "뮤즈 야란 39 · 발코니 기승위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, reverse cowgirl position, sitting on person, parted lips, rolling eyes, balcony, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her shoulders, the glowing route sign on the wall carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe straddles a man sitting on the balcony chair, the night air around them, her arms around his neck as she moves against him. The starfield spreads above her, and her dark blue hair in a short asymmetric bob catches the cold light.\n\nHer mouth opens in a silent moan, her throat arches, and her light emerald eyes roll back.\n\nA balcony in Liyue Harbor late at night, with potted plants by the wall, a white stone railing, the city lights laid out below, and a glowing route sign on the wall. A breeze moves over the rooftop, and the city glows below. A teardrop earring rests nearby, catching the lamplight.\n\nDim light from the corridor lamp, and the stone railing keeps a pale edge. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-040",
    "title": "뮤즈 야란 40 · 욕실 기승위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, squatting cowgirl position, lying on person, head back, parted lips, heavy breathing, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 35mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her thighs, the bathtub rim beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe rides on top of a man sitting on the bath edge, her hands braced on his shoulders, clear water dripping from her skin. Her dark blue hair in a short asymmetric bob falls loose down her back, and the water keeps a soft glow around her.\n\nHer lips part as her breath turns ragged, her head falls back, and her light emerald eyes close.\n\nA bathroom in Liyue Harbor at night, with a deep bathtub, a white towel draped over the rim, soap on the tiled ledge, and a bath mat on the floor. Steam hangs in the warm air, and the water keeps a soft glow. A teardrop earring rests nearby, catching the lamplight.\n\nPale light from the ceiling lamp, and the steam catches a soft glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-041",
    "title": "뮤즈 야란 41 · 침대 후배위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, doggystyle, arched back, head back, parted lips, rolling eyes, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the pillow beside her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe kneels on the white bed, hands gripping the headboard, while a man kneels behind her, his hands on her hips as he pushes into her from behind. Her dark blue hair in a short asymmetric bob fans out over the white sheets, and her breathing slows.\n\nHer lips tremble open, her head tilts back, and her light emerald eyes roll back.\n\nA dim bedroom in Liyue Harbor at night, with a wide bed and half-drawn curtains, a soft blanket on the bed, a teardrop earring on the nightstand, and the curtains half drawn. The curtains stir once, and the bed keeps a pale glow.\n\nDim light from the corridor lamp, and the white sheets keep a soft glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-042",
    "title": "뮤즈 야란 42 · 소파 후배위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, doggystyle, arched back, parted lips, heavy breathing, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 50mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her waist, the tea table beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe bends over the low sofa, her hands braced on the armrest, while a man stands behind her and thrusts into her. Her dark blue hair in a short asymmetric bob falls loose over her shoulders, and the lamplight catches her teardrop earring.\n\nHer mouth opens on a shuddering breath, her head drops forward, and her light emerald eyes close.\n\nA hotel room in Liyue Harbor after midnight, a low sofa, a bookshelf by the window, and the emerald lamp on the side table. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nDim light from the corridor lamp, and the low table keeps a soft sheen. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-043",
    "title": "뮤즈 야란 43 · 카운터 후배위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, doggystyle, over shoulder, arched back, parted lips, desk lamp, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on her calves and closes at her shoulders, the desk edge at her hip carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe leans forward over the Yanshang Teahouse desk, her palms flat on the scattered reports, while a man holds her hips and drives into her from behind. The desk lamp catches her dark blue hair in a short asymmetric bob, and the window shows the night city.\n\nHer lips part in a soft gasp, her hips tremble, and her light emerald eyes close.\n\nAn office in Liyue Harbor after midnight, with a tall window over the night city, a long desk, the emerald lamp, and a bookshelf against the wall. The room hums faintly, and the desk keeps a pool of lamplight.\n\nLow lamplight from the emerald lamp, and the papers keep a soft glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-044",
    "title": "뮤즈 야란 44 · 바닥 후배위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, doggystyle, arched back, parted lips, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her waist, the low sofa beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe kneels on the dark rug, elbows on the floor, while a man kneels behind her, one hand gripping her dark blue hair as he pushes into her. The tea set catches the lamplight, and her dark blue hair in a short asymmetric bob falls over her shoulders.\n\nHer mouth opens in a silent moan, her head drops forward, and her light emerald eyes squeeze shut.\n\nA tea house in Liyue Harbor late at night, a long counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nWarm light from the emerald lantern, and the bookshelf keeps a dark glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-045",
    "title": "뮤즈 야란 45 · 욕조 후배위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, doggystyle, arched back, parted lips, heavy breathing, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her hips, the white towel draped over the bathtub rim carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe kneels in the warm bath, hands on the rim, while a man kneels behind her in the water and moves against her. Water beads on her skin, and her dark blue hair in a short asymmetric bob slips over one shoulder.\n\nHer lips part on a ragged breath, her head drops forward, and her light emerald eyes close.\n\nThe bathroom of Yelan's Liyue apartment at night, with a deep bathtub, a white towel draped over the rim, soap on the tiled ledge, and a bath mat on the floor. Steam hangs in the warm air, and the water keeps a soft glow. A teardrop earring rests nearby, catching the lamplight.\n\nDim light from the corridor lamp, and the water surface keeps a soft glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-046",
    "title": "뮤즈 야란 46 · 창가 후배위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, doggystyle, arched back, head back, biting own lip, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 85mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her knees, the tall bookshelf by the window carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe bends over the window seat, her hands pressed to the glass, while a man stands behind her and thrusts into her in slow deep strokes. The tea set catches the lamplight, and her dark blue hair in a short asymmetric bob falls over her shoulders.\n\nHer teeth sink into her lower lip, her head falls back, and her light emerald eyes squeeze shut.\n\nYelan's Liyue apartment at night, a low sofa, a emerald silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The lanterns burn low, and the tea set catches the light.\n\nA single candle on the table, and the low table keeps a soft sheen. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-047",
    "title": "뮤즈 야란 47 · 침대 엎드린 후배위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, doggystyle, over shoulder, arched back, parted lips, heavy breathing, blank eyes, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her ankles, the folded blanket beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies face down on the bed, a pillow under her hips, while a man lies over her from behind and pushes into her. Her dark blue hair in a short asymmetric bob spills over the pillow as the sheets twist around her.\n\nHer mouth opens on a shuddering breath, her body trembles, and her light emerald eyes drift out of focus.\n\nA dim bedroom in Liyue Harbor at night, with a wide bed and half-drawn curtains, a soft blanket on the bed, a teardrop earring on the nightstand, and the curtains half drawn. The nightstand lamp burns low, and the sheets stay white in the dark.\n\nSoft light from the emerald paper lantern, and the bedspread keeps a soft glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-048",
    "title": "뮤즈 야란 48 · 호텔 후배위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, doggystyle, over shoulder, arched back, head back, parted lips, blank eyes, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 85mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her ankles, the pillow beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe kneels on the hotel bed, hands gripping the pillows, while a man kneels behind her and drives into her. Her teardrop earring catches the lamplight on the nightstand beside the bed.\n\nHer lips tremble open, her head tilts back, and her light emerald eyes drift out of focus.\n\nA bedroom in Liyue Harbor at night, with a wide bed, a blanket folded at the foot of the bed, white sheets, and a lamp on the nightstand. The nightstand lamp burns low, and the sheets stay white in the dark. A teardrop earring rests nearby, catching the lamplight.\n\nWarm light from the emerald lantern, and the white sheets keep a soft glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-049",
    "title": "뮤즈 야란 49 · 의자 후배위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, doggystyle, arched back, parted lips, heavy breathing, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the tea table beside her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe bends over the back of the dark wooden chair, her hands gripping the top rail, while a man stands behind her and moves against her. Her dark blue hair in a short asymmetric bob slips over one shoulder as the room stays quiet around her.\n\nHer mouth opens on a shuddering breath, her throat arches, and her light emerald eyes half close.\n\nA tea house in Liyue Harbor late at night, a low sofa, a emerald silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The lanterns burn low, and the tea set catches the light.\n\nSoft light from the emerald lamp on the wall, and the sofa keeps a pale glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-050",
    "title": "뮤즈 야란 50 · 계단 후배위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, doggystyle, arched back, head back, parted lips, heavy breathing, rolling eyes, stone stairs, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her thighs, the stairwell wall behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe leans on the stair railing, one foot on a higher step, while a man holds her waist and pushes into her from behind. Her teardrop earring catches the lamplight on the landing.\n\nHer mouth falls open on a low moan, her head falls back, and her light emerald eyes roll back.\n\nA stairwell in Liyue Harbor at night, with a stone staircase and a landing, a wooden railing, a window over the stairwell, and stone steps below. The landing stays quiet, and the lantern throws a long shadow down the steps. A teardrop earring rests nearby, catching the lamplight.\n\nWarm light from the emerald lantern, and the landing floor keeps a soft glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-051",
    "title": "뮤즈 야란 51 · 욕실 후배위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, doggystyle, arched back, head back, parted lips, heavy breathing, blank eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 28mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her knees, the counter beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe bends over the marble sink, her hands gripping the counter, while a man stands behind her and thrusts into her. The tea set catches the lamplight, and her dark blue hair in a short asymmetric bob falls over her shoulders.\n\nHer lips part on a ragged breath, her head tilts back, and her light emerald eyes drift out of focus.\n\nA hotel room in Liyue Harbor after midnight, a low sofa, a bookshelf by the window, and the emerald lamp on the side table. The sofa keeps a pale glow, and the room stays quiet.\n\nA single candle on the table, and the bookshelf keeps a dark glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-052",
    "title": "뮤즈 야란 52 · 소파 등받이 후배위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, doggystyle, over shoulder, arched back, parted lips, blank eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her thighs, the low sofa beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe kneels on the low sofa facing the backrest, her hands gripping it, while a man kneels behind her and drives into her. The tea set catches the lamplight, and her dark blue hair in a short asymmetric bob falls over her shoulders.\n\nHer mouth opens in a silent moan, her body trembles, and her light emerald eyes drift out of focus.\n\nA tea house in Liyue Harbor late at night, a low white sofa, a dark silk throw over the armrest, and a tea set on the low table. The lanterns burn low, and the tea set catches the light. A teardrop earring rests nearby, catching the lamplight.\n\nDim light from the corridor lamp, and the bookshelf keeps a dark glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-053",
    "title": "뮤즈 야란 53 · 벽 서서 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, from side, parted lips, blank eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her thighs, the low sofa beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe stands pressed against the Yanshang Teahouse wall, one leg hooked around a man's waist, his hands holding her hips as he pushes into her. Her teardrop earring catches the lamplight, and her dark blue hair in a short asymmetric bob keeps a soft edge.\n\nHer lips part in a soft gasp, her hips tremble, and her light emerald eyes lose focus.\n\nA hotel room in Liyue Harbor after midnight, a low white sofa, a dark silk throw over the armrest, and a tea set on the low table. The sofa keeps a pale glow, and the room stays quiet. A teardrop earring rests nearby, catching the lamplight.\n\nDim light from the corridor lamp, and the low table keeps a soft sheen. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-054",
    "title": "뮤즈 야란 54 · 창가 서서 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, over shoulder, parted lips, blank eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 24mm lens; the frame opens on her calves and closes at her shoulders, the low sofa beside her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe stands at the window, her back to the glass, a man in front of her, his hands on her thighs as their hips meet. The tea set catches the lamplight, and her dark blue hair in a short asymmetric bob falls over her shoulders.\n\nHer lips part in a soft gasp, her body trembles, and her light emerald eyes drift out of focus.\n\nA tea house in Liyue Harbor late at night, a low sofa, a bookshelf by the window, and the emerald lamp on the side table. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nSoft light from the emerald paper lantern, and the low table keeps a soft sheen. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-055",
    "title": "뮤즈 야란 55 · 욕실 서서 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, biting own lip, shower (place), top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 28mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her hips, the glass shower wall beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe stands under the shower, a man behind her, clear water streaming down both of them as he moves against her from behind. Her dark blue hair in a short asymmetric bob hangs wet down her back as the water keeps falling.\n\nHer teeth sink into her lower lip, her body trembles, and her light emerald eyes half close.\n\nA bathroom in Liyue Harbor at night, with a glass shower stall, water beading on the glass, a towel on the rack, and a small shelf with soap. The air stays warm and damp, and the glass keeps a soft sheen. A teardrop earring rests nearby, catching the lamplight.\n\nCool light from the night sky through the window, and the glass keeps a soft glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-056",
    "title": "뮤즈 야란 56 · 침대 옆 서서 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, over shoulder, parted lips, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 85mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her knees, the folded blanket beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe stands beside the bed, bent forward with her hands on the mattress, while a man stands behind her and thrusts into her. Her dark blue hair in a short asymmetric bob spreads across the pillow, and the sheets keep a soft glow.\n\nHer lips tremble open, her head drops forward, and her light emerald eyes half close.\n\nA dim bedroom in Liyue Harbor at night, with a wide bed and half-drawn curtains, a pillow at the head of the bed, a folded robe on the chair, and the curtains half drawn. The nightstand lamp burns low, and the sheets stay white in the dark. A teardrop earring rests nearby, catching the lamplight.\n\nA single candle on the table, and the white sheets keep a soft glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-057",
    "title": "뮤즈 야란 57 · 문 서서 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, head back, biting own lip, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her hips, the counter beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe stands pressed against the apartment door, her arms around a man's neck, one leg lifted and hooked over his hip as he pushes into her. Her teardrop earring catches the lamplight, and her dark blue hair in a short asymmetric bob keeps a soft edge.\n\nHer teeth sink into her lower lip, her head tilts back, and her light emerald eyes squeeze shut.\n\nA tea house in Liyue Harbor late at night, a low sofa, a bookshelf by the window, and the emerald lamp on the side table. The sofa keeps a pale glow, and the room stays quiet.\n\nA single candle on the table, and the sofa keeps a pale glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-058",
    "title": "뮤즈 야란 58 · 발코니 서서 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, over shoulder, parted lips, heavy breathing, balcony, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 50mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her hips, the city lights below carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe stands at the balcony railing, a man behind her, the night city below, his hands gripping the rail beside hers as he moves against her. The starfield spreads above her, and her dark blue hair in a short asymmetric bob catches the cold light.\n\nHer lips part as her breath turns ragged, her throat arches, and her light emerald eyes squeeze shut.\n\nA rooftop garden in Liyue Harbor late at night, with a glowing route sign on the wall, a white stone railing, the city lights laid out below, and a glowing route sign on the wall. The starfield spreads above, and the railing keeps a pale edge. A teardrop earring rests nearby, catching the lamplight.\n\nLow lamplight from the emerald lamp, and the city lights shimmer below. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-059",
    "title": "뮤즈 야란 59 · 카운터 서서 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, from side, parted lips, rolling eyes, desk lamp, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 85mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her shoulders, the stacked papers on the desk carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe stands leaning back against the Yanshang Teahouse desk, a man between her legs, his hands holding her waist as he drives into her. The desk lamp catches her dark blue hair in a short asymmetric bob, and the window shows the night city.\n\nHer mouth opens in a silent moan, her hips tremble, and her light emerald eyes roll back.\n\nAn office in Liyue Harbor after midnight, a workbench with specimen jars, the emerald desk lamp, and a tall window. The desk lamp burns low, and the corridor stays silent.\n\nSoft light from the emerald paper lantern, and the window keeps a cold glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-060",
    "title": "뮤즈 야란 60 · 거울 서서 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, parted lips, blank eyes, looking at mirror, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 24mm lens; the frame opens on her bare feet and closes at her chest, the mirror frame beside her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe stands before the tall mirror but the stockings, a man behind her, both of them reflected in the glass as he pushes into her. Her teardrop earring catches the lamplight as she turns before the mirror.\n\nHer lips part in a soft gasp, her head drops forward, and her light emerald eyes drift out of focus.\n\nA dressing room in Liyue Harbor at night, with a tall mirror and a small table, the emerald lamp on the table, a folded robe on the chair, and a rug underfoot. The rug muffles every step, and the mirror holds the lamplight.\n\nDim light from the corridor lamp, and the table surface keeps a pale sheen. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-061",
    "title": "뮤즈 야란 61 · 계단 서서 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, over shoulder, parted lips, heavy breathing, stone stairs, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 85mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her thighs, the stair railing at her hip carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe stands on the stairs, one hand on the railing, a man below her on the lower step, his hands on her hips as he moves against her. Her teardrop earring catches the lamplight on the landing.\n\nHer lips part on a ragged breath, her throat arches, and her light emerald eyes squeeze shut.\n\nA grand staircase in Liyue Harbor at night, with wide stone steps, a stone railing, a small lantern on the landing, and a runner carpet on the steps. The stone steps keep a pale sheen, and the stairwell stays silent. A teardrop earring rests nearby, catching the lamplight.\n\nPale light from the ceiling lamp, and the stone steps keep a pale sheen. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-062",
    "title": "뮤즈 야란 62 · 호텔 서서 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, parted lips, heavy breathing, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on a 24mm lens; the frame opens on her bare feet and closes at her chest, the low sofa beside her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe stands against the hotel wall, a man pressing her into the wall, her legs wrapped around his waist as he thrusts into her. Her dark blue hair in a short asymmetric bob falls loose over her shoulders, and the lamplight catches her teardrop earring.\n\nHer mouth opens on a shuddering breath, her head drops forward, and her light emerald eyes half close.\n\nA tea house in Liyue Harbor late at night, a low white sofa, a dark silk throw over the armrest, and a tea set on the low table. The sofa keeps a pale glow, and the room stays quiet. A teardrop earring rests nearby, catching the lamplight.\n\nSoft light from the emerald paper lantern, and the bookshelf keeps a dark glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-063",
    "title": "뮤즈 야란 63 · 침대 스푼 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, spooning, head back, parted lips, blank eyes, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 85mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at a point just above her knees, the pillow beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies on her side on the white bed, a man curled behind her, his arm around her waist as he pushes into her in a slow rhythm. Her dark blue hair in a short asymmetric bob spreads across the pillow, and the sheets keep a soft glow.\n\nHer mouth opens in a silent moan, her head tilts back, and her light emerald eyes drift out of focus.\n\nA bedroom in Liyue Harbor at night, with a large bed and a nightstand, a blanket folded at the foot of the bed, white sheets, and a lamp on the nightstand. The curtains stir once, and the bed keeps a pale glow. A teardrop earring rests nearby, catching the lamplight.\n\nSoft light from the emerald paper lantern, and the bedspread keeps a soft glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-064",
    "title": "뮤즈 야란 64 · 소파 스푼 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, spooning, over shoulder, head back, parted lips, rolling eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 50mm lens; the frame opens on her bare feet and closes at her chest, the tea table beside her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies on her side on the low sofa, a man pressed against her back, his hand sliding over her hip as their bodies move together. The tea set catches the lamplight, and her dark blue hair in a short asymmetric bob falls over her shoulders.\n\nHer lips part in a soft gasp, her head tilts back, and her light emerald eyes roll back.\n\nYelan's Liyue apartment at night, a low sofa, a bookshelf by the window, and the emerald lamp on the side table. The sofa keeps a pale glow, and the room stays quiet.\n\nSoft light from the emerald lamp on the wall, and the sofa keeps a pale glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-065",
    "title": "뮤즈 야란 65 · 바닥 스푼 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, spooning, from side, head back, parted lips, heavy breathing, rolling eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 85mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her shoulders, the tall bookshelf by the window carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies on her side on the dark rug, a man behind her, his breath warm on her neck as he moves against her. The tea set catches the lamplight, and her dark blue hair in a short asymmetric bob falls over her shoulders.\n\nHer lips part as her breath turns ragged, her head falls back, and her light emerald eyes roll back.\n\nYelan's Liyue apartment at night, a long counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nPale light from the ceiling lamp, and the bookshelf keeps a dark glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-066",
    "title": "뮤즈 야란 66 · 욕조 스푼 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, spooning, parted lips, heavy breathing, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on a 50mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at a point just above her knees, the white towel draped over the bathtub rim carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies on her side in the warm bath, a man behind her in the water, his hands holding her close as he pushes into her. Water beads on her skin, and her dark blue hair in a short asymmetric bob slips over one shoulder.\n\nHer mouth falls open on a low moan, her body trembles, and her light emerald eyes half close.\n\nThe bathroom of Yelan's Liyue apartment at night, with a deep bathtub, a white towel draped over the rim, soap on the tiled ledge, and a bath mat on the floor. The tiles catch the lamplight, and the water stays clear and still. A teardrop earring rests nearby, catching the lamplight.\n\nWarm light from the emerald lantern, and the wet tiles keep a pale sheen. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-067",
    "title": "뮤즈 야란 67 · 호텔 스푼 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, spooning, over shoulder, head back, parted lips, heavy breathing, blank eyes, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 35mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her ankles, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies on her side on the hotel bed, a man curled behind her, one hand cupping her breast as he moves in slow deep strokes. Her dark blue hair in a short asymmetric bob spills over the pillow as the sheets twist around her.\n\nHer mouth opens on a shuddering breath, her head falls back, and her light emerald eyes lose focus.\n\nA bedroom in Liyue Harbor at night, with a large bed and a nightstand, a blanket folded at the foot of the bed, white sheets, and a lamp on the nightstand. The nightstand lamp burns low, and the sheets stay white in the dark. A teardrop earring rests nearby, catching the lamplight.\n\nSoft light from the emerald lamp on the wall, and the bedspread keeps a soft glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-068",
    "title": "뮤즈 야란 68 · 침대 이불 스푼 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, spooning, parted lips, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her ankles, the folded blanket beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies half-buried in the white sheets, a man behind her, their legs tangled as he thrusts into her from behind. Her teardrop earring catches the lamplight on the nightstand beside the bed.\n\nHer lips part in a soft gasp, her throat arches, and her light emerald eyes half close.\n\nA bedroom in Liyue Harbor at night, with a large bed and a nightstand, a teardrop earring lying on the nightstand, a soft blanket on the bed, and the curtains half drawn. The sheets keep a soft glow, and the room stays quiet.\n\nA single candle on the table, and the bedspread keeps a soft glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-069",
    "title": "뮤즈 야란 69 · 사무실 오랄 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, oral, from side, parted lips, heavy breathing, rolling eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 85mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her thighs, the low sofa beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe kneels on the Yanshang Teahouse floor, looking up at a man standing before her, her lips parted as she takes him into her mouth. Her dark blue hair in a short asymmetric bob falls loose over her shoulders, and the lamplight catches her teardrop earring.\n\nHer lips part on a ragged breath, her throat arches, and her light emerald eyes roll back.\n\nYelan's Liyue apartment at night, a low sofa, a bookshelf by the window, and the emerald lamp on the side table. The lanterns burn low, and the tea set catches the light.\n\nA single candle on the table, and the bookshelf keeps a dark glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-070",
    "title": "뮤즈 야란 70 · 침대 오랄 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, oral, head back, parted lips, blank eyes, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 85mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at a point just above her knees, the pillow beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe kneels on the white bed, a man standing before her, her hands on his thighs as her mouth moves over him in a slow rhythm. Her dark blue hair in a short asymmetric bob fans out over the white sheets, and her breathing slows.\n\nHer lips part in a soft gasp, her head tilts back, and her light emerald eyes lose focus.\n\nA dim bedroom in Liyue Harbor at night, with a wide bed and half-drawn curtains, a pillow at the head of the bed, a folded robe on the chair, and the curtains half drawn. The curtains stir once, and the bed keeps a pale glow. A teardrop earring rests nearby, catching the lamplight.\n\nA single candle on the table, and the pillow keeps a pale glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-071",
    "title": "뮤즈 야란 71 · 소파 오랄 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, oral, from side, legs apart, head back, parted lips, heavy breathing, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on her bare feet and closes at her shoulders, the tall bookshelf by the window carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe kneels on the dark rug before the low sofa, a man sitting with his legs apart, her tongue and lips working over him as he grips her dark blue hair. The tea set catches the lamplight, and her dark blue hair in a short asymmetric bob falls over her shoulders.\n\nHer lips part on a ragged breath, her head tilts back, and her light emerald eyes close.\n\nA lounge bar in Liyue Harbor late at night, a low sofa, a bookshelf by the window, and the emerald lamp on the side table. The lanterns burn low, and the tea set catches the light.\n\nSoft light from the emerald paper lantern, and the bookshelf keeps a dark glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-072",
    "title": "뮤즈 야란 72 · 욕실 오랄 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, oral, head back, biting own lip, blank eyes, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on a 35mm lens; the frame opens on her bare feet and closes at her chest, the bathtub rim beside her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe kneels on the wet bathroom tiles, clear water dripping from her hair, her mouth moving over a man standing under the shower. Her teardrop earring catches the lamplight as steam rises from the water.\n\nHer teeth sink into her lower lip, her head falls back, and her light emerald eyes drift out of focus.\n\nA bathhouse bathroom in Liyue Harbor at night, with a stone bathtub, clear water in the tub, a towel draped over the rim, and a mirror catching the lamplight. The mirror catches the lamplight, and the room smells faintly of soap. A teardrop earring rests nearby, catching the lamplight.\n\nSoft light from the emerald lamp on the wall, and the steam catches a soft glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-073",
    "title": "뮤즈 야란 73 · 호텔 오랄 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, oral, head back, parted lips, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on a 85mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her ankles, the bedpost behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe kneels on the hotel bed, a man standing on the floor before her, her hands on his hips as she takes him deep. Her teardrop earring catches the lamplight on the nightstand beside the bed.\n\nHer lips part in a soft gasp, her head falls back, and her light emerald eyes squeeze shut.\n\nA bedroom in Liyue Harbor at night, with a large bed and a nightstand, a teardrop earring lying on the nightstand, a soft blanket on the bed, and the curtains half drawn. The curtains stir once, and the bed keeps a pale glow.\n\nSoft light from the emerald lamp on the wall, and the pillow keeps a pale glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-074",
    "title": "뮤즈 야란 74 · 카운터 오랄 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, oral, from side, parted lips, heavy breathing, blank eyes, desk lamp, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her thighs, the lab bench beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe kneels under the Yanshang Teahouse desk, a man sitting in the chair above her, her mouth working over him while her hands rest on his knees. Her dark blue hair in a short asymmetric bob slips over one shoulder, and the office stays silent around her.\n\nHer lips part as her breath turns ragged, her body trembles, and her light emerald eyes lose focus.\n\nA laboratory in Liyue Harbor after midnight, with shelves of specimen jars, a desk with scattered reports, the emerald lamp, and a tall window over the night city. The window shows the night city, and the papers stay where they fell.\n\nSoft light from the emerald paper lantern, and the papers keep a soft glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-075",
    "title": "뮤즈 야란 75 · 침대 단체 두 명 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, group sex, parted lips, blank eyes, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 28mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her thighs, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies on the white bed between two men in black suits, one kissing her neck while the other holds her hips, their hands moving over her body as she arches between them. Her dark blue hair in a short asymmetric bob spills over the pillow as the sheets twist around her.\n\nHer lips tremble open, her body trembles, and her light emerald eyes drift out of focus.\n\nA dim bedroom in Liyue Harbor at night, with a wide bed and half-drawn curtains, a pillow at the head of the bed, a folded robe on the chair, and the curtains half drawn. The sheets keep a soft glow, and the room stays quiet. A teardrop earring rests nearby, catching the lamplight.\n\nPale light from the ceiling lamp, and the white sheets keep a soft glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-076",
    "title": "뮤즈 야란 76 · 소파 단체 두 명 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, group sex, from side, parted lips, heavy breathing, rolling eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her hips, the low sofa beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe sits on the low sofa between two men, one behind her with his hands on her breasts while the other kneels before her and pushes into her. Her dark blue hair in a short asymmetric bob falls loose over her shoulders, and the lamplight catches her teardrop earring.\n\nHer lips part as her breath turns ragged, her hips tremble, and her light emerald eyes roll back.\n\nYelan's Liyue apartment at night, a long counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp. The sofa keeps a pale glow, and the room stays quiet.\n\nLow lamplight from the emerald lamp, and the sofa keeps a pale glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-077",
    "title": "뮤즈 야란 77 · 욕조 단체 두 명 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, group sex, parted lips, heavy breathing, blank eyes, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on a 50mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her shoulders, the white towel draped over the bathtub rim carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe kneels in the warm bath between two men, one behind her thrusting into her while the other stands before her and she takes him into her mouth. Her teardrop earring catches the lamplight as steam rises from the water.\n\nHer mouth falls open on a low moan, her throat arches, and her light emerald eyes lose focus.\n\nA bathroom in Liyue Harbor at night, with a deep bathtub, a white towel on the rim, a small mirror on the wall, and soap on the ledge. The tiles catch the lamplight, and the water stays clear and still. A teardrop earring rests nearby, catching the lamplight.\n\nLow lamplight from the emerald lamp, and the water surface keeps a soft glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-078",
    "title": "뮤즈 야란 78 · 사무실 단체 두 명 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, group sex, legs apart, head back, parted lips, heavy breathing, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 35mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her shoulders, the tall bookshelf by the window carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies back on the Yanshang Teahouse counter while two men take turns, one holding her legs apart as he pushes into her while the other kisses her neck. Her teardrop earring catches the lamplight, and her dark blue hair in a short asymmetric bob keeps a soft edge.\n\nHer mouth opens on a shuddering breath, her head tilts back, and her light emerald eyes close.\n\nA hotel room in Liyue Harbor after midnight, a long counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp. The sofa keeps a pale glow, and the room stays quiet.\n\nPale light from the ceiling lamp, and the low table keeps a soft sheen. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-079",
    "title": "뮤즈 야란 79 · 호텔 단체 두 명 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, group sex, parted lips, rolling eyes, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 28mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her hips, the bedpost behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe rides on top of one man on the hotel bed while a second man kneels behind her, his hands on her hips as he pushes into her from behind. Her dark blue hair in a short asymmetric bob spills over the pillow as the sheets twist around her.\n\nHer lips tremble open, her head drops forward, and her light emerald eyes roll back.\n\nA dim bedroom in Liyue Harbor at night, with a wide bed and half-drawn curtains, a soft blanket on the bed, a teardrop earring on the nightstand, and the curtains half drawn. The sheets keep a soft glow, and the room stays quiet.\n\nSoft light from the emerald paper lantern, and the white sheets keep a soft glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-080",
    "title": "뮤즈 야란 80 · 바닥 단체 두 명 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, group sex, parted lips, rolling eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her knees, the tall bookshelf by the window carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies on the dark rug between two men, one moving over her while the other kneels beside her head and she takes him into her mouth. The tea set catches the lamplight, and her dark blue hair in a short asymmetric bob falls over her shoulders.\n\nHer lips tremble open, her throat arches, and her light emerald eyes roll back.\n\nA hotel room in Liyue Harbor after midnight, a low sofa, a emerald silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The lanterns burn low, and the tea set catches the light.\n\nSoft light from the emerald paper lantern, and the sofa keeps a pale glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-081",
    "title": "뮤즈 야란 81 · 침대 뒤돌아 단체 두 명 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, group sex, from side, parted lips, heavy breathing, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her shoulders, the bedpost behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe kneels on the bed, facing away from one man behind her who thrusts into her, while a second man stands before her and holds her head. Her dark blue hair in a short asymmetric bob spills over the pillow as the sheets twist around her.\n\nHer lips part as her breath turns ragged, her hips tremble, and her light emerald eyes squeeze shut.\n\nA bedroom in Liyue Harbor at night, with a wide bed, a soft blanket on the bed, a teardrop earring on the nightstand, and the curtains half drawn. The nightstand lamp burns low, and the sheets stay white in the dark.\n\nCool light from the night sky through the window, and the white sheets keep a soft glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-082",
    "title": "뮤즈 야란 82 · 욕실 단체 두 명 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, group sex, parted lips, shower (place), top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on her bare feet and closes at her shoulders, the shower head above her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe stands under the shower between two men, clear water streaming down all three, one kissing her shoulder while the other moves against her from behind. Her teardrop earring catches the lamplight through the steam.\n\nHer lips tremble open, her hips tremble, and her light emerald eyes close.\n\nThe bathroom of Yelan's Liyue apartment at night, with a glass shower stall, water beading on the glass, a towel on the rack, and a small shelf with soap. The shower head drips once, and the wet tiles catch the lamplight. A teardrop earring rests nearby, catching the lamplight.\n\nLow lamplight from the emerald lamp, and the water beads catch the light. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-083",
    "title": "뮤즈 야란 83 · 창가 단체 두 명 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, group sex, parted lips, heavy breathing, blank eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 28mm lens; the frame opens on her bare feet and closes at her shoulders, the counter beside her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe stands at the window between two men, one in front of her and one behind her, their hands holding her hips as they move against her together. Her teardrop earring catches the lamplight, and her dark blue hair in a short asymmetric bob keeps a soft edge.\n\nHer lips part as her breath turns ragged, her throat arches, and her light emerald eyes lose focus.\n\nA lounge bar in Liyue Harbor late at night, a low sofa, a emerald silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The sofa keeps a pale glow, and the room stays quiet.\n\nLow lamplight from the emerald lamp, and the low table keeps a soft sheen. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-084",
    "title": "뮤즈 야란 84 · 카운터 단체 두 명 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, yelan, genshin impact, completely nude, group sex, parted lips, heavy breathing, blank eyes, desk lamp, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 35mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her knees, the stacked papers on the desk carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe sits on the edge of the Yanshang Teahouse desk while two men stand on either side, one guiding her mouth while the other pushes into her. The desk lamp catches her dark blue hair in a short asymmetric bob, and the window shows the night city.\n\nHer lips part on a ragged breath, her hips tremble, and her light emerald eyes drift out of focus.\n\nAn office in Liyue Harbor after midnight, with a tall window over the night city, a desk with scattered reports, the emerald lamp, and a tall window over the night city. The desk lamp burns low, and the corridor stays silent.\n\nSoft light from the emerald lamp on the wall, and the desk surface keeps a pale sheen. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-085",
    "title": "뮤즈 야란 85 · 침대 단체 세 명 이상 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, yelan, genshin impact, completely nude, group sex, biting own lip, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 85mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her hips, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies on the white bed surrounded by three men in dark suits, one pushing into her while another takes her mouth and the third holds her hands above her head. Her teardrop earring catches the lamplight on the nightstand beside the bed.\n\nHer teeth sink into her lower lip, her head drops forward, and her light emerald eyes close.\n\nThe bedroom of Yelan's Liyue apartment at night, with a wide bed and a nightstand, a teardrop earring lying on the nightstand, a soft blanket on the bed, and the curtains half drawn. The nightstand lamp burns low, and the sheets stay white in the dark.\n\nCool light from the night sky through the window, and the pillow keeps a pale glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-086",
    "title": "뮤즈 야란 86 · 호텔 단체 세 명 이상 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, yelan, genshin impact, completely nude, group sex, parted lips, blank eyes, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 28mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her shoulders, the folded blanket beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe kneels on the hotel bed between three men, one behind her thrusting into her, one before her, and one kissing her neck as she moans. Her dark blue hair in a short asymmetric bob spills over the pillow as the sheets twist around her.\n\nHer lips part in a soft gasp, her body trembles, and her light emerald eyes lose focus.\n\nA dim bedroom in Liyue Harbor at night, with a wide bed and half-drawn curtains, a teardrop earring lying on the nightstand, a soft blanket on the bed, and the curtains half drawn. The curtains stir once, and the bed keeps a pale glow.\n\nWarm light from the emerald lantern, and the pillow keeps a pale glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-087",
    "title": "뮤즈 야란 87 · 사무실 단체 세 명 이상 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, yelan, genshin impact, completely nude, group sex, head back, parted lips, heavy breathing, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her knees, the tea table beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies back on the Yanshang Teahouse counter while three men surround her, hands all over her body, one moving inside her as the others kiss her breasts and neck. The tea set catches the lamplight, and her dark blue hair in a short asymmetric bob falls over her shoulders.\n\nHer lips part on a ragged breath, her head tilts back, and her light emerald eyes squeeze shut.\n\nA lounge bar in Liyue Harbor late at night, a long counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nDim light from the corridor lamp, and the sofa keeps a pale glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-088",
    "title": "뮤즈 야란 88 · 욕조 단체 세 명 이상 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, yelan, genshin impact, completely nude, group sex, head back, parted lips, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on a 35mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at a point just above her knees, the bathtub rim beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe sits in the warm bath between three men, clear water rippling around them, one behind her and two at her sides as they move against her. Her dark blue hair in a short asymmetric bob floats on the clear water as steam rises around her shoulders.\n\nHer lips tremble open, her head falls back, and her light emerald eyes squeeze shut.\n\nA bathroom in Liyue Harbor at night, with a deep bathtub, a white towel on the rim, a small mirror on the wall, and soap on the ledge. Steam hangs in the warm air, and the water keeps a soft glow. A teardrop earring rests nearby, catching the lamplight.\n\nPale light from the ceiling lamp, and the water surface keeps a soft glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-089",
    "title": "뮤즈 야란 89 · 소파 단체 세 명 이상 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, yelan, genshin impact, completely nude, group sex, from side, head back, parted lips, rolling eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 85mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her shoulders, the counter beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe rides on top of one man on the low sofa while two more men kneel on either side, one guiding her mouth and the other holding her hips. Her dark blue hair in a short asymmetric bob falls loose over her shoulders, and the lamplight catches her teardrop earring.\n\nHer mouth opens in a silent moan, her head tilts back, and her light emerald eyes roll back.\n\nYelan's Liyue apartment at night, a low sofa, a emerald silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The sofa keeps a pale glow, and the room stays quiet.\n\nCool light from the night sky through the window, and the sofa keeps a pale glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-090",
    "title": "뮤즈 야란 90 · 바닥 단체 세 명 이상 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, yelan, genshin impact, completely nude, group sex, from side, parted lips, heavy breathing, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her shoulders, the tall bookshelf by the window carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nShe lies on the dark rug surrounded by three men, one between her legs thrusting into her while the others press close and kiss her shoulders. The tea set catches the lamplight, and her dark blue hair in a short asymmetric bob falls over her shoulders.\n\nHer mouth opens on a shuddering breath, her hips tremble, and her light emerald eyes close.\n\nYelan's Liyue apartment at night, a long counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp. The lanterns burn low, and the tea set catches the light.\n\nWarm light from the emerald lantern, and the low table keeps a soft sheen. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-091",
    "title": "뮤즈 야란 91 · 사무실 란제리 유혹 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, over shoulder, head tilt, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 85mm lens; the frame opens on her bare feet and closes at her chest, the tea table beside her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nA black lace bra and matching black underwear under an open white shirt. She sits back on the corner of the Yanshang Teahouse counter, her legs crossed, one finger tracing the edge of her bra as she looks down the lens. The tea set catches the lamplight, and her dark blue hair in a short asymmetric bob falls over her shoulders.\n\nHer lips part in a slow teasing glance, her head tilts to one side, and her light emerald eyes meet the lens.\n\nA tea house in Liyue Harbor late at night, a long counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp. The lanterns burn low, and the tea set catches the light.\n\nCool light from the night sky through the window, and the low table keeps a soft sheen. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-092",
    "title": "뮤즈 야란 92 · 침대 란제리 유혹 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, from side, smirk, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her waist, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nA emerald silk camisole and black lace underwear. She lies on her side on the white bed, one hand resting on her hip, the camisole strap slipping off her shoulder. Her dark blue hair in a short asymmetric bob spreads across the pillow, and the sheets keep a soft glow.\n\nHer mouth holds a small smirk, her chin rests low, and her light emerald eyes look up through her lashes.\n\nA bedroom in Liyue Harbor at night, with a wide bed, a pillow at the head of the bed, a folded robe on the chair, and the curtains half drawn. The sheets keep a soft glow, and the room stays quiet. A teardrop earring rests nearby, catching the lamplight.\n\nLow lamplight from the emerald lamp, and the pillow keeps a pale glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-093",
    "title": "뮤즈 야란 93 · 소파 란제리 유혹 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, over shoulder, head tilt, biting own lip, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 28mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her shoulders, the tea table beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nA black satin slip dress with thin straps. She reclines on the low sofa, one leg bent and raised, the hem of the dress riding up her thigh. Her dark blue hair in a short asymmetric bob falls loose over her shoulders, and the lamplight catches her teardrop earring.\n\nHer teeth catch her lower lip, her head tilts to one side, and her light emerald eyes meet the lens.\n\nA lounge bar in Liyue Harbor late at night, a long counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp. The sofa keeps a pale glow, and the room stays quiet.\n\nWarm light from the emerald lantern, and the bookshelf keeps a dark glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-094",
    "title": "뮤즈 야란 94 · 욕실 란제리 유혹 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, seductive smile, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her thighs, the water surface beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nA black lace bra and a loose white towel around her waist. She stands in the bathroom doorway, steam curling around her, one hand holding the towel in place. Water beads on her skin, and her dark blue hair in a short asymmetric bob slips over one shoulder.\n\nHer lips curve in a seductive smile, her chin rests low, and her light emerald eyes meet the lens.\n\nA bathhouse bathroom in Liyue Harbor at night, with a stone bathtub, a folded towel on the rim, steam rising from the water, and a bath mat on the floor. The tiles catch the lamplight, and the water stays clear and still. A teardrop earring rests nearby, catching the lamplight.\n\nCool light from the night sky through the window, and the steam catches a soft glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-095",
    "title": "뮤즈 야란 95 · 호텔 란제리 유혹 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, over shoulder, biting own lip, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 85mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her waist, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nA emerald silk robe open over black lace underwear. She stands beside the hotel bed, the robe slipping from one shoulder, her dark blue hair falling forward over her chest. Her teardrop earring catches the lamplight on the nightstand beside the bed.\n\nHer teeth catch her lower lip, her head turns over one shoulder, and her light emerald eyes stay on the lens.\n\nThe bedroom of Yelan's Liyue apartment at night, with a wide bed and a nightstand, a blanket folded at the foot of the bed, white sheets, and a lamp on the nightstand. The sheets keep a soft glow, and the room stays quiet. A teardrop earring rests nearby, catching the lamplight.\n\nWarm light from the emerald lantern, and the white sheets keep a soft glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-096",
    "title": "뮤즈 야란 96 · 창가 란제리 유혹 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, biting own lip, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 28mm lens; the frame opens on her bare feet and closes at her shoulders, the tall bookshelf by the window carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nA white shirt with only the middle buttons fastened and black underwear. She sits on the window seat, her knees drawn up, the shirt falling open at the collar. Her dark blue hair in a short asymmetric bob slips over one shoulder as the room stays quiet around her.\n\nHer teeth catch her lower lip, her chin rests low, and her light emerald eyes look up through her lashes.\n\nYelan's Liyue apartment at night, a low white sofa, a dark silk throw over the armrest, and a tea set on the low table. The bookshelf stands dark, and the lamp keeps a soft pool of light. A teardrop earring rests nearby, catching the lamplight.\n\nLow lamplight from the emerald lamp, and the bookshelf keeps a dark glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-097",
    "title": "뮤즈 야란 97 · 카운터 란제리 유혹 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, desk lamp, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 85mm lens; the frame opens on her bare feet and closes at her shoulders, the lab bench beside her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nA black pencil skirt and a black lace bra under an open leather jacket. She leans back against the Yanshang Teahouse desk, her hands braced behind her, her chest pushed forward. Her dark blue hair in a short asymmetric bob falls forward as she leans over the desk, and the lamp keeps a small pool of light.\n\nHer lips part in a slow teasing glance, her chin rests low, and her light emerald eyes look up through her lashes.\n\nA laboratory in Liyue Harbor after midnight, a workbench with specimen jars, the emerald desk lamp, and a tall window. The window shows the night city, and the papers stay where they fell.\n\nPale light from the ceiling lamp, and the desk surface keeps a pale sheen. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-098",
    "title": "뮤즈 야란 98 · 발코니 란제리 유혹 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, nervous smile, balcony, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on a 50mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her waist, the rooftop railing behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nA thin black nightdress with lace trim. She leans on the balcony railing at night, the nightdress clinging to her figure, her dark blue hair blowing in the wind. Her dark blue hair in a short asymmetric bob lifts in the breeze, and the railing keeps a pale edge.\n\nHer mouth curves in a nervous smile, her chin lifts a little, and her light emerald eyes look up through her lashes.\n\nA rooftop garden in Liyue Harbor late at night, with a glowing route sign on the wall, a railing along the edge, the starfield above, and potted plants by the wall. A breeze moves over the rooftop, and the city glows below. A teardrop earring rests nearby, catching the lamplight.\n\nCool light from the night sky through the window, and the city lights shimmer below. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-099",
    "title": "뮤즈 야란 99 · 욕조 란제리 유혹 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, from side, head tilt, seductive smile, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 28mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her hips, the water surface beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nA black lace bra and a white towel draped over her shoulders. She sits on the edge of the warm bath, one foot in the water, droplets running down her legs. Her dark blue hair in a short asymmetric bob falls loose down her back, and the water keeps a soft glow around her.\n\nHer lips curve in a seductive smile, her head tilts to one side, and her light emerald eyes stay on the lens.\n\nA bathhouse bathroom in Liyue Harbor at night, with a stone bathtub, a white towel on the rim, a small mirror on the wall, and soap on the ledge. Steam hangs in the warm air, and the water keeps a soft glow. A teardrop earring rests nearby, catching the lamplight.\n\nSoft light from the emerald paper lantern, and the water surface keeps a soft glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-100",
    "title": "뮤즈 야란 100 · 거울 란제리 유혹 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, from side, looking at mirror, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 85mm lens; the frame opens on her bare feet and closes at her chest, the reflection in the tall mirror carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nA emerald silk camisole and black stockings. She stands before the tall mirror, one hand lifting her dark blue hair, the camisole strap hanging loose on her arm. Her dark blue hair in a short asymmetric bob falls loose around her face as she studies her reflection.\n\nHer lips part in a slow teasing glance, her head turns over one shoulder, and her light emerald eyes meet the lens.\n\nA dressing room in Liyue Harbor at night, with a tall mirror, a brush and a small box on the table, a rug underfoot, and one emerald lantern in the corner. Her reflection waits in the glass, and the lamp keeps a soft glow.\n\nDim light from the corridor lamp, and the mirror keeps a soft glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T001",
    "title": "뮤즈 야란 T01 · 욕조 뒷모습·어깨 너머 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, biting own lip, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on a 28mm lens; the frame opens on her bare feet and closes at her chest, the water surface beside her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nOver one shoulder, her head turned back toward the camera, she is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her dark blue hair falling down her back. Her dark blue hair in a short asymmetric bob floats on the clear water as steam rises around her shoulders.\n\nHer teeth catch her lower lip, her chin rests low, and her light emerald eyes meet the lens.\n\nA bathroom in Liyue Harbor at night, with a wide bathtub and tiled walls, a folded towel on the rim, steam rising from the water, and a bath mat on the floor. The tiles catch the lamplight, and the water stays clear and still. A teardrop earring rests nearby, catching the lamplight.\n\nCool light from the night sky through the window, and the wet tiles keep a pale sheen. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T002",
    "title": "뮤즈 야란 T02 · 욕조 뒷모습·로우앵글 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, smirk, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 24mm lens; the frame opens on her calves and closes at her shoulders, the white towel draped over the bathtub rim carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom behind, her hair falling down her back, she is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her dark blue hair falling down her back. Her dark blue hair in a short asymmetric bob falls loose down her back, and the water keeps a soft glow around her.\n\nHer mouth holds a small smirk, her chin rests low, and her light emerald eyes stay on the lens.\n\nA bathroom in Liyue Harbor at night, with a wide bathtub and tiled walls, a white towel on the rim, a small mirror on the wall, and soap on the ledge. The mirror catches the lamplight, and the room smells faintly of soap. A teardrop earring rests nearby, catching the lamplight.\n\nSoft light from the emerald lamp on the wall, and the wet tiles keep a pale sheen. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T003",
    "title": "뮤즈 야란 T03 · 욕조 뒷모습·클로즈업 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, from side, biting own lip, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 35mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at a point just above her knees, the bathtub rim beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom a low angle below, the camera looking up at her, she is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her dark blue hair falling down her back. Her dark blue hair in a short asymmetric bob falls loose down her back, and the water keeps a soft glow around her.\n\nHer teeth catch her lower lip, her chin lifts a little, and her light emerald eyes meet the lens.\n\nA bathhouse bathroom in Liyue Harbor at night, with a stone bathtub, a folded towel on the rim, steam rising from the water, and a bath mat on the floor. The mirror catches the lamplight, and the room smells faintly of soap. A teardrop earring rests nearby, catching the lamplight.\n\nPale light from the ceiling lamp, and the water surface keeps a soft glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T004",
    "title": "뮤즈 야란 T04 · 욕조 뒷모습·삼사분면 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, over shoulder, biting own lip, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 85mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her shoulders, the water surface beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nIn a three-quarter angle, her body turned halfway toward the camera, she is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her dark blue hair falling down her back. Her dark blue hair in a short asymmetric bob floats on the clear water as steam rises around her shoulders.\n\nHer teeth catch her lower lip, her head turns over one shoulder, and her light emerald eyes meet the lens.\n\nA bathroom in Liyue Harbor at night, with a deep bathtub, a folded towel on the rim, steam rising from the water, and a bath mat on the floor. Steam hangs in the warm air, and the water keeps a soft glow. A teardrop earring rests nearby, catching the lamplight.\n\nWarm light from the emerald lantern, and the steam catches a soft glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T005",
    "title": "뮤즈 야란 T05 · 욕조 뒷모습·거울 앞 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, over shoulder, biting own lip, looking away, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 28mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her shoulders, the bathtub rim beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom one side, her profile caught against the light, she is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her dark blue hair falling down her back. Her teardrop earring catches the lamplight as steam rises from the water.\n\nHer teeth catch her lower lip, her head turns over one shoulder, and her light emerald eyes drift away and back.\n\nThe bathroom of Yelan's Liyue apartment at night, with a deep bathtub, a white towel draped over the rim, soap on the tiled ledge, and a bath mat on the floor. The mirror catches the lamplight, and the room smells faintly of soap. A teardrop earring rests nearby, catching the lamplight.\n\nDim light from the corridor lamp, and the steam catches a soft glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T006",
    "title": "뮤즈 야란 T06 · 라텍스 뒷모습·어깨 너머 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, looking away, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 28mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her hips, the tea table beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom behind, her hair falling down her back, she is seen from behind in a glossy black latex suit, the tight material catching the light, her dark blue hair over one shoulder, one hand resting on her hip. The tea set catches the lamplight, and her dark blue hair in a short asymmetric bob falls over her shoulders.\n\nHer lips part in a slow teasing glance, her chin lifts a little, and her light emerald eyes drift away and back.\n\nA tea house in Liyue Harbor late at night, a low white sofa, a dark silk throw over the armrest, and a tea set on the low table. The bookshelf stands dark, and the lamp keeps a soft pool of light. A teardrop earring rests nearby, catching the lamplight.\n\nCool light from the night sky through the window, and the sofa keeps a pale glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T007",
    "title": "뮤즈 야란 T07 · 라텍스 뒷모습·로우앵글 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, over shoulder, light smile, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 85mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her shoulders, the low sofa beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nIn a three-quarter angle, her body turned halfway toward the camera, she is seen from behind in a glossy black latex suit, the tight material catching the light, her dark blue hair over one shoulder, one hand resting on her hip. Her dark blue hair in a short asymmetric bob falls loose over her shoulders, and the lamplight catches her teardrop earring.\n\nHer mouth curves in a light smile, her head turns over one shoulder, and her light emerald eyes look up through her lashes.\n\nA hotel room in Liyue Harbor after midnight, a low white sofa, a dark silk throw over the armrest, and a tea set on the low table. The bookshelf stands dark, and the lamp keeps a soft pool of light. A teardrop earring rests nearby, catching the lamplight.\n\nA single candle on the table, and the low table keeps a soft sheen. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T008",
    "title": "뮤즈 야란 T08 · 라텍스 뒷모습·클로즈업 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, over shoulder, nervous smile, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 35mm lens; the frame opens on her calves and closes at her shoulders, the low sofa beside her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nIn a close crop on her upper body and face, she is seen from behind in a glossy black latex suit, the tight material catching the light, her dark blue hair over one shoulder, one hand resting on her hip. Her dark blue hair in a short asymmetric bob slips over one shoulder as the room stays quiet around her.\n\nHer mouth curves in a nervous smile, her head turns over one shoulder, and her light emerald eyes meet the lens.\n\nA hotel room in Liyue Harbor after midnight, a long counter, hanging emerald lanterns, rows of small cups, and a narrow table lit by one lamp. The lanterns burn low, and the tea set catches the light.\n\nSoft light from the emerald lamp on the wall, and the bookshelf keeps a dark glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T009",
    "title": "뮤즈 야란 T09 · 라텍스 뒷모습·삼사분면 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, head tilt, light smile, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 50mm lens; the frame opens on her bare feet and closes at her chest, the tall bookshelf by the window carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nOver one shoulder, her head turned back toward the camera, she is seen from behind in a glossy black latex suit, the tight material catching the light, her dark blue hair over one shoulder, one hand resting on her hip. Her dark blue hair in a short asymmetric bob slips over one shoulder as the room stays quiet around her.\n\nHer mouth curves in a light smile, her head tilts to one side, and her light emerald eyes meet the lens.\n\nA lounge bar in Liyue Harbor late at night, a low sofa, a emerald silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nLow lamplight from the emerald lamp, and the bookshelf keeps a dark glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T010",
    "title": "뮤즈 야란 T10 · 라텍스 뒷모습·거울 앞 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, light smile, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 35mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at a point just above her knees, the tea table beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom a low angle below, the camera looking up at her, she is seen from behind in a glossy black latex suit, the tight material catching the light, her dark blue hair over one shoulder, one hand resting on her hip. Her teardrop earring catches the lamplight, and her dark blue hair in a short asymmetric bob keeps a soft edge.\n\nHer mouth curves in a light smile, her chin rests low, and her light emerald eyes meet the lens.\n\nYelan's Liyue apartment at night, a low white sofa, a dark silk throw over the armrest, and a tea set on the low table. The lanterns burn low, and the tea set catches the light. A teardrop earring rests nearby, catching the lamplight.\n\nDim light from the corridor lamp, and the low table keeps a soft sheen. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T011",
    "title": "뮤즈 야란 T11 · 경기 수영복·어깨 너머 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, from side, head tilt, seductive smile, looking away, water, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her ankles, the pool ladder behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom behind, her hair falling down her back, over one shoulder, her head turned back toward the camera, She stands in a dark competition swimsuit with pale emerald side panels, one arm raised, water droplets running down her arm and shoulder. Her dark blue hair in a short asymmetric bob hangs damp over her shoulders, and the water stays still.\n\nHer lips curve in a seductive smile, her head tilts to one side, and her light emerald eyes drift away and back.\n\nAn indoor pool in Liyue Harbor at night, still water, a tiled floor, and a folded towel on the bench. The water stays still, and the lamp keeps a pale line on the surface. A teardrop earring rests nearby, catching the lamplight.\n\nWarm light from the emerald lantern, and the tiles keep a pale sheen. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T012",
    "title": "뮤즈 야란 T12 · 경기 수영복·로우앵글 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, light smile, looking away, water, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her ankles, the tiled pool edge beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom one side, her profile caught against the light, she is seen from a low angle below, the camera looking up at her, She stands in a dark competition swimsuit with pale emerald side panels, one arm raised, water droplets running down her arm and shoulder. Her teardrop earring catches the lamplight, and the pool keeps a soft glow.\n\nHer mouth curves in a light smile, her chin lifts a little, and her light emerald eyes drift away and back.\n\nA pool hall in Liyue Harbor at night, with a bench and folded towels, the pool water catching the lamplight, a bench with a towel, and a ladder into the pool. The hall stays quiet, and the water catches the lamplight. A teardrop earring rests nearby, catching the lamplight.\n\nDim light from the corridor lamp, and the pool surface keeps a still glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T013",
    "title": "뮤즈 야란 T13 · 경기 수영복·클로즈업 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, seductive smile, water, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her waist, the still water beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom one side, her profile caught against the light, she is framed in a close crop on her upper body and face, She stands in a dark competition swimsuit with pale emerald side panels, one arm raised, water droplets running down her arm and shoulder. Her teardrop earring catches the lamplight, and the pool keeps a soft glow.\n\nHer lips curve in a seductive smile, her chin rests low, and her light emerald eyes stay on the lens.\n\nA pool hall in Liyue Harbor at night, with a bench and folded towels, the pool water catching the lamplight, a bench with a towel, and a ladder into the pool. The water stays still, and the lamp keeps a pale line on the surface. A teardrop earring rests nearby, catching the lamplight.\n\nCool light from the night sky through the window, and the pool surface keeps a still glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T014",
    "title": "뮤즈 야란 T14 · 경기 수영복·삼사분면 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, over shoulder, head tilt, smirk, water, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 50mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her shoulders, the bench with a folded towel carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom one side, her profile caught against the light, she stands in a three-quarter angle, her body turned halfway toward the camera, She stands in a dark competition swimsuit with pale emerald side panels, one arm raised, water droplets running down her arm and shoulder. Water beads on her skin, and her dark blue hair in a short asymmetric bob clings to her neck.\n\nHer mouth holds a small smirk, her head tilts to one side, and her light emerald eyes look up through her lashes.\n\nAn indoor pool in Liyue Harbor late at night, with tiled edges, calm water in the lanes, a ladder into the pool, and a single lamp glowing over the water. The water stays still, and the lamp keeps a pale line on the surface. A teardrop earring rests nearby, catching the lamplight.\n\nCool light from the night sky through the window, and the pool surface keeps a still glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T015",
    "title": "뮤즈 야란 T15 · 경기 수영복·거울 앞 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, over shoulder, seductive smile, looking at mirror, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 50mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her hips, the mirror frame beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nIn a close crop on her upper body and face, she stands before the tall mirror, her reflection caught in the glass, She stands in a dark competition swimsuit with pale emerald side panels, one arm raised, water droplets running down her arm and shoulder. Her teardrop earring catches the lamplight as she turns before the mirror.\n\nHer lips curve in a seductive smile, her head turns over one shoulder, and her light emerald eyes stay on the lens.\n\nA dressing room in Liyue Harbor at night, with a tall mirror and a small table, the emerald lamp on the table, a folded robe on the chair, and a rug underfoot. The mirror catches the lamplight, and the room stays quiet.\n\nPale light from the ceiling lamp, and the table surface keeps a pale sheen. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T016",
    "title": "뮤즈 야란 T16 · 옷 갈아입기 뒷모습·어깨 너머 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, nervous smile, looking away, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 50mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her waist, the tea table beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nIn a close crop on her upper body and face, she is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist. Her dark blue hair in a short asymmetric bob slips over one shoulder as the room stays quiet around her.\n\nHer mouth curves in a nervous smile, her chin lifts a little, and her light emerald eyes drift away and back.\n\nA tea house in Liyue Harbor late at night, a low sofa, a emerald silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The sofa keeps a pale glow, and the room stays quiet.\n\nWarm light from the emerald lantern, and the low table keeps a soft sheen. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T017",
    "title": "뮤즈 야란 T17 · 옷 갈아입기 뒷모습·로우앵글 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, smirk, looking away, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 28mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her shoulders, the tall bookshelf by the window carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom behind, her hair falling down her back, she is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist. Her teardrop earring catches the lamplight, and her dark blue hair in a short asymmetric bob keeps a soft edge.\n\nHer mouth holds a small smirk, her chin rests low, and her light emerald eyes drift away and back.\n\nA tea house in Liyue Harbor late at night, a low sofa, a emerald silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nLow lamplight from the emerald lamp, and the low table keeps a soft sheen. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T018",
    "title": "뮤즈 야란 T18 · 옷 갈아입기 뒷모습·클로즈업 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her hips, the counter beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom one side, her profile caught against the light, she is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist. The tea set catches the lamplight, and her dark blue hair in a short asymmetric bob falls over her shoulders.\n\nHer lips part in a slow teasing glance, her chin lifts a little, and her light emerald eyes meet the lens.\n\nA hotel room in Liyue Harbor after midnight, a low white sofa, a dark silk throw over the armrest, and a tea set on the low table. The lanterns burn low, and the tea set catches the light. A teardrop earring rests nearby, catching the lamplight.\n\nPale light from the ceiling lamp, and the low table keeps a soft sheen. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T019",
    "title": "뮤즈 야란 T19 · 옷 갈아입기 뒷모습·삼사분면 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, head tilt, nervous smile, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her thighs, the tall bookshelf by the window carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom a low angle below, the camera looking up at her, she is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist. Her dark blue hair in a short asymmetric bob falls loose over her shoulders, and the lamplight catches her teardrop earring.\n\nHer mouth curves in a nervous smile, her head tilts to one side, and her light emerald eyes look up through her lashes.\n\nA lounge bar in Liyue Harbor late at night, a low sofa, a emerald silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The lanterns burn low, and the tea set catches the light.\n\nSoft light from the emerald lamp on the wall, and the sofa keeps a pale glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T020",
    "title": "뮤즈 야란 T20 · 옷 갈아입기 뒷모습·거울 앞 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, head tilt, nervous smile, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at a point just above her knees, the tall bookshelf by the window carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nOver one shoulder, her head turned back toward the camera, she is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist. Her teardrop earring catches the lamplight, and her dark blue hair in a short asymmetric bob keeps a soft edge.\n\nHer mouth curves in a nervous smile, her head tilts to one side, and her light emerald eyes stay on the lens.\n\nA hotel room in Liyue Harbor after midnight, a low sofa, a emerald silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nDim light from the corridor lamp, and the sofa keeps a pale glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T021",
    "title": "뮤즈 야란 T21 · 자전거 뒷모습·어깨 너머 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, over shoulder, smirk, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 50mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her ankles, the quiet street wall behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nAt eye level, her gaze meeting the lens, she is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her dark blue hair tucked under a small cap. The night air stays cool, and her dark blue hair in a short asymmetric bob lifts in the breeze.\n\nHer mouth holds a small smirk, her head turns over one shoulder, and her light emerald eyes stay on the lens.\n\nA narrow street in Liyue Harbor at night, with stone paving and dark windows, stone paving, a bicycle against the wall, and a paper lantern in a window. The cobblestones keep a pale sheen, and the street stays silent. A teardrop earring rests nearby, catching the lamplight.\n\nSoft light from the emerald paper lantern, and the cobblestones keep a pale sheen. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T022",
    "title": "뮤즈 야란 T22 · 자전거 뒷모습·로우앵글 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, from side, nervous smile, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her thighs, the quiet street wall behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nOver one shoulder, her head turned back toward the camera, she is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her dark blue hair tucked under a small cap. The night air stays cool, and her dark blue hair in a short asymmetric bob lifts in the breeze.\n\nHer mouth curves in a nervous smile, her head turns over one shoulder, and her light emerald eyes look up through her lashes.\n\nA narrow street in Liyue Harbor at night, with stone paving and dark windows, stone paving, a bicycle against the wall, and a paper lantern in a window. The street stays empty, and the lantern keeps its small glow. A teardrop earring rests nearby, catching the lamplight.\n\nSoft light from the emerald paper lantern, and the lantern keeps a small pool of light. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T023",
    "title": "뮤즈 야란 T23 · 자전거 뒷모습·클로즈업 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, smirk, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her ankles, the quiet street wall behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom a low angle below, the camera looking up at her, she is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her dark blue hair tucked under a small cap. Her dark blue hair in a short asymmetric bob falls loose over her shoulders, and the cobblestones keep a pale sheen.\n\nHer mouth holds a small smirk, her chin lifts a little, and her light emerald eyes stay on the lens.\n\nA street in Liyue Harbor at night, lit by one lantern, cobblestones underfoot, a bicycle by the wall, and a lantern glowing above a doorway. The street stays empty, and the lantern keeps its small glow. A teardrop earring rests nearby, catching the lamplight.\n\nPale light from the ceiling lamp, and the wall keeps a soft glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T024",
    "title": "뮤즈 야란 T24 · 자전거 뒷모습·삼사분면 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, over shoulder, seductive smile, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on a 85mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her hips, the quiet street wall behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nIn a three-quarter angle, her body turned halfway toward the camera, she is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her dark blue hair tucked under a small cap. The night air stays cool, and her dark blue hair in a short asymmetric bob lifts in the breeze.\n\nHer lips curve in a seductive smile, her head turns over one shoulder, and her light emerald eyes meet the lens.\n\nA quiet street in Liyue Harbor late at night, with shuttered shops, stone paving, a bicycle against the wall, and a paper lantern in a window. The cobblestones keep a pale sheen, and the street stays silent. A teardrop earring rests nearby, catching the lamplight.\n\nSoft light from the emerald lamp on the wall, and the cobblestones keep a pale sheen. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T025",
    "title": "뮤즈 야란 T25 · 자전거 뒷모습·거울 앞 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, over shoulder, seductive smile, looking away, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 28mm lens; the frame opens on her calves and closes at her shoulders, the quiet street wall behind her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom one side, her profile caught against the light, she is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her dark blue hair tucked under a small cap. The night air stays cool, and her dark blue hair in a short asymmetric bob lifts in the breeze.\n\nHer lips curve in a seductive smile, her head turns over one shoulder, and her light emerald eyes drift away and back.\n\nA narrow street in Liyue Harbor at night, with stone paving and dark windows, a bicycle leaning against the wall, cobblestones underfoot, and a single lantern. The cobblestones keep a pale sheen, and the street stays silent. A teardrop earring rests nearby, catching the lamplight.\n\nLow lamplight from the emerald lamp, and the cobblestones keep a pale sheen. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T026",
    "title": "뮤즈 야란 T26 · 얼굴 클로즈업·어깨 너머 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, over shoulder, light smile, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her shoulders, the low sofa beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom behind, her hair falling down her back, over one shoulder, her head turned back toward the camera, A close crop on her face, emerald eyes looking up, a large dark can held close in the foreground, her cheeks flushed. Her dark blue hair in a short asymmetric bob falls loose over her shoulders, and the lamplight catches her teardrop earring.\n\nHer mouth curves in a light smile, her head turns over one shoulder, and her light emerald eyes meet the lens.\n\nA lounge bar in Liyue Harbor late at night, a low sofa, a bookshelf by the window, and the emerald lamp on the side table. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nPale light from the ceiling lamp, and the sofa keeps a pale glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T027",
    "title": "뮤즈 야란 T27 · 얼굴 클로즈업·로우앵글 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, over shoulder, smirk, looking away, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 50mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her ankles, the tall bookshelf by the window carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom one side, her profile caught against the light, she is seen from a low angle below, the camera looking up at her, A close crop on her face, emerald eyes looking up, a large dark can held close in the foreground, her cheeks flushed. Her teardrop earring catches the lamplight, and her dark blue hair in a short asymmetric bob keeps a soft edge.\n\nHer mouth holds a small smirk, her head turns over one shoulder, and her light emerald eyes drift away and back.\n\nA lounge bar in Liyue Harbor late at night, a low white sofa, a dark silk throw over the armrest, and a tea set on the low table. The sofa keeps a pale glow, and the room stays quiet. A teardrop earring rests nearby, catching the lamplight.\n\nPale light from the ceiling lamp, and the sofa keeps a pale glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T028",
    "title": "뮤즈 야란 T28 · 얼굴 클로즈업·클로즈업 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, over shoulder, light smile, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 50mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her thighs, the tea table beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nAt eye level, her gaze meeting the lens, she is framed in a close crop on her upper body and face, A close crop on her face, emerald eyes looking up, a large dark can held close in the foreground, her cheeks flushed. Her dark blue hair in a short asymmetric bob falls loose over her shoulders, and the lamplight catches her teardrop earring.\n\nHer mouth curves in a light smile, her chin rests low, and her light emerald eyes look up through her lashes.\n\nA tea house in Liyue Harbor late at night, a low sofa, a bookshelf by the window, and the emerald lamp on the side table. The lanterns burn low, and the tea set catches the light.\n\nLow lamplight from the emerald lamp, and the low table keeps a soft sheen. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T029",
    "title": "뮤즈 야란 T29 · 얼굴 클로즈업·삼사분면 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, over shoulder, nervous smile, looking away, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her thighs, the tall bookshelf by the window carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom one side, her profile caught against the light, she stands in a three-quarter angle, her body turned halfway toward the camera, A close crop on her face, emerald eyes looking up, a large dark can held close in the foreground, her cheeks flushed. The tea set catches the lamplight, and her dark blue hair in a short asymmetric bob falls over her shoulders.\n\nHer mouth curves in a nervous smile, her head turns over one shoulder, and her light emerald eyes drift away and back.\n\nA lounge bar in Liyue Harbor late at night, a low sofa, a bookshelf by the window, and the emerald lamp on the side table. The sofa keeps a pale glow, and the room stays quiet.\n\nSoft light from the emerald paper lantern, and the low table keeps a soft sheen. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T030",
    "title": "뮤즈 야란 T30 · 얼굴 클로즈업·거울 앞 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, from side, head tilt, looking at mirror, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 28mm lens; the frame opens on her bare feet and closes at her chest, the mirror frame beside her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nAt eye level, her gaze meeting the lens, she stands before the tall mirror, her reflection caught in the glass, A close crop on her face, emerald eyes looking up, a large dark can held close in the foreground, her cheeks flushed. Her dark blue hair in a short asymmetric bob falls loose around her face as she studies her reflection.\n\nHer lips part in a slow teasing glance, her head tilts to one side, and her light emerald eyes stay on the lens.\n\nThe bedroom of Yelan's Liyue apartment at night, with a tall mirror on the wall, a chair before the mirror, the emerald lamp on the table, and a soft rug on the floor. Her reflection waits in the glass, and the lamp keeps a soft glow.\n\nSoft light from the emerald lamp on the wall, and the mirror keeps a soft glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T031",
    "title": "뮤즈 야란 T31 · 서핑보드 가리기·어깨 너머 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, smirk, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her waist, the dark sea behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom behind, her hair falling down her back, over one shoulder, her head turned back toward the camera, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board. Her dark blue hair in a short asymmetric bob moves in the sea air, and the sand stays pale underfoot.\n\nHer mouth holds a small smirk, her chin rests low, and her light emerald eyes meet the lens.\n\nA beach in Liyue Harbor at night, with a single lantern on the sand, pale sand underfoot, gentle waves, and a single lantern glowing on the sand. The sea breathes against the shore, and the lantern keeps its small glow. A teardrop earring rests nearby, catching the lamplight.\n\nCool light from the night sky through the window, and the sand keeps a pale glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T032",
    "title": "뮤즈 야란 T32 · 서핑보드 가리기·로우앵글 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, over shoulder, head tilt, biting own lip, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 50mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her waist, the beach lounger beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom a low angle below, the camera looking up at her, she is seen from a low angle below, the camera looking up at her, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board. The waves keep their rhythm, and her dark blue hair in a short asymmetric bob lifts in the night breeze.\n\nHer teeth catch her lower lip, her head tilts to one side, and her light emerald eyes stay on the lens.\n\nA beach in Liyue Harbor at night, pale sand underfoot, gentle waves, and a single lantern glowing on the sand. The waves keep a slow rhythm, and the sand stays pale in the dark. A teardrop earring rests nearby, catching the lamplight.\n\nA single candle on the table, and the sand keeps a pale glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T033",
    "title": "뮤즈 야란 T33 · 서핑보드 가리기·클로즈업 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, smirk, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on a 85mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her shoulders, the beach lounger beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nIn a close crop on her upper body and face, she is framed in a close crop on her upper body and face, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board. The waves keep their rhythm, and her dark blue hair in a short asymmetric bob lifts in the night breeze.\n\nHer mouth holds a small smirk, her chin lifts a little, and her light emerald eyes meet the lens.\n\nA beach in Liyue Harbor at night, pale sand, a beach lounger by the shore, and the dark sea beyond. The waves keep a slow rhythm, and the sand stays pale in the dark. A teardrop earring rests nearby, catching the lamplight.\n\nWarm light from the emerald lantern, and the sand keeps a pale glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T034",
    "title": "뮤즈 야란 T34 · 서핑보드 가리기·삼사분면 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, head tilt, smirk, looking away, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 24mm lens; the frame opens on her calves and closes at her shoulders, the pale sand beneath her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nIn a three-quarter angle, her body turned halfway toward the camera, she stands in a three-quarter angle, her body turned halfway toward the camera, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board. Her dark blue hair in a short asymmetric bob moves in the sea air, and the sand stays pale underfoot.\n\nHer mouth holds a small smirk, her head tilts to one side, and her light emerald eyes drift away and back.\n\nA beach in Liyue Harbor at night, with a single lantern on the sand, sand underfoot, gentle waves, and a lantern glowing on the shore. The night sky spreads above, and the beach stays empty and quiet. A teardrop earring rests nearby, catching the lamplight.\n\nCool light from the night sky through the window, and the sand keeps a pale glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T035",
    "title": "뮤즈 야란 T35 · 서핑보드 가리기·거울 앞 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, over shoulder, head tilt, nervous smile, looking at mirror, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 85mm lens; the frame opens on her bare feet and closes at her shoulders, the dressing table beside her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nAt eye level, her gaze meeting the lens, she stands before the tall mirror, her reflection caught in the glass, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board. Her teardrop earring catches the lamplight as she turns before the mirror.\n\nHer mouth curves in a nervous smile, her head tilts to one side, and her light emerald eyes meet the lens.\n\nA dressing room in Liyue Harbor at night, with a tall mirror, a chair before the mirror, the emerald lamp on the table, and a soft rug on the floor. Her reflection waits in the glass, and the lamp keeps a soft glow.\n\nA single candle on the table, and the mirror keeps a soft glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T036",
    "title": "뮤즈 야란 T36 · 라운저 비키니·어깨 너머 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, light smile, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her shoulders, the pale sand beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nOver one shoulder, her head turned back toward the camera, over one shoulder, her head turned back toward the camera, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with an emerald flower shading her face, her legs stretched out and crossed at the ankles. Her dark blue hair in a short asymmetric bob moves in the sea air, and the sand stays pale underfoot.\n\nHer mouth curves in a light smile, her chin lifts a little, and her light emerald eyes meet the lens.\n\nA quiet beach in Liyue Harbor at night, with wet sand at the waterline, sand underfoot, gentle waves, and a lantern glowing on the shore. The sea breathes against the shore, and the lantern keeps its small glow. A teardrop earring rests nearby, catching the lamplight.\n\nLow lamplight from the emerald lamp, and the sea keeps a dark sheen. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T037",
    "title": "뮤즈 야란 T37 · 라운저 비키니·로우앵글 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, biting own lip, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at a point just above her knees, the beach lounger beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nAt eye level, her gaze meeting the lens, she is seen from a low angle below, the camera looking up at her, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with an emerald flower shading her face, her legs stretched out and crossed at the ankles. The waves keep their rhythm, and her dark blue hair in a short asymmetric bob lifts in the night breeze.\n\nHer teeth catch her lower lip, her chin rests low, and her light emerald eyes stay on the lens.\n\nA beach in Liyue Harbor at night, with a single lantern on the sand, a surfboard stuck in the sand, gentle waves, and the night sky above. The waves keep a slow rhythm, and the sand stays pale in the dark. A teardrop earring rests nearby, catching the lamplight.\n\nWarm light from the emerald lantern, and the sand keeps a pale glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T038",
    "title": "뮤즈 야란 T38 · 라운저 비키니·클로즈업 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, smirk, looking away, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 85mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her shoulders, the dark sea behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom behind, her hair falling down her back, she is framed in a close crop on her upper body and face, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with an emerald flower shading her face, her legs stretched out and crossed at the ankles. The waves keep their rhythm, and her dark blue hair in a short asymmetric bob lifts in the night breeze.\n\nHer mouth holds a small smirk, her chin lifts a little, and her light emerald eyes drift away and back.\n\nA beach in Liyue Harbor late at night, with the sea dark beyond the shore, pale sand, a beach lounger by the shore, and the dark sea beyond. The sea breathes against the shore, and the lantern keeps its small glow. A teardrop earring rests nearby, catching the lamplight.\n\nSoft light from the emerald lamp on the wall, and the lantern light keeps a soft pool on the sand. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T039",
    "title": "뮤즈 야란 T39 · 라운저 비키니·삼사분면 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, nervous smile, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 85mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her hips, the pale sand beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom behind, her hair falling down her back, she stands in a three-quarter angle, her body turned halfway toward the camera, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with an emerald flower shading her face, her legs stretched out and crossed at the ankles. Her dark blue hair in a short asymmetric bob falls loose over her shoulders, and the sand keeps a soft glow.\n\nHer mouth curves in a nervous smile, her chin rests low, and her light emerald eyes meet the lens.\n\nA beach in Liyue Harbor at night, a surfboard stuck in the sand, gentle waves, and the night sky above. The night sky spreads above, and the beach stays empty and quiet. A teardrop earring rests nearby, catching the lamplight.\n\nPale light from the ceiling lamp, and the lantern light keeps a soft pool on the sand. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T040",
    "title": "뮤즈 야란 T40 · 라운저 비키니·거울 앞 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, over shoulder, biting own lip, looking at mirror, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 50mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at a point just above her knees, the tall mirror behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom behind, her hair falling down her back, she stands before the tall mirror, her reflection caught in the glass, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with an emerald flower shading her face, her legs stretched out and crossed at the ankles. Her dark blue hair in a short asymmetric bob falls loose around her face as she studies her reflection.\n\nHer teeth catch her lower lip, her chin lifts a little, and her light emerald eyes stay on the lens.\n\nA dressing room in Liyue Harbor at night, with a tall mirror and a small table, a small table with the emerald lamp, a soft rug underfoot, and a chair by the wall. The mirror catches the lamplight, and the room stays quiet.\n\nCool light from the night sky through the window, and the table surface keeps a pale sheen. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T041",
    "title": "뮤즈 야란 T41 · 책으로 가리기·어깨 너머 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, biting own lip, looking away, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on a 85mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her hips, the bedpost behind her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nIn a close crop on her upper body and face, over one shoulder, her head turned back toward the camera, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it. Her dark blue hair in a short asymmetric bob spills over the pillow as the sheets twist around her.\n\nHer teeth catch her lower lip, her chin rests low, and her light emerald eyes drift away and back.\n\nA bedroom in Liyue Harbor at night, with a wide bed, a soft blanket on the bed, a teardrop earring on the nightstand, and the curtains half drawn. The curtains stir once, and the bed keeps a pale glow.\n\nA single candle on the table, and the bedspread keeps a soft glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T042",
    "title": "뮤즈 야란 T42 · 책으로 가리기·로우앵글 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, from side, head tilt, light smile, looking away, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 85mm lens; the frame opens on her bare feet and closes at her chest, the white sheets beneath her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nIn a three-quarter angle, her body turned halfway toward the camera, she is seen from a low angle below, the camera looking up at her, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it. Her dark blue hair in a short asymmetric bob spreads across the pillow, and the sheets keep a soft glow.\n\nHer mouth curves in a light smile, her head tilts to one side, and her light emerald eyes drift away and back.\n\nThe bedroom of Yelan's Liyue apartment at night, with a wide bed and a nightstand, a teardrop earring lying on the nightstand, a soft blanket on the bed, and the curtains half drawn. The curtains stir once, and the bed keeps a pale glow.\n\nLow lamplight from the emerald lamp, and the white sheets keep a soft glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T043",
    "title": "뮤즈 야란 T43 · 책으로 가리기·클로즈업 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, light smile, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 50mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nIn a three-quarter angle, her body turned halfway toward the camera, she is framed in a close crop on her upper body and face, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it. Her dark blue hair in a short asymmetric bob spills over the pillow as the sheets twist around her.\n\nHer mouth curves in a light smile, her chin lifts a little, and her light emerald eyes stay on the lens.\n\nA bedroom in Liyue Harbor at night, with a large bed and a nightstand, a pillow at the head of the bed, a folded robe on the chair, and the curtains half drawn. The curtains stir once, and the bed keeps a pale glow. A teardrop earring rests nearby, catching the lamplight.\n\nLow lamplight from the emerald lamp, and the bedspread keeps a soft glow. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T044",
    "title": "뮤즈 야란 T44 · 책으로 가리기·삼사분면 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, over shoulder, biting own lip, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 24mm lens; the frame opens on her bare feet and closes at her shoulders, the folded blanket beside her carrying the lens height Her dark blue hair in a short asymmetric bob catches the light at the edge of the frame.\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom behind, her hair falling down her back, she stands in a three-quarter angle, her body turned halfway toward the camera, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it. Her dark blue hair in a short asymmetric bob spreads across the pillow, and the sheets keep a soft glow.\n\nHer teeth catch her lower lip, her head turns over one shoulder, and her light emerald eyes look up through her lashes.\n\nA bedroom in Liyue Harbor at night, with a large bed and a nightstand, a soft blanket on the bed, a teardrop earring on the nightstand, and the curtains half drawn. The nightstand lamp burns low, and the sheets stay white in the dark.\n\nA single candle on the table, and the white sheets keep a soft glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T045",
    "title": "뮤즈 야란 T45 · 책으로 가리기·거울 앞 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, over shoulder, nervous smile, looking away, looking at mirror, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 85mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her ankles, the dressing table beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nOver one shoulder, her head turned back toward the camera, she stands before the tall mirror, her reflection caught in the glass, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it. The mirror doubles her dark blue hair in a short asymmetric bob, and the lamplight catches her teardrop earring.\n\nHer mouth curves in a nervous smile, her chin rests low, and her light emerald eyes drift away and back.\n\nA quiet room in Liyue Harbor at night, with a tall mirror and half-drawn curtains, a brush and a small box on the table, a rug underfoot, and one emerald lantern in the corner. Her reflection waits in the glass, and the lamp keeps a soft glow.\n\nCool light from the night sky through the window, and the table surface keeps a pale sheen. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T046",
    "title": "뮤즈 야란 T46 · 팔로 가리기 비키니·어깨 너머 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, from side, head tilt, seductive smile, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her waist, the surfboard stuck in the sand carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nAt eye level, her gaze meeting the lens, over one shoulder, her head turned back toward the camera, She stands on the beach in an emerald bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her dark blue hair blowing in the sea wind. Her dark blue hair in a short asymmetric bob moves in the sea air, and the sand stays pale underfoot.\n\nHer lips curve in a seductive smile, her head tilts to one side, and her light emerald eyes look up through her lashes.\n\nA quiet beach in Liyue Harbor at night, with wet sand at the waterline, pale sand, a beach lounger by the shore, and the dark sea beyond. The waves keep a slow rhythm, and the sand stays pale in the dark. A teardrop earring rests nearby, catching the lamplight.\n\nSoft light from the emerald lamp on the wall, and the sea keeps a dark sheen. Dark blue and silver carry the frame, and her dark blue hair in a short asymmetric bob catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T047",
    "title": "뮤즈 야란 T47 · 팔로 가리기 비키니·로우앵글 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, from side, head tilt, biting own lip, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 24mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her shoulders, the beach lounger beside her carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom behind, her hair falling down her back, she is seen from a low angle below, the camera looking up at her, She stands on the beach in an emerald bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her dark blue hair blowing in the sea wind. Her dark blue hair in a short asymmetric bob moves in the sea air, and the sand stays pale underfoot.\n\nHer teeth catch her lower lip, her head tilts to one side, and her light emerald eyes look up through her lashes.\n\nA beach in Liyue Harbor late at night, with the sea dark beyond the shore, a surfboard stuck in the sand, gentle waves, and the night sky above. The sea breathes against the shore, and the lantern keeps its small glow. A teardrop earring rests nearby, catching the lamplight.\n\nPale light from the ceiling lamp, and the sea keeps a dark sheen. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T048",
    "title": "뮤즈 야란 T48 · 팔로 가리기 비키니·클로즈업 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, from side, smirk, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 28mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her hips, the surfboard stuck in the sand carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom one side, her profile caught against the light, she is framed in a close crop on her upper body and face, She stands on the beach in an emerald bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her dark blue hair blowing in the sea wind. Her dark blue hair in a short asymmetric bob falls loose over her shoulders, and the sand keeps a soft glow.\n\nHer mouth holds a small smirk, her chin lifts a little, and her light emerald eyes look up through her lashes.\n\nA quiet beach in Liyue Harbor at night, with wet sand at the waterline, pale sand underfoot, gentle waves, and a single lantern glowing on the sand. The sea breathes against the shore, and the lantern keeps its small glow. A teardrop earring rests nearby, catching the lamplight.\n\nWarm light from the emerald lantern, and the sand keeps a pale glow. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T049",
    "title": "뮤즈 야란 T49 · 팔로 가리기 비키니·삼사분면 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, over shoulder, light smile, looking away, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 50mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her waist, the surfboard stuck in the sand carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom one side, her profile caught against the light, she stands in a three-quarter angle, her body turned halfway toward the camera, She stands on the beach in an emerald bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her dark blue hair blowing in the sea wind. Her dark blue hair in a short asymmetric bob moves in the sea air, and the sand stays pale underfoot.\n\nHer mouth curves in a light smile, her head turns over one shoulder, and her light emerald eyes drift away and back.\n\nA beach in Liyue Harbor late at night, with the sea dark beyond the shore, a surfboard stuck in the sand, gentle waves, and the night sky above. The waves keep a slow rhythm, and the sand stays pale in the dark. A teardrop earring rests nearby, catching the lamplight.\n\nPale light from the ceiling lamp, and the lantern light keeps a soft pool on the sand. Dark blue and silver carry the frame, and her light emerald eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-YELAN-T050",
    "title": "뮤즈 야란 T50 · 팔로 가리기 비키니·거울 앞 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yelan, genshin impact, looking at mirror, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 85mm lens; the frame opens on top of her dark blue hair in a short asymmetric bob and closes at her ankles, the reflection in the tall mirror carrying the lens height\n\nAn anime illustration of Yelan, a tall composed woman with a narrow oval face, diagonal bangs over short asymmetrical dark blue hair with lighter blue tips, light emerald-green eyes, white teardrop earrings with blue tips, and a white fur coat hanging from her back like a cape. A tall slim frame with a narrow waist. The white fur coat hanging from her back like a cape is her own signature piece on every card. She is Yelan from Genshin Impact. Her palette stays dark blue, black, white and silver. 1.2::a narrow oval face, light emerald-green eyes and short asymmetrical dark blue hair stay exactly the same::\n\nFrom one side, her profile caught against the light, she stands before the tall mirror, her reflection caught in the glass, She stands on the beach in an emerald bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her dark blue hair blowing in the sea wind. The mirror doubles her dark blue hair in a short asymmetric bob, and the lamplight catches her teardrop earring.\n\nHer lips part in a slow teasing glance, her chin lifts a little, and her light emerald eyes look up through her lashes.\n\nA quiet room in Liyue Harbor at night, with a tall mirror and half-drawn curtains, the emerald lamp on the table, a folded robe on the chair, and a rug underfoot. The mirror catches the lamplight, and the room stays quiet.\n\nLow lamplight from the emerald lamp, and the rug keeps a soft glow. Dark blue and silver set the palette, and her teardrop earring keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-001",
    "title": "뮤즈 한운 01 · 사무실 거울 자기만족 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, completely nude, biting own lip, looking at mirror, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 28mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her knees, the mirror frame beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe stands before the tall Liyue Harbor hotel mirror, one hand sliding down her own stomach while the other cups her breast, her hips rocking slowly against her own touch. The mirror doubles her black hair with blue inner streaks, and the lamplight catches her black-and-blue crane feather hairpin.\n\nHer teeth catch her lower lip, her head bows low, and her light blue eyes close.\n\nA quiet room in Liyue Harbor at night, with a tall mirror and half-drawn curtains, a chair before the mirror, the pale blue lamp on the table, and a soft rug on the floor. The rug muffles every step, and the mirror holds the lamplight.\n\nPale light from the ceiling lamp, and the mirror keeps a soft glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-002",
    "title": "뮤즈 한운 02 · 샤워 자기만족 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, completely nude, head back, parted lips, heavy breathing, shower (place), top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 24mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her knees, the shower head above her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe stands under the running shower, clear water streaming down her bare body, one hand braced on the wet tiles while the other moves between her thighs, her head tilted back under the spray. Steam curls around her, and her black hair with blue inner streaks sticks to her neck.\n\nHer lips part as she breathes harder, her head tilts back, and her light blue eyes close.\n\nThe bathroom of Xianyun's Liyue Harbor apartment at night, with a glass shower stall, steam in the air, wet tiles, and a towel draped over the glass door. The air stays warm and damp, and the glass keeps a soft sheen. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nA single candle on the table, and the glass keeps a soft glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-003",
    "title": "뮤즈 한운 03 · 침대 위 자기만족 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, completely nude, on back, parted lips, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on a 85mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her waist, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies on her back on the white bed, knees drawn up and falling open, one hand teasing her own breast while the other moves in a slow steady rhythm between her legs. Her black-and-blue crane feather hairpin catches the lamplight on the nightstand beside the bed.\n\nHer mouth opens on a soft gasp, her shoulders tremble, and her light blue eyes close.\n\nA dim bedroom in Liyue Harbor at night, with a wide bed and half-drawn curtains, a blanket folded at the foot of the bed, white sheets, and a lamp on the nightstand. The nightstand lamp burns low, and the sheets stay white in the dark. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nCool light from the night sky through the window, and the white sheets keep a soft glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-004",
    "title": "뮤즈 한운 04 · 소파 자기만족 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, completely nude, sitting on person, parted lips, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her ankles, the tall bookshelf by the window carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe sits astride the low sofa, her hands gripping the armrests as her hips roll in slow circles. Her black-and-blue crane feather hairpin catches the lamplight, and her black hair with blue inner streaks keeps a soft edge.\n\nHer lips part on a slow breath, her breath comes slow and uneven, and her light blue eyes stay half-lidded.\n\nXianyun's Liyue Harbor apartment at night, a low sofa, a bookshelf by the window, and the pale blue lamp on the side table. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nSoft light from the pale blue paper lantern, and the low table keeps a soft sheen. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-005",
    "title": "뮤즈 한운 05 · 욕조 자기만족 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, completely nude, from side, biting own lip, blank eyes, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 85mm lens; the frame opens on top of her black hair with blue inner streaks and closes at a point just above her knees, the white towel draped over the bathtub rim carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe sinks into the warm bath, clear water around her bare shoulders, one hand sliding under the water while her head rests back on the rim. Water beads on her skin, and her black hair with blue inner streaks slips over one shoulder.\n\nHer teeth catch her lower lip, her head bows low, and her light blue eyes lose focus.\n\nA bathhouse bathroom in Liyue Harbor at night, with a stone bathtub, a white towel on the rim, a small mirror on the wall, and soap on the ledge. The mirror catches the lamplight, and the room smells faintly of soap. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nCool light from the night sky through the window, and the steam catches a soft glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-006",
    "title": "뮤즈 한운 06 · 창가 자기만족 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, completely nude, over shoulder, head back, parted lips, heavy breathing, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 50mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her hips, the low sofa beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe kneels on the window seat, one hand pressed to the glass while the other moves between her thighs. The tea set catches the lamplight, and her black hair with blue inner streaks falls over her shoulders.\n\nHer lips part on an uneven breath, her head tilts back, and her light blue eyes half close.\n\nA tea house in Liyue Harbor late at night, a long counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp. The sofa keeps a pale glow, and the room stays quiet.\n\nSoft light from the pale blue lamp on the wall, and the bookshelf keeps a dark glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-007",
    "title": "뮤즈 한운 07 · 의자 자기만족 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, completely nude, sitting on person, parted lips, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the tall bookshelf by the window carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe sits astride the dark wooden chair, facing its back, her hands gripping the top rail as her hips roll in slow circles. The tea set catches the lamplight, and her black hair with blue inner streaks falls over her shoulders.\n\nHer mouth opens on a soft gasp, her breath comes slow and uneven, and her light blue eyes close.\n\nA tea house in Liyue Harbor late at night, a low white sofa, a dark silk throw over the armrest, and a tea set on the low table. The sofa keeps a pale glow, and the room stays quiet. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nSoft light from the pale blue paper lantern, and the low table keeps a soft sheen. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-008",
    "title": "뮤즈 한운 08 · 바닥 자기만족 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, completely nude, head back, parted lips, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on a 85mm lens; the frame opens on top of her black hair with blue inner streaks and closes at a point just above her knees, the counter beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies on the dark rug, one arm thrown over her eyes, her free hand moving steadily while her hips lift off the floor. The tea set catches the lamplight, and her black hair with blue inner streaks falls over her shoulders.\n\nHer lips part on a slow breath, her head tilts back, and her light blue eyes half close.\n\nXianyun's Liyue Harbor apartment at night, a low sofa, a pale blue silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nDim light from the corridor lamp, and the low table keeps a soft sheen. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-009",
    "title": "뮤즈 한운 09 · 침대 엎드린 자기만족 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, completely nude, biting own lip, tearing up, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 35mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her hips, the pillow beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies face down on the bed, a white pillow clutched to her chest, her hips grinding slowly against the mattress edge. Her black hair with blue inner streaks fans out over the white sheets, and her breathing slows.\n\nHer teeth catch her lower lip, her head bows low, and tears gather in her light blue eyes.\n\nA dim bedroom in Liyue Harbor at night, with a wide bed and half-drawn curtains, a soft blanket on the bed, a black-and-blue crane feather hairpin on the nightstand, and the curtains half drawn. The nightstand lamp burns low, and the sheets stay white in the dark.\n\nPale light from the ceiling lamp, and the pillow keeps a pale glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-010",
    "title": "뮤즈 한운 10 · 화장대 자기만족 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, completely nude, from side, parted lips, looking at mirror, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 28mm lens; the frame opens on her calves and closes at her shoulders, the tall mirror behind her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe sits before the vanity mirror but the black stockings, one leg propped on the stool, her fingers moving while she watches herself in the glass. The mirror doubles her black hair with blue inner streaks, and the lamplight catches her black-and-blue crane feather hairpin.\n\nHer lips part on a slow breath, her head bows low, and her light blue eyes stay half-lidded.\n\nA dressing room in Liyue Harbor at night, with a tall mirror and a small table, a small table with the pale blue lamp, a soft rug underfoot, and a chair by the wall. The rug muffles every step, and the mirror holds the lamplight.\n\nCool light from the night sky through the window, and the rug keeps a soft glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-011",
    "title": "뮤즈 한운 11 · 수건 자기만족 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, from side, head back, parted lips, heavy breathing, tearing up, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her knees, the folded blanket beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nA loose white towel wrapped around her body. She sits on the white bed wrapped only in the towel that has slipped open, one hand holding the towel to her chest while the other moves beneath it. Her black-and-blue crane feather hairpin catches the lamplight on the nightstand beside the bed.\n\nHer lips part on an uneven breath, her head tilts back, and tears gather in her light blue eyes.\n\nA dim bedroom in Liyue Harbor at night, with a wide bed and half-drawn curtains, a black-and-blue crane feather hairpin lying on the nightstand, a soft blanket on the bed, and the curtains half drawn. The sheets keep a soft glow, and the room stays quiet.\n\nLow lamplight from the pale blue lamp, and the bedspread keeps a soft glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-012",
    "title": "뮤즈 한운 12 · 베개 자기만족 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, completely nude, on stomach, biting own lip, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on her calves and closes at her shoulders, the bedpost behind her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies on her stomach hugging a pale blue pillow, her hips pressing and rocking against the pillow in a slow rhythm. Her black hair with blue inner streaks spills over the pillow as the sheets twist around her.\n\nHer teeth catch her lower lip, her head drops forward, and her light blue eyes half close.\n\nA dim bedroom in Liyue Harbor at night, with a wide bed and half-drawn curtains, a black-and-blue crane feather hairpin lying on the nightstand, a soft blanket on the bed, and the curtains half drawn. The nightstand lamp burns low, and the sheets stay white in the dark.\n\nSoft light from the pale blue paper lantern, and the pillow keeps a pale glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-013",
    "title": "뮤즈 한운 13 · 세면대 자기만족 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, completely nude, parted lips, heavy breathing, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 50mm lens; the frame opens on her bare feet and closes at her shoulders, the tea table beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe leans against the white marble sink, one hand gripping the counter while the other moves between her legs. Her black hair with blue inner streaks falls loose over her shoulders, and the lamplight catches her black-and-blue crane feather hairpin.\n\nHer lips part on an uneven breath, her head bows low, and her light blue eyes stay half-lidded.\n\nA tea house in Liyue Harbor late at night, a low sofa, a bookshelf by the window, and the pale blue lamp on the side table. The sofa keeps a pale glow, and the room stays quiet.\n\nCool light from the night sky through the window, and the low table keeps a soft sheen. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-014",
    "title": "뮤즈 한운 14 · 침대 옆 자기만족 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, completely nude, head back, parted lips, tearing up, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 28mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her waist, the pillow beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe kneels beside the bed, elbows on the mattress, one hand moving between her thighs while her forehead rests on her folded arms. Her black-and-blue crane feather hairpin catches the lamplight on the nightstand beside the bed.\n\nHer lips tremble open, her head tilts back, and tears gather in her light blue eyes.\n\nA bedroom in Liyue Harbor at night, with a wide bed, a pillow at the head of the bed, a folded robe on the chair, and the curtains half drawn. The curtains stir once, and the bed keeps a pale glow. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nPale light from the ceiling lamp, and the bedspread keeps a soft glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-015",
    "title": "뮤즈 한운 15 · 카운터 자기만족 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, completely nude, parted lips, blank eyes, desk lamp, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 85mm lens; the frame opens on top of her black hair with blue inner streaks and closes at a point just above her knees, the stacked papers on the desk carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe sits on the edge of the Liyue Harbor hotel desk, legs dangling, one hand braced behind her on the counter while the other moves in a steady rhythm. Her black hair with blue inner streaks slips over one shoulder, and the office stays silent around her.\n\nHer lips tremble open, her head drops forward, and her light blue eyes lose focus.\n\nA laboratory in Liyue Harbor after midnight, with shelves of specimen jars, a desk with scattered reports, the pale blue lamp, and a tall window over the night city. The desk lamp burns low, and the corridor stays silent.\n\nWarm light from the pale blue lantern, and the window keeps a cold glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-016",
    "title": "뮤즈 한운 16 · 발코니 자기만족 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, completely nude, parted lips, balcony, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 28mm lens; the frame opens on her calves and closes at her shoulders, the stone railing at her side carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe leans on the balcony railing, the night air on her bare skin, one hand gripping the rail while the other moves between her legs. The starfield spreads above her, and her black hair with blue inner streaks catches the cold light.\n\nHer mouth opens on a soft gasp, her head drops forward, and her light blue eyes stay half-lidded.\n\nA rooftop garden in Liyue Harbor late at night, a railing along the edge, the starfield above, and potted plants by the wall. A breeze moves over the rooftop, and the city glows below. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nCool light from the night sky through the window, and the city lights shimmer below. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-017",
    "title": "뮤즈 한운 17 · 침대 정상위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, missionary, on back, parted lips, heavy breathing, rolling eyes, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 85mm lens; the frame opens on her bare feet and closes at her chest, the bedpost behind her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies on her back on the white bed while a man in a black suit kneels between her legs, his hands holding her hips as he pushes into her in a slow deep rhythm, her legs wrapped around his waist. Her black-and-blue crane feather hairpin catches the lamplight on the nightstand beside the bed.\n\nHer mouth opens on a shuddering breath, her body trembles, and her light blue eyes roll back.\n\nA bedroom in Liyue Harbor at night, with a large bed and a nightstand, a black-and-blue crane feather hairpin lying on the nightstand, a soft blanket on the bed, and the curtains half drawn. The sheets keep a soft glow, and the room stays quiet.\n\nPale light from the ceiling lamp, and the white sheets keep a soft glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-018",
    "title": "뮤즈 한운 18 · 사무실 정상위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, missionary, from side, on back, head back, biting own lip, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 24mm lens; the frame opens on top of her black hair with blue inner streaks and closes at a point just above her knees, the counter beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies on her back on the Liyue Harbor hotel counter while a man leans over her, one arm braced beside her head, his hips moving against hers as she arches her back and clutches his shoulders. Her black hair with blue inner streaks falls loose over her shoulders, and the lamplight catches her black-and-blue crane feather hairpin.\n\nHer teeth sink into her lower lip, her head tilts back, and her light blue eyes squeeze shut.\n\nXianyun's Liyue Harbor apartment at night, a low sofa, a pale blue silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The lanterns burn low, and the tea set catches the light.\n\nLow lamplight from the pale blue lamp, and the low table keeps a soft sheen. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-019",
    "title": "뮤즈 한운 19 · 소파 정상위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, missionary, parted lips, blank eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 85mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her knees, the tall bookshelf by the window carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies back on the low white sofa while a man kneels between her thighs, his hands photeling her wrists to the cushions as he thrusts into her. Her black hair with blue inner streaks slips over one shoulder as the room stays quiet around her.\n\nHer lips part in a soft gasp, her body trembles, and her light blue eyes lose focus.\n\nA hotel room in Liyue Harbor after midnight, a low sofa, a pale blue silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The lanterns burn low, and the tea set catches the light.\n\nSoft light from the pale blue lamp on the wall, and the sofa keeps a pale glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-020",
    "title": "뮤즈 한운 20 · 바닥 정상위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, missionary, head back, biting own lip, rolling eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on a 35mm lens; the frame opens on her bare feet and closes at her chest, the tall bookshelf by the window carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies on the dark rug while a man lies over her, their bodies pressed together, his hips rolling against hers as her fingers dig into his back. Her black hair with blue inner streaks slips over one shoulder as the room stays quiet around her.\n\nHer teeth sink into her lower lip, her head tilts back, and her light blue eyes roll back.\n\nA lounge bar in Liyue Harbor late at night, a long counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nCool light from the night sky through the window, and the sofa keeps a pale glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-021",
    "title": "뮤즈 한운 21 · 욕조 정상위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, missionary, from side, head back, parted lips, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 35mm lens; the frame opens on her bare feet and closes at her chest, the water surface beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies back in the warm bath, clear water lapping at her bare skin, while a man kneels between her legs and pushes into her under the water. Her black hair with blue inner streaks floats on the clear water as steam rises around her shoulders.\n\nHer lips part in a soft gasp, her head falls back, and her light blue eyes half close.\n\nThe bathroom of Xianyun's Liyue Harbor apartment at night, with a deep bathtub, clear water in the tub, a towel draped over the rim, and a mirror catching the lamplight. Steam hangs in the warm air, and the water keeps a soft glow. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nWarm light from the pale blue lantern, and the steam catches a soft glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-022",
    "title": "뮤즈 한운 22 · 침대 다리 올린 정상위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, missionary, over shoulder, on back, head back, parted lips, heavy breathing, rolling eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 24mm lens; the frame opens on her bare feet and closes at her shoulders, the low sofa beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies on her back with her legs hooked over a man's shoulders, his hands gripping her ankles as he drives into her. Her black hair with blue inner streaks falls loose over her shoulders, and the lamplight catches her black-and-blue crane feather hairpin.\n\nHer mouth opens on a shuddering breath, her head tilts back, and her light blue eyes roll back.\n\nA hotel room in Liyue Harbor after midnight, a long counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp. The sofa keeps a pale glow, and the room stays quiet.\n\nPale light from the ceiling lamp, and the sofa keeps a pale glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-023",
    "title": "뮤즈 한운 23 · 카운터 정상위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, missionary, parted lips, desk lamp, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the stacked papers on the desk carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies back on the Liyue Harbor hotel desk, a man standing between her legs, his hands holding her thighs as he thrusts into her. Her black hair with blue inner streaks falls forward as she leans over the desk, and the lamp keeps a small pool of light.\n\nHer lips part in a soft gasp, her throat arches, and her light blue eyes half close.\n\nAn office in Liyue Harbor after midnight, with a tall window over the night city, a workbench with specimen jars, the pale blue desk lamp, and a tall window. The room hums faintly, and the desk keeps a pool of lamplight.\n\nSoft light from the pale blue paper lantern, and the papers keep a soft glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-024",
    "title": "뮤즈 한운 24 · 카펫 정상위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, missionary, head back, parted lips, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 28mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her ankles, the tall bookshelf by the window carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies on the dark carpet while a man settles between her legs, his weight pressing her into the floor as their hips meet. Her black-and-blue crane feather hairpin catches the lamplight, and her black hair with blue inner streaks keeps a soft edge.\n\nHer lips tremble open, her head tilts back, and her light blue eyes squeeze shut.\n\nXianyun's Liyue Harbor apartment at night, a low sofa, a bookshelf by the window, and the pale blue lamp on the side table. The lanterns burn low, and the tea set catches the light.\n\nLow lamplight from the pale blue lamp, and the sofa keeps a pale glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-025",
    "title": "뮤즈 한운 25 · 침대 이불 정상위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, missionary, biting own lip, rolling eyes, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 24mm lens; the frame opens on top of her black hair with blue inner streaks and closes at a point just above her knees, the pillow beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies half-buried in the tangled white sheets while a man moves over her, one hand tangled in her black hair with blue inner streaks, his hips working in a steady rhythm. Her black hair with blue inner streaks spills over the pillow as the sheets twist around her.\n\nHer teeth sink into her lower lip, her head drops forward, and her light blue eyes roll back.\n\nThe bedroom of Xianyun's Liyue Harbor apartment at night, with a wide bed and a nightstand, a pillow at the head of the bed, a folded robe on the chair, and the curtains half drawn. The sheets keep a soft glow, and the room stays quiet. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nSoft light from the pale blue paper lantern, and the pillow keeps a pale glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-026",
    "title": "뮤즈 한운 26 · 창가 정상위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, missionary, head back, parted lips, heavy breathing, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on a 35mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her hips, the tea table beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies on the window seat while a man kneels over her, his hands framing her face as he pushes into her. Her black hair with blue inner streaks slips over one shoulder as the room stays quiet around her.\n\nHer lips part as her breath turns ragged, her head tilts back, and her light blue eyes close.\n\nA hotel room in Liyue Harbor after midnight, a low sofa, a pale blue silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nWarm light from the pale blue lantern, and the bookshelf keeps a dark glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-027",
    "title": "뮤즈 한운 27 · 침대 느린 정상위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, missionary, from side, on back, parted lips, heavy breathing, blank eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 85mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her shoulders, the tea table beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies on her back, a man moving over her in slow deep strokes, her hands sliding down his back as she lifts her hips to meet him. Her black hair with blue inner streaks slips over one shoulder as the room stays quiet around her.\n\nHer lips part as her breath turns ragged, her hips tremble, and her light blue eyes drift out of focus.\n\nA lounge bar in Liyue Harbor late at night, a low sofa, a bookshelf by the window, and the pale blue lamp on the side table. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nDim light from the corridor lamp, and the bookshelf keeps a dark glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-028",
    "title": "뮤즈 한운 28 · 호텔 정상위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, missionary, from side, head back, parted lips, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 24mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her knees, the pillow beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies across the hotel bed while a man stands between her legs, his hands on her waist as he thrusts into her. Her black-and-blue crane feather hairpin catches the lamplight on the nightstand beside the bed.\n\nHer lips tremble open, her head falls back, and her light blue eyes close.\n\nA dim bedroom in Liyue Harbor at night, with a wide bed and half-drawn curtains, a soft blanket on the bed, a black-and-blue crane feather hairpin on the nightstand, and the curtains half drawn. The sheets keep a soft glow, and the room stays quiet.\n\nA single candle on the table, and the bedspread keeps a soft glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-029",
    "title": "뮤즈 한운 29 · 침대 기승위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, amazon position, over shoulder, lying on person, parted lips, heavy breathing, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 50mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her knees, the bedpost behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe rides on top of a man lying on the white bed, her hands braced on his chest as her hips roll in slow circles, her black hair with blue inner streaks swinging with each movement. Her black hair with blue inner streaks spreads across the pillow, and the sheets keep a soft glow.\n\nHer lips part on a ragged breath, her head drops forward, and her light blue eyes squeeze shut.\n\nA bedroom in Liyue Harbor at night, with a large bed and a nightstand, a pillow at the head of the bed, a folded robe on the chair, and the curtains half drawn. The curtains stir once, and the bed keeps a pale glow. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nSoft light from the pale blue paper lantern, and the white sheets keep a soft glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-030",
    "title": "뮤즈 한운 30 · 소파 기승위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, squatting cowgirl position, over shoulder, sitting on person, parted lips, heavy breathing, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 24mm lens; the frame opens on her calves and closes at her shoulders, the tea table beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe straddles a man sitting on the low sofa, her knees on either side of his hips, her hands gripping the backrest as she moves against him. The tea set catches the lamplight, and her black hair with blue inner streaks falls over her shoulders.\n\nHer mouth opens on a shuddering breath, her hips tremble, and her light blue eyes close.\n\nXianyun's Liyue Harbor apartment at night, a long counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nDim light from the corridor lamp, and the bookshelf keeps a dark glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-031",
    "title": "뮤즈 한운 31 · 의자 기승위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, squatting cowgirl position, sitting on person, parted lips, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 50mm lens; the frame opens on her bare feet and closes at her chest, the tall bookshelf by the window carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe sits astride a man in the Liyue Harbor hotel chair, facing him, her arms around his neck as her hips rise and fall. Her black hair with blue inner streaks falls loose over her shoulders, and the lamplight catches her black-and-blue crane feather hairpin.\n\nHer mouth opens in a silent moan, her throat arches, and her light blue eyes squeeze shut.\n\nA lounge bar in Liyue Harbor late at night, a low sofa, a pale blue silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The sofa keeps a pale glow, and the room stays quiet.\n\nWarm light from the pale blue lantern, and the sofa keeps a pale glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-032",
    "title": "뮤즈 한운 32 · 바닥 기승위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, reverse cowgirl position, from side, lying on person, parted lips, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 28mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her thighs, the tall bookshelf by the window carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe rides on top of a man lying on the dark rug, one hand pressed to his chest while the other grips his shoulder, her hips working in a steady rhythm. Her black hair with blue inner streaks falls loose over her shoulders, and the lamplight catches her black-and-blue crane feather hairpin.\n\nHer lips part in a soft gasp, her body trembles, and her light blue eyes squeeze shut.\n\nA tea house in Liyue Harbor late at night, a low sofa, a pale blue silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The sofa keeps a pale glow, and the room stays quiet.\n\nPale light from the ceiling lamp, and the low table keeps a soft sheen. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-033",
    "title": "뮤즈 한운 33 · 욕조 기승위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, squatting cowgirl position, sitting on person, head back, parted lips, heavy breathing, blank eyes, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on a 50mm lens; the frame opens on top of her black hair with blue inner streaks and closes at a point just above her knees, the bathtub rim beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe straddles a man sitting in the warm bath, clear water rippling around them, her hands on his shoulders as she moves against him. Water beads on her skin, and her black hair with blue inner streaks slips over one shoulder.\n\nHer mouth falls open on a low moan, her head falls back, and her light blue eyes lose focus.\n\nA bathhouse bathroom in Liyue Harbor at night, with a stone bathtub, a white towel draped over the rim, soap on the tiled ledge, and a bath mat on the floor. The mirror catches the lamplight, and the room smells faintly of soap. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nLow lamplight from the pale blue lamp, and the steam catches a soft glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-034",
    "title": "뮤즈 한운 34 · 침대 뒤돌아 기승위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, reverse cowgirl position, from side, lying on person, parted lips, heavy breathing, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 85mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her thighs, the bedpost behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe rides on top of a man on the bed, facing away from him, her hands braced on his knees as her hips roll back against him. Her black hair with blue inner streaks spreads across the pillow, and the sheets keep a soft glow.\n\nHer lips part as her breath turns ragged, her throat arches, and her light blue eyes half close.\n\nA bedroom in Liyue Harbor at night, with a wide bed, a soft blanket on the bed, a black-and-blue crane feather hairpin on the nightstand, and the curtains half drawn. The sheets keep a soft glow, and the room stays quiet.\n\nWarm light from the pale blue lantern, and the bedspread keeps a soft glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-035",
    "title": "뮤즈 한운 35 · 카운터 기승위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, amazon position, sitting on person, parted lips, blank eyes, desk lamp, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 50mm lens; the frame opens on her bare feet and closes at her chest, the lab bench beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe straddles a man leaning back against the Liyue Harbor hotel desk, her hands on his shoulders as she takes him in slow deep movements. Her black hair with blue inner streaks falls forward as she leans over the desk, and the lamp keeps a small pool of light.\n\nHer lips tremble open, her throat arches, and her light blue eyes lose focus.\n\nAn office in Liyue Harbor after midnight, a desk with scattered reports, the pale blue lamp, and a tall window over the night city. The window shows the night city, and the papers stay where they fell.\n\nPale light from the ceiling lamp, and the papers keep a soft glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-036",
    "title": "뮤즈 한운 36 · 호텔 기승위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, reverse cowgirl position, lying on person, parted lips, rolling eyes, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 50mm lens; the frame opens on her black hair with blue inner streaks spread across the bed and closes at her knees, the folded blanket beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe rides on top of a man on the hotel bed, her black hair with blue inner streaks falling forward over her shoulder, her hands flat on his chest as her hips move in fast circles. Her black hair with blue inner streaks spills over the pillow as the sheets twist around her.\n\nHer lips tremble open, her hips tremble, and her light blue eyes roll back.\n\nThe bedroom of Xianyun's Liyue Harbor apartment at night, with a wide bed and a nightstand, a black-and-blue crane feather hairpin lying on the nightstand, a soft blanket on the bed, and the curtains half drawn. The sheets keep a soft glow, and the room stays quiet.\n\nPale light from the ceiling lamp, and the bedspread keeps a soft glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-037",
    "title": "뮤즈 한운 37 · 소파 팔걸이 기승위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, reverse cowgirl position, sitting on person, parted lips, heavy breathing, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 85mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her shoulders, the counter beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe sits astride a man on the sofa arm, her legs hooked behind his back, her hands tangled in his hair as she rides him. Her black hair with blue inner streaks falls loose over her shoulders, and the lamplight catches her black-and-blue crane feather hairpin.\n\nHer lips part on a ragged breath, her head drops forward, and her light blue eyes close.\n\nA hotel room in Liyue Harbor after midnight, a low white sofa, a dark silk throw over the armrest, and a tea set on the low table. The bookshelf stands dark, and the lamp keeps a soft pool of light. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nCool light from the night sky through the window, and the sofa keeps a pale glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-038",
    "title": "뮤즈 한운 38 · 침대 무릎 기승위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, amazon position, from side, parted lips, heavy breathing, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 24mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her thighs, the folded blanket beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe kneels over a man on the white bed, her hands gripping the headboard as her hips rise and fall in a steady rhythm. Her black hair with blue inner streaks fans out over the white sheets, and her breathing slows.\n\nHer mouth falls open on a low moan, her throat arches, and her light blue eyes half close.\n\nA dim bedroom in Liyue Harbor at night, with a wide bed and half-drawn curtains, a pillow at the head of the bed, a folded robe on the chair, and the curtains half drawn. The nightstand lamp burns low, and the sheets stay white in the dark. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nDim light from the corridor lamp, and the bedspread keeps a soft glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-039",
    "title": "뮤즈 한운 39 · 발코니 기승위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, reverse cowgirl position, over shoulder, sitting on person, parted lips, heavy breathing, blank eyes, balcony, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 85mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her waist, the rooftop railing behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe straddles a man sitting on the balcony chair, the night air around them, her arms around his neck as she moves against him. Her black hair with blue inner streaks lifts in the breeze, and the railing keeps a pale edge.\n\nHer mouth opens on a shuddering breath, her throat arches, and her light blue eyes drift out of focus.\n\nA rooftop terrace in Liyue Harbor late at night, a railing along the edge, the starfield above, and potted plants by the wall. The city lights shimmer below, and the night air stays cool. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nPale light from the ceiling lamp, and the stone railing keeps a pale edge. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-040",
    "title": "뮤즈 한운 40 · 욕실 기승위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, amazon position, lying on person, parted lips, heavy breathing, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on a 50mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her hips, the tiled wall behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe rides on top of a man sitting on the bath edge, her hands braced on his shoulders, clear water dripping from her skin. Water beads on her skin, and her black hair with blue inner streaks slips over one shoulder.\n\nHer lips part as her breath turns ragged, her hips tremble, and her light blue eyes squeeze shut.\n\nA bathroom in Liyue Harbor at night, with a deep bathtub, clear water in the tub, a towel draped over the rim, and a mirror catching the lamplight. The mirror catches the lamplight, and the room smells faintly of soap. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nSoft light from the pale blue paper lantern, and the wet tiles keep a pale sheen. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-041",
    "title": "뮤즈 한운 41 · 침대 후배위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, doggystyle, from side, arched back, parted lips, heavy breathing, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 35mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her hips, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe kneels on the white bed, hands gripping the headboard, while a man kneels behind her, his hands on her hips as he pushes into her from behind. Her black-and-blue crane feather hairpin catches the lamplight on the nightstand beside the bed.\n\nHer mouth falls open on a low moan, her head drops forward, and her light blue eyes half close.\n\nA bedroom in Liyue Harbor at night, with a large bed and a nightstand, a soft blanket on the bed, a black-and-blue crane feather hairpin on the nightstand, and the curtains half drawn. The nightstand lamp burns low, and the sheets stay white in the dark.\n\nDim light from the corridor lamp, and the white sheets keep a soft glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-042",
    "title": "뮤즈 한운 42 · 소파 후배위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, doggystyle, arched back, parted lips, heavy breathing, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 50mm lens; the frame opens on her bare feet and closes at her shoulders, the tall bookshelf by the window carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe bends over the low sofa, her hands braced on the armrest, while a man stands behind her and thrusts into her. Her black hair with blue inner streaks slips over one shoulder as the room stays quiet around her.\n\nHer lips part as her breath turns ragged, her hips tremble, and her light blue eyes half close.\n\nA hotel room in Liyue Harbor after midnight, a low white sofa, a dark silk throw over the armrest, and a tea set on the low table. The sofa keeps a pale glow, and the room stays quiet. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nSoft light from the pale blue paper lantern, and the bookshelf keeps a dark glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-043",
    "title": "뮤즈 한운 43 · 카운터 후배위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, doggystyle, arched back, parted lips, blank eyes, desk lamp, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 24mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her thighs, the lab bench beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe leans forward over the Liyue Harbor hotel desk, her palms flat on the scattered reports, while a man holds her hips and drives into her from behind. Her black hair with blue inner streaks falls forward as she leans over the desk, and the lamp keeps a small pool of light.\n\nHer mouth opens in a silent moan, her hips tremble, and her light blue eyes lose focus.\n\nA laboratory in Liyue Harbor after midnight, a long desk with stacked papers, the pale blue desk lamp, and shelves of binders on the wall. The room hums faintly, and the desk keeps a pool of lamplight.\n\nLow lamplight from the pale blue lamp, and the desk surface keeps a pale sheen. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-044",
    "title": "뮤즈 한운 44 · 바닥 후배위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, doggystyle, over shoulder, arched back, parted lips, heavy breathing, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 35mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her knees, the tall bookshelf by the window carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe kneels on the dark rug, elbows on the floor, while a man kneels behind her, one hand gripping her black hair with blue inner streaks as he pushes into her. The tea set catches the lamplight, and her black hair with blue inner streaks falls over her shoulders.\n\nHer lips part on a ragged breath, her hips tremble, and her light blue eyes half close.\n\nXianyun's Liyue Harbor apartment at night, a low sofa, a pale blue silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The sofa keeps a pale glow, and the room stays quiet.\n\nA single candle on the table, and the sofa keeps a pale glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-045",
    "title": "뮤즈 한운 45 · 욕조 후배위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, doggystyle, over shoulder, arched back, biting own lip, blank eyes, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 50mm lens; the frame opens on her bare feet and closes at her chest, the white towel draped over the bathtub rim carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe kneels in the warm bath, hands on the rim, while a man kneels behind her in the water and moves against her. Her black-and-blue crane feather hairpin catches the lamplight as steam rises from the water.\n\nHer teeth sink into her lower lip, her body trembles, and her light blue eyes drift out of focus.\n\nThe bathroom of Xianyun's Liyue Harbor apartment at night, with a deep bathtub, a white towel on the rim, a small mirror on the wall, and soap on the ledge. Steam hangs in the warm air, and the water keeps a soft glow. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nDim light from the corridor lamp, and the water surface keeps a soft glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-046",
    "title": "뮤즈 한운 46 · 창가 후배위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, doggystyle, arched back, head back, parted lips, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 85mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her knees, the low sofa beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe bends over the window seat, her hands pressed to the glass, while a man stands behind her and thrusts into her in slow deep strokes. Her black hair with blue inner streaks falls loose over her shoulders, and the lamplight catches her black-and-blue crane feather hairpin.\n\nHer mouth opens in a silent moan, her head tilts back, and her light blue eyes half close.\n\nA hotel room in Liyue Harbor after midnight, a low sofa, a bookshelf by the window, and the pale blue lamp on the side table. The sofa keeps a pale glow, and the room stays quiet.\n\nDim light from the corridor lamp, and the bookshelf keeps a dark glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-047",
    "title": "뮤즈 한운 47 · 침대 엎드린 후배위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, doggystyle, over shoulder, arched back, parted lips, rolling eyes, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 50mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her thighs, the bedpost behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies face down on the bed, a pillow under her hips, while a man lies over her from behind and pushes into her. Her black hair with blue inner streaks fans out over the white sheets, and her breathing slows.\n\nHer lips part in a soft gasp, her body trembles, and her light blue eyes roll back.\n\nA bedroom in Liyue Harbor at night, with a wide bed, a blanket folded at the foot of the bed, white sheets, and a lamp on the nightstand. The curtains stir once, and the bed keeps a pale glow. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nDim light from the corridor lamp, and the pillow keeps a pale glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-048",
    "title": "뮤즈 한운 48 · 호텔 후배위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, doggystyle, arched back, parted lips, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 28mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe kneels on the hotel bed, hands gripping the pillows, while a man kneels behind her and drives into her. Her black hair with blue inner streaks fans out over the white sheets, and her breathing slows.\n\nHer lips tremble open, her head drops forward, and her light blue eyes half close.\n\nA bedroom in Liyue Harbor at night, with a wide bed, a blanket folded at the foot of the bed, white sheets, and a lamp on the nightstand. The sheets keep a soft glow, and the room stays quiet. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nSoft light from the pale blue paper lantern, and the white sheets keep a soft glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-049",
    "title": "뮤즈 한운 49 · 의자 후배위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, doggystyle, from side, arched back, head back, parted lips, blank eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 35mm lens; the frame opens on her bare feet and closes at her shoulders, the tall bookshelf by the window carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe bends over the back of the dark wooden chair, her hands gripping the top rail, while a man stands behind her and moves against her. Her black-and-blue crane feather hairpin catches the lamplight, and her black hair with blue inner streaks keeps a soft edge.\n\nHer lips tremble open, her head tilts back, and her light blue eyes drift out of focus.\n\nXianyun's Liyue Harbor apartment at night, a long counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp. The lanterns burn low, and the tea set catches the light.\n\nSoft light from the pale blue lamp on the wall, and the sofa keeps a pale glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-050",
    "title": "뮤즈 한운 50 · 계단 후배위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, doggystyle, over shoulder, arched back, parted lips, heavy breathing, blank eyes, stone stairs, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 35mm lens; the frame opens on top of her black hair with blue inner streaks and closes at a point just above her knees, the stairwell wall behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe leans on the stair railing, one foot on a higher step, while a man holds her waist and pushes into her from behind. Her black hair with blue inner streaks swings with each step, and the stone stays cool underfoot.\n\nHer lips part on a ragged breath, her body trembles, and her light blue eyes lose focus.\n\nA grand staircase in Liyue Harbor at night, with wide stone steps, a polished railing along the steps, a landing lit by one lantern, and worn stone underfoot. The railing catches the lamplight, and the steps climb into the dark. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nPale light from the ceiling lamp, and the stone steps keep a pale sheen. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-051",
    "title": "뮤즈 한운 51 · 욕실 후배위 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, doggystyle, arched back, biting own lip, blank eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 85mm lens; the frame opens on her bare feet and closes at her shoulders, the low sofa beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe bends over the marble sink, her hands gripping the counter, while a man stands behind her and thrusts into her. Her black hair with blue inner streaks slips over one shoulder as the room stays quiet around her.\n\nHer teeth sink into her lower lip, her body trembles, and her light blue eyes lose focus.\n\nA tea house in Liyue Harbor late at night, a low sofa, a pale blue silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nLow lamplight from the pale blue lamp, and the bookshelf keeps a dark glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-052",
    "title": "뮤즈 한운 52 · 소파 등받이 후배위 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, doggystyle, from side, arched back, head back, parted lips, blank eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 28mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her shoulders, the counter beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe kneels on the low sofa facing the backrest, her hands gripping it, while a man kneels behind her and drives into her. Her black hair with blue inner streaks slips over one shoulder as the room stays quiet around her.\n\nHer lips part in a soft gasp, her head tilts back, and her light blue eyes lose focus.\n\nA lounge bar in Liyue Harbor late at night, a low white sofa, a dark silk throw over the armrest, and a tea set on the low table. The bookshelf stands dark, and the lamp keeps a soft pool of light. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nCool light from the night sky through the window, and the sofa keeps a pale glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-053",
    "title": "뮤즈 한운 53 · 벽 서서 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, parted lips, heavy breathing, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 50mm lens; the frame opens on top of her black hair with blue inner streaks and closes at a point just above her knees, the tall bookshelf by the window carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe stands pressed against the Liyue Harbor hotel wall, one leg hooked around a man's waist, his hands holding her hips as he pushes into her. Her black hair with blue inner streaks falls loose over her shoulders, and the lamplight catches her black-and-blue crane feather hairpin.\n\nHer mouth opens on a shuddering breath, her hips tremble, and her light blue eyes half close.\n\nA hotel room in Liyue Harbor after midnight, a long counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp. The lanterns burn low, and the tea set catches the light.\n\nSoft light from the pale blue lamp on the wall, and the low table keeps a soft sheen. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-054",
    "title": "뮤즈 한운 54 · 창가 서서 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, over shoulder, parted lips, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 28mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her knees, the tall bookshelf by the window carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe stands at the window, her back to the glass, a man in front of her, his hands on her thighs as their hips meet. Her black hair with blue inner streaks falls loose over her shoulders, and the lamplight catches her black-and-blue crane feather hairpin.\n\nHer lips tremble open, her hips tremble, and her light blue eyes half close.\n\nA tea house in Liyue Harbor late at night, a long counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nSoft light from the pale blue lamp on the wall, and the bookshelf keeps a dark glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-055",
    "title": "뮤즈 한운 55 · 욕실 서서 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, head back, parted lips, shower (place), top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on a 35mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her shoulders, the wet tiles beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe stands under the shower, a man behind her, clear water streaming down both of them as he moves against her from behind. Her black-and-blue crane feather hairpin catches the lamplight through the steam.\n\nHer mouth opens in a silent moan, her head falls back, and her light blue eyes squeeze shut.\n\nThe bathroom of Xianyun's Liyue Harbor apartment at night, with a glass shower stall, water beading on the glass, a towel on the rack, and a small shelf with soap. The shower head drips once, and the wet tiles catch the lamplight. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nLow lamplight from the pale blue lamp, and the glass keeps a soft glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-056",
    "title": "뮤즈 한운 56 · 침대 옆 서서 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, parted lips, heavy breathing, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 28mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her ankles, the bedpost behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe stands beside the bed, bent forward with her hands on the mattress, while a man stands behind her and thrusts into her. Her black hair with blue inner streaks fans out over the white sheets, and her breathing slows.\n\nHer mouth opens on a shuddering breath, her throat arches, and her light blue eyes close.\n\nA dim bedroom in Liyue Harbor at night, with a wide bed and half-drawn curtains, a pillow at the head of the bed, a folded robe on the chair, and the curtains half drawn. The curtains stir once, and the bed keeps a pale glow. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nWarm light from the pale blue lantern, and the pillow keeps a pale glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-057",
    "title": "뮤즈 한운 57 · 문 서서 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, parted lips, heavy breathing, blank eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 28mm lens; the frame opens on top of her black hair with blue inner streaks and closes at a point just above her knees, the counter beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe stands pressed against the apartment door, her arms around a man's neck, one leg lifted and hooked over his hip as he pushes into her. Her black-and-blue crane feather hairpin catches the lamplight, and her black hair with blue inner streaks keeps a soft edge.\n\nHer mouth falls open on a low moan, her head drops forward, and her light blue eyes drift out of focus.\n\nA hotel room in Liyue Harbor after midnight, a low sofa, a pale blue silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The sofa keeps a pale glow, and the room stays quiet.\n\nDim light from the corridor lamp, and the sofa keeps a pale glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-058",
    "title": "뮤즈 한운 58 · 발코니 서서 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, over shoulder, parted lips, heavy breathing, balcony, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 35mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her knees, the city lights below carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe stands at the balcony railing, a man behind her, the night city below, his hands gripping the rail beside hers as he moves against her. Her black hair with blue inner streaks lifts in the breeze, and the railing keeps a pale edge.\n\nHer mouth opens on a shuddering breath, her throat arches, and her light blue eyes squeeze shut.\n\nA balcony in Liyue Harbor late at night, with potted plants by the wall, a railing along the edge, the starfield above, and potted plants by the wall. The starfield spreads above, and the railing keeps a pale edge. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nCool light from the night sky through the window, and the city lights shimmer below. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-059",
    "title": "뮤즈 한운 59 · 카운터 서서 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, over shoulder, head back, parted lips, rolling eyes, desk lamp, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 85mm lens; the frame opens on her bare feet and closes at her shoulders, the desk edge at her hip carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe stands leaning back against the Liyue Harbor hotel desk, a man between her legs, his hands holding her waist as he drives into her. Her black-and-blue crane feather hairpin catches the lamplight, and the papers shift under her hands.\n\nHer lips part in a soft gasp, her head falls back, and her light blue eyes roll back.\n\nA laboratory in Liyue Harbor after midnight, with shelves of specimen jars, a long desk with stacked papers, the pale blue desk lamp, and shelves of binders on the wall. The window shows the night city, and the papers stay where they fell.\n\nDim light from the corridor lamp, and the desk surface keeps a pale sheen. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-060",
    "title": "뮤즈 한운 60 · 거울 서서 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, head back, parted lips, blank eyes, looking at mirror, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 24mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her hips, the tall mirror behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe stands before the tall mirror but the stockings, a man behind her, both of them reflected in the glass as he pushes into her. Her black hair with blue inner streaks frames her face in the glass, and her light blue eyes stay on her own reflection.\n\nHer lips tremble open, her head falls back, and her light blue eyes lose focus.\n\nThe bedroom of Xianyun's Liyue Harbor apartment at night, with a tall mirror on the wall, a small table with the pale blue lamp, a soft rug underfoot, and a chair by the wall. The rug muffles every step, and the mirror holds the lamplight.\n\nSoft light from the pale blue paper lantern, and the rug keeps a soft glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-061",
    "title": "뮤즈 한운 61 · 계단 서서 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, head back, biting own lip, blank eyes, stone stairs, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 28mm lens; the frame opens on her calves and closes at her shoulders, the stairwell wall behind her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe stands on the stairs, one hand on the railing, a man below her on the lower step, his hands on her hips as he moves against her. Her black-and-blue crane feather hairpin catches the lamplight on the landing.\n\nHer teeth sink into her lower lip, her head tilts back, and her light blue eyes drift out of focus.\n\nA stone staircase in Liyue Harbor at night, a railing on both sides, a lantern glowing on the landing, and a doorway at the top. The railing catches the lamplight, and the steps climb into the dark. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nSoft light from the pale blue lamp on the wall, and the stone steps keep a pale sheen. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-062",
    "title": "뮤즈 한운 62 · 호텔 서서 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, over shoulder, parted lips, rolling eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 24mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her hips, the low sofa beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe stands against the hotel wall, a man pressing her into the wall, her legs wrapped around his waist as he thrusts into her. Her black hair with blue inner streaks slips over one shoulder as the room stays quiet around her.\n\nHer lips part in a soft gasp, her head drops forward, and her light blue eyes roll back.\n\nA tea house in Liyue Harbor late at night, a low sofa, a bookshelf by the window, and the pale blue lamp on the side table. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nA single candle on the table, and the low table keeps a soft sheen. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-063",
    "title": "뮤즈 한운 63 · 침대 스푼 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, spooning, parted lips, blank eyes, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on a 85mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies on her side on the white bed, a man curled behind her, his arm around her waist as he pushes into her in a slow rhythm. Her black hair with blue inner streaks spreads across the pillow, and the sheets keep a soft glow.\n\nHer mouth opens in a silent moan, her throat arches, and her light blue eyes drift out of focus.\n\nA dim bedroom in Liyue Harbor at night, with a wide bed and half-drawn curtains, a black-and-blue crane feather hairpin lying on the nightstand, a soft blanket on the bed, and the curtains half drawn. The curtains stir once, and the bed keeps a pale glow.\n\nLow lamplight from the pale blue lamp, and the pillow keeps a pale glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-064",
    "title": "뮤즈 한운 64 · 소파 스푼 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, spooning, head back, parted lips, blank eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 85mm lens; the frame opens on her calves and closes at her shoulders, the low sofa beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies on her side on the low sofa, a man pressed against her back, his hand sliding over her hip as their bodies move together. Her black hair with blue inner streaks slips over one shoulder as the room stays quiet around her.\n\nHer mouth opens in a silent moan, her head tilts back, and her light blue eyes lose focus.\n\nA hotel room in Liyue Harbor after midnight, a low sofa, a bookshelf by the window, and the pale blue lamp on the side table. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nA single candle on the table, and the low table keeps a soft sheen. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-065",
    "title": "뮤즈 한운 65 · 바닥 스푼 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, spooning, from side, parted lips, heavy breathing, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 24mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her knees, the tea table beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies on her side on the dark rug, a man behind her, his breath warm on her neck as he moves against her. Her black hair with blue inner streaks falls loose over her shoulders, and the lamplight catches her black-and-blue crane feather hairpin.\n\nHer mouth opens on a shuddering breath, her throat arches, and her light blue eyes half close.\n\nXianyun's Liyue Harbor apartment at night, a long counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp. The sofa keeps a pale glow, and the room stays quiet.\n\nDim light from the corridor lamp, and the low table keeps a soft sheen. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-066",
    "title": "뮤즈 한운 66 · 욕조 스푼 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, spooning, from side, parted lips, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her shoulders, the water surface beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies on her side in the warm bath, a man behind her in the water, his hands holding her close as he pushes into her. Her black-and-blue crane feather hairpin catches the lamplight as steam rises from the water.\n\nHer lips tremble open, her body trembles, and her light blue eyes close.\n\nThe bathroom of Xianyun's Liyue Harbor apartment at night, with a deep bathtub, a white towel on the rim, a small mirror on the wall, and soap on the ledge. The tiles catch the lamplight, and the water stays clear and still. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nSoft light from the pale blue lamp on the wall, and the water surface keeps a soft glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-067",
    "title": "뮤즈 한운 67 · 호텔 스푼 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, spooning, head back, parted lips, heavy breathing, blank eyes, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 28mm lens; the frame opens on her black hair with blue inner streaks spread across the bed and closes at her knees, the folded blanket beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies on her side on the hotel bed, a man curled behind her, one hand cupping her breast as he moves in slow deep strokes. Her black hair with blue inner streaks fans out over the white sheets, and her breathing slows.\n\nHer mouth opens on a shuddering breath, her head falls back, and her light blue eyes drift out of focus.\n\nThe bedroom of Xianyun's Liyue Harbor apartment at night, with a wide bed and a nightstand, a black-and-blue crane feather hairpin lying on the nightstand, a soft blanket on the bed, and the curtains half drawn. The curtains stir once, and the bed keeps a pale glow.\n\nDim light from the corridor lamp, and the bedspread keeps a soft glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-068",
    "title": "뮤즈 한운 68 · 침대 이불 스푼 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, spooning, over shoulder, parted lips, heavy breathing, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 50mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her shoulders, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies half-buried in the white sheets, a man behind her, their legs tangled as he thrusts into her from behind. Her black hair with blue inner streaks fans out over the white sheets, and her breathing slows.\n\nHer lips part on a ragged breath, her throat arches, and her light blue eyes half close.\n\nA bedroom in Liyue Harbor at night, with a large bed and a nightstand, a soft blanket on the bed, a black-and-blue crane feather hairpin on the nightstand, and the curtains half drawn. The curtains stir once, and the bed keeps a pale glow.\n\nSoft light from the pale blue paper lantern, and the white sheets keep a soft glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-069",
    "title": "뮤즈 한운 69 · 사무실 오랄 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, oral, parted lips, heavy breathing, rolling eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 85mm lens; the frame opens on her bare feet and closes at her chest, the low sofa beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe kneels on the Liyue Harbor hotel floor, looking up at a man standing before her, her lips parted as she takes him into her mouth. Her black hair with blue inner streaks falls loose over her shoulders, and the lamplight catches her black-and-blue crane feather hairpin.\n\nHer lips part as her breath turns ragged, her hips tremble, and her light blue eyes roll back.\n\nA lounge bar in Liyue Harbor late at night, a long counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp. The lanterns burn low, and the tea set catches the light.\n\nWarm light from the pale blue lantern, and the sofa keeps a pale glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-070",
    "title": "뮤즈 한운 70 · 침대 오랄 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, oral, head back, biting own lip, blank eyes, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on a 50mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her waist, the folded blanket beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe kneels on the white bed, a man standing before her, her hands on his thighs as her mouth moves over him in a slow rhythm. Her black hair with blue inner streaks spreads across the pillow, and the sheets keep a soft glow.\n\nHer teeth sink into her lower lip, her head falls back, and her light blue eyes drift out of focus.\n\nA dim bedroom in Liyue Harbor at night, with a wide bed and half-drawn curtains, a pillow at the head of the bed, a folded robe on the chair, and the curtains half drawn. The sheets keep a soft glow, and the room stays quiet. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nSoft light from the pale blue paper lantern, and the bedspread keeps a soft glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-071",
    "title": "뮤즈 한운 71 · 소파 오랄 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, oral, legs apart, parted lips, rolling eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 24mm lens; the frame opens on her bare feet and closes at her chest, the tea table beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe kneels on the dark rug before the low sofa, a man sitting with his legs apart, her tongue and lips working over him as he grips her black hair with blue inner streaks. Her black-and-blue crane feather hairpin catches the lamplight, and her black hair with blue inner streaks keeps a soft edge.\n\nHer lips tremble open, her body trembles, and her light blue eyes roll back.\n\nA hotel room in Liyue Harbor after midnight, a low white sofa, a dark silk throw over the armrest, and a tea set on the low table. The lanterns burn low, and the tea set catches the light. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nWarm light from the pale blue lantern, and the low table keeps a soft sheen. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-072",
    "title": "뮤즈 한운 72 · 욕실 오랄 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, oral, from side, parted lips, heavy breathing, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 35mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her ankles, the white towel draped over the bathtub rim carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe kneels on the wet bathroom tiles, clear water dripping from her hair, her mouth moving over a man standing under the shower. Her black hair with blue inner streaks falls loose down her back, and the water keeps a soft glow around her.\n\nHer mouth falls open on a low moan, her head drops forward, and her light blue eyes close.\n\nA bathroom in Liyue Harbor at night, with a wide bathtub and tiled walls, a white towel draped over the rim, soap on the tiled ledge, and a bath mat on the floor. Steam hangs in the warm air, and the water keeps a soft glow. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nWarm light from the pale blue lantern, and the water surface keeps a soft glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-073",
    "title": "뮤즈 한운 73 · 호텔 오랄 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, oral, from side, parted lips, heavy breathing, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 35mm lens; the frame opens on top of her black hair with blue inner streaks and closes at a point just above her knees, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe kneels on the hotel bed, a man standing on the floor before her, her hands on his hips as she takes him deep. Her black-and-blue crane feather hairpin catches the lamplight on the nightstand beside the bed.\n\nHer lips part as her breath turns ragged, her body trembles, and her light blue eyes half close.\n\nA dim bedroom in Liyue Harbor at night, with a wide bed and half-drawn curtains, a blanket folded at the foot of the bed, white sheets, and a lamp on the nightstand. The sheets keep a soft glow, and the room stays quiet. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nPale light from the ceiling lamp, and the white sheets keep a soft glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-074",
    "title": "뮤즈 한운 74 · 카운터 오랄 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, oral, parted lips, desk lamp, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on a 24mm lens; the frame opens on her calves and closes at her shoulders, the lab bench beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe kneels under the Liyue Harbor hotel desk, a man sitting in the chair above her, her mouth working over him while her hands rest on his knees. Her black hair with blue inner streaks falls forward as she leans over the desk, and the lamp keeps a small pool of light.\n\nHer lips part in a soft gasp, her head drops forward, and her light blue eyes close.\n\nA laboratory in Liyue Harbor after midnight, a workbench with specimen jars, the pale blue desk lamp, and a tall window. The window shows the night city, and the papers stay where they fell.\n\nPale light from the ceiling lamp, and the window keeps a cold glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-075",
    "title": "뮤즈 한운 75 · 침대 단체 두 명 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, group sex, from side, parted lips, heavy breathing, rolling eyes, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 85mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her hips, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies on the white bed between two men in black suits, one kissing her neck while the other holds her hips, their hands moving over her body as she arches between them. Her black-and-blue crane feather hairpin catches the lamplight on the nightstand beside the bed.\n\nHer lips part as her breath turns ragged, her body trembles, and her light blue eyes roll back.\n\nThe bedroom of Xianyun's Liyue Harbor apartment at night, with a wide bed and a nightstand, a pillow at the head of the bed, a folded robe on the chair, and the curtains half drawn. The curtains stir once, and the bed keeps a pale glow. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nA single candle on the table, and the white sheets keep a soft glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-076",
    "title": "뮤즈 한운 76 · 소파 단체 두 명 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, group sex, head back, parted lips, rolling eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 28mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her shoulders, the low sofa beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe sits on the low sofa between two men, one behind her with his hands on her breasts while the other kneels before her and pushes into her. Her black hair with blue inner streaks falls loose over her shoulders, and the lamplight catches her black-and-blue crane feather hairpin.\n\nHer lips tremble open, her head falls back, and her light blue eyes roll back.\n\nA lounge bar in Liyue Harbor late at night, a low sofa, a bookshelf by the window, and the pale blue lamp on the side table. The lanterns burn low, and the tea set catches the light.\n\nDim light from the corridor lamp, and the sofa keeps a pale glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-077",
    "title": "뮤즈 한운 77 · 욕조 단체 두 명 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, group sex, head back, parted lips, heavy breathing, blank eyes, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 24mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her ankles, the tiled wall behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe kneels in the warm bath between two men, one behind her thrusting into her while the other stands before her and she takes him into her mouth. Water beads on her skin, and her black hair with blue inner streaks slips over one shoulder.\n\nHer lips part on a ragged breath, her head tilts back, and her light blue eyes drift out of focus.\n\nA bathroom in Liyue Harbor at night, with a wide bathtub and tiled walls, a white towel on the rim, a small mirror on the wall, and soap on the ledge. The mirror catches the lamplight, and the room smells faintly of soap. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nSoft light from the pale blue lamp on the wall, and the water surface keeps a soft glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-078",
    "title": "뮤즈 한운 78 · 사무실 단체 두 명 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, group sex, from side, legs apart, biting own lip, blank eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 28mm lens; the frame opens on her bare feet and closes at her chest, the tall bookshelf by the window carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies back on the Liyue Harbor hotel counter while two men take turns, one holding her legs apart as he pushes into her while the other kisses her neck. Her black hair with blue inner streaks slips over one shoulder as the room stays quiet around her.\n\nHer teeth sink into her lower lip, her head drops forward, and her light blue eyes lose focus.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a dark silk throw over the armrest, and a tea set on the low table. The bookshelf stands dark, and the lamp keeps a soft pool of light. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nLow lamplight from the pale blue lamp, and the low table keeps a soft sheen. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-079",
    "title": "뮤즈 한운 79 · 호텔 단체 두 명 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, group sex, parted lips, blank eyes, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 85mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her ankles, the bedpost behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe rides on top of one man on the hotel bed while a second man kneels behind her, his hands on her hips as he pushes into her from behind. Her black hair with blue inner streaks spreads across the pillow, and the sheets keep a soft glow.\n\nHer lips tremble open, her body trembles, and her light blue eyes lose focus.\n\nA bedroom in Liyue Harbor at night, with a large bed and a nightstand, a pillow at the head of the bed, a folded robe on the chair, and the curtains half drawn. The nightstand lamp burns low, and the sheets stay white in the dark. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nSoft light from the pale blue lamp on the wall, and the bedspread keeps a soft glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-080",
    "title": "뮤즈 한운 80 · 바닥 단체 두 명 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, group sex, from side, parted lips, heavy breathing, blank eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 35mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her shoulders, the low sofa beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies on the dark rug between two men, one moving over her while the other kneels beside her head and she takes him into her mouth. The tea set catches the lamplight, and her black hair with blue inner streaks falls over her shoulders.\n\nHer mouth opens on a shuddering breath, her head drops forward, and her light blue eyes lose focus.\n\nA lounge bar in Liyue Harbor late at night, a low sofa, a pale blue silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nLow lamplight from the pale blue lamp, and the sofa keeps a pale glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-081",
    "title": "뮤즈 한운 81 · 침대 뒤돌아 단체 두 명 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, group sex, from side, parted lips, heavy breathing, blank eyes, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 50mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her knees, the bedpost behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe kneels on the bed, facing away from one man behind her who thrusts into her, while a second man stands before her and holds her head. Her black hair with blue inner streaks spills over the pillow as the sheets twist around her.\n\nHer mouth falls open on a low moan, her hips tremble, and her light blue eyes lose focus.\n\nA bedroom in Liyue Harbor at night, with a wide bed, a pillow at the head of the bed, a folded robe on the chair, and the curtains half drawn. The sheets keep a soft glow, and the room stays quiet. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nSoft light from the pale blue lamp on the wall, and the pillow keeps a pale glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-082",
    "title": "뮤즈 한운 82 · 욕실 단체 두 명 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, group sex, parted lips, heavy breathing, shower (place), top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 50mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her shoulders, the towel rack beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe stands under the shower between two men, clear water streaming down all three, one kissing her shoulder while the other moves against her from behind. Water runs down her skin, and her black hair with blue inner streaks clings wet to her shoulders.\n\nHer mouth opens on a shuddering breath, her body trembles, and her light blue eyes close.\n\nA shower room in Liyue Harbor at night, with a rain shower head, a rain shower head, a tiled floor, and a folded towel on the rail. The shower head drips once, and the wet tiles catch the lamplight. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nA single candle on the table, and the wet tiles keep a pale sheen. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-083",
    "title": "뮤즈 한운 83 · 창가 단체 두 명 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, group sex, over shoulder, parted lips, heavy breathing, blank eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 28mm lens; the frame opens on her calves and closes at her shoulders, the counter beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe stands at the window between two men, one in front of her and one behind her, their hands holding her hips as they move against her together. Her black hair with blue inner streaks slips over one shoulder as the room stays quiet around her.\n\nHer lips part as her breath turns ragged, her body trembles, and her light blue eyes lose focus.\n\nA lounge bar in Liyue Harbor late at night, a low sofa, a bookshelf by the window, and the pale blue lamp on the side table. The sofa keeps a pale glow, and the room stays quiet.\n\nSoft light from the pale blue paper lantern, and the sofa keeps a pale glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-084",
    "title": "뮤즈 한운 84 · 카운터 단체 두 명 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 1boy, xianyun, genshin impact, completely nude, group sex, parted lips, heavy breathing, rolling eyes, desk lamp, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 35mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her hips, the stacked papers on the desk carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe sits on the edge of the Liyue Harbor hotel desk while two men stand on either side, one guiding her mouth while the other pushes into her. Her black-and-blue crane feather hairpin catches the lamplight, and the papers shift under her hands.\n\nHer mouth falls open on a low moan, her throat arches, and her light blue eyes roll back.\n\nA laboratory in Liyue Harbor after midnight, a desk with scattered reports, the pale blue lamp, and a tall window over the night city. The room hums faintly, and the desk keeps a pool of lamplight.\n\nDim light from the corridor lamp, and the papers keep a soft glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-085",
    "title": "뮤즈 한운 85 · 침대 단체 세 명 이상 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, xianyun, genshin impact, completely nude, group sex, parted lips, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her calves and closes at her shoulders, the pillow beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies on the white bed surrounded by three men in dark suits, one pushing into her while another takes her mouth and the third holds her hands above her head. Her black hair with blue inner streaks fans out over the white sheets, and her breathing slows.\n\nHer mouth opens in a silent moan, her head drops forward, and her light blue eyes half close.\n\nThe bedroom of Xianyun's Liyue Harbor apartment at night, with a wide bed and a nightstand, a black-and-blue crane feather hairpin lying on the nightstand, a soft blanket on the bed, and the curtains half drawn. The nightstand lamp burns low, and the sheets stay white in the dark.\n\nA single candle on the table, and the pillow keeps a pale glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-086",
    "title": "뮤즈 한운 86 · 호텔 단체 세 명 이상 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, xianyun, genshin impact, completely nude, group sex, parted lips, heavy breathing, rolling eyes, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 35mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her ankles, the bedpost behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe kneels on the hotel bed between three men, one behind her thrusting into her, one before her, and one kissing her neck as she moans. Her black hair with blue inner streaks spills over the pillow as the sheets twist around her.\n\nHer mouth opens on a shuddering breath, her hips tremble, and her light blue eyes roll back.\n\nA bedroom in Liyue Harbor at night, with a wide bed, a black-and-blue crane feather hairpin lying on the nightstand, a soft blanket on the bed, and the curtains half drawn. The curtains stir once, and the bed keeps a pale glow.\n\nA single candle on the table, and the pillow keeps a pale glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-087",
    "title": "뮤즈 한운 87 · 사무실 단체 세 명 이상 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, xianyun, genshin impact, completely nude, group sex, head back, biting own lip, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 28mm lens; the frame opens on her bare feet and closes at her shoulders, the counter beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies back on the Liyue Harbor hotel counter while three men surround her, hands all over her body, one moving inside her as the others kiss her breasts and neck. Her black hair with blue inner streaks slips over one shoulder as the room stays quiet around her.\n\nHer teeth sink into her lower lip, her head falls back, and her light blue eyes half close.\n\nA hotel room in Liyue Harbor after midnight, a long counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nA single candle on the table, and the sofa keeps a pale glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-088",
    "title": "뮤즈 한운 88 · 욕조 단체 세 명 이상 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, xianyun, genshin impact, completely nude, group sex, head back, parted lips, heavy breathing, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 24mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her waist, the water surface beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe sits in the warm bath between three men, clear water rippling around them, one behind her and two at her sides as they move against her. Her black hair with blue inner streaks floats on the clear water as steam rises around her shoulders.\n\nHer lips part on a ragged breath, her head falls back, and her light blue eyes half close.\n\nA bathhouse bathroom in Liyue Harbor at night, with a stone bathtub, clear water in the tub, a towel draped over the rim, and a mirror catching the lamplight. Steam hangs in the warm air, and the water keeps a soft glow. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nDim light from the corridor lamp, and the steam catches a soft glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-089",
    "title": "뮤즈 한운 89 · 소파 단체 세 명 이상 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, xianyun, genshin impact, completely nude, group sex, from side, parted lips, blank eyes, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 35mm lens; the frame opens on her calves and closes at her shoulders, the tall bookshelf by the window carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe rides on top of one man on the low sofa while two more men kneel on either side, one guiding her mouth and the other holding her hips. The tea set catches the lamplight, and her black hair with blue inner streaks falls over her shoulders.\n\nHer mouth opens in a silent moan, her head drops forward, and her light blue eyes drift out of focus.\n\nA tea house in Liyue Harbor late at night, a low sofa, a pale blue silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The lanterns burn low, and the tea set catches the light.\n\nPale light from the ceiling lamp, and the bookshelf keeps a dark glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-090",
    "title": "뮤즈 한운 90 · 바닥 단체 세 명 이상 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, 2boys, xianyun, genshin impact, completely nude, group sex, parted lips, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on a 85mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her hips, the counter beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nShe lies on the dark rug surrounded by three men, one between her legs thrusting into her while the others press close and kiss her shoulders. The tea set catches the lamplight, and her black hair with blue inner streaks falls over her shoulders.\n\nHer lips tremble open, her throat arches, and her light blue eyes squeeze shut.\n\nA lounge bar in Liyue Harbor late at night, a low white sofa, a dark silk throw over the armrest, and a tea set on the low table. The sofa keeps a pale glow, and the room stays quiet. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nWarm light from the pale blue lantern, and the low table keeps a soft sheen. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-091",
    "title": "뮤즈 한운 91 · 사무실 란제리 유혹 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, head tilt, smirk, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 85mm lens; the frame opens on top of her black hair with blue inner streaks and closes at a point just above her knees, the tea table beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nA black lace bra and matching black underwear under an open white shirt. She sits back on the corner of the Liyue Harbor hotel counter, her legs crossed, one finger tracing the edge of her bra as she looks down the lens. Her black hair with blue inner streaks slips over one shoulder as the room stays quiet around her.\n\nHer mouth holds a small smirk, her head tilts to one side, and her light blue eyes stay on the lens.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a dark silk throw over the armrest, and a tea set on the low table. The lanterns burn low, and the tea set catches the light. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nPale light from the ceiling lamp, and the sofa keeps a pale glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-092",
    "title": "뮤즈 한운 92 · 침대 란제리 유혹 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, from side, light smile, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 85mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her thighs, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nA pale blue silk camisole and black lace underwear. She lies on her side on the white bed, one hand resting on her hip, the camisole strap slipping off her shoulder. Her black hair with blue inner streaks fans out over the white sheets, and her breathing slows.\n\nHer mouth curves in a light smile, her head turns over one shoulder, and her light blue eyes meet the lens.\n\nA bedroom in Liyue Harbor at night, with a large bed and a nightstand, a blanket folded at the foot of the bed, white sheets, and a lamp on the nightstand. The nightstand lamp burns low, and the sheets stay white in the dark. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nA single candle on the table, and the bedspread keeps a soft glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-093",
    "title": "뮤즈 한운 93 · 소파 란제리 유혹 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, over shoulder, seductive smile, looking away, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on a 50mm lens; the frame opens on her calves and closes at her shoulders, the tea table beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nA black satin slip dress with thin straps. She reclines on the low sofa, one leg bent and raised, the hem of the dress riding up her thigh. Her black hair with blue inner streaks slips over one shoulder as the room stays quiet around her.\n\nHer lips curve in a seductive smile, her head turns over one shoulder, and her light blue eyes drift away and back.\n\nA hotel room in Liyue Harbor after midnight, a low sofa, a bookshelf by the window, and the pale blue lamp on the side table. The lanterns burn low, and the tea set catches the light.\n\nA single candle on the table, and the bookshelf keeps a dark glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-094",
    "title": "뮤즈 한운 94 · 욕실 란제리 유혹 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, from side, head tilt, smirk, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 85mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her thighs, the water surface beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nA black lace bra and a loose white towel around her waist. She stands in the bathroom doorway, steam curling around her, one hand holding the towel in place. Her black-and-blue crane feather hairpin catches the lamplight as steam rises from the water.\n\nHer mouth holds a small smirk, her head tilts to one side, and her light blue eyes meet the lens.\n\nA bathroom in Liyue Harbor at night, with a wide bathtub and tiled walls, clear water in the tub, a towel draped over the rim, and a mirror catching the lamplight. Steam hangs in the warm air, and the water keeps a soft glow. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nPale light from the ceiling lamp, and the steam catches a soft glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-095",
    "title": "뮤즈 한운 95 · 호텔 란제리 유혹 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, head tilt, biting own lip, looking away, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on a 35mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her shoulders, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nA pale blue silk robe open over black lace underwear. She stands beside the hotel bed, the robe slipping from one shoulder, her black hair with blue inner streaks falling forward over her chest. Her black hair with blue inner streaks spills over the pillow as the sheets twist around her.\n\nHer teeth catch her lower lip, her head tilts to one side, and her light blue eyes drift away and back.\n\nA bedroom in Liyue Harbor at night, with a wide bed, a pillow at the head of the bed, a folded robe on the chair, and the curtains half drawn. The nightstand lamp burns low, and the sheets stay white in the dark. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nDim light from the corridor lamp, and the pillow keeps a pale glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-096",
    "title": "뮤즈 한운 96 · 창가 란제리 유혹 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, from side, biting own lip, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 85mm lens; the frame opens on her bare feet and closes at her chest, the counter beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nA white shirt with only the middle buttons fastened and black underwear. She sits on the window seat, her knees drawn up, the shirt falling open at the collar. Her black-and-blue crane feather hairpin catches the lamplight, and her black hair with blue inner streaks keeps a soft edge.\n\nHer teeth catch her lower lip, her chin lifts a little, and her light blue eyes look up through her lashes.\n\nXianyun's Liyue Harbor apartment at night, a low white sofa, a dark silk throw over the armrest, and a tea set on the low table. The sofa keeps a pale glow, and the room stays quiet. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nA single candle on the table, and the bookshelf keeps a dark glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-097",
    "title": "뮤즈 한운 97 · 카운터 란제리 유혹 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, seductive smile, desk lamp, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 24mm lens; the frame opens on her calves and closes at her shoulders, the stacked papers on the desk carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nA black pencil skirt and a black lace bra under an open leather jacket. She leans back against the Liyue Harbor hotel desk, her hands braced behind her, her chest pushed forward. Her black-and-blue crane feather hairpin catches the lamplight, and the papers shift under her hands.\n\nHer lips curve in a seductive smile, her chin rests low, and her light blue eyes look up through her lashes.\n\nAn office in Liyue Harbor after midnight, with a tall window over the night city, a desk with scattered reports, the pale blue lamp, and a tall window over the night city. The window shows the night city, and the papers stay where they fell.\n\nWarm light from the pale blue lantern, and the desk surface keeps a pale sheen. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-098",
    "title": "뮤즈 한운 98 · 발코니 란제리 유혹 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, from side, nervous smile, looking away, balcony, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 35mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her ankles, the glowing route sign on the wall carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nA thin black nightdress with lace trim. She leans on the balcony railing at night, the nightdress clinging to her figure, her black hair with blue inner streaks blowing in the wind. Her black hair with blue inner streaks lifts in the breeze, and the railing keeps a pale edge.\n\nHer mouth curves in a nervous smile, her chin lifts a little, and her light blue eyes drift away and back.\n\nA balcony in Liyue Harbor late at night, with potted plants by the wall, a stone railing, a small lantern on the wall, and the night sky above the city. The starfield spreads above, and the railing keeps a pale edge. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nWarm light from the pale blue lantern, and the city lights shimmer below. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-099",
    "title": "뮤즈 한운 99 · 욕조 란제리 유혹 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, smirk, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 28mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her knees, the water surface beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nA black lace bra and a white towel draped over her shoulders. She sits on the edge of the warm bath, one foot in the water, droplets running down her legs. Her black hair with blue inner streaks floats on the clear water as steam rises around her shoulders.\n\nHer mouth holds a small smirk, her chin lifts a little, and her light blue eyes meet the lens.\n\nA bathroom in Liyue Harbor at night, with a deep bathtub, a white towel draped over the rim, soap on the tiled ledge, and a bath mat on the floor. Steam hangs in the warm air, and the water keeps a soft glow. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nSoft light from the pale blue paper lantern, and the water surface keeps a soft glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-100",
    "title": "뮤즈 한운 100 · 거울 란제리 유혹 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, smirk, looking away, looking at mirror, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 28mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her waist, the dressing table beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nA pale blue silk camisole and black stockings. She stands before the tall mirror, one hand lifting her black hair with blue inner streaks, the camisole strap hanging loose on her arm. Her black-and-blue crane feather hairpin catches the lamplight as she turns before the mirror.\n\nHer mouth holds a small smirk, her chin lifts a little, and her light blue eyes drift away and back.\n\nA quiet room in Liyue Harbor at night, with a tall mirror and half-drawn curtains, a brush and a small box on the table, a rug underfoot, and one pale blue lantern in the corner. The rug muffles every step, and the mirror holds the lamplight.\n\nPale light from the ceiling lamp, and the mirror keeps a soft glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T001",
    "title": "뮤즈 한운 T01 · 욕조 뒷모습·어깨 너머 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, biting own lip, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 50mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her waist, the bathtub rim beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nFrom behind, her hair falling down her back, she is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her black hair with blue inner streaks falling down her back.\n\nHer teeth catch her lower lip, her chin rests low, and her light blue eyes meet the lens.\n\nA bathroom in Liyue Harbor at night, with a wide bathtub and tiled walls, clear water in the tub, a towel draped over the rim, and a mirror catching the lamplight. The tiles catch the lamplight, and the water stays clear and still. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nCool light from the night sky through the window, and the water surface keeps a soft glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T002",
    "title": "뮤즈 한운 T02 · 욕조 뒷모습·로우앵글 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, over shoulder, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 50mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her ankles, the bathtub rim beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nAt eye level, her gaze meeting the lens, she is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her black hair with blue inner streaks falling down her back.\n\nHer lips part in a slow teasing glance, her head turns over one shoulder, and her light blue eyes look up through her lashes.\n\nThe bathroom of Xianyun's Liyue Harbor apartment at night, with a deep bathtub, clear water in the tub, a towel draped over the rim, and a mirror catching the lamplight. The tiles catch the lamplight, and the water stays clear and still. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nPale light from the ceiling lamp, and the wet tiles keep a pale sheen. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T003",
    "title": "뮤즈 한운 T03 · 욕조 뒷모습·클로즈업 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 85mm lens; the frame opens on her bare feet and closes at her chest, the bathtub rim beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nIn a close crop on her upper body and face, she is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her black hair with blue inner streaks falling down her back.\n\nHer lips part in a slow teasing glance, her chin rests low, and her light blue eyes meet the lens.\n\nA bathroom in Liyue Harbor at night, with a wide bathtub and tiled walls, clear water in the tub, a towel draped over the rim, and a mirror catching the lamplight. The mirror catches the lamplight, and the room smells faintly of soap. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nSoft light from the pale blue lamp on the wall, and the wet tiles keep a pale sheen. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T004",
    "title": "뮤즈 한운 T04 · 욕조 뒷모습·삼사분면 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, seductive smile, looking away, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 50mm lens; the frame opens on her bare feet and closes at her chest, the water surface beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nOver one shoulder, her head turned back toward the camera, she is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her black hair with blue inner streaks falling down her back.\n\nHer lips curve in a seductive smile, her chin lifts a little, and her light blue eyes drift away and back.\n\nA bathroom in Liyue Harbor at night, with a deep bathtub, a white towel on the rim, a small mirror on the wall, and soap on the ledge. Steam hangs in the warm air, and the water keeps a soft glow. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nDim light from the corridor lamp, and the steam catches a soft glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T005",
    "title": "뮤즈 한운 T05 · 욕조 뒷모습·거울 앞 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, over shoulder, biting own lip, bathtub, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 24mm lens; the frame opens on her calves and closes at her shoulders, the water surface beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nFrom a low angle below, the camera looking up at her, she is seen from behind in the warm bath, clear water around her bare shoulders, a white towel draped over the rim beside her, her black hair with blue inner streaks falling down her back.\n\nHer teeth catch her lower lip, her head turns over one shoulder, and her light blue eyes meet the lens.\n\nA bathroom in Liyue Harbor at night, with a deep bathtub, a folded towel on the rim, steam rising from the water, and a bath mat on the floor. The tiles catch the lamplight, and the water stays clear and still. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nWarm light from the pale blue lantern, and the wet tiles keep a pale sheen. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T006",
    "title": "뮤즈 한운 T06 · 라텍스 뒷모습·어깨 너머 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 35mm lens; the frame opens on her bare feet and closes at her chest, the counter beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nAt eye level, her gaze meeting the lens, she is seen from behind in a glossy black latex suit, the tight material catching the light, her black hair with blue inner streaks over one shoulder, one hand resting on her hip.\n\nHer lips part in a slow teasing glance, her chin rests low, and her light blue eyes look up through her lashes.\n\nA lounge bar in Liyue Harbor late at night, a long counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp. The sofa keeps a pale glow, and the room stays quiet.\n\nLow lamplight from the pale blue lamp, and the sofa keeps a pale glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T007",
    "title": "뮤즈 한운 T07 · 라텍스 뒷모습·로우앵글 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, biting own lip, looking away, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 85mm lens; the frame opens on her bare feet and closes at her chest, the tall bookshelf by the window carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nFrom behind, her hair falling down her back, she is seen from behind in a glossy black latex suit, the tight material catching the light, her black hair with blue inner streaks over one shoulder, one hand resting on her hip.\n\nHer teeth catch her lower lip, her chin rests low, and her light blue eyes drift away and back.\n\nA tea house in Liyue Harbor late at night, a low white sofa, a dark silk throw over the armrest, and a tea set on the low table. The bookshelf stands dark, and the lamp keeps a soft pool of light. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nCool light from the night sky through the window, and the low table keeps a soft sheen. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T008",
    "title": "뮤즈 한운 T08 · 라텍스 뒷모습·클로즈업 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, head tilt, seductive smile, looking away, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nStraight on, frontal close shot on a 35mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her thighs, the tea table beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nIn a three-quarter angle, her body turned halfway toward the camera, she is seen from behind in a glossy black latex suit, the tight material catching the light, her black hair with blue inner streaks over one shoulder, one hand resting on her hip.\n\nHer lips curve in a seductive smile, her head tilts to one side, and her light blue eyes drift away and back.\n\nXianyun's Liyue Harbor apartment at night, a low sofa, a bookshelf by the window, and the pale blue lamp on the side table. The sofa keeps a pale glow, and the room stays quiet.\n\nPale light from the ceiling lamp, and the bookshelf keeps a dark glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T009",
    "title": "뮤즈 한운 T09 · 라텍스 뒷모습·삼사분면 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, from side, looking away, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 28mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her thighs, the counter beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nIn a close crop on her upper body and face, she is seen from behind in a glossy black latex suit, the tight material catching the light, her black hair with blue inner streaks over one shoulder, one hand resting on her hip.\n\nHer lips part in a slow teasing glance, her head turns over one shoulder, and her light blue eyes drift away and back.\n\nA tea house in Liyue Harbor late at night, a low white sofa, a dark silk throw over the armrest, and a tea set on the low table. The lanterns burn low, and the tea set catches the light. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nCool light from the night sky through the window, and the low table keeps a soft sheen. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T010",
    "title": "뮤즈 한운 T10 · 라텍스 뒷모습·거울 앞 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, looking away, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 50mm lens; the frame opens on her bare feet and closes at her chest, the tall bookshelf by the window carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nOver one shoulder, her head turned back toward the camera, she is seen from behind in a glossy black latex suit, the tight material catching the light, her black hair with blue inner streaks over one shoulder, one hand resting on her hip.\n\nHer lips part in a slow teasing glance, her chin rests low, and her light blue eyes drift away and back.\n\nA lounge bar in Liyue Harbor late at night, a low sofa, a pale blue silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The lanterns burn low, and the tea set catches the light.\n\nA single candle on the table, and the low table keeps a soft sheen. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T011",
    "title": "뮤즈 한운 T11 · 경기 수영복·어깨 너머 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, head tilt, biting own lip, water, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 28mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her ankles, the bench with a folded towel carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nIn a close crop on her upper body and face, over one shoulder, her head turned back toward the camera, She stands in a dark competition swimsuit with pale blue side panels, one arm raised, water droplets running down her arm and shoulder. Her black-and-blue crane feather hairpin catches the lamplight, and the pool keeps a soft glow.\n\nHer teeth catch her lower lip, her head tilts to one side, and her light blue eyes stay on the lens.\n\nAn indoor pool in Liyue Harbor at night, the pool water catching the lamplight, a bench with a towel, and a ladder into the pool. The water stays still, and the lamp keeps a pale line on the surface. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nDim light from the corridor lamp, and the pool surface keeps a still glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T012",
    "title": "뮤즈 한운 T12 · 경기 수영복·로우앵글 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, seductive smile, water, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 35mm lens; the frame opens on her calves and closes at her shoulders, the tiled pool edge beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nOver one shoulder, her head turned back toward the camera, she is seen from a low angle below, the camera looking up at her, She stands in a dark competition swimsuit with pale blue side panels, one arm raised, water droplets running down her arm and shoulder. Her black hair with blue inner streaks falls loose, and the tiled edge keeps a pale line.\n\nHer lips curve in a seductive smile, her chin lifts a little, and her light blue eyes meet the lens.\n\nAn indoor pool in Liyue Harbor at night, with a single lamp over the lanes, the water catching the lamplight, tiled walls, and a bench with a towel. The water stays still, and the lamp keeps a pale line on the surface. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nCool light from the night sky through the window, and the pool surface keeps a still glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T013",
    "title": "뮤즈 한운 T13 · 경기 수영복·클로즈업 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, nervous smile, water, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her hips, the still water beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nOver one shoulder, her head turned back toward the camera, she is framed in a close crop on her upper body and face, She stands in a dark competition swimsuit with pale blue side panels, one arm raised, water droplets running down her arm and shoulder. Her black hair with blue inner streaks hangs damp over her shoulders, and the water stays still.\n\nHer mouth curves in a nervous smile, her chin rests low, and her light blue eyes look up through her lashes.\n\nAn indoor pool in Liyue Harbor at night, still water, a tiled floor, and a folded towel on the bench. The hall stays quiet, and the water catches the lamplight. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nCool light from the night sky through the window, and the water keeps a soft glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T014",
    "title": "뮤즈 한운 T14 · 경기 수영복·삼사분면 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, from side, seductive smile, water, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 50mm lens; the frame opens on her bare feet and closes at her shoulders, the tiled pool edge beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nAt eye level, her gaze meeting the lens, she stands in a three-quarter angle, her body turned halfway toward the camera, She stands in a dark competition swimsuit with pale blue side panels, one arm raised, water droplets running down her arm and shoulder. Her black-and-blue crane feather hairpin catches the lamplight, and the pool keeps a soft glow.\n\nHer lips curve in a seductive smile, her chin rests low, and her light blue eyes stay on the lens.\n\nAn indoor pool in Liyue Harbor late at night, with tiled edges, the water catching the lamplight, tiled walls, and a bench with a towel. The hall stays quiet, and the water catches the lamplight. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nA single candle on the table, and the pool surface keeps a still glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T015",
    "title": "뮤즈 한운 T15 · 경기 수영복·거울 앞 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, over shoulder, smirk, looking away, looking at mirror, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her hips, the tall mirror behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nAt eye level, her gaze meeting the lens, she stands before the tall mirror, her reflection caught in the glass, She stands in a dark competition swimsuit with pale blue side panels, one arm raised, water droplets running down her arm and shoulder. Her black hair with blue inner streaks frames her face in the glass, and her light blue eyes stay on her own reflection.\n\nHer mouth holds a small smirk, her head turns over one shoulder, and her light blue eyes drift away and back.\n\nA dressing room in Liyue Harbor at night, with a tall mirror, a brush and a small box on the table, a rug underfoot, and one pale blue lantern in the corner. Her reflection waits in the glass, and the lamp keeps a soft glow.\n\nWarm light from the pale blue lantern, and the mirror keeps a soft glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T016",
    "title": "뮤즈 한운 T16 · 옷 갈아입기 뒷모습·어깨 너머 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, seductive smile, looking away, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 28mm lens; the frame opens on top of her black hair with blue inner streaks and closes at a point just above her knees, the low sofa beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nOver one shoulder, her head turned back toward the camera, she is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist. The tea set catches the lamplight, and her black hair with blue inner streaks falls over her shoulders.\n\nHer lips curve in a seductive smile, her chin rests low, and her light blue eyes drift away and back.\n\nA tea house in Liyue Harbor late at night, a low sofa, a bookshelf by the window, and the pale blue lamp on the side table. The lanterns burn low, and the tea set catches the light.\n\nWarm light from the pale blue lantern, and the sofa keeps a pale glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T017",
    "title": "뮤즈 한운 T17 · 옷 갈아입기 뒷모습·로우앵글 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, light smile, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 50mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her ankles, the counter beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nIn a close crop on her upper body and face, she is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist. Her black-and-blue crane feather hairpin catches the lamplight, and her black hair with blue inner streaks keeps a soft edge.\n\nHer mouth curves in a light smile, her chin lifts a little, and her light blue eyes stay on the lens.\n\nA tea house in Liyue Harbor late at night, a long counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp. The lanterns burn low, and the tea set catches the light.\n\nLow lamplight from the pale blue lamp, and the bookshelf keeps a dark glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T018",
    "title": "뮤즈 한운 T18 · 옷 갈아입기 뒷모습·클로즈업 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, head tilt, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 50mm lens; the frame opens on her bare feet and closes at her shoulders, the counter beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nFrom a low angle below, the camera looking up at her, she is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist. Her black hair with blue inner streaks falls loose over her shoulders, and the lamplight catches her black-and-blue crane feather hairpin.\n\nHer lips part in a slow teasing glance, her head tilts to one side, and her light blue eyes meet the lens.\n\nA lounge bar in Liyue Harbor late at night, a low white sofa, a dark silk throw over the armrest, and a tea set on the low table. The lanterns burn low, and the tea set catches the light. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nLow lamplight from the pale blue lamp, and the bookshelf keeps a dark glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T019",
    "title": "뮤즈 한운 T19 · 옷 갈아입기 뒷모습·삼사분면 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, over shoulder, smirk, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 28mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her thighs, the counter beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nIn a three-quarter angle, her body turned halfway toward the camera, she is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist. Her black-and-blue crane feather hairpin catches the lamplight, and her black hair with blue inner streaks keeps a soft edge.\n\nHer mouth holds a small smirk, her head turns over one shoulder, and her light blue eyes look up through her lashes.\n\nXianyun's Liyue Harbor apartment at night, a low sofa, a bookshelf by the window, and the pale blue lamp on the side table. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nSoft light from the pale blue lamp on the wall, and the sofa keeps a pale glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T020",
    "title": "뮤즈 한운 T20 · 옷 갈아입기 뒷모습·거울 앞 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, head tilt, nervous smile, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on her calves and closes at her shoulders, the tea table beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nAt eye level, her gaze meeting the lens, she is seen from behind in front of the open wardrobe, a black lace bra held in one hand, her bare back to the camera, a black skirt at her waist. Her black hair with blue inner streaks falls loose over her shoulders, and the lamplight catches her black-and-blue crane feather hairpin.\n\nHer mouth curves in a nervous smile, her head tilts to one side, and her light blue eyes meet the lens.\n\nA tea house in Liyue Harbor late at night, a long counter, hanging pale blue lanterns, rows of small cups, and a narrow table lit by one lamp. The sofa keeps a pale glow, and the room stays quiet.\n\nSoft light from the pale blue paper lantern, and the bookshelf keeps a dark glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T021",
    "title": "뮤즈 한운 T21 · 자전거 뒷모습·어깨 너머 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, from side, seductive smile, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 35mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her waist, the quiet street wall behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nIn a three-quarter angle, her body turned halfway toward the camera, she is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her black hair with blue inner streaks tucked under a small cap.\n\nHer lips curve in a seductive smile, her chin rests low, and her light blue eyes meet the lens.\n\nA quiet street in Liyue Harbor at night, stone paving, a bicycle against the wall, and a paper lantern in a window. The street stays empty, and the lantern keeps its small glow. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nCool light from the night sky through the window, and the cobblestones keep a pale sheen. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T022",
    "title": "뮤즈 한운 T22 · 자전거 뒷모습·로우앵글 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, head tilt, light smile, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on a 28mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her thighs, the quiet street wall behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nFrom a low angle below, the camera looking up at her, she is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her black hair with blue inner streaks tucked under a small cap.\n\nHer mouth curves in a light smile, her head tilts to one side, and her light blue eyes look up through her lashes.\n\nA narrow street in Liyue Harbor at night, with stone paving and dark windows, stone paving, a bicycle against the wall, and a paper lantern in a window. The street stays empty, and the lantern keeps its small glow. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nLow lamplight from the pale blue lamp, and the cobblestones keep a pale sheen. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T023",
    "title": "뮤즈 한운 T23 · 자전거 뒷모습·클로즈업 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, from side, nervous smile, looking away, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom one side, three-quarter angle at eye level on a 28mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her waist, the bicycle beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nOver one shoulder, her head turned back toward the camera, she is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her black hair with blue inner streaks tucked under a small cap.\n\nHer mouth curves in a nervous smile, her chin rests low, and her light blue eyes drift away and back.\n\nA quiet street in Liyue Harbor at night, cobblestones underfoot, a bicycle by the wall, and a lantern glowing above a doorway. The cobblestones keep a pale sheen, and the street stays silent. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nSoft light from the pale blue paper lantern, and the cobblestones keep a pale sheen. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T024",
    "title": "뮤즈 한운 T24 · 자전거 뒷모습·삼사분면 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, over shoulder, biting own lip, looking away, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 24mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her knees, the quiet street wall behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nFrom one side, her profile caught against the light, she is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her black hair with blue inner streaks tucked under a small cap.\n\nHer teeth catch her lower lip, her head turns over one shoulder, and her light blue eyes drift away and back.\n\nA street in Liyue Harbor at night, lit by one lantern, a quiet road, a bicycle leaning on a railing, and shop signs dark overhead. The cobblestones keep a pale sheen, and the street stays silent. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nDim light from the corridor lamp, and the cobblestones keep a pale sheen. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T025",
    "title": "뮤즈 한운 T25 · 자전거 뒷모습·거울 앞 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, nervous smile, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 85mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her hips, the quiet street wall behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nFrom behind, her hair falling down her back, she is seen from behind on a red bicycle, a white and black sports shirt and dark cycling shorts, her black hair with blue inner streaks tucked under a small cap.\n\nHer mouth curves in a nervous smile, her chin lifts a little, and her light blue eyes stay on the lens.\n\nA quiet street in Liyue Harbor late at night, with shuttered shops, stone paving, a bicycle against the wall, and a paper lantern in a window. The street stays empty, and the lantern keeps its small glow. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nLow lamplight from the pale blue lamp, and the cobblestones keep a pale sheen. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T026",
    "title": "뮤즈 한운 T26 · 얼굴 클로즈업·어깨 너머 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, seductive smile, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 85mm lens; the frame opens on her bare feet and closes at her chest, the counter beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nFrom a low angle below, the camera looking up at her, over one shoulder, her head turned back toward the camera, A close crop on her face, light blue eyes behind red-rimmed glasses looking up, a large dark can held close in the foreground, her cheeks flushed. The tea set catches the lamplight, and her black hair with blue inner streaks falls over her shoulders.\n\nHer lips curve in a seductive smile, her chin lifts a little, and her light blue eyes look up through her lashes.\n\nA tea house in Liyue Harbor late at night, a low white sofa, a dark silk throw over the armrest, and a tea set on the low table. The sofa keeps a pale glow, and the room stays quiet. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nPale light from the ceiling lamp, and the low table keeps a soft sheen. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T027",
    "title": "뮤즈 한운 T27 · 얼굴 클로즈업·로우앵글 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, head tilt, seductive smile, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on a 28mm lens; the frame opens on her bare feet and closes at her chest, the counter beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nAt eye level, her gaze meeting the lens, she is seen from a low angle below, the camera looking up at her, A close crop on her face, light blue eyes behind red-rimmed glasses looking up, a large dark can held close in the foreground, her cheeks flushed. Her black hair with blue inner streaks falls loose over her shoulders, and the lamplight catches her black-and-blue crane feather hairpin.\n\nHer lips curve in a seductive smile, her head tilts to one side, and her light blue eyes stay on the lens.\n\nXianyun's Liyue Harbor apartment at night, a low sofa, a pale blue silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The bookshelf stands dark, and the lamp keeps a soft pool of light.\n\nSoft light from the pale blue paper lantern, and the low table keeps a soft sheen. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T028",
    "title": "뮤즈 한운 T28 · 얼굴 클로즈업·클로즈업 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 85mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her ankles, the tea table beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nIn a close crop on her upper body and face, she is framed in a close crop on her upper body and face, A close crop on her face, light blue eyes behind red-rimmed glasses looking up, a large dark can held close in the foreground, her cheeks flushed. Her black hair with blue inner streaks falls loose over her shoulders, and the lamplight catches her black-and-blue crane feather hairpin.\n\nHer lips part in a slow teasing glance, her chin lifts a little, and her light blue eyes stay on the lens.\n\nA tea house in Liyue Harbor late at night, a low sofa, a bookshelf by the window, and the pale blue lamp on the side table. The sofa keeps a pale glow, and the room stays quiet.\n\nSoft light from the pale blue lamp on the wall, and the low table keeps a soft sheen. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T029",
    "title": "뮤즈 한운 T29 · 얼굴 클로즈업·삼사분면 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, over shoulder, head tilt, smirk, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 50mm lens; the frame opens on her bare feet and closes at her chest, the tea table beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nOver one shoulder, her head turned back toward the camera, she stands in a three-quarter angle, her body turned halfway toward the camera, A close crop on her face, light blue eyes behind red-rimmed glasses looking up, a large dark can held close in the foreground, her cheeks flushed. Her black hair with blue inner streaks slips over one shoulder as the room stays quiet around her.\n\nHer mouth holds a small smirk, her head tilts to one side, and her light blue eyes look up through her lashes.\n\nXianyun's Liyue Harbor apartment at night, a low sofa, a pale blue silk throw over the armrest, a tea set on the low table, and a tall bookshelf by the window. The lanterns burn low, and the tea set catches the light.\n\nSoft light from the pale blue paper lantern, and the sofa keeps a pale glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T030",
    "title": "뮤즈 한운 T30 · 얼굴 클로즈업·거울 앞 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, smirk, looking at mirror, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 50mm lens; the frame opens on her calves and closes at her shoulders, the reflection in the tall mirror carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nIn a close crop on her upper body and face, she stands before the tall mirror, her reflection caught in the glass, A close crop on her face, light blue eyes behind red-rimmed glasses looking up, a large dark can held close in the foreground, her cheeks flushed. Her black-and-blue crane feather hairpin catches the lamplight as she turns before the mirror.\n\nHer mouth holds a small smirk, her chin lifts a little, and her light blue eyes stay on the lens.\n\nA quiet room in Liyue Harbor at night, with a tall mirror and half-drawn curtains, a small table with the pale blue lamp, a soft rug underfoot, and a chair by the wall. The mirror catches the lamplight, and the room stays quiet.\n\nSoft light from the pale blue paper lantern, and the rug keeps a soft glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T031",
    "title": "뮤즈 한운 T31 · 서핑보드 가리기·어깨 너머 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, from side, head tilt, biting own lip, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 35mm lens; the frame opens on her bare feet and closes at her chest, the beach lounger beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nFrom a low angle below, the camera looking up at her, over one shoulder, her head turned back toward the camera, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board. Her black-and-blue crane feather hairpin catches the lantern light, and the sea stays dark beyond the shore.\n\nHer teeth catch her lower lip, her head tilts to one side, and her light blue eyes meet the lens.\n\nA beach in Liyue Harbor at night, with a single lantern on the sand, a surfboard stuck in the sand, gentle waves, and the night sky above. The waves keep a slow rhythm, and the sand stays pale in the dark. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nDim light from the corridor lamp, and the sea keeps a dark sheen. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T032",
    "title": "뮤즈 한운 T32 · 서핑보드 가리기·로우앵글 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, head tilt, nervous smile, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 85mm lens; the frame opens on her calves and closes at her shoulders, the beach lounger beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nFrom behind, her hair falling down her back, she is seen from a low angle below, the camera looking up at her, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board. Her black-and-blue crane feather hairpin catches the lantern light, and the sea stays dark beyond the shore.\n\nHer mouth curves in a nervous smile, her head tilts to one side, and her light blue eyes stay on the lens.\n\nA quiet beach in Liyue Harbor at night, with wet sand at the waterline, sand underfoot, gentle waves, and a lantern glowing on the shore. The sea breathes against the shore, and the lantern keeps its small glow. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nWarm light from the pale blue lantern, and the lantern light keeps a soft pool on the sand. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T033",
    "title": "뮤즈 한운 T33 · 서핑보드 가리기·클로즈업 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, over shoulder, smirk, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 28mm lens; the frame opens on top of her black hair with blue inner streaks and closes at a point just above her knees, the dark sea behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nFrom one side, her profile caught against the light, she is framed in a close crop on her upper body and face, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board. Her black hair with blue inner streaks moves in the sea air, and the sand stays pale underfoot.\n\nHer mouth holds a small smirk, her head turns over one shoulder, and her light blue eyes stay on the lens.\n\nA beach in Liyue Harbor at night, with a single lantern on the sand, pale sand, a beach lounger by the shore, and the dark sea beyond. The waves keep a slow rhythm, and the sand stays pale in the dark. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nLow lamplight from the pale blue lamp, and the sand keeps a pale glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T034",
    "title": "뮤즈 한운 T34 · 서핑보드 가리기·삼사분면 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, head tilt, nervous smile, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 24mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her hips, the beach lounger beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nOver one shoulder, her head turned back toward the camera, she stands in a three-quarter angle, her body turned halfway toward the camera, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board. Her black hair with blue inner streaks moves in the sea air, and the sand stays pale underfoot.\n\nHer mouth curves in a nervous smile, her head tilts to one side, and her light blue eyes look up through her lashes.\n\nA beach in Liyue Harbor late at night, with the sea dark beyond the shore, pale sand, a beach lounger by the shore, and the dark sea beyond. The night sky spreads above, and the beach stays empty and quiet. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nLow lamplight from the pale blue lamp, and the sand keeps a pale glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T035",
    "title": "뮤즈 한운 T35 · 서핑보드 가리기·거울 앞 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, from side, nervous smile, looking at mirror, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 35mm lens; the frame opens on her bare feet and closes at her chest, the reflection in the tall mirror carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nFrom a low angle below, the camera looking up at her, she stands before the tall mirror, her reflection caught in the glass, She stands on the beach holding a tall surfboard upright in front of her body, her bare shoulders and legs visible at the edges of the board. The mirror doubles her black hair with blue inner streaks, and the lamplight catches her black-and-blue crane feather hairpin.\n\nHer mouth curves in a nervous smile, her head turns over one shoulder, and her light blue eyes stay on the lens.\n\nA dressing room in Liyue Harbor at night, with a tall mirror, a small table with the pale blue lamp, a soft rug underfoot, and a chair by the wall. The rug muffles every step, and the mirror holds the lamplight.\n\nA single candle on the table, and the table surface keeps a pale sheen. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T036",
    "title": "뮤즈 한운 T36 · 라운저 비키니·어깨 너머 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, light smile, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below at a steep low angle on a 28mm lens; the frame opens on her bare feet and closes at her shoulders, the surfboard stuck in the sand carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nIn a three-quarter angle, her body turned halfway toward the camera, over one shoulder, her head turned back toward the camera, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with a pale blue flower shading her face, her legs stretched out and crossed at the ankles. Her black hair with blue inner streaks falls loose over her shoulders, and the sand keeps a soft glow.\n\nHer mouth curves in a light smile, her chin rests low, and her light blue eyes meet the lens.\n\nA beach in Liyue Harbor at night, with a single lantern on the sand, a surfboard stuck in the sand, gentle waves, and the night sky above. The night sky spreads above, and the beach stays empty and quiet. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nDim light from the corridor lamp, and the lantern light keeps a soft pool on the sand. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T037",
    "title": "뮤즈 한운 T37 · 라운저 비키니·로우앵글 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, smirk, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 28mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her shoulders, the beach lounger beside her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nFrom a low angle below, the camera looking up at her, she is seen from a low angle below, the camera looking up at her, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with a pale blue flower shading her face, her legs stretched out and crossed at the ankles. Her black hair with blue inner streaks moves in the sea air, and the sand stays pale underfoot.\n\nHer mouth holds a small smirk, her chin rests low, and her light blue eyes stay on the lens.\n\nA beach in Liyue Harbor at night, pale sand underfoot, gentle waves, and a single lantern glowing on the sand. The sea breathes against the shore, and the lantern keeps its small glow. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nA single candle on the table, and the sea keeps a dark sheen. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T038",
    "title": "뮤즈 한운 T38 · 라운저 비키니·클로즈업 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, biting own lip, looking away, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on her bare feet and closes at her chest, the pale sand beneath her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nAt eye level, her gaze meeting the lens, she is framed in a close crop on her upper body and face, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with a pale blue flower shading her face, her legs stretched out and crossed at the ankles. The waves keep their rhythm, and her black hair with blue inner streaks lifts in the night breeze.\n\nHer teeth catch her lower lip, her chin lifts a little, and her light blue eyes drift away and back.\n\nA beach in Liyue Harbor at night, pale sand underfoot, gentle waves, and a single lantern glowing on the sand. The waves keep a slow rhythm, and the sand stays pale in the dark. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nWarm light from the pale blue lantern, and the sand keeps a pale glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T039",
    "title": "뮤즈 한운 T39 · 라운저 비키니·삼사분면 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, over shoulder, biting own lip, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind, rear three-quarter angle at eye level on a 50mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her knees, the surfboard stuck in the sand carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nOver one shoulder, her head turned back toward the camera, she stands in a three-quarter angle, her body turned halfway toward the camera, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with a pale blue flower shading her face, her legs stretched out and crossed at the ankles. Her black hair with blue inner streaks moves in the sea air, and the sand stays pale underfoot.\n\nHer teeth catch her lower lip, her head turns over one shoulder, and her light blue eyes look up through her lashes.\n\nA beach in Liyue Harbor at night, with a single lantern on the sand, sand underfoot, gentle waves, and a lantern glowing on the shore. The night sky spreads above, and the beach stays empty and quiet. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nA single candle on the table, and the sand keeps a pale glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T040",
    "title": "뮤즈 한운 T40 · 라운저 비키니·거울 앞 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, light smile, looking at mirror, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 28mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her thighs, the reflection in the tall mirror carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nFrom a low angle below, the camera looking up at her, she stands before the tall mirror, her reflection caught in the glass, She reclines on a beach lounger in a black bikini top, a wide-brimmed hat with a pale blue flower shading her face, her legs stretched out and crossed at the ankles. Her black-and-blue crane feather hairpin catches the lamplight as she turns before the mirror.\n\nHer mouth curves in a light smile, her chin lifts a little, and her light blue eyes look up through her lashes.\n\nA dressing room in Liyue Harbor at night, with a tall mirror and a small table, a chair before the mirror, the pale blue lamp on the table, and a soft rug on the floor. Her reflection waits in the glass, and the lamp keeps a soft glow.\n\nCool light from the night sky through the window, and the table surface keeps a pale sheen. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T041",
    "title": "뮤즈 한운 T41 · 책으로 가리기·어깨 너머 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, nervous smile, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 35mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her hips, the white sheets beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nFrom a low angle below, the camera looking up at her, over one shoulder, her head turned back toward the camera, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it. Her black hair with blue inner streaks fans out over the white sheets, and her breathing slows.\n\nHer mouth curves in a nervous smile, her chin rests low, and her light blue eyes stay on the lens.\n\nA bedroom in Liyue Harbor at night, with a large bed and a nightstand, a blanket folded at the foot of the bed, white sheets, and a lamp on the nightstand. The curtains stir once, and the bed keeps a pale glow. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nSoft light from the pale blue lamp on the wall, and the bedspread keeps a soft glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T042",
    "title": "뮤즈 한운 T42 · 책으로 가리기·로우앵글 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, looking away, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above, high-angle shot on a 50mm lens; the frame opens on her bare feet and closes at her chest, the white sheets beneath her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nIn a close crop on her upper body and face, she is seen from a low angle below, the camera looking up at her, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it. Her black hair with blue inner streaks spreads across the pillow, and the sheets keep a soft glow.\n\nHer lips part in a slow teasing glance, her chin lifts a little, and her light blue eyes drift away and back.\n\nA bedroom in Liyue Harbor at night, with a wide bed, a black-and-blue crane feather hairpin lying on the nightstand, a soft blanket on the bed, and the curtains half drawn. The nightstand lamp burns low, and the sheets stay white in the dark.\n\nWarm light from the pale blue lantern, and the white sheets keep a soft glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T043",
    "title": "뮤즈 한운 T43 · 책으로 가리기·클로즈업 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, head tilt, seductive smile, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 50mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her thighs, the bedpost behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nIn a close crop on her upper body and face, she is framed in a close crop on her upper body and face, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it. Her black-and-blue crane feather hairpin catches the lamplight on the nightstand beside the bed.\n\nHer lips curve in a seductive smile, her head tilts to one side, and her light blue eyes look up through her lashes.\n\nA bedroom in Liyue Harbor at night, with a large bed and a nightstand, a black-and-blue crane feather hairpin lying on the nightstand, a soft blanket on the bed, and the curtains half drawn. The curtains stir once, and the bed keeps a pale glow.\n\nCool light from the night sky through the window, and the white sheets keep a soft glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T044",
    "title": "뮤즈 한운 T44 · 책으로 가리기·삼사분면 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, over shoulder, nervous smile, bed sheet, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom below, dramatic low-angle shot on a 50mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her ankles, the bedpost behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nIn a close crop on her upper body and face, she stands in a three-quarter angle, her body turned halfway toward the camera, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it. Her black hair with blue inner streaks spills over the pillow as the sheets twist around her.\n\nHer mouth curves in a nervous smile, her head turns over one shoulder, and her light blue eyes meet the lens.\n\nThe bedroom of Xianyun's Liyue Harbor apartment at night, with a wide bed and a nightstand, a pillow at the head of the bed, a folded robe on the chair, and the curtains half drawn. The nightstand lamp burns low, and the sheets stay white in the dark. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nLow lamplight from the pale blue lamp, and the white sheets keep a soft glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T045",
    "title": "뮤즈 한운 T45 · 책으로 가리기·거울 앞 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, smirk, looking away, looking at mirror, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom directly above, top-down shot on a 28mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her hips, the tall mirror behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nFrom a low angle below, the camera looking up at her, she stands before the tall mirror, her reflection caught in the glass, She reclines on the bed in a black lace bra, a thick book held low over her stomach, her bare shoulders and legs visible around it. Her black hair with blue inner streaks frames her face in the glass, and her light blue eyes stay on her own reflection.\n\nHer mouth holds a small smirk, her chin rests low, and her light blue eyes drift away and back.\n\nA dressing room in Liyue Harbor at night, with a tall mirror, a chair before the mirror, the pale blue lamp on the table, and a soft rug on the floor. The mirror catches the lamplight, and the room stays quiet.\n\nCool light from the night sky through the window, and the mirror keeps a soft glow. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T046",
    "title": "뮤즈 한운 T46 · 팔로 가리기 비키니·어깨 너머 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, over shoulder, head tilt, biting own lip, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom behind and below, low rear angle on a 28mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her shoulders, the pale sand beneath her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nIn a three-quarter angle, her body turned halfway toward the camera, over one shoulder, her head turned back toward the camera, She stands on the beach in a pale blue bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her black hair with blue inner streaks blowing in the sea wind.\n\nHer teeth catch her lower lip, her head tilts to one side, and her light blue eyes look up through her lashes.\n\nA beach in Liyue Harbor at night, with a single lantern on the sand, pale sand underfoot, gentle waves, and a single lantern glowing on the sand. The sea breathes against the shore, and the lantern keeps its small glow. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nCool light from the night sky through the window, and the lantern light keeps a soft pool on the sand. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T047",
    "title": "뮤즈 한운 T47 · 팔로 가리기 비키니·로우앵글 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, smirk, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nClose at eye level on a 28mm lens; the frame opens on top of her black hair with blue inner streaks and closes at a point just above her knees, the dark sea behind her carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nFrom a low angle below, the camera looking up at her, she is seen from a low angle below, the camera looking up at her, She stands on the beach in a pale blue bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her black hair with blue inner streaks blowing in the sea wind.\n\nHer mouth holds a small smirk, her chin lifts a little, and her light blue eyes look up through her lashes.\n\nA beach in Liyue Harbor late at night, with the sea dark beyond the shore, pale sand, a beach lounger by the shore, and the dark sea beyond. The sea breathes against the shore, and the lantern keeps its small glow. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nDim light from the corridor lamp, and the sand keeps a pale glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T048",
    "title": "뮤즈 한운 T48 · 팔로 가리기 비키니·클로즈업 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, smirk, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 28mm lens; the frame opens on her bare feet and closes at her shoulders, the surfboard stuck in the sand carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nIn a close crop on her upper body and face, she is framed in a close crop on her upper body and face, She stands on the beach in a pale blue bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her black hair with blue inner streaks blowing in the sea wind.\n\nHer mouth holds a small smirk, her chin rests low, and her light blue eyes look up through her lashes.\n\nA beach in Liyue Harbor late at night, with the sea dark beyond the shore, a surfboard stuck in the sand, gentle waves, and the night sky above. The night sky spreads above, and the beach stays empty and quiet. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nDim light from the corridor lamp, and the sand keeps a pale glow. Pale blue and black carry the frame, and her light blue eyes catch the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T049",
    "title": "뮤즈 한운 T49 · 팔로 가리기 비키니·삼사분면 · LoRA 1.0",
    "shot": "full",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, from side, light smile, looking away, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 35mm lens; the frame opens on top of her black hair with blue inner streaks and closes at her hips, the surfboard stuck in the sand carrying the lens height\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nIn a close crop on her upper body and face, she stands in a three-quarter angle, her body turned halfway toward the camera, She stands on the beach in a pale blue bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her black hair with blue inner streaks blowing in the sea wind.\n\nHer mouth curves in a light smile, her chin rests low, and her light blue eyes drift away and back.\n\nA quiet beach in Liyue Harbor at night, with wet sand at the waterline, pale sand underfoot, gentle waves, and a single lantern glowing on the sand. The waves keep a slow rhythm, and the sand stays pale in the dark. A black-and-blue crane feather hairpin rests nearby, catching the lamplight.\n\nSoft light from the pale blue lamp on the wall, and the sea keeps a dark sheen. Pale blue and black carry the frame, and her black hair with blue inner streaks catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    "id": "MU-XIANYUN-T050",
    "title": "뮤즈 한운 T50 · 팔로 가리기 비키니·거울 앞 · LoRA 1.0",
    "shot": "upper",
    "ratio": "2:3 (832×1248)",
    "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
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
    "body": "masterpiece, best quality, very aesthetic, 1girl, solo, xianyun, genshin impact, from side, nervous smile, looking at mirror, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom above and one side, high three-quarter angle on a 28mm lens; the frame opens on her bare feet and closes at her shoulders, the mirror frame beside her carrying the lens height Her black hair with blue inner streaks catches the light at the edge of the frame.\n\nAn anime illustration of Xianyun, a tall elegant woman with a narrow face and a composed jaw, long navy hair with light blue undertones in a high ponytail secured by a black-and-blue crane feather hairpin, light blue eyes with a calm lid behind red-rimmed glasses, and short eyebrows. A tall slender frame with level shoulders. The black-and-blue crane feather hairpin in her high ponytail is her own signature piece on every card. She is Xianyun from Genshin Impact. Her palette stays navy, black, teal, white and gold. 1.2::a narrow face, light blue eyes behind red-rimmed glasses and a high navy ponytail stay exactly the same::\n\nAt eye level, her gaze meeting the lens, she stands before the tall mirror, her reflection caught in the glass, She stands on the beach in a pale blue bikini, her arms crossed tightly over her chest, water droplets on her shoulders, her black hair with blue inner streaks blowing in the sea wind.\n\nHer mouth curves in a nervous smile, her head turns over one shoulder, and her light blue eyes look up through her lashes.\n\nA dressing room in Liyue Harbor at night, with a tall mirror, the pale blue lamp on the table, a folded robe on the chair, and a rug underfoot. The rug muffles every step, and the mirror holds the lamplight.\n\nCool light from the night sky through the window, and the rug keeps a soft glow. Pale blue and black set the palette, and her black-and-blue crane feather hairpin keeps the one bright note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  }
];
