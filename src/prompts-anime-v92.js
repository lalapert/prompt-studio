// 카라 애니메(v92) 원작 재현 + 원작 성인 카드 — scripts/generate-anime-v92.mjs 가 생성한다. 직접 고치지 말 것.
// 성민 님 지시(2026-12-10 세린 부전달) 3번: 원작 의상·배경·전투 재현 카드를 새로 추가하고,
// 성인 카드는 성인 캐릭터만 원작 의상으로 넣는다. 기존 카드(v73·v75)는 건드리지 않는다.
// 일반 28장(호시노·시로코·아리스·미카) · 성인 12장(마키마·히메노·요르·티파·2B·라이덴 쇼군).

const ANIME_V92_WORKS = [
  {
    title: "블루 아카이브",
    anime: [
      {
        "id": "KA-V92-HOSHINOG01",
        "title": "호시노 원작 01 · 아비도스 교복 · LoRA 0.5",
        "category": "호시노",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "호시노",
          "원작 재현",
          "원작 의상"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away at eye level on an 85mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the desk edge at her hip carrying the lens height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nA white short-sleeved blouse with a navy necktie, a navy pleated skirt and white canvas sneakers, a navy hair clip above one ear. She sits on the edge of a school desk with her elbows on her knees and turns a pencil between two fingers.\n\nHer mouth rests in a lazy half smile, her chin settles on one palm, and her eyes drift toward the window.\n\nAn Abydos classroom with desks pushed into two rows, a chalkboard of half-erased equations, and a drift of sand along the window frame. The back wall stops short of the ceiling.\n\nLate morning sun through dusty glass, and the chalkboard gives back a soft grey sheen. White and navy carry the frame, and her necktie catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-HOSHINOG02",
        "title": "호시노 원작 02 · 후드 집업 · LoRA 0.5",
        "category": "호시노",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "호시노",
          "원작 재현",
          "원작 의상"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right at eye level with a 50mm lens, framing from the crown of her head to both boots with paving beneath them; the bicycle rack at her thigh fixes the camera height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nAn oversized navy hoodie over a white tee, faded navy shorts and white running shoes, a thin pink cord around her wrist. She walks with both hands pushed into her hoodie pocket and one shoulder dipped forward.\n\nHer mouth stays closed and easy, her chin tilts down toward the path, and her eyes watch her own shoes.\n\nA paved school lane beside a bicycle rack, a watering can left on the low wall, and the desert bleeding pale at the horizon. Open air fills the top of the frame.\n\nFlat afternoon light with a warm edge. The painted wall throws back a dull glow. The frame holds navy and white; her hood cord picks the brightest edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-HOSHINOG03",
        "title": "호시노 원작 03 · 대책위 재킷 · LoRA 0.5",
        "category": "호시노",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "호시노",
          "원작 재현",
          "원작 의상"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 35mm lens; the frame opens on the top of her hair and closes at the middle of her thigh, the folding table at her elbow carrying the lens height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nA navy blazer over a white shirt with the tie loosened, a navy skirt and white socks in loafers, a pink sticker on the lapel. She leans back in a folding chair with one ankle crossed over the other knee and a stack of forms in one hand.\n\nHer mouth quirks at one corner, her chin lifts off her collar, and her eyes slide toward the door.\n\nThe Abydos student council room with a single ceiling fan, cardboard boxes stacked against the wall, and a map of the district pinned over a cracked patch. The ceiling is left in shadow.\n\nThe laminate table carries a thin band of glare in a single warm bulb and the fan blade cutting it. Navy and white set the palette, and her loosened tie keeps the one note. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-HOSHINOG04",
        "title": "호시노 원작 04 · 폐허 거리 · LoRA 0.5",
        "category": "호시노",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "호시노",
          "원작 재현",
          "원작 배경"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out from knee height, angled up with an 28mm lens, framing from the crown of her head to both boots with sand beneath them; the buried bus step at her knee fixes the camera height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nA white shirt with rolled sleeves, a navy necktie worn loose, a navy skirt and white sneakers dusted with sand. She stands at the open door of a half-buried bus and rests one hand on its rusted frame.\n\nHer mouth stays level, her chin turns after a sound down the street, and her eyes narrow against the glare.\n\nA ruined Abydos street with a bus sunk to its windows in sand, a bent road sign, and shell-pocked walls on both sides. The sky opens wide above the rubble.\n\nHard noon sun and long blue shadows, while the bus chrome throws a white splinter of light. White and navy carry the frame, her rolled sleeve taking the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-HOSHINOG05",
        "title": "호시노 원작 05 · 사막 고속도로 · LoRA 0.5",
        "category": "호시노",
        "shot": "wide",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "호시노",
          "원작 재현",
          "원작 배경"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off at eye level on an 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of asphalt, the guardrail at her waist carrying the lens height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nA white tank top under an open navy shirt, navy shorts and white sneakers, a pink bandana tied at her wrist. She leans back against the guardrail with both elbows hooked over it and one knee bent.\n\nHer mouth opens on a slow breath, her chin tips up to the sky, and her eyes follow a distant dust trail.\n\nA two-lane desert highway running to a white horizon, a toppled mile marker at her feet, and heat shimmer rising off the asphalt. The sky holds the upper half alone.\n\nLow sun raking across the asphalt over the asphalt mirrors a hot white streak. Her bandana takes the light while white and navy hold the frame. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-HOSHINOG06",
        "title": "호시노 원작 06 · 옥상 엄호 · LoRA 0.5",
        "category": "호시노",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "호시노",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left from knee height, angled up with a 35mm lens, framing from the crown of her head to the middle of her thigh; the parapet at her waist fixes the camera height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nA white shirt with the sleeves rolled to the elbow, a navy necktie, a navy skirt and white sneakers, a canvas strap across her chest. She braces a pump shotgun against her shoulder and racks the slide with her free hand.\n\nHer mouth presses flat, her chin tucks behind the stock, and her eyes stay locked down the sight line.\n\nA school rooftop with a low parapet, a water tank on steel legs, and empty shell casings scattered on the concrete. The sky is a hard blank above her.\n\nThe water tank flashes a dull highlight, flat daylight and a burst of muzzle glare. Her canvas strap keeps one bright note, and white with navy fills the rest. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V92-HOSHINOG07",
        "title": "호시노 원작 07 · 모래 폭풍 엄폐 · LoRA 0.5",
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
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach from knee height, angled up on a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of grit, the broken block at her feet carrying the lens height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nA white blouse with the cuffs buttoned, a navy skirt over white shorts, white sneakers and a pink scarf wrapped across her mouth. She crouches behind a broken concrete block and feeds shells into the shotgun one at a time.\n\nHer mouth hides behind the scarf, her chin dips to her chest, and her eyes cut toward the open street.\n\nA street corner swallowed by blowing sand, a fallen traffic light half-buried nearby, and a wall of grit closing the view at both ends. The air itself fills the frame.\n\nDiffused sand light in a brown haze and the shotgun barrel keeps one bright line together. White and navy divide the frame, and her scarf marks the edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V92-HOSHINOG08",
        "title": "호시노 원작 08 · 지하 기록고 · LoRA 0.5",
        "category": "호시노",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "호시노",
          "원작 재현",
          "원작 배경"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end at eye level with an 28mm lens, framing from the crown of her head to mid-thigh, above the knee; the filing shelf at her shoulder fixes the camera height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nA white shirt with the collar open, a navy necktie hanging loose, a navy skirt and white shoes, a lantern hooked on her belt. She stands between two filing shelves with one drawer pulled open and a folder balanced on her forearm.\n\nHer mouth stays small and still, her chin lowers to the folder, and her eyes move along a line of dates.\n\nAn underground archive below the school with steel shelves, labelled boxes, and a bare bulb swinging at the far end. The ceiling presses low over the aisle.\n\nDamp concrete holds a dim gold pool under one bare bulb and the lantern at her belt. Navy and white share the frame, and her lantern hook holds the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-SHIROKOG01",
        "title": "시로코 원작 01 · 아비도스 교복 · LoRA 0.5",
        "category": "시로코",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "시로코",
          "원작 재현",
          "원작 의상"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the window ledge at her hip carrying the lens height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nA white blouse with a blue ribbon tie, a navy pleated skirt and white sneakers, a thin blue hair tie at her nape. She stands at an open window with both hands braced on the sill and looks out over the yard.\n\nHer mouth sits in a flat line, her chin lifts a little, and her eyes track something small in the distance.\n\nA classroom wall of windows with one pane propped open, a row of empty lockers behind her, and sand heaped against the outer wall. The far ceiling stays out of the crop.\n\nClear morning light from the side, and the glass throws a pale square on the floor. White and navy carry the frame, and her ribbon tie catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-SHIROKOG02",
        "title": "시로코 원작 02 · 자전거 · LoRA 0.5",
        "category": "시로코",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "시로코",
          "원작 재현",
          "원작 의상"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back at eye level with a 35mm lens, framing from the crown of her head to both boots with grit beneath them; the bicycle pedal at her knee fixes the camera height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nA white shirt with the sleeves pushed up, a navy skirt and blue sneakers, a blue scarf knotted at her throat. She straddles her bicycle at the school gate with one foot on the pedal and both hands on the bars.\n\nHer mouth stays closed, her chin turns over her shoulder, and her eyes hold the road behind her.\n\nA school gate of rusted bars with a bicycle leaning at the curb, a canvas bag strapped to the rear rack, and the desert road running past. Open sky sits above the gate.\n\nEarly sun and long thin shadows. The bicycle bell catches one bright point. The frame holds white and navy; her scarf knot picks the brightest edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-SHIROKOG03",
        "title": "시로코 원작 03 · 사막 도로 · LoRA 0.5",
        "category": "시로코",
        "shot": "wide",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "시로코",
          "원작 재현",
          "원작 배경"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away from knee height, angled up on an 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of tarmac, the road line at her boots carrying the lens height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nA white blouse with a blue ribbon, a navy skirt and blue boots, a canvas belt around her waist. She walks the centre line of an empty highway with her shadow thrown long to one side.\n\nHer mouth stays neutral, her chin drops toward the road, and her eyes narrow at the horizon.\n\nA cracked highway crossing open desert, a dead streetlight leaning at the shoulder, and heat lines rising off the tarmac. The emptiness runs to both edges.\n\nThe tarmac keeps a soft silver sheen in hard sun low behind her. White and navy set the palette, and her canvas belt keeps the one note. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-SHIROKOG04",
        "title": "시로코 원작 04 · 폐교 교실 · LoRA 0.5",
        "category": "시로코",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "시로코",
          "원작 재현",
          "원작 배경"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach at eye level with an 28mm lens, framing from the crown of her head to a point just above her knees; the desk frame at her hip fixes the camera height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nA white shirt with a blue tie, a navy skirt and white sneakers, a blue armband on one sleeve. She sits sideways on a desk with one leg swinging and a folded map open across her lap.\n\nHer mouth relaxes by a degree, her chin tips toward the map, and her eyes move across the marked streets.\n\nAn abandoned classroom with desks tipped on their sides, wind pushing a curtain through a broken window, and sand on the floorboards. The ceiling sags out of the top of the frame.\n\nSoft light through a broken window cut by a moving curtain, while the floorboards hold a pale strip of light. White and navy carry the frame, her armband taking the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-SHIROKOG05",
        "title": "시로코 원작 05 · 지하 서버실 · LoRA 0.5",
        "category": "시로코",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "시로코",
          "원작 재현",
          "원작 배경"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end at eye level on a 35mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the rack rail at her elbow carrying the lens height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nA white blouse with the top button open, a navy skirt and white shoes, a blue lanyard around her neck. She stands at an open server rack with a cable coiled over one forearm and a panel light blinking beside her.\n\nHer mouth stays quiet, her chin lowers toward the panel, and her eyes move from light to light.\n\nA narrow server room under the school with racks down both sides, dust in the cooling fans, and a bundle of cables taped along the floor. The aisle closes tight behind her.\n\nCool panel glow against a warm service lamp over the rack door mirrors a blue grid. Her lanyard takes the light while white and navy hold the frame. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-SHIROKOG06",
        "title": "시로코 원작 06 · 저격 엄호 · LoRA 0.5",
        "category": "시로코",
        "shot": "wide",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "시로코",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away from knee height, angled up with a 50mm lens, framing from the crown of her head to both boots with roof gravel beneath them; the bipod legs on the ledge fixes the camera height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nA white blouse with the sleeves down, a navy skirt with white shorts beneath, blue boots and a blue armband. She lies prone on a rooftop ledge with the rifle bipod planted and one eye behind the scope.\n\nHer mouth stays shut against the stock, her chin presses the cheek rest, and her eyes fix down the glass.\n\nA rooftop ledge above a ruined block, a spent casing next to the bipod, and the street laid out far below. The sky is a flat sheet above the parapet.\n\nThe scope lens holds a white glint, hard overhead sun and a hard shadow line. Her boot lace keeps one bright note, and white with navy fills the rest. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V92-SHIROKOG07",
        "title": "시로코 원작 07 · 거리 사격 · LoRA 0.5",
        "category": "시로코",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "시로코",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right from knee height, angled up on a 35mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the doorway frame at her hip carrying the lens height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nA white shirt with rolled sleeves, a navy necktie, a navy skirt and blue boots, a blue scarf pulled up to her chin. She stands at the edge of a doorway with the rifle stock in her shoulder and her finger straight along the guard.\n\nHer mouth is hidden behind the scarf, her chin stays low, and her eyes stay wide and fixed.\n\nA ruined street corner with sand drifted against a shop front, a fallen awning overhead, and empty road beyond the doorway. The wall fills the near edge.\n\nBright sun and deep door shadow and the shop glass keeps one dull plate together. White and navy divide the frame, and her scarf edge marks the edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V92-SHIROKOG08",
        "title": "시로코 원작 08 · 교정 달리기 · LoRA 0.5",
        "category": "시로코",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "시로코",
          "원작 재현",
          "원작 의상"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away at eye level with an 24mm lens, framing from the crown of her head to both boots with track beneath them; the track line under her shoes fixes the camera height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nA white tee under a navy track jacket, navy shorts and white running shoes, a blue headband across her brow. She runs along the track with her arms loose and one foot lifting off the line.\n\nHer mouth parts on a breath, her chin stays level, and her eyes look past the camera.\n\nA school running track beside a dry field, a bench and a line of water bottles at the edge, and sand blowing low across the lane. The sky stays open above the fence.\n\nThe track surface gives back a warm sheen under low afternoon sun from the west. Navy and white share the frame, and her headband holds the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-ARISG01",
        "title": "아리스 원작 01 · 밀레니엄 교복 · LoRA 0.5",
        "category": "아리스",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "아리스",
          "원작 재현",
          "원작 의상"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, aris, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away at eye level on an 85mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the lab bench edge at her waist carrying the lens height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA white tailored blazer over a white shirt, a navy ribbon tie, a navy pleated skirt and navy loafers, a white headband over her crown. She stands behind a lab bench with a game console held against her chest and both elbows tucked in.\n\nHer mouth curls into a small round smile, her chin lifts with open delight, and her eyes stay bright and fixed on something bright.\n\nA Millennium classroom of white lab benches, a stack of game cartridges at one corner, and a wall screen showing a blue grid. The ceiling runs clean above her.\n\nClean overhead light and soft fill, and the bench surface mirrors a pale blue block. White and navy carry the frame, and her ribbon tie catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-ARISG02",
        "title": "아리스 원작 02 · 게임센터 · LoRA 0.5",
        "category": "아리스",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "아리스",
          "원작 재현",
          "원작 의상"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, aris, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out at eye level with a 35mm lens, framing from the crown of her head to mid-thigh, above the knee; the cabinet ledge at her hip fixes the camera height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA white blouse under a navy sleeveless vest, a navy skirt and white sneakers, a white headband over her crown. She leans into an arcade cabinet with both hands on the control stick and her shoulder braced on the glass.\n\nHer mouth opens in a small gasp, her chin tips toward the screen, and her eyes track the light across it.\n\nA dim game centre with rows of cabinets, a token cup on the ledge, and blue screen light washing the aisle. The ceiling is lost above the cabinets.\n\nBlue cabinet glow and a warm lamp down the aisle. The screen light paints her collar. The frame holds white and navy; her token cup picks the brightest edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-ARISG03",
        "title": "아리스 원작 03 · 밀레니엄 교정 · LoRA 0.5",
        "category": "아리스",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "아리스",
          "원작 재현",
          "원작 배경"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, aris, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away from knee height, angled up on an 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of paving, the planter rim at her knee carrying the lens height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA white blazer over a white shirt with a navy ribbon, a navy skirt and navy loafers, a book under one arm. She stands on a clean paved courtyard with her weight on one hip and her free hand shading her eyes.\n\nHer mouth forms a soft open curve, her chin lifts into the light, and her eyes widen at the towers above.\n\nA Millennium courtyard of pale paving and glass towers, a planter of trimmed shrubs at the edge, and a copper plaque near her elbow. The towers cut the sky into strips.\n\nThe paving holds a cool white glare in bright reflected daylight off the glass. White and navy set the palette, and her book spine keeps the one note. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-ARISG04",
        "title": "아리스 원작 04 · 도서실 · LoRA 0.5",
        "category": "아리스",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "아리스",
          "원작 재현",
          "원작 배경"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, aris, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level with a 50mm lens, framing from the crown of her head to a point just above her knees; the shelf upright at her shoulder fixes the camera height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA white shirt under a navy cardigan, a navy skirt and white shoes, a white headband holding her fringe. She sits on the floor between two shelves with a book open across her knees and a finger under a line.\n\nHer mouth moves around a silent word, her chin drops toward the page, and her eyes stay wide and still.\n\nA quiet library aisle with tall shelves, a step stool at the far end, and a reading lamp on the floor beside her. The shelf tops close the frame above.\n\nLow reading-lamp glow in a dim aisle, while the polished floor carries a thin gold line. White and navy carry the frame, her cardigan button taking the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-ARISG05",
        "title": "아리스 원작 05 · 폐허 지구 · LoRA 0.5",
        "category": "아리스",
        "shot": "wide",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "아리스",
          "원작 재현",
          "원작 배경"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, aris, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off from knee height, angled up on an 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of rubble, the rubble rise at her feet carrying the lens height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA white shirt with the sleeves rolled, a navy skirt over white shorts, navy boots and a white headband. She stands on a heap of broken concrete with one hand raised flat above her brow and the other loose at her side.\n\nHer mouth stays slightly open, her chin turns along the street, and her eyes search the gaps between buildings.\n\nA collapsed city block with rebar bent out of broken walls, a dead vending machine on its side, and dust hanging in the air. The sky runs wide over the wreckage.\n\nHazy sunlight through dust over the vending glass holds a dull shine. Her rolled cuff takes the light while white and navy hold the frame. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-ARISG06",
        "title": "아리스 원작 06 · 레일건 충전 · LoRA 0.5",
        "category": "아리스",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "아리스",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, aris, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left from knee height, angled up with a 35mm lens, framing from the crown of her head to the middle of her thigh; the barricade at her waist fixes the camera height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA white combat blouse with a navy harness, a navy skirt and navy boots, a white headband across her brow. She braces a long railgun on a barricade with both hands and watches the coils light along the barrel.\n\nHer mouth presses thin, her chin tucks behind the sight, and her eyes narrow against the glow.\n\nA shattered street junction with a barricade of sandbags, a fallen sign across the road, and dust drifting through the light. Ruined towers rise behind her.\n\nThe barrel throws a thin white line, cold coil light on a warm dusty street. Her harness clip keeps one bright note, and white with navy fills the rest. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V92-ARISG07",
        "title": "아리스 원작 07 · 엄호 사격 · LoRA 0.5",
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
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, aris, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away from knee height, angled up on a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of dust, the sandbag line at her shoes carrying the lens height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA white shirt under a navy chest rig, a navy skirt, white knee socks in navy boots and a white headband over her crown. She kneels behind sandbags with the railgun propped on the top bag and one hand steadying the stock.\n\nHer mouth sets into a determined line, her chin drops to the sight, and her eyes stay on the far street.\n\nA defended checkpoint of stacked sandbags, a broken barrier arm beside her, and the road running away between ruined buildings. The skyline stays jagged and open.\n\nHard afternoon sun and a deep shadow behind and the railgun housing catches a white edge together. White and navy divide the frame, and her chest rig strap marks the edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      },
      {
        "id": "KA-V92-ARISG08",
        "title": "아리스 원작 08 · 한밤 게임 · LoRA 0.5",
        "category": "아리스",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "아리스",
          "원작 재현",
          "원작 의상"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, aris, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end at eye level with an 28mm lens, framing from the crown of her head to mid-thigh, above the knee; the low table edge at her knee fixes the camera height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA white tee under an unzipped navy hoodie, navy shorts and white socks, a white headband holding her fringe back. She sits cross-legged at a low table with a controller in both hands and the screen reflected in her eyes.\n\nHer mouth is a small soft curve, her chin rests near her collar, and her eyes stay locked on the light.\n\nA small dorm room at night with a low table, a cushion at her back, and a monitor throwing blue across the wall. The dark corner swallows the rest of the room.\n\nThe tabletop keeps a pale screen ghost under blue monitor glow and one dim desk lamp. Navy and white share the frame, and her hoodie zip holds the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-MIKAG01",
        "title": "미카 원작 01 · 트리니티 교복 · LoRA 0.5",
        "category": "미카",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "미카",
          "원작 재현",
          "원작 의상"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the pew back at her waist carrying the lens height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nA white blouse with a pastel pink ribbon, a pastel pink skirt and white shoes, a small gold clasp at her collar. She stands in a chapel aisle with both hands folded behind her back and her shoulders square.\n\nHer mouth opens in a bright smile, her chin lifts toward the window, and her eyes shine wide.\n\nA Trinity chapel aisle of pale stone columns, wooden pews on both sides, and tall windows of colored glass above the altar. The vaulted ceiling rises out of the crop.\n\nColored light from tall glass falling in bands, and the polished floor holds a long blue reflection. White and pastel pink carry the frame, and her ribbon catches the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-MIKAG02",
        "title": "미카 원작 02 · 대성당 정원 · LoRA 0.5",
        "category": "미카",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "미카",
          "원작 재현",
          "원작 의상"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away from knee height, angled up with a 35mm lens, framing from the crown of her head to both boots with gravel beneath them; the hedge line at her knee fixes the camera height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nA white summer dress with pastel pink trim, white sandals and a gold hair ribbon, a small white parasol over one shoulder. She walks a gravel path between hedges with the parasol tipped back and one hand brushing the top of the hedge.\n\nHer mouth curves up with her eyes nearly closed, her chin turns over her shoulder, and her gaze comes back to the camera.\n\nA formal garden beside a stone cathedral, low hedges cut in straight lines, a fountain behind her, and white doves on the path. The towers fill the sky behind.\n\nBright open daylight with a soft edge. The fountain water throws a bright scatter. The frame holds white and pastel pink; her parasol rim picks the brightest edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-MIKAG03",
        "title": "미카 원작 03 · 성당 회랑 · LoRA 0.5",
        "category": "미카",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "미카",
          "원작 재현",
          "원작 배경"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on an 28mm lens; the frame opens on the top of her hair and closes at the middle of her thigh, the column base at her hip carrying the lens height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nA white blouse tied with a pastel pink sash, a pleated pastel pink skirt, white shoes and a gold cross pin on her chest. She leans against a stone column with her arms folded and one white wing brushed against the stone.\n\nHer mouth holds a small knowing smile, her chin tips down, and her eyes stay half lidded and warm.\n\nA cloister corridor of stone arches, a narrow window at the far end, and ivy creeping along the capitals. The arches step away into shadow.\n\nThe polished floor mirrors an arch in cool stone shade with a warm far window. White and pastel pink set the palette, and her cross pin keeps the one note. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-MIKAG04",
        "title": "미카 원작 04 · 날개 방어 · LoRA 0.5",
        "category": "미카",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
        "tags": [
          "일반",
          "카라 애니메",
          "미카",
          "원작 재현",
          "전투"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika, blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left from knee height, angled up with a 35mm lens, framing from the crown of her head to a point just above her knees; the low wall at her waist fixes the camera height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nA white combat blouse with pastel pink trim, a pastel pink skirt over white shorts, white boots and a gold clasp at her collar. She stands with both wings spread wide and a long rifle held across her front in both hands.\n\nHer mouth sets firm, her chin stays level, and her eyes go hard and clear.\n\nA cathedral terrace above a courtyard, a broken balustrade at her hip, and smoke rising from the town beyond. The sky is a bright hard sheet.\n\nBright sun and a white rim along her wings, while the balustrade stone keeps a pale glow. White and pastel pink carry the frame, her wing edge taking the light. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
        "battleTags": ["무기", "스킬"]
      }
    ]
  }
];

const ANIME_V92_ADULT_WORKS = [
  {
    title: "체인소 맨",
    anime: [
      {
        "id": "KA-V92-MAKIMA-X01",
        "title": "마키마 원작 성인 01 · 공안 사무소의 야근 · LoRA 1.0",
        "category": "유혹·그라비아",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
        "tags": [
          "성인",
          "카라 애니메",
          "마키마",
          "L4",
          "유혹구도",
          "원작 재현"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the desk edge at her waist carrying the lens height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nA white dress shirt with the collar open, a black necktie pulled loose, black trousers and a black belt, a black lace bra visible at the open collar. She sits on the edge of a desk with one leg crossed and her tie wound once around her hand.\n\nHer mouth rests in a level smile, her chin tilts down at the camera, and her ringed eyes hold steady.\n\nA public safety office after hours with a single desk lamp, files stacked to the window, and the blinds drawn against the street.\n\nOne warm desk lamp and a cold spill from the blinds, and the desktop keeps a long amber reflection. Black and cream carry the frame, and her loosened tie catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-MAKIMA-X02",
        "title": "마키마 원작 성인 02 · 회의실의 서류 · LoRA 1.0",
        "category": "유혹·그라비아",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
        "tags": [
          "성인",
          "카라 애니메",
          "마키마",
          "L5",
          "행위묘사",
          "원작 재현"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right at eye level with a 35mm lens, framing from the crown of her head to mid-thigh, above the knee; the conference chair back at her shoulder fixes the camera height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nA black trousers suit with the shirt unbuttoned to the waist over a black satin camisole, a thin gold chain at her throat. She leans over the table with both palms flat on a spread document and her shoulders low.\n\nHer mouth parts on a slow breath, her chin stays down, and her eyes lift without moving her head.\n\nA dark conference room with a long table, one chair pushed back, and a projector screen glowing blank on the far wall.\n\nCold projector light and one warm ceiling spot. The table surface carries a white screen glow. The frame holds black and cream; her gold chain picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-MAKIMA-X03",
        "title": "마키마 원작 성인 03 · 창가의 뒷모습 · LoRA 1.0",
        "category": "유혹·그라비아",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
        "tags": [
          "성인",
          "카라 애니메",
          "마키마",
          "L6",
          "유혹구도",
          "원작 재현"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, makima, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out at eye level on a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of carpet, the window ledge at her hip carrying the lens height.\n\nAn anime illustration of Makima, a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat. A slim frame with a narrow waist. The thin black choker at her throat is her own signature piece on every card. She is Makima from Chainsaw Man. Her palette stays strawberry red, black and cream. 1.2::a narrow oval face, ringed pale gold eyes and a low strawberry-red braid stay exactly the same::\n\nA backless black satin shirt cut low over her shoulder blades and black trousers hanging at her hips. She stands with her back to the room and one hand drawing the blind aside.\n\nHer face is turned away toward the glass, and her shoulders stay level and easy.\n\nA high-rise office at dusk with floor-to-ceiling glass and the city lights coming on below, a single chair turned toward the window, a man's jacket over its back and the desk drawer left open.\n\nThe window pane returns a faint interior ghost in cool dusk through the glass and a warm interior falloff. Black and cream set the palette, and her bare shoulder blade keeps the one note.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-HIMENO-X01",
        "title": "히메노 원작 성인 01 · 옥상의 담배 · LoRA 1.0",
        "category": "유혹·그라비아",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
        "tags": [
          "성인",
          "카라 애니메",
          "히메노",
          "L4",
          "유혹구도",
          "원작 재현"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the railing at her waist carrying the lens height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nA white shirt with the sleeves rolled and the front open over a black lace bra, an olive skirt hiked above one knee, black stockings. She leans back on the railing with a cigarette between two fingers and her jacket hooked on one shoulder.\n\nHer mouth holds a lazy line, her chin lifts with the smoke, and her one visible eye stays half shut.\n\nAn office rooftop with a water tank, a sagging clothesline, and the city spread out under a heavy sky.\n\nFlat overcast light and a low warm break at the horizon, and the tank metal keeps a dull sheen. Black and olive carry the frame, and her rolled cuff catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-HIMENO-X02",
        "title": "히메노 원작 성인 02 · 술집의 마지막 잔 · LoRA 1.0",
        "category": "유혹·그라비아",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
        "tags": [
          "성인",
          "카라 애니메",
          "히메노",
          "L5",
          "행위묘사",
          "원작 재현"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, himeno, chainsaw man, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end at eye level with a 35mm lens, framing from the crown of her head to mid-thigh, above the knee; the bar stool back at her hip fixes the camera height.\n\nAn anime illustration of Himeno, an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers. A lean frame with narrow shoulders. The black eyepatch over one eye is her own signature piece on every card. She is Himeno from Chainsaw Man. Her palette stays black, olive and grey. 1.2::a long tired face, one black eyepatch and short messy black hair stay exactly the same::\n\nA black camisole under an olive open shirt, a black skirt slit at the thigh, and a thin gold chain at her neck. She sits sideways on a stool with one elbow on the bar and a glass tipped at her lips.\n\nHer mouth stays against the glass, her chin drops, and her eye holds the camera over the rim.\n\nA narrow bar with one amber lamp over the counter, bottles in a low row, and the door chained for the night.\n\nOne amber lamp and deep shadow past the counter. The bottles carry a doubled amber line. The frame holds black and olive; her chain picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      }
    ]
  },
  {
    title: "스파이 패밀리",
    anime: [
      {
        "id": "KA-V92-YOR-X01",
        "title": "요르 원작 성인 01 · 성 복도의 암살복 · LoRA 1.0",
        "category": "유혹·그라비아",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
        "tags": [
          "성인",
          "카라 애니메",
          "요르",
          "L4",
          "유혹구도",
          "원작 재현"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yor forger, spy x family, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 35mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the stone column at her shoulder carrying the lens height.\n\nAn anime illustration of Yor Forger, an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown. A tall slim frame with a narrow waist. The gold hairband over her crown is her own signature piece on every card. She is Yor Forger from Spy x Family. Her palette stays black, deep red and cream. 1.2::a soft oval face, red eyes and a gold hairband over long black hair stay exactly the same::\n\nA black fitted dress with a slit to the thigh, a sheer black stocking, a gold hairband over her crown and a thin dagger sheath at her thigh. She stands with one shoulder against a column and the dagger half drawn in her hand.\n\nHer mouth stays calm and soft, her chin tips toward the door, and her red eyes cut sideways.\n\nA castle corridor of cold stone, tall narrow windows, and a long red carpet running to a closed door.\n\nCold window shafts across the carpet, and the carpet drinks the light and the blade returns it. Black and deep red carry the frame, and her hairband catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-YOR-X02",
        "title": "요르 원작 성인 02 · 침실의 검은 드레스 · LoRA 1.0",
        "category": "유혹·그라비아",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
        "tags": [
          "성인",
          "카라 애니메",
          "요르",
          "L5",
          "행위묘사",
          "원작 재현"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, yor forger, spy x family, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away at eye level with a 50mm lens, framing from the crown of her head to mid-thigh, above the knee; the bed footboard at her hip fixes the camera height.\n\nAn anime illustration of Yor Forger, an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown. A tall slim frame with a narrow waist. The gold hairband over her crown is her own signature piece on every card. She is Yor Forger from Spy x Family. Her palette stays black, deep red and cream. 1.2::a soft oval face, red eyes and a gold hairband over long black hair stay exactly the same::\n\nA black satin dress with a deep neckline over a black lace bra, sheer stockings, a gold band holding her hair and a man's tie knotted loose around one wrist. She sits on the edge of the bed with one heel hanging from her toes and the dress strap slipping down one arm.\n\nHer mouth opens a little, her chin turns toward the lamp, and her eyes slide back to the lens.\n\nA dark bedroom with heavy curtains, one candle-shaped lamp, a dresser with a hairbrush, a folded note and a man's watch still ticking.\n\nWarm lamp light and a soft dark falloff. The dresser mirror keeps a small warm pool. The frame holds black and deep red; her dress strap picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      }
    ]
  },
  {
    title: "파이널 판타지 VII",
    anime: [
      {
        "id": "KA-V92-TIFA-X01",
        "title": "티파 원작 성인 01 · 바의 마지막 손님 · LoRA 1.0",
        "category": "유혹·그라비아",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
        "tags": [
          "성인",
          "카라 애니메",
          "티파",
          "L4",
          "유혹구도",
          "원작 재현"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, tifa lockhart, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the bar counter at her waist carrying the lens height.\n\nAn anime illustration of Tifa Lockhart, a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair. An athletic hourglass frame with a narrow waist. The white ribbon tied in her hair is her own signature piece on every card. She is Tifa Lockhart from Final Fantasy VII. Her palette stays black, bone white and crimson. 1.2::a soft oval face, crimson eyes and a white ribbon in long black hair stay exactly the same::\n\nA white cropped top with a black suspender strap, a black mini skirt, black stockings and her white hair ribbon. She leans on the counter with one elbow and a cloth in the other hand, her weight on one hip.\n\nHer mouth curves with one corner, her chin drops toward her shoulder, and her crimson eyes stay on the lens.\n\nA small bar after closing with one lamp over the counter, stools stacked on tables, and a shutter half drawn at the door.\n\nOne warm counter lamp and a cool street spill, and the bottle row holds a warm line. Black and bone white carry the frame, and her hair ribbon catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-TIFA-X02",
        "title": "티파 원작 성인 02 · 샤워 후의 등 · LoRA 1.0",
        "category": "유혹·그라비아",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
        "tags": [
          "성인",
          "카라 애니메",
          "티파",
          "L6",
          "유혹구도",
          "원작 재현"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, tifa lockhart, final fantasy vii, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out at eye level with a 35mm lens, framing from the crown of her head to both boots with tile beneath them; the tiled ledge at her hip fixes the camera height.\n\nAn anime illustration of Tifa Lockhart, a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair. An athletic hourglass frame with a narrow waist. The white ribbon tied in her hair is her own signature piece on every card. She is Tifa Lockhart from Final Fantasy VII. Her palette stays black, bone white and crimson. 1.2::a soft oval face, crimson eyes and a white ribbon in long black hair stay exactly the same::\n\nA towel held at her front with her back bare, her white hair ribbon still tied. She stands with her back to the room and one hand lifting her hair off her neck.\n\nHer face is turned to the mirror, and her shoulders drop with an easy breath.\n\nA steamy bathroom with a fogged mirror, a towel rail, a man's shirt dropped on the tiles and water still running in the next room.\n\nWarm steam-softened light from above. The fogged glass holds a soft bright square. The frame holds black and bone white; her hair ribbon picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      }
    ]
  },
  {
    title: "니어 오토마타",
    anime: [
      {
        "id": "KA-V92-N2B-X01",
        "title": "2B 원작 성인 01 · 폐허의 드레스 · LoRA 1.0",
        "category": "유혹·그라비아",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
        "tags": [
          "성인",
          "카라 애니메",
          "2B",
          "L4",
          "유혹구도",
          "원작 재현"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, 2b, nier: automata, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the collapsed wall at her hip carrying the lens height.\n\nAn anime illustration of 2B, a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar. A tall lean frame with long limbs. The black blindfold across her eyes is her own signature piece on every card. She is 2B from Nier: Automata. Her palette stays black, bone white and silver. 1.2::a smooth oval face, a black blindfold and a short silver cut with a short fringe stay exactly the same::\n\nA black dress with a high slit and a white feather collar, black thigh-highs, and her black blindfold across her eyes. She sits on a fallen pillar with one knee raised and her hands folded over it.\n\nHer mouth stays smooth and still, her chin turns toward the light, and the blindfold keeps her eyes hidden.\n\nA ruined white plaza with broken pillars, tall grass pushing through the paving, and a dead machine slumped at the far edge.\n\nPale sun through dust and a cold rim, and the white stone gives back a flat glow. Black and bone white carry the frame, and her feather collar catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      },
      {
        "id": "KA-V92-N2B-X02",
        "title": "2B 원작 성인 02 · 젖은 등 · LoRA 1.0",
        "category": "유혹·그라비아",
        "shot": "full",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
        "tags": [
          "성인",
          "카라 애니메",
          "2B",
          "L6",
          "유혹구도",
          "원작 재현"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, 2b, nier: automata, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away at eye level with a 35mm lens, framing from the crown of her head to both boots with shallow water beneath them; the pool edge at her feet fixes the camera height.\n\nAn anime illustration of 2B, a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar. A tall lean frame with long limbs. The black blindfold across her eyes is her own signature piece on every card. She is 2B from Nier: Automata. Her palette stays black, bone white and silver. 1.2::a smooth oval face, a black blindfold and a short silver cut with a short fringe stay exactly the same::\n\nA black backless dress with the zip pulled down to her waist, black thigh-highs and her blindfold in place. She stands with her back to the lens and both hands gathering her short hair above her neck.\n\nHer face is turned away toward the water, and her shoulders stay still.\n\nAn empty flooded hall with shallow water across the floor and a broken skylight dropping pale light.\n\nPale skylight and a wet floor reflection. The shallow water doubles the light. The frame holds black and bone white; her open back picks the brightest edge.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      }
    ]
  },
  {
    title: "원신",
    anime: [
      {
        "id": "KA-V92-RAIDEN-X01",
        "title": "라이덴 쇼군 원작 성인 01 · 다실의 기모노 · LoRA 1.0",
        "category": "유혹·그라비아",
        "shot": "upper",
        "ratio": "2:3 (832×1248)",
        "lora": "LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)",
        "tags": [
          "성인",
          "카라 애니메",
          "라이덴 쇼군",
          "L5",
          "행위묘사",
          "원작 재현"
        ],
        "body": "masterpiece, best quality, very aesthetic, 1girl, solo, raiden shogun, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side at eye level on a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the low table at her knee carrying the lens height.\n\nAn anime illustration of Raiden Shogun, a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear. A tall slender frame with a narrow waist. The violet fan-shaped hairpin above one ear is her own signature piece on every card. She is Raiden Shogun from Genshin Impact. Her palette stays violet, deep indigo and pale gold. 1.2::straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid stay exactly the same::\n\nA violet kimono loosened at the collar with the obi dropped to her hips over a black camisole, her violet hair ornament pinned above one ear. She sits on her heels beside the table with one sleeve fallen off her shoulder and a cup held in both hands.\n\nHer mouth stays calm and closed, her chin lowers over the cup, and her amethyst eyes lift.\n\nA quiet tea room with paper screens, a low table of cups, and one lamp behind a screen.\n\nWarm screen light and a soft shadow behind, and the lacquer tray catches one bright point. Violet and deep indigo carry the frame, and her hair ornament catches the light.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
      }
    ]
  }
];

if (typeof module !== 'undefined') module.exports = { ANIME_V92_WORKS, ANIME_V92_ADULT_WORKS };
