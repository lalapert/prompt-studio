// 카라 애니메(v93) 원작 의상·배경·전투·애니 상황 확장 — scripts/generate-anime-v93.mjs 가 생성한다. 직접 고치지 말 것.
// 세린 부장 지시(2026-12-10): 블루 아카이브 전투·상황 보강 + 원신·붕괴: 스타레일·체인소 맨·니케·명조·
// Fate/Grand Order·귀멸의 칼날 캐릭터의 원작 의상·배경·전투·애니 상황 카드. 기존 카드는 건드리지 않는다.
// 일반 66장 · 작품 8개 · 캐릭터 40명.

const ANIME_V93_WORKS = [
  {
    title: "블루 아카이브",
    anime: [
      {
        "id": "KA-V93-HOSHINOG01",
        "title": "호시노 원작 01 · 아비도스 야간 순찰 · LoRA 0.5",
        "category": "호시노",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "호시노",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left from knee height, angled up on a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of sand, the sandbag wall at her knee carrying the lens height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nHer abydos uniform blazer in navy over a white shirt with the tie loosened, a navy pleated skirt and white sneakers, a pink halo glowing above her hair. She advances along a sand-filled street with a pump shotgun braced at her shoulder, the spare shells rattling in her free hand.\n\nHer mouth presses into a thin line, her chin drops behind the stock, and her eyes sweep the dark rooftops.\n\nAn Abydos street at night with sand drifted against a shuttered shop, one streetlamp still burning, and a broken road sign leaning into the dune. The sky above the rooftops stays empty.\n\nOne lamp orange on the sand, the rest falling to blue, and the shotgun receiver keeps a hard white edge. Pink and navy carry the frame, and her pink halo catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-HOSHINOG02",
        "title": "호시노 원작 02 · 빵집 앞 미믹 상자 · LoRA 0.5",
        "category": "호시노",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "호시노",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out at eye level with a 50mm lens, framing from the crown of her head to mid-thigh, above the knee; the bakery counter at her hip fixes the camera height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nHer abydos blazer worn open over a white shirt and navy tie, the skirt pressed neat, white sneakers scuffed at the toe, a paper bag of melon buns under one arm. She lifts one lid of a wooden box on the counter and leans in to peer inside, her other hand already reaching for a bun.\n\nHer mouth rounds into a small surprised O, her chin pulls back a little, and her eyes go wide and bright.\n\nA small Abydos bakery with trays of melon buns behind glass, a hand-written price board, and a wooden box left open on the counter. The ceiling lamp hangs low over the bread.\n\nWarm shop light with flour dust in the air. The glass case doubles the rows of buns. The frame holds white and navy; her loosened tie picks the brightest edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-SHIROKOG01",
        "title": "시로코 원작 01 · 옥상 저격 위치 · LoRA 0.5",
        "category": "시로코",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "시로코",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end from knee height, angled up on an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of gravel, the water tank leg beside her knee carrying the lens height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nHer abydos sailor uniform in white and navy with the blue striped scarf wound twice at her throat, a rifle sling crossing her chest, white loafers planted wide. She kneels behind the rooftop parapet with the sniper rifle resting on a sandbag, one hand steadying the stock and the other easing the bolt forward.\n\nHer mouth stays flat, her chin tucks to the cheek rest, and her eyes hold the far street without blinking.\n\nA school rooftop at dusk with a water tank on steel legs, a coil of rope by the parapet, and the desert plain rolling away beyond the fence. The sky opens wide above the tank.\n\nLow dusk light and the first street lamps below, and the scope glass catches one long amber line. Silver white and blue carry the frame, and her striped scarf catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-SHIROKOG02",
        "title": "시로코 원작 02 · 자전거와 편의점 · LoRA 0.5",
        "category": "시로코",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "시로코",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off at eye level with a 35mm lens, framing from the crown of her head to mid-thigh, above the knee; the convenience store counter behind her fixes the camera height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nHer abydos uniform with the scarf loose around her neck, the navy skirt over white shorts, a bicycle key hanging from one finger. She stands in the store doorway with a bottle of milk in one hand and her bicycle propped against the glass behind her.\n\nHer mouth rests in a calm line, her chin tips toward the street, and her eyes follow a car pulling away.\n\nA convenience store at the edge of Abydos with a lit drinks case, a stack of newspaper bundles, and her bicycle leaning on the pane. The night outside runs flat and dark.\n\nCold store light spilling onto the pavement. The drinks case throws a pale blue panel on the floor. The frame holds white and navy; her scarf end picks the brightest edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-ARISG01",
        "title": "아리스 원작 01 · 게임기와 복도 · LoRA 0.5",
        "category": "아리스",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "아리스",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, aris, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the locker row at her shoulder carrying the lens height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nHer white sailor top with a navy collar and sky-blue tie, a dark pleated skirt, white sneakers, and a handheld console clutched against her chest. She walks the school corridor mid-game with both thumbs on the buttons and her elbows tucked, one foot lifted to step over a seam.\n\nHer mouth opens on a silent cheer, her chin lifts off her collar, and her eyes stay fixed on the little screen.\n\nA bright school corridor with blue lockers on one side, a noticeboard of club posters, and afternoon sun lying in squares across the floor. The far end goes soft.\n\nAfternoon sun in wide floor squares, and the console screen throws a faint blue onto her collar. White and sky blue carry the frame, and her console screen catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-ARISG02",
        "title": "아리스 원작 02 · 빔 캐논 전개 · LoRA 0.5",
        "category": "아리스",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "아리스",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, aris, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away from knee height, angled up with an 28mm lens, framing from the crown of her head to both boots with tiles beneath them; the tiled floor at her boots fixes the camera height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nHer white and navy sailor uniform with the sky-blue tie pulled straight, a heavy rail cannon swung up from the shoulder, white sneakers set in a firing stance. She plants both feet and swings the cannon level, one hand locked on the grip and the other bracing the barrel shroud.\n\nHer mouth pulls tight, her chin sets square, and her eyes narrow down the barrel line.\n\nA white-tiled school yard at midday with a practice target frame at the far wall, a hose coiled by the drain, and bare walls on both sides. The sky above stays open and clean.\n\nHard overhead sun and short blue shadows. The cannon shroud throws a white glare. The frame holds navy and sky blue; her tie picks the brightest edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-MIKAG01",
        "title": "미카 원작 01 · 성당 의자에서 · LoRA 0.5",
        "category": "미카",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "미카",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back at eye level on an 85mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the pew back at her elbow carrying the lens height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nHer white and pastel-pink uniform with the ribbon at the collar, a pastel halo above her hair, small white wings folded at her back. She sits sideways on a wooden pew with her knees together and her hands folded over a hymn book.\n\nHer mouth curves in a soft closed smile, her chin turns toward the altar, and her eyes rest half closed.\n\nA small school chapel with rows of wooden pews, a tall stained window at the end, and dust turning in the colored light. The vaulted ceiling stays in shadow.\n\nColored daylight falling in long bars, and the polished pew top carries a pink band. Pastel pink and white carry the frame, and her collar ribbon catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-MIKAG02",
        "title": "미카 원작 02 · 날개 펼친 엄호 · LoRA 0.5",
        "category": "미카",
        "shot": "wide",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "미카",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off from knee height, angled up with an 24mm lens, framing from the crown of her head to both boots with stone beneath them; the low courtyard wall at her hip fixes the camera height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nHer white uniform with the pastel-pink trim and the ribbon flying loose, both small wings spread wide, a halo bright above her head, white boots braced apart. She hovers a hand above the courtyard stones and throws one arm out to shield a line of students behind her.\n\nHer mouth is open on a shout, her chin is up, and her eyes are wide and fierce.\n\nA stone school courtyard with a low wall and a broken fountain, paper sheets blowing across the flagstones, and the sky opening wide behind her wings.\n\nBright daylight and a hard rim along her wings. The fountain water throws a white spray. The frame holds white and pastel pink; her halo picks the brightest edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-ASUNAG01",
        "title": "아스나 (블루 아카이브) 원작 01 · 카페 파르페 대기 · LoRA 0.5",
        "category": "아스나 (블루 아카이브)",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "아스나 (블루 아카이브)",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, asuna, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the round table at her waist carrying the lens height.\n\nAn anime illustration of Asuna, a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck. A light slim frame with narrow shoulders. The short summer scarf looped at her neck is her own signature piece on every card. She is Asuna from Blue Archive. Her palette stays sandy blonde, white and sky blue. 1.2::a round face, bright blue eyes and long sandy blonde hair stay exactly the same::\n\nHer C&C white blouse with the sky-blue ribbon and sky-blue skirt, the short summer scarf looped at her neck, a tall parfait glass set before her. She leans both elbows on the table with a long spoon in one hand and her cheek in the other palm.\n\nHer mouth parts in a happy sigh, her chin rests in her hand, and her eyes sparkle at the cream.\n\nA bright café corner with a round marble table, a striped awning outside the window, and a tray of pastries on the counter. The window frame cuts the top of the wall.\n\nClean daylight with a warm bounce, and the parfait glass throws colored spots on the table. White and sky blue carry the frame, and her summer scarf catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-ASUNAG02",
        "title": "아스나 (블루 아카이브) 원작 02 · C&C 추격전 · LoRA 0.5",
        "category": "아스나 (블루 아카이브)",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "아스나 (블루 아카이브)",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, asuna, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out from knee height, angled up with a 35mm lens, framing from the crown of her head to both boots with asphalt beneath them; the curb at her shoes fixes the camera height.\n\nAn anime illustration of Asuna, a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck. A light slim frame with narrow shoulders. The short summer scarf looped at her neck is her own signature piece on every card. She is Asuna from Blue Archive. Her palette stays sandy blonde, white and sky blue. 1.2::a round face, bright blue eyes and long sandy blonde hair stay exactly the same::\n\nHer C&C uniform with the blouse sleeves rolled and the ribbon pulled loose, the sky-blue skirt flying, a service pistol raised in both hands, white sneakers hammering the pavement. She sprints across a street with her shoulders low and the pistol up, one arm pumping hard at her side.\n\nHer mouth is open in a grin, her chin is forward, and her eyes lock on something down the road.\n\nA city street with a delivery truck pulled half onto the kerb, a toppled crate of oranges, and shop signs flashing on both sides. The sky is a narrow strip above the buildings.\n\nFlat daylight and a sign flashing red. The truck chrome throws a hot streak. The frame holds navy and sky blue; her raised pistol picks the brightest edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      }
    ]
  },
  {
    title: "원신",
    anime: [
      {
        "id": "KA-V93-RAIDENG01",
        "title": "라이덴 쇼군 원작 01 · 무상의 일심 발도 · LoRA 0.5",
        "category": "라이덴 쇼군",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "라이덴 쇼군",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, raiden shogun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side from knee height, angled up on a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of stone, the shrine stone step at her knee carrying the lens height.\n\nAn anime illustration of Raiden Shogun, a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear. A tall slender frame with a narrow waist. The violet fan-shaped hairpin above one ear is her own signature piece on every card. She is Raiden Shogun from Genshin Impact. Her palette stays violet, deep indigo and pale gold. 1.2::straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid stay exactly the same::\n\nHer violet kimono with the deep indigo sash and pale gold trim, the long braid swinging free, one hand on the sword hilt at her hip. She draws the blade from its sheath in a single straight pull, her body turned and her back foot grinding a line in the dust.\n\nHer mouth is a flat line, her chin lifts, and her eyes hold a violet light without blinking.\n\nA stone shrine courtyard in Inazuma with a torii gate behind her, purple maple leaves on the wet flagstones, and a lightning scar splitting the far sky. The open air above is vast.\n\nViolet lightning light and cold stone bounce, and the drawn blade mirrors a white fork of light. Violet and deep indigo carry the frame, and her hair ornament catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-NAVIAG01",
        "title": "나비아 원작 01 · 우산 검 격발 · LoRA 0.5",
        "category": "나비아",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "나비아",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, navia, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the iron table at her hip carrying the lens height.\n\nAn anime illustration of Navia, a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head. A full hourglass frame with a small waist. The wide feathered hat on her head is her own signature piece on every card. She is Navia from Genshin Impact. Her palette stays ivory, gold and charcoal. 1.2::a heart-shaped face, bright blue eyes and a wide feathered hat stay exactly the same::\n\nHer ivory and gold gown with the wide feathered hat, a parasol gun held at shoulder height, gold bracelets stacked at her wrist. She swings the parasol up and braces it against her shoulder while the barrel clicks open.\n\nHer mouth curls at one corner, her chin tilts down the barrel, and her eyes narrow with delight.\n\nA Fontaine terrace with iron tables and a high stone balustrade, a spray of fountain water beyond it, and shuttered shops along the street. The sky above the roofline is pale.\n\nBright afternoon and fountain mist in the air, and the wet balustrade holds a gold line. Ivory and gold carry the frame, and her feathered hat catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-FURINAG01",
        "title": "푸리나 원작 01 · 오페라 무대 인사 · LoRA 0.5",
        "category": "푸리나",
        "shot": "wide",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "푸리나",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, furina, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away from knee height, angled up on an 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of boards, the stage boards at her feet carrying the lens height.\n\nAn anime illustration of Furina, a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head. A light compact frame with a straight back. The small top hat tilted on her head is her own signature piece on every card. She is Furina from Genshin Impact. Her palette stays pale blue, bone white and silver. 1.2::a sharp chin, one deep blue and one paler blue eye, and a short blue-white outward flip stay exactly the same::\n\nHer pale blue tailcoat with the silver trim and white shorts, the small top hat tilted, one gloved hand swept out in a bow. She sweeps a low bow at the front of the stage with one arm flung wide and the other pressed to her chest.\n\nHer mouth is wide in a performer smile, her chin lifts proudly, and her eyes glitter toward the seats.\n\nA grand opera stage with red velvet curtains drawn back, footlights in a bright row, and rows of empty seats fading into the dark. The painted ceiling is lost above the lights.\n\nWarm footlights and cold spill from the wings, and the polished stage boards mirror the curtain red. Pale blue and silver carry the frame, and her top hat catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-GANYUG01",
        "title": "감우 원작 01 · 얼음 연꽃 진형 · LoRA 0.5",
        "category": "감우",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "감우",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ganyu, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space from knee height, angled up on a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of snow, the frozen pool edge beside her boots carrying the lens height.\n\nAn anime illustration of Ganyu, a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair. A slim frame with a gentle slope to the shoulders. The gold tassel at her belt is her own signature piece on every card. She is Ganyu from Genshin Impact. Her palette stays pale blue, violet and gold. 1.2::straight bangs, violet-gold eyes and curved red-black horns stay exactly the same::\n\nHer pale blue and violet high-collared silk coat with the gold tassel at her belt, her curved horns rising above her hair, a bow of ice drawn in both hands. She stands on a frozen pool with the bow pulled to her cheek and one knee bent, frost spreading in a ring around her feet.\n\nHer mouth stays still, her chin tucks to the string, and her eyes hold the far treeline.\n\nA mountain pool frozen white with pine branches heavy with snow, a stone lantern at the edge, and the peaks standing clear beyond. The sky is pale and high.\n\nCold blue snow light and one lantern glow, and the ice holds a wavering reflection of the lantern. Pale blue and violet carry the frame, and her gold tassel catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-YAEG01",
        "title": "야에 미코 원작 01 · 신사 오미쿠다 · LoRA 0.5",
        "category": "야에 미코",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "야에 미코",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yae miko, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left at eye level on an 85mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the offering box rail at her waist carrying the lens height.\n\nAn anime illustration of Yae Miko, a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair. A tall graceful frame with a narrow waist. The gold fox charms in her hair are her own signature pieces on every card. She is Yae Miko from Genshin Impact. Her palette stays pink, violet and gold. 1.2::a blunt fringe, tall fox ears, violet eyes with a languid lid and long pink hair stay exactly the same::\n\nHer pink and violet shrine robes with the gold fox charms in her hair, tall fox ears above her head, a folded paper fortune between two fingers. She leans one hip against the offering box and reads the fortune with her head tipped to one side.\n\nHer mouth curves in a knowing smile, her chin tilts, and her eyes slide up over the paper.\n\nA shrine veranda in Inazuma with a paper lantern, a rack of wooden plaques, and red maple branches hanging over the rail. The shrine roof cuts the top of the frame.\n\nSoft dusk and lantern warmth, and the lacquered box gives back a red glow. Pink and violet carry the frame, and her fox charms catch the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-DEHYAG01",
        "title": "데히야 원작 01 · 사막 대상 호위 · LoRA 0.5",
        "category": "데히야",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "데히야",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, dehya, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right from knee height, angled up on an 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of sand, the dune ridge at her boots carrying the lens height.\n\nAn anime illustration of Dehya, a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear. A tall athletic frame with square shoulders. The gold bands around both wrists are her own signature pieces on every card. She is Dehya from Genshin Impact. Her palette stays gold, deep red and charcoal. 1.2::dark sun-warmed skin, golden eyes and the gold bands at her wrists stay exactly the same::\n\nHer gold and deep-red desert gear with the wide scarf and strapped leather, gold bands at both wrists, a heavy greatsword planted point-down in the sand. She stands between a caravan cart and the open dune with one hand on the sword grip and the other raised flat to halt the line.\n\nHer mouth is set hard, her chin turns over her shoulder, and her eyes watch the ridge.\n\nA desert caravan road with a loaded cart, a tethered camel, and wind-combed dunes rising on both sides. The sun hangs white above the ridge.\n\nHard desert noon and a hot sand glare, and the sword blade throws a white flash. Gold and deep red carry the frame, and her wrist bands catch the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-CLORINDEG01",
        "title": "클로린드 원작 01 · 결투장의 정면 · LoRA 0.5",
        "category": "클로린드",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "클로린드",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, clorinde, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the duel ring rail at her hip carrying the lens height.\n\nAn anime illustration of Clorinde, a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar. A lean upright frame with narrow hips. The silver chain across her collar is her own signature piece on every card. She is Clorinde from Genshin Impact. Her palette stays navy, silver and bone white. 1.2::a narrow level jaw, violet eyes and a short deep navy cut with a straight fringe stay exactly the same::\n\nHer navy and silver duelist coat with the bone-white cravat, a slim rapier held low, the silver chain lying across her collar. She stands square in the dueling ring with the rapier at rest and her free hand loose behind her back.\n\nHer mouth stays level, her chin lowers a fraction, and her eyes fix on the opponent line.\n\nA Fontaine dueling hall with a chalked ring on the floor, a row of tall windows, and spectators blurred behind a rail. The high ceiling is left in shadow.\n\nCool daylight from one side, and the rapier guard catches a white point. Navy and silver carry the frame, and her cravat catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-ARLEG01",
        "title": "아를레키노 원작 01 · 붉은 낫의 일격 · LoRA 0.5",
        "category": "아를레키노",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "아를레키노",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, arlecchino, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off from knee height, angled up on a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of cobbles, the wet cobbles at her heels carrying the lens height.\n\nAn anime illustration of Arlecchino, a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand. A lean frame with level shoulders. The single crimson glove on her right hand is her own signature piece on every card. She is Arlecchino from Genshin Impact. Her palette stays black, bone white and crimson. 1.2::blunt-cut bangs, red cross-shaped pupils and a low white ponytail streaked black stay exactly the same::\n\nHer black and white coat with the crimson lining, the single crimson glove on her right hand, a long crimson scythe swept back for the strike. She pirouettes through the swing with the scythe cutting a low arc, one boot pivoting on the wet stone.\n\nHer mouth stays calm, her chin turns with the swing, and her red cross pupils catch the light.\n\nA rainy Fontaine alley with wet cobbles, closed shutters above, and a single gas lamp swinging at the corner. The narrow sky is dark between the roofs.\n\nOne gas lamp and the cold blue after-rain, and the scythe edge draws a red line in the wet stone. Black and crimson carry the frame, and her crimson glove catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-MUALANIG01",
        "title": "무알라니 원작 01 · 파도 타고 해변으로 · LoRA 0.5",
        "category": "무알라니",
        "shot": "wide",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "무알라니",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, mualani, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back from knee height, angled up on an 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of sand, the surf line at her board carrying the lens height.\n\nAn anime illustration of Mualani, a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear. A compact athletic frame with strong shoulders. The flower hair ornament above one ear is her own signature piece on every card. She is Mualani from Genshin Impact. Her palette stays ivory, teal and coral. 1.2::a round open face, teal eyes and short white-blue hair with a flower ornament stay exactly the same::\n\nHer ivory and teal surf gear with the coral wraps, the flower ornament above one ear, a long board under one arm. She runs up the wet sand with the board tucked and her free arm out for balance, hair still dripping.\n\nHer mouth is open in a laugh, her chin is up, and her eyes squint into the sun.\n\nA wide tropical beach with a breaking wave behind her, palm shadows on the sand, and a lifeguard tower far down the shore. The sky fills the upper half.\n\nBright sun and flung spray, and the wet sand mirrors the sky pink and blue. Ivory and teal carry the frame, and her flower ornament catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-HUTAOG01",
        "title": "호두 원작 01 · 장의사 의뢰 접수 · LoRA 0.5",
        "category": "호두",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "호두",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, hu tao, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back at eye level on a 35mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the counter edge at her elbow carrying the lens height.\n\nAn anime illustration of Hu Tao, a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it. A small light frame. The dark hat with plum blossoms on her head is her own signature piece on every card. She is Hu Tao from Genshin Impact. Her palette stays dark brown, crimson and black. 1.2::a round face, red eyes with flower-shaped pupils and brown twintails stay exactly the same::\n\nHer dark brown and crimson coat with the blossom-patterned hat, a ledger open on the counter and a brush in one hand. She leans over the counter to write in the ledger with her hat tipped back and one foot hooked on the stool rail.\n\nHer mouth is a playful smirk, her chin lifts, and her eyes flick up from the page.\n\nThe Wangsheng funeral parlor with a dark wooden counter, paper charms on the wall, and a coffin half veiled by a curtain. The ceiling beams are low and dark.\n\nOne red lantern and the open door, and the lacquered counter takes a red sheen. Crimson and black carry the frame, and her hat catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      }
    ]
  },
  {
    title: "붕괴: 스타레일",
    anime: [
      {
        "id": "KA-V93-KAFKAG01",
        "title": "카프카 원작 01 · 거미줄 포위 · LoRA 0.5",
        "category": "카프카",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "카프카",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, kafka, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back from knee height, angled up on a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of concrete, the platform edge at her heels carrying the lens height.\n\nAn anime illustration of Kafka, a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head. A tall hourglass frame with a narrow waist. The sunglasses pushed up on her head is her own signature piece on every card. She is Kafka from Honkai: Star Rail. Her palette stays burgundy, violet and black. 1.2::a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up stay exactly the same::\n\nHer burgundy and violet coat with the black strap harness, a slim pistol held at her hip, sunglasses pushed up on her head. She stands at the centre of a spreading web of violet threads with one arm out and her pistol hanging loose in the other hand.\n\nHer mouth curves slowly, her chin turns after a sound, and her eyes half close with pleasure.\n\nAn abandoned station platform with violet threads strung between pillars, a stopped train on the far track, and dust in the air. The roof girders are lost in shadow.\n\nCold violet threads glowing in the dark, and the train glass gives back a thin magenta line. Burgundy and violet carry the frame, and her sunglasses catch the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-ACHERONG01",
        "title": "아케론 원작 01 · 긴 검을 뽑다 · LoRA 0.5",
        "category": "아케론",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "아케론",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, acheron, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away from knee height, angled up on a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of ash, the ash drift at her boots carrying the lens height.\n\nAn anime illustration of Acheron, a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar. A tall lean frame with straight shoulders. The red cords braided through her hair is her own signature piece on every card. She is Acheron from Honkai: Star Rail. Her palette stays violet, black and silver. 1.2::a still oval face, half-open violet eyes and long dark purple hair with red cords stay exactly the same::\n\nHer black and violet long coat with the silver seams, thin cords braided through her hair, a long nodachi drawn from a violet sheath. She pulls the nodachi clear in one slow motion with her weight settled back and the blade trailing violet sparks.\n\nHer mouth stays empty of expression, her chin drops a little, and her half-open eyes look past the blade.\n\nA battlefield of grey ash with broken banners standing in drifts, a storm front low over the plain, and violet lightning walking the horizon. The sky presses down heavy.\n\nViolet lightning behind her and grey ash light in front, and the blade holds a purple afterglow. Violet and black carry the frame, and her red hair cords catch the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-FIREFLYG01",
        "title": "반디 원작 01 · SAM 전개 · LoRA 0.5",
        "category": "반디",
        "shot": "wide",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "반디",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, firefly, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach from knee height, angled up on an 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of metal, the hangar deck plate at her feet carrying the lens height.\n\nAn anime illustration of Firefly, a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar. A small light frame with soft shoulders. The black hairband over her crown is her own signature piece on every card. She is Firefly from Honkai: Star Rail. Her palette stays silver, teal and black. 1.2::a round soft face, pink-teal gradient eyes and a black hairband stay exactly the same::\n\nHer silver and teal pilot suit with the black hairband, a teal ribbon at her collar, armour plates unfolding from her back. She stands in the middle of a launch deck as the armour slams into place around her shoulders and one gauntlet locks over her fist.\n\nHer mouth is set with effort, her chin lifts, and her eyes burn teal through the closing visor.\n\nA ship hangar with launch rails overhead, warning lights along the deck edge, and a cold starfield through the open bay. The ceiling ribs vanish into the dark.\n\nHard warning red and cold starlight, and the deck plating throws a red and white glare. Silver and teal carry the frame, and her hairband catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-ROBING01",
        "title": "로빈 원작 01 · 무대 위의 노래 · LoRA 0.5",
        "category": "로빈",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "로빈",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, robin, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space at eye level on an 85mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the microphone stand beside her shoulder carrying the lens height.\n\nAn anime illustration of Robin, a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head. A tall slim frame with a long neck. The small feathered ear wings at her temples are her own signature pieces on every card. She is Robin from Honkai: Star Rail. Her palette stays lavender, bone white and gold. 1.2::an oval face, grey-violet eyes, feathered ear wings and a halo above her head stay exactly the same::\n\nHer lavender and white stage dress with the gold thread, small feathered ear wings at her temples, a halo of light floating above her head. She sings into a standing microphone with one hand lifted and her eyes closed, fingers spread in the air.\n\nHer mouth is open on a long note, her chin is raised, and her eyes are shut in peace.\n\nA concert stage with a single spotlight, a dark curtain behind her, and rows of small lights far out in the audience. The hall ceiling disappears above the beam.\n\nOne white spotlight and the warm audience glow, and the microphone chrome holds a small star. Lavender and bone white carry the frame, and her ear wings catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-SWANG01",
        "title": "블랙 스완 원작 01 · 카드 점 · LoRA 0.5",
        "category": "블랙 스완",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "블랙 스완",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, black swan, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the velvet table at her hands carrying the lens height.\n\nAn anime illustration of Black Swan, a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple. A tall soft-frame with a narrow waist. The gold-threaded veil pinned at her crown is her own signature piece on every card. She is Black Swan from Honkai: Star Rail. Her palette stays violet, black and gold. 1.2::an oval face, heavy-lidded violet eyes and a gold-threaded veil stay exactly the same::\n\nHer black and violet gown with the gold-threaded veil pinned at her crown, a fan of tarot cards laid face-down in her fingers. She turns one card up on the velvet table with two fingers while the others fan out in her other hand.\n\nHer mouth stays secret, her chin tilts toward the card, and her heavy-lidded eyes lift to the viewer.\n\nA dim lounge with a round velvet table, a beaded curtain at one side, and candles burning low in a cluster. The ceiling is a dark blur above the candles.\n\nLow candle glow and gold thread catching it, and the table velvet holds a soft red pool. Violet and gold carry the frame, and her veil catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-SPARKLEG01",
        "title": "스파클 원작 01 · 여우 가면 놀이 · LoRA 0.5",
        "category": "스파클",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "스파클",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, sparkle, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level on a 35mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the festival stall counter at her hip carrying the lens height.\n\nAn anime illustration of Sparkle, a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head. A small light frame with quick shoulders. The white fox mask pushed up on her head is her own signature piece on every card. She is Sparkle from Honkai: Star Rail. Her palette stays crimson, black and gold. 1.2::a round face with a sharp chin, red eyes and dark brown twintails stay exactly the same::\n\nHer crimson and black festival dress with the gold trim, her fox mask pushed up on her head, a paper fan half open in one hand. She leans over a festival stall with the fan hiding the lower half of her face and one finger raised.\n\nHer mouth hides behind the fan, her chin tips down, and her eyes laugh over the paper edge.\n\nA festival street with paper lanterns strung overhead, goldfish scooping tanks on a stall table, and crowds blurred behind. The lantern line runs out of the top of the frame.\n\nWarm lantern light and a cool evening blue, and the water in the tanks holds a red lantern dot. Crimson and gold carry the frame, and her fox mask catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-HIMEKOG01",
        "title": "히메코 원작 01 · 열차 안 커피 · LoRA 0.5",
        "category": "히메코",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "히메코",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, himeko, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away at eye level on an 85mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the train window ledge at her elbow carrying the lens height.\n\nAn anime illustration of Himeko, an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain. A mature hourglass frame with a narrow waist. The thin gold chain from her glasses is her own signature piece on every card. She is Himeko from Honkai: Star Rail. Her palette stays scarlet, black and gold. 1.2::a long oval face, amber-gold eyes and thick scarlet waves stay exactly the same::\n\nHer scarlet and black coat with the gold chain from her glasses, a porcelain cup balanced on its saucer in one hand. She stands by the train window with the cup lifted near her lips and her other arm folded under it.\n\nHer mouth curls faintly, her chin tips toward the glass, and her amber eyes follow the stars.\n\nThe interior of the Astral Express with curved windows, a brass handrail, and a starfield streaming past outside. The luggage racks above fade into warm wood.\n\nWarm cabin lamps against cold starlight, and the window glass mirrors the lamp row. Scarlet and gold carry the frame, and her glasses chain catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-JADEG01",
        "title": "제이드 원작 01 · 계약서와 옥반지 · LoRA 0.5",
        "category": "제이드",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "제이드",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jade, honkai: star rail, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the desk corner at her wrist carrying the lens height.\n\nAn anime illustration of Jade, a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger. A tall elegant frame with a narrow waist. The jade ring on her finger is her own signature piece on every card. She is Jade from Honkai: Star Rail. Her palette stays emerald, gold and black. 1.2::an oval face, violet eyes, a beauty mark beside her lips and a jade ring stay exactly the same::\n\nHer emerald and black gown with gold embroidery, a jade ring on one finger, a contract folder open under her hand. She slides a signed contract across the desk with two fingers while the other hand rests on the pen.\n\nHer mouth curves in a measured smile, her chin stays level, and her eyes weigh the reader.\n\nA luxury office with a dark desk, a tall window of night city lights, and a green banker lamp at the corner. The ceiling is out of the crop above the lamp.\n\nGreen lamp glow and the city beyond the glass, and the desk polish doubles the lamp. Emerald and gold carry the frame, and her jade ring catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      }
    ]
  },
  {
    title: "체인소 맨",
    anime: [
      {
        "id": "KA-V93-MAKIMAG01",
        "title": "마키마 원작 01 · 공안 지휘 · LoRA 0.5",
        "category": "마키마",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "마키마",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the car roof at her waist carrying the lens height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nHer black public safety suit over a cream shirt with the thin black choker, a single finger lifted and the chain of command in her eyes. She stands beside a squad car with one hand raised and two fingers extended, the other hand in her pocket.\n\nHer mouth is a mild smile, her chin stays still, and her eyes look straight through the viewer.\n\nA city street cordoned off with tape, a public safety car with its door open, and officers moving at the edge of the frame. The buildings rise flat behind her.\n\nGrey overcast light and a red beacon sweep, and the car roof carries a red smear. Black and cream carry the frame, and her choker catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-MAKIMAG02",
        "title": "마키마 원작 02 · 피의 사슬 · LoRA 0.5",
        "category": "마키마",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "마키마",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side from knee height, angled up with a 35mm lens, framing from the crown of her head to both boots with pavement beneath them; the pavement crack at her heels fixes the camera height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nHer black suit with the sleeves pushed up, the cream shirt open at the collar, a thin chain of blood stretched from her raised hand. She stands straight with one arm extended and a chain of blood looping out to strike, her weight perfectly still.\n\nHer mouth barely moves, her chin inclines a touch, and her eyes stay calm and flat.\n\nA rooftop access lot with a chain-link fence, a water tank behind her, and the city skyline laid out beyond. The sky is pale and empty above the fence.\n\nFlat white sky light and a red flare behind. The blood chain glistens along its length. The frame holds black and strawberry red; her raised hand picks the brightest edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-HIMENOG01",
        "title": "히메노 원작 01 · 악마 사냥 현장 · LoRA 0.5",
        "category": "히메노",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "히메노",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away at eye level on a 35mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the alley crate at her hip carrying the lens height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nHer black public safety suit with the olive shirt and the black eyepatch, a cigarette between two fingers and a sword in the other hand. She stands over a fallen devil with the sword point down and the cigarette held at shoulder height.\n\nHer mouth pulls around the cigarette, her chin drops, and her single eye studies the corpse.\n\nA narrow alley with a dumpster, steam rising from a grate, and a smear of black blood across the brick. The sky is a thin grey strip overhead.\n\nOne overhead bulb and steam catching it, and the puddle holds a yellow lamp line. Black and olive carry the frame, and her eyepatch catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-HIMENOG02",
        "title": "히메노 원작 02 · 사무소 옥상 담배 · LoRA 0.5",
        "category": "히메노",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "히메노",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end at eye level with an 85mm lens, framing from the crown of her head to mid-thigh, above the knee; the rooftop rail at her elbow fixes the camera height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nHer public safety suit worn open over the olive shirt with the tie hanging loose, the eyepatch in place, a lit cigarette cupped against the wind. She leans back against the rooftop rail with her elbows hooked over it and one knee bent.\n\nHer mouth lets out a slow stream of smoke, her chin lifts to the sky, and her eye drifts half shut.\n\nA public safety office rooftop with a water tank, a rusted vent, and laundry lines crossing to the next building. The sky holds the top of the frame.\n\nLate gold and long shadows across the roof. The tank ribs carry a warm edge. The frame holds olive and grey; her cigarette ember picks the brightest edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-POWERG01",
        "title": "파워 원작 01 · 피의 망치 · LoRA 0.5",
        "category": "파워",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "파워",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, power, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out from knee height, angled up on an 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of rubble, the broken concrete at her feet carrying the lens height.\n\nAn anime illustration of Power, a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth. A light lanky frame. The small red horns above her brow are her own signature pieces on every card. She is Power from Chainsaw Man. Her palette stays strawberry blonde, red and black. 1.2::a round face, yellow cross-shaped eyes and small red horns stay exactly the same::\n\nHer red and black devil hunter gear with the shirt torn at one shoulder, small red horns above her brow, blood gathered into a hammer in both hands. She swings a hammer of blood down with both arms and her whole weight behind it.\n\nHer mouth is wide in a yell, her chin thrusts forward, and her cross eyes blaze.\n\nA collapsed street with broken concrete slabs, a crushed car, and red spray across the wall. The sky is bright and empty above the ruin.\n\nFlat overcast and a red wet shine, and the car glass throws a dull sheet. Red and black carry the frame, and her horns catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-POWERG02",
        "title": "파워 원작 02 · 냐코와 산책 · LoRA 0.5",
        "category": "파워",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "파워",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, power, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off at eye level with a 50mm lens, framing from the crown of her head to mid-thigh, above the knee; the park bench at her knees fixes the camera height.\n\nAn anime illustration of Power, a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth. A light lanky frame. The small red horns above her brow are her own signature pieces on every card. She is Power from Chainsaw Man. Her palette stays strawberry blonde, red and black. 1.2::a round face, yellow cross-shaped eyes and small red horns stay exactly the same::\n\nHer shirt and red vest with the black tie, the horns on full display, a cat cradled against her chest. She sits on a bench with the cat held up under its front legs and her face very close to its nose.\n\nHer mouth is puckered in a kiss, her chin tips up, and her eyes are crossed with concentration.\n\nA small city park with a bench, a vending machine behind, and pigeons on the path. The trees above run out of the top of the frame.\n\nSoft afternoon and leaf shadow. The vending machine glass gives a blue square. The frame holds red and black; the cat collar picks the brightest edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-REZEG01",
        "title": "레제 원작 01 · 폭발 직전 · LoRA 0.5",
        "category": "레제",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "레제",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, reze, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away from knee height, angled up on a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of tiles, the cafe tiles at her shoes carrying the lens height.\n\nAn anime illustration of Reze, a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat. A light slim frame with narrow shoulders. The thin black choker with a small pull-pin ring is her own signature piece on every card. She is Reze from Chainsaw Man. Her palette stays dark purple, butter yellow and black. 1.2::a round face, pale green eyes and chin-length dark purple hair stay exactly the same::\n\nHer dark purple and butter-yellow summer dress with the black choker, both hands raised with palms open and a spark at each fingertip. She stands in the middle of a cafe floor with her arms spread and a ring of light building under her feet.\n\nHer mouth is open and laughing, her chin is up, and her eyes are bright with delight.\n\nA cafe interior with a toppled chair, scattered cups, and a shatter line running across the window. The ceiling lights swing above the tables.\n\nOrange blast glow and hard white sparks, and the cups and cutlery flash white. Dark purple and butter yellow carry the frame, and her pull-pin choker catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-REZEG02",
        "title": "레제 원작 02 · 비 오는 버스 정류장 · LoRA 0.5",
        "category": "레제",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "레제",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, reze, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach at eye level with an 85mm lens, framing from the crown of her head to mid-thigh, above the knee; the bus stop panel at her shoulder fixes the camera height.\n\nAn anime illustration of Reze, a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat. A light slim frame with narrow shoulders. The thin black choker with a small pull-pin ring is her own signature piece on every card. She is Reze from Chainsaw Man. Her palette stays dark purple, butter yellow and black. 1.2::a round face, pale green eyes and chin-length dark purple hair stay exactly the same::\n\nHer dark purple dress under a thin cardigan, the black choker at her throat, a wet paper bag held against her chest. She stands under the bus shelter with one hand holding the bag and the other catching rain off the roof edge.\n\nHer mouth curves in a quiet smile, her chin turns toward the street, and her eyes follow the headlights.\n\nA bus stop beside a wet road with a flickering sign, a puddle reflecting the lamp, and rain combing across the frame. The shelter roof cuts the top of the view.\n\nOne street lamp and blue rain light. The puddle doubles the lamp and the sign. The frame holds dark purple and black; her wet choker picks the brightest edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      }
    ]
  },
  {
    title: "니케",
    anime: [
      {
        "id": "KA-V93-RAPIG01",
        "title": "라피 원작 01 · 전술 진형 사격 · LoRA 0.5",
        "category": "라피",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "라피",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left from knee height, angled up on a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of asphalt, the cracked road at her boots carrying the lens height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nHer dark red and black tactical gear with the harness across her chest, a rifle braced on a collapsed wall, grey eyes level down the sight. She kneels behind a concrete barrier with the rifle stock in her shoulder and her free hand steadying the foregrip.\n\nHer mouth is a tight line, her chin rests on the stock, and her eyes never leave the sight.\n\nA ruined city block with a collapsed overpass, an abandoned car on its side, and smoke standing in the distance. The sky is a pale dirty grey.\n\nFlat grey daylight and a distant fire glow, and the car panel throws a dull orange. Dark red and black carry the frame, and her harness catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-RAPIG02",
        "title": "라피 원작 02 · 작전 브리핑 · LoRA 0.5",
        "category": "라피",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "라피",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off at eye level with a 50mm lens, framing from the crown of her head to mid-thigh, above the knee; the map table at her waist fixes the camera height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nHer dark red tactical jacket over the grey turtleneck, the harness unbuckled at one shoulder, a marker held over a paper map. She leans over a map table with the marker touching a marked point and her other hand flat on the paper.\n\nHer mouth stays serious, her chin points at the map, and her eyes check the others in the room.\n\nA briefing room with a pinned map, a hanging lamp over the table, and folding chairs pushed back. The wall behind is bare concrete.\n\nOne lamp straight down on the map. The table laminate gives a hard white spot. The frame holds dark red and grey; her marker picks the brightest edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-RAPIG03",
        "title": "라피 원작 03 · 폐허의 도시 · LoRA 0.5",
        "category": "라피",
        "shot": "wide",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "라피",
          "원작 재현",
          "원작 배경"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, rapi, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back from knee height, angled up on an 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of rubble, the rubble slope at her boots carrying the lens height.\n\nAn anime illustration of Rapi, a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest. A lean athletic frame with square shoulders. The black tactical harness across her chest is her own signature piece on every card. She is Rapi from Nikke. Her palette stays dark red, black and grey. 1.2::a narrow serious face, grey eyes and a short dark red cut with a short fringe stay exactly the same::\n\nHer dark red suit with the grey straps and the black hip pouch, a rifle slung across her back, dust on her boots. She walks along a ridge of rubble with one hand trailing the broken wall beside her.\n\nHer mouth stays flat, her chin turns slowly to scan, and her eyes narrow against the dust.\n\nA wide ruined cityscape with a leaning tower, empty streets below, and a low sun burning through haze. The sky opens wide above the broken skyline.\n\nThe fallen glass winks from the rubble in dusty amber sun and long shadows in the ruins. Dark red and grey set the palette, and her slung rifle keeps the one note. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-MODERNIAG01",
        "title": "모더니아 원작 01 · 붉은 코어 각성 · LoRA 0.5",
        "category": "모더니아",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "모더니아",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away from knee height, angled up on a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of metal, the catwalk grating at her heels carrying the lens height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nHer white plated suit with the black seams and the crimson glow at her collar, white shoulder plates raised, crimson light gathering in both hands. She stands on a catwalk with her arms down and her palms open as crimson light rises around her boots.\n\nHer mouth is slightly open, her chin lifts, and her red eyes light from inside.\n\nA Rapture facility catwalk with pipes along the wall, warning strips on the floor, and a dark shaft falling away below. The ceiling crane crosses high above.\n\nRed core glow and cold industrial blue, and the grating throws red light upward. Bone white and crimson carry the frame, and her collar core catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-MODERNIAG02",
        "title": "모더니아 원작 02 · 백화점 유리 앞 · LoRA 0.5",
        "category": "모더니아",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "모더니아",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out at eye level with an 85mm lens, framing from the crown of her head to mid-thigh, above the knee; the shop window frame beside her fixes the camera height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nHer white coat over the black inner suit with the white shoulder plates, a wide brimmed white hat shadowing her eyes, shopping bags at her feet. She stands before a shop window with one hand flat on the glass and her reflection overlapping the display.\n\nHer mouth is soft and uncertain, her chin turns toward her own reflection, and her red eyes are wide.\n\nA clean shopping street with a bright display window, a mannequin in a white dress behind the glass, and a quiet pavement. The awning above is out of the crop.\n\nClean daylight and shop interior glow. The glass shows her twice over the dress. The frame holds bone white and black; her white hat picks the brightest edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-MODERNIAG03",
        "title": "모더니아 원작 03 · 눈 내리는 폐허 · LoRA 0.5",
        "category": "모더니아",
        "shot": "wide",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "모더니아",
          "원작 재현",
          "원작 배경"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, modernia, nikke, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space from knee height, angled up on an 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of snow, the snow drift at her boots carrying the lens height.\n\nAn anime illustration of Modernia, a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders. A slim frame with soft shoulders. The faint red glow at her collar is her own signature piece on every card. She is Modernia from Nikke. Her palette stays bone white, black and crimson. 1.2::a soft oval face, red eyes and long white hair with a straight fringe stay exactly the same::\n\nHer white and crimson suit with the shoulder plates, a long white coat over it, snow settling in her white hair. She stands alone in an empty snowfield with her arms at her sides and her face turned up to the falling snow.\n\nHer mouth parts slightly, her chin lifts, and her red eyes soften.\n\nA snow-covered ruin with a half-buried bus, a leaning lamppost, and snow falling through the whole frame. The white sky blends into the ground.\n\nThe snow holds a hundred small shadows in flat snow light and a faint rose horizon. Bone white and crimson set the palette, and her coat hem keeps the one note. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      }
    ]
  },
  {
    title: "명조: 워더링 웨이브",
    anime: [
      {
        "id": "KA-V93-YINLING01",
        "title": "음림 원작 01 · 은실 인형 술 · LoRA 0.5",
        "category": "음림",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "음림",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yinlin, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away from knee height, angled up on a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of stone, the temple flags at her heels carrying the lens height.\n\nAn anime illustration of Yinlin, a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists. A tall slim frame with a narrow waist. The silver rings stacked at her wrists is her own signature piece on every card. She is Yinlin from Wuthering Waves. Her palette stays crimson, silver and black. 1.2::an oval face, emerald eyes and long wavy crimson hair stay exactly the same::\n\nHer crimson and black gown with the silver rings stacked at her wrists, thin silver threads running from her fingers to the air. She throws both hands out with silver threads snapping taut toward four points around her.\n\nHer mouth curves in a cold smile, her chin stays level, and her eyes narrow with calculation.\n\nA stone temple courtyard with broken pillars, red dust in the air, and puppets hanging from threads along the wall. The sky is a hot white above the ruin.\n\nHard dusty sunlight and silver thread glints, and the threads catch light like wire. Crimson and silver carry the frame, and her wrist rings catch the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-CHANGLIG01",
        "title": "장리 원작 01 · 화염 검무 · LoRA 0.5",
        "category": "장리",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "장리",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, changli, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach from knee height, angled up on a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of bricks, the courtyard bricks at her feet carrying the lens height.\n\nAn anime illustration of Changli, an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair. A tall graceful frame with a long neck. The phoenix feather pinned in her hair is her own signature piece on every card. She is Changli from Wuthering Waves. Her palette stays ivory, crimson and gold. 1.2::a long oval face, amber-red eyes and ivory hair tipped crimson stay exactly the same::\n\nHer ivory and crimson robes with the gold phoenix feather pinned in her hair, a narrow blade wreathed in fire held in one hand. She spins through a burning arc with the blade trailing fire and her sleeve sweeping wide.\n\nHer mouth is calm, her chin turns with the spin, and her eyes hold a steady gold light.\n\nA walled courtyard at night with a burning brazier, scorch marks across the bricks, and embers drifting up. The wall and sky above are dark.\n\nFire orange from below and cool night light from above, and the blade throws orange across the bricks. Ivory and crimson carry the frame, and her phoenix feather catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-CAMELLYAG01",
        "title": "카멜리아 원작 01 · 꽃밭의 덩굴 · LoRA 0.5",
        "category": "카멜리아",
        "shot": "wide",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "카멜리아",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, camellya, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off from knee height, angled up on an 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of petals, the petal drift at her knees carrying the lens height.\n\nAn anime illustration of Camellya, a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear. A tall lean frame with a narrow waist. The single red camellia above her ear is her own signature piece on every card. She is Camellya from Wuthering Waves. Her palette stays bone white, crimson and black. 1.2::a narrow jaw, ruby red eyes and white hair tipped crimson stay exactly the same::\n\nHer bone-white and crimson dress with the single crimson camellia above her ear, thorned vines rising from the ground around her. She stands with one arm raised as vines burst upward in a ring and petals swirl around her.\n\nHer mouth is open in a delighted laugh, her chin tilts back, and her eyes are wide and wild.\n\nA ruined garden overgrown with red camellias, a broken stone arch behind her, and petals filling the air. The open sky above the arch is pale.\n\nSoft overcast with red petals glowing, and the wet petals shine across the ground. Bone white and crimson carry the frame, and her camellia catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-SHOREKEEPERG01",
        "title": "파수인 원작 01 · 데이터의 바다 · LoRA 0.5",
        "category": "파수인",
        "shot": "wide",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "파수인",
          "원작 재현",
          "원작 배경"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, the shorekeeper, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end from knee height, angled up on an 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of water, the shallow water at her ankles carrying the lens height.\n\nAn anime illustration of The Shorekeeper, a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders. A tall weightless frame with straight shoulders. The blue butterflies circling her shoulders are her own signature pieces on every card. She is The Shorekeeper from Wuthering Waves. Her palette stays ice blue, bone white and aquamarine. 1.2::a still oval face, aquamarine eyes and pale ice-blue hair stay exactly the same::\n\nHer ice blue and bone-white gown trailing into the water, blue butterflies circling her shoulders, her hair floating as if weightless. She stands ankle-deep on a still mirror of water with one hand raised and a butterfly landing on her finger.\n\nHer mouth is calm and faint, her chin lifts slowly, and her eyes glow pale aquamarine.\n\nAn endless shallow sea that mirrors a starless void, floating stone fragments overhead, and blue butterflies drifting across the water. The horizon melts into white.\n\nCold luminous blue from the water itself, and the water mirrors her figure perfectly. Ice blue and bone white carry the frame, and her butterflies catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-CHISHAG01",
        "title": "치샤 원작 01 · 금기의 붉은 매듭 · LoRA 0.5",
        "category": "치샤",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "치샤",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, chisha, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the altar rail at her hip carrying the lens height.\n\nAn anime illustration of Chisha, a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists. A tall strong frame with square shoulders. The red cords wrapped around her wrists is her own signature piece on every card. She is Chisha from Wuthering Waves. Her palette stays black, gold and crimson. 1.2::a firm jaw, gold eyes and long dark hair with gold ornaments stay exactly the same::\n\nHer black brocade coat with the gold embroidery and crimson lining, crimson cords wrapped around both wrists, a folded talisman burning at her fingertips. She holds a burning talisman between two fingers and flicks it forward, the crimson cords snapping tight around her arms.\n\nHer mouth is thin and certain, her chin is low, and her eyes glow gold.\n\nA dark shrine hall with a gold altar, hanging talismans, and incense smoke curling through the air. The ceiling beams vanish into smoke above.\n\nAltar candles and burning paper, and the gold altar carries a wavering flame. Black and gold carry the frame, and her red cords catch the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-YINLING02",
        "title": "음림 원작 02 · 인형극장의 관객 · LoRA 0.5",
        "category": "음림",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "음림",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yinlin, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back at eye level with an 85mm lens, framing from the crown of her head to mid-thigh, above the knee; the theatre seat back at her shoulder fixes the camera height.\n\nAn anime illustration of Yinlin, a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists. A tall slim frame with a narrow waist. The silver rings stacked at her wrists is her own signature piece on every card. She is Yinlin from Wuthering Waves. Her palette stays crimson, silver and black. 1.2::an oval face, emerald eyes and long wavy crimson hair stay exactly the same::\n\nHer crimson gown with the silver rings, a small puppet resting on her knee, one hand lifted to work its strings. She sits alone in a theatre box with the puppet dancing on her fingers and her chin resting on her other hand.\n\nHer mouth is a small pleased curve, her chin tips toward the stage, and her eyes watch her own puppet.\n\nA red theatre box with velvet seats, a gold rail at the front, and a lit stage far below. The curtain folds above are deep red.\n\nStage light from below and red velvet bounce. The gold rail takes a thin warm line. The frame holds crimson and silver; her puppet picks the brightest edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-CHANGLIG02",
        "title": "장리 원작 02 · 등불 시장 · LoRA 0.5",
        "category": "장리",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "장리",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, changli, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away at eye level with a 50mm lens, framing from the crown of her head to mid-thigh, above the knee; the stall counter at her wrist fixes the camera height.\n\nAn anime illustration of Changli, an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair. A tall graceful frame with a long neck. The phoenix feather pinned in her hair is her own signature piece on every card. She is Changli from Wuthering Waves. Her palette stays ivory, crimson and gold. 1.2::a long oval face, amber-red eyes and ivory hair tipped crimson stay exactly the same::\n\nHer ivory robes with the crimson sash and the phoenix feather, a paper lantern held up in one hand. She lifts a paper lantern to look at the painting on it with her other hand supporting the base.\n\nHer mouth softens, her chin tips toward the lantern, and her eyes warm.\n\nA night market street with lanterns strung overhead, steam from food stalls, and crowds in soft blur. The lantern line runs above the frame.\n\nHundreds of warm lanterns and a cool night sky. The lantern paper glows from inside. The frame holds ivory and crimson; her lantern picks the brightest edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-CAMELLYAG02",
        "title": "카멜리아 원작 02 · 온실의 가위 · LoRA 0.5",
        "category": "카멜리아",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "카멜리아",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, camellya, wuthering waves, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away at eye level with an 85mm lens, framing from the crown of her head to mid-thigh, above the knee; the potting bench at her elbow fixes the camera height.\n\nAn anime illustration of Camellya, a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear. A tall lean frame with a narrow waist. The single red camellia above her ear is her own signature piece on every card. She is Camellya from Wuthering Waves. Her palette stays bone white, crimson and black. 1.2::a narrow jaw, ruby red eyes and white hair tipped crimson stay exactly the same::\n\nHer bone-white dress with the crimson corset line, garden shears in one hand and a cut camellia stem in the other. She sits at a potting bench trimming thorns from a stem with the shears held carefully.\n\nHer mouth hums a small tune, her chin tilts at the flower, and her eyes are half fond.\n\nA glass greenhouse full of camellias with condensation on the panes and terracotta pots along the bench. The glass roof blurs the light above.\n\nGreen filtered light through wet glass. The wet panes scatter the light. The frame holds bone white and crimson; her shears picks the brightest edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      }
    ]
  },
  {
    title: "Fate/Grand Order",
    anime: [
      {
        "id": "KA-V93-ARTORIAG01",
        "title": "아르토리아 원작 01 · 엑스칼리버 전개 · LoRA 0.5",
        "category": "아르토리아",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "아르토리아",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, artoria pendragon, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out from knee height, angled up on a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of grass, the torn grass at her boots carrying the lens height.\n\nAn anime illustration of Artoria Pendragon, a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar. A small compact frame with straight shoulders. The short strand standing at her crown is her own signature piece on every card. She is Artoria Pendragon from Fate/Grand Order. Her palette stays blonde, navy and white. 1.2::a round face, emerald green eyes and a blonde braided bun stay exactly the same::\n\nHer navy and white battle dress under polished armour, her blonde hair bound up with the short strand at her crown, the holy sword raised overhead in both hands. She stands with the sword lifted straight up and both feet planted as golden light gathers along the blade.\n\nHer mouth is set, her chin is up, and her eyes are clear and hard.\n\nA trampled battlefield of grass with broken spears, a torn banner, and the sky split by a golden beam. The horizon is flat and far.\n\nGolden sword light and a cold blue sky, and the armour plates catch the gold. Navy and white carry the frame, and her sword catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-ARTORIAG02",
        "title": "아르토리아 원작 02 · 성검 앞의 식사 · LoRA 0.5",
        "category": "아르토리아",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "아르토리아",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, artoria pendragon, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off at eye level with a 50mm lens, framing from the crown of her head to mid-thigh, above the knee; the camp table at her waist fixes the camera height.\n\nAn anime illustration of Artoria Pendragon, a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar. A small compact frame with straight shoulders. The short strand standing at her crown is her own signature piece on every card. She is Artoria Pendragon from Fate/Grand Order. Her palette stays blonde, navy and white. 1.2::a round face, emerald green eyes and a blonde braided bun stay exactly the same::\n\nHer white blouse with the navy vest and the loose tie, the armour set aside on a stand, a bowl of stew held in both hands. She sits at a camp table with the bowl raised and her cheeks slightly full.\n\nHer mouth pauses mid-bite, her chin lifts, and her eyes widen at being seen.\n\nA camp tent with a folding table, a bedroll in the corner, and the sword leaning against a stand. The canvas roof slopes low above.\n\nLantern light warm through canvas. The stew surface holds a small flame. The frame holds navy and white; her bowl picks the brightest edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-JEANNEG01",
        "title": "잔느 얼터 원작 01 · 흑기의 깃발 · LoRA 0.5",
        "category": "잔느 얼터",
        "shot": "wide",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "잔느 얼터",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jeanne d'arc (alter), fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side from knee height, angled up on an 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of ash, the ash plain at her boots carrying the lens height.\n\nAn anime illustration of Jeanne d'Arc Alter, a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow. A tall lean frame with square shoulders. The black headpiece across her brow is her own signature piece on every card. She is Jeanne d'Arc Alter from Fate/Grand Order. Her palette stays silver, black and amber. 1.2::a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair stay exactly the same::\n\nHer black and silver armour with the amber lining, the black headpiece across her brow, a tattered black banner raised in one hand. She plants the banner pole and swings it forward, ash scattering from the cloth.\n\nHer mouth is a hard line, her chin lifts, and her amber eyes burn.\n\nA burnt plain with stakes and ash, a red moon low on the horizon, and black smoke rolling across the ground. The sky is a deep bruised red.\n\nRed moon glow and fire light along the ground, and the banner cloth throws red highlights. Black and amber carry the frame, and her banner catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-JEANNEG02",
        "title": "잔느 얼터 원작 02 · 불탄 성당 · LoRA 0.5",
        "category": "잔느 얼터",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "잔느 얼터",
          "원작 재현",
          "원작 배경"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, jeanne d'arc (alter), fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left at eye level with an 85mm lens, framing from the crown of her head to mid-thigh, above the knee; the pew end at her hip fixes the camera height.\n\nAn anime illustration of Jeanne d'Arc Alter, a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow. A tall lean frame with square shoulders. The black headpiece across her brow is her own signature piece on every card. She is Jeanne d'Arc Alter from Fate/Grand Order. Her palette stays silver, black and amber. 1.2::a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair stay exactly the same::\n\nHer black armour half unbuckled with the silver mail showing, the headpiece pushed back, soot smeared across one cheek. She stands among broken pews with one gauntlet hanging at her side and the banner furled against her shoulder.\n\nHer mouth is tight and quiet, her chin turns to the broken altar, and her eyes hold something unsaid.\n\nA burnt church with collapsed roof beams, night light through the broken window, and ash drifting down. The sky shows through the ruined roof.\n\nCold night light through the hole in the roof. The wet stone floor holds a pale moon. The frame holds silver and black; her furled banner picks the brightest edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-ISHTARG01",
        "title": "이슈타르 원작 01 · 보석 마안 개방 · LoRA 0.5",
        "category": "이슈타르",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "이슈타르",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ishtar, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out from knee height, angled up on a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of sand, the temple sand at her heels carrying the lens height.\n\nAn anime illustration of Ishtar, a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands. A tall hourglass frame with a narrow waist. The golden crown headpiece in her hair is her own signature piece on every card. She is Ishtar from Fate/Grand Order. Her palette stays black, gold and crimson. 1.2::an oval face, crimson eyes and long black twin tails under a golden crown stay exactly the same::\n\nHer black and gold dress with the crimson sash, the golden crown headpiece, a bow of light drawn back and a gem glowing between her brows. She draws the bow of light to full draw with her body turned and one heel lifted.\n\nHer mouth is a confident smirk, her chin aims down the arrow, and her eyes shine gold.\n\nA desert temple platform with broken columns, sand blowing across the tiles, and a vast sky of stars overhead. The open air runs wide.\n\nGem light gold on her face and starlight behind, and the sand mirrors the gold glow. Black and gold carry the frame, and her crown catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-ISHTARG02",
        "title": "이슈타르 원작 02 · 보석점 계산대 · LoRA 0.5",
        "category": "이슈타르",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "이슈타르",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, ishtar, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space at eye level with a 50mm lens, framing from the crown of her head to mid-thigh, above the knee; the shop counter at her hands fixes the camera height.\n\nAn anime illustration of Ishtar, a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands. A tall hourglass frame with a narrow waist. The golden crown headpiece in her hair is her own signature piece on every card. She is Ishtar from Fate/Grand Order. Her palette stays black, gold and crimson. 1.2::an oval face, crimson eyes and long black twin tails under a golden crown stay exactly the same::\n\nHer gold and black gown with the crimson sash, a jewelled necklace held up to the light, her crown headpiece slightly askew. She holds a necklace up with both hands and tilts her head to judge the sparkle.\n\nHer mouth is open in delight, her chin lifts, and her eyes shine like the gems.\n\nA small jewellery shop with velvet trays, a brass scale, and a lamp hanging low over the counter. The shelves behind are crowded with boxes.\n\nOne warm lamp on the gems. The gems throw colored dots across her cheek. The frame holds gold and crimson; her necklace picks the brightest edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-SCATHACHG01",
        "title": "스카사하 원작 01 · 룬 창 강림 · LoRA 0.5",
        "category": "스카사하",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "스카사하",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, scathach, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away from knee height, angled up on a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of stone, the stone circle at her heels carrying the lens height.\n\nAn anime illustration of Scathach, a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard. A tall strong frame with long limbs. The silver chain across her shoulder guard is her own signature piece on every card. She is Scathach from Fate/Grand Order. Her palette stays wine red, silver and black. 1.2::a long narrow face, crimson eyes and long wine-red hair tied back stay exactly the same::\n\nHer wine red bodysuit under black leather armour, the silver chain across her shoulder guard, a long red spear raised and runes burning in the air. She stands at the centre of a rune circle with the spear point down and her other hand open, red runes orbiting her.\n\nHer mouth is cool and still, her chin lowers, and her red eyes watch without warmth.\n\nA stone ritual ring on a dark moor with standing stones, cold mist on the ground, and a purple sky overhead. The stones run out of the top of the frame.\n\nRune red glow and cold mist blue, and the wet stones carry red runes. Wine red and black carry the frame, and her silver chain catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-SCATHACHG02",
        "title": "스카사하 원작 02 · 훈련장의 가르침 · LoRA 0.5",
        "category": "스카사하",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "스카사하",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, scathach, fate/grand order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away at eye level with a 35mm lens, framing from the crown of her head to mid-thigh, above the knee; the training rail at her hip fixes the camera height.\n\nAn anime illustration of Scathach, a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard. A tall strong frame with long limbs. The silver chain across her shoulder guard is her own signature piece on every card. She is Scathach from Fate/Grand Order. Her palette stays wine red, silver and black. 1.2::a long narrow face, crimson eyes and long wine-red hair tied back stay exactly the same::\n\nHer wine red suit with the leather training straps, the spear resting across her shoulders and both hands draped over it. She leans on the spear across her shoulders with her weight on one leg and her chin tilted at a student.\n\nHer mouth curves slightly, her chin points at the training dummy, and her eyes are amused.\n\nA training yard with straw dummies, a rack of wooden spears, and a low stone wall. The sky above the wall is grey and calm.\n\nFlat morning light and dust in the yard. The spear tip holds a small white point. The frame holds wine red and silver; her spear picks the brightest edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      }
    ]
  },
  {
    title: "귀멸의 칼날",
    anime: [
      {
        "id": "KA-V93-SHINOBUG01",
        "title": "시노부 원작 01 · 나비의 춤 · LoRA 0.5",
        "category": "시노부",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "시노부",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out from knee height, angled up on a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of tiles, the tiled floor at her sandals carrying the lens height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nHer black demon slayer uniform with the haori patterned in butterfly purple, the butterfly hair ornament at the back of her head, a thin nichirin blade held in a reverse grip. She darts forward with the blade low and her haori spread like wings, one foot barely touching the tiles.\n\nHer mouth smiles without warmth, her chin stays level, and her eyes are flat and dark.\n\nA tiled courtyard at night with a paper lantern, a fallen demon form at the edge, and purple butterfly shapes drifting in the air. The wall behind is dark.\n\nLantern glow and violet shimmer, and the tiles hold a thin gold line. Butterfly purple holds the frame with violet, and the ornament at her nape catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-SHINOBUG02",
        "title": "시노부 원작 02 · 약방의 웃는 얼굴 · LoRA 0.5",
        "category": "시노부",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "시노부",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away at eye level with an 85mm lens, framing from the crown of her head to mid-thigh, above the knee; the medicine shelf at her shoulder fixes the camera height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nHer demon slayer uniform under the butterfly haori, a row of small bottles set out on the bench and a mortar in her hand. She grinds herbs in a mortar while looking up over her shoulder with a fixed smile.\n\nHer mouth is stretched in a pleasant smile, her chin turns, and her eyes stay cold and unreadable.\n\nA small pharmacy room with shelves of labelled bottles, a hanging cloth door, and sunlight falling through a high window. The beams above are dark wood.\n\nHigh daylight and herb dust. The glass bottles throw green spots. The frame holds violet and black; her mortar picks the brightest edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-SHINOBUG03",
        "title": "시노부 원작 03 · 등나무 아래 · LoRA 0.5",
        "category": "시노부",
        "shot": "wide",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "시노부",
          "원작 재현",
          "원작 배경"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off from knee height, angled up on an 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of petals, the wisteria petals at her feet carrying the lens height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nHer butterfly haori over the uniform, sandals and strapped shins, one hand lifted to touch a hanging wisteria cluster. She stands under a wisteria tree with one hand raised to the flowers and her head tipped back.\n\nHer mouth is small and quiet, her chin lifts into the flowers, and her eyes are far away.\n\nA wisteria grove in full bloom with purple clusters hanging heavy, lantern light between the trunks, and petals on the path. The canopy fills the top of the frame.\n\nThe lanterns glow among the petals in dusk violet light through the flowers. Butterfly purple over violet sets the palette, and her haori keeps the one note. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-SHINOBUG04",
        "title": "시노부 원작 04 · 독침 일격 · LoRA 0.5",
        "category": "시노부",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "시노부",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, shinobu kocho, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach from knee height, angled up with a 50mm lens, framing from the crown of her head to a point just above her knees; the low branch at her shoulder fixes the camera height.\n\nAn anime illustration of Shinobu Kocho, a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head. A small light frame with narrow shoulders. The butterfly hair ornament at the back of her head is her own signature piece on every card. She is Shinobu Kocho from Kimetsu no Yaiba. Her palette stays violet, black and butterfly purple. 1.2::a round face, violet eyes and black hair fading to purple at the tips stay exactly the same::\n\nHer uniform and butterfly haori with the sleeves tied back, the thin blade thrust forward, a spray of purple droplets following it. She lunges with the thin blade extended and her body low, the haori snapping behind her.\n\nHer mouth is still smiling, her chin points down the blade, and her eyes are sharp and cold.\n\nA forest clearing at night with a broken wooden fence, purple mist at the roots, and a few butterflies in the dark. The trees crowd the edges.\n\nNight light through leaves and violet mist, while the wet blade holds a moon point. Violet and black carry the frame, her blade taking the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-MITSURIG01",
        "title": "미츠리 원작 01 · 연애의 숨결 · LoRA 0.5",
        "category": "미츠리",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "미츠리",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left from knee height, angled up on an 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of boards, the wooden floor at her heels carrying the lens height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nHer black uniform with the haori and the green-tipped pink braid over her shoulder, a flexible whip-like blade uncoiling in a spiral. She spins on one heel with the whip blade cutting a wide pink arc around her.\n\nHer mouth is set with effort, her chin follows the spin, and her eyes are bright and determined.\n\nA wooden hall with paper screens on both sides, torn shoji panels, and dust in the air. The beams above are dark and close.\n\nPaper screen light and a pink blade glow, and the polished floor carries the pink arc. Pink and catmint green carry the frame, and her braid catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V93-MITSURIG02",
        "title": "미츠리 원작 02 · 식사 시간 · LoRA 0.5",
        "category": "미츠리",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "미츠리",
          "원작 재현",
          "애니 상황"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back at eye level with a 50mm lens, framing from the crown of her head to mid-thigh, above the knee; the low table at her knees fixes the camera height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nHer black uniform with the haori hung behind her, the braid over one shoulder, chopsticks held over a steaming bowl. She sits on a cushion at a low table with the chopsticks lifted and her cheeks already full.\n\nHer mouth is chewing happily, her chin tips up, and her eyes curve into crescents.\n\nA simple inn room with a low table of dishes, a tea pot steaming, and a shoji screen open to a garden. The ceiling is plain wood.\n\nWarm lamp and open garden light. The soup surface holds a small lamp. The frame holds pink and white; her chopsticks picks the brightest edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-MITSURIG03",
        "title": "미츠리 원작 03 · 하시라 합동 훈련 · LoRA 0.5",
        "category": "미츠리",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "미츠리",
          "원작 재현",
          "원작 의상"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end from knee height, angled up on a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of dirt, the packed dirt at her sandals carrying the lens height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nHer demon slayer uniform with the short haori, strapped shins, and the green-tipped pink braid swinging out as she moves, a wooden practice blade in both hands. She sweeps the practice blade through a rising cut with her hips turned and her back foot driving.\n\nHer mouth is open on a breath, her chin lifts with the cut, and her eyes are focused and clear.\n\nA training ground of packed dirt with wooden posts, a low fence, and a mountain ridge in the distance. The sky is wide and bright above.\n\nThe sweat on the practice blade glints in clear morning light and dust from her feet. Pink and catmint green set the palette, and her practice blade keeps the one note. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V93-MITSURIG04",
        "title": "미츠리 원작 04 · 꽃가게 앞 · LoRA 0.5",
        "category": "미츠리",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "미츠리",
          "원작 재현",
          "원작 의상"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, kanroji mitsuri, kimetsu no yaiba, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back at eye level with an 85mm lens, framing from the crown of her head to a point just above her knees; the flower bucket at her hip fixes the camera height.\n\nAn anime illustration of Kanroji Mitsuri, a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder. A light frame with soft shoulders. The green-tipped pink braid over her shoulder is her own signature piece on every card. She is Kanroji Mitsuri from Kimetsu no Yaiba. Her palette stays pink, catmint green and black. 1.2::a soft round face, bright green eyes and a pink braid tipped green stay exactly the same::\n\nA pale pink kimono with the catmint-green obi borrowed for an errand, the braid pinned up, a bundle of cut flowers in her arms. She stands at a flower stall hugging a bundle of blossoms with her chin just above the petals.\n\nHer mouth is a soft happy curve, her chin dips to the flowers, and her eyes shine.\n\nA street flower stall with buckets of blossoms, a striped awning, and a bicycle leaning on the kerb. The awning edge cuts the top of the frame.\n\nSoft street light and petal color, while the water in the buckets ripples bright. Pink and catmint green carry the frame, her obi taking the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      }
    ]
  }
];

if (typeof module !== 'undefined') module.exports = { ANIME_V93_WORKS };
