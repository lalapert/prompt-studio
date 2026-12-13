// 카라 애니메(v115) 원작 의상·공식 스킨·전투씬 카탈로그 — scripts/generate-anime-v115.mjs 가 생성한다. 직접 고치지 말 것.
// 세린 부장 전달(2026-12-13): 설계안 3차 로드맵(잔여 57명) 8배치 — 캐릭터 6명 × 24장 = 144장.
// 블루 아카이브 A형 6명(호시노·시로코·아리스·미카·아스나(블루 아카이브)·토키).
// 전원 A 16+8(전투 48장). 의상은 scripts/data/original-outfits.mjs의 원작 복장 사전 중 batch 13에서만 뽑는다.
// 카드 본문은 빈 줄(\n\n) 8블록이다.

const ANIME_V115_WORKS = [
  {
    title: "블루 아카이브",
    anime: [
  {
    id: "KA-V115-HOSHINOO09",
    title: "호시노 원작 09 · 아비도스 교복 · LoRA 0.5",
    category: "호시노",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from a step above her, angled down, an 85mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the window rail at her hip carrying the lens height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nHer abydos blazer in navy over a white shirt and navy necktie, a navy pleated skirt at her knee. She leans at the window rail with one thumb hooked in her pocket.\n\nHer mouth opens on a quiet breath, chin swings half aside, eyes narrow into a grin.\n\nA school corridor where the lockers stand low and a notice board leans off its hook. A rolled flyer wedged at the board frame, just past her right side; the far field softens.\n\nLate sun comes warm through the tall glass; the tiles hold a pale band of it. The light pools on the pink hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-HOSHINOO10",
    title: "호시노 원작 10 · 후드 집업 · LoRA 0.5",
    category: "호시노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from chest height, held level, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the sandy paving, the shop frame at her shoulder carrying the lens height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nA loose navy hoodie pulled on over a white tee with faded navy shorts and white running shoes. She walks the middle of the street with her shoulders loose and her chin up.\n\nHer mouth breaks into a soft grin while her chin tips up at the point and her eyes settle on the near air.\n\nA wide street where the shop fronts stand bare and sand drifts along the kerb. A dented scooter propped by the stoop, at the lower border; the distance reads pale.\n\nA hard noon sky throws short shadows, while the shop fronts keep a white glare. The glow settles on the pink hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-HOSHINOO11",
    title: "호시노 원작 11 · 대책위 재킷 · LoRA 0.5",
    category: "호시노",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, level with her collarbone, an 85mm lens; the crown of her head sits at the top of the frame and the middle of her thigh at the bottom, with the whiteboard rail at her shoulder giving the lens its height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nHer navy blazer left open over a white shirt, the navy tie pulled loose and a pink sticker at the lapel. She sits on the table edge with a stack of forms across one knee.\n\nHer mouth sets with quiet resolve and her chin draws back a breath; her eyes narrow into a grin.\n\nA meeting corner where the folding chairs are stacked and a whiteboard stands bare, a clipboard left flat at the table edge beyond her far elbow. The rearmost plane fades.\n\nCeiling strip light runs flat and white, and the board surface gives a dull shine. The shine gathers at the halo at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-HOSHINOO12",
    title: "호시노 원작 12 · 체육복 · LoRA 0.5",
    category: "호시노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from just above her brow, tilted down, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the packed earth, the goal post at her shoulder carrying the lens height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nA navy track jacket zipped to the throat over white shorts, white socks and running shoes. She jogs the outside lane with her arms loose at her sides.\n\nHer mouth rolls into a private smile while her chin turns toward the light and her eyes hold an open look.\n\nA school field where the track ring is faded and the goal posts lean, a whistle dropped by a line cone at the lower border. The backdrop thins away.\n\nMorning sun sits low over the field, and the wet grass catches a bright edge. The glow settles on the halo at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-HOSHINOO13",
    title: "호시노 원작 13 · 겨울 코트 · LoRA 0.5",
    category: "호시노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from a step above her, angled down, a 24mm lens, framing from the top of her hair to both boots with the thin snow beneath them; the bare branch overhead fixes the camera height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nA navy duffle coat with the collar up over a white scarf, navy tights and brown boots. She crosses the yard with both hands pushed deep into her coat pockets.\n\nHer mouth holds a crooked question; her chin holds its height a moment; her eyes ease into stillness.\n\nA winter yard where the fountain is dry and the benches wear thin snow, a mitten dropped by the fountain rim just past her right side. The far side stays quiet.\n\nFlat winter daylight lies on the yard. The snow answers in a pale tone, and the brightest edge falls on the ends of her pink hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-HOSHINOO14",
    title: "호시노 원작 14 · 여름 교복 · LoRA 0.5",
    category: "호시노",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from a step above her, angled down, a 50mm lens, framing from the crown of her head to the middle of her thigh; the desk edge at her shoulder fixes the camera height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nA short-sleeved white blouse with the necktie knotted small and a pleated navy skirt, a thin pink clip above one ear. She stands at the window with the blinds parted between two fingers.\n\nHer mouth flattens into patience, chin holds a stubborn angle, eyes settle into calm.\n\nA classroom window where the blinds hang half drawn and the yard lies bright beyond. A stack of worksheets squared at the sill, in the open at her flank; a wide breath opens above.\n\nHigh summer light comes through the slats in bars, while the glass throws it back in soft stripes. A bright line runs along the halo above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-HOSHINOO15",
    title: "호시노 원작 15 · 사복 티 · LoRA 0.5",
    category: "호시노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from shoulder height, tipped downward, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the dry paving at the bottom, with the door frame at her shoulder giving the lens its height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nA white tee with a small navy print, loose navy shorts and white sneakers. She waits at the kerb with one hand round a cold bottle.\n\nHer mouth closes with a small swallow; her chin tips away and back; her eyes sharpen for a moment.\n\nA convenience store front where the automatic doors stand open and the crates wait by the kerb. A price card taped at the crate, near her outer hip. A still margin sits above.\n\nThe sign above spills a cool white wash; the door glass carries a pale copy. The highlight rests on the halo above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-HOSHINOO16",
    title: "호시노 원작 16 · 트레이닝복 · LoRA 0.5",
    category: "호시노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from just above her brow, tilted down, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet paving, the lamp post at her shoulder carrying the lens height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nMatching navy track top and trousers with a white stripe at the seam, white trainers. She walks the rail with her hands in her pockets and her shoulders loose.\n\nHer mouth lifts at the far corner while her chin keeps a level set and her eyes drift into focus.\n\nA riverside walk where the railing runs long and the far bank fades to haze. A tangled fishing line left at the rail, at the frame border. The backdrop lies plain.\n\nLow evening light stretches along the water, and the river carries it in one long sheet. The shine gathers at the pink halo above her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-HOSHINOO17",
    title: "호시노 원작 17 · 우비 · LoRA 0.5",
    category: "호시노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the running water at the bottom, with the step riser at her hip giving the lens its height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nA navy rain slicker with the hood up over her uniform shirt and a clear cover over her bag. She splashes across the street with one hand holding the hood at her chin.\n\nHer mouth holds a half formed word, her chin draws back a breath, and her eyes hold a private joke.\n\nA street where rain sheets across the shutters and the gutters run full. A soaked cardboard box gone soft at the step, within a hand span; the top edge keeps still.\n\nRain greys the street to a single tone. The standing water breaks the sign light into pieces, and the rim of it finds the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-HOSHINOO18",
    title: "호시노 원작 18 · 급식 앞치마 · LoRA 0.5",
    category: "호시노",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, level with her collarbone, a 50mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the pot rail overhead giving the lens its height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nA white apron over her navy uniform blouse with the sleeves rolled and a pink hair tie at her wrist. She lifts a tray of bowls to the pass with both hands.\n\nHer mouth folds into a tired curve while her chin turns from the middle and her eyes open on a spark.\n\nA school kitchen where the steel counters run in a row and the pots hang overhead. A folded cloth at the counter corner, in the open at her flank. The upper reach breathes.\n\nThe work light lays a clean white band, and the steel keeps a soft sheen. A bright line runs along the ends of her pink hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-HOSHINOO19",
    title: "호시노 원작 19 · 축제 유카타 · LoRA 0.5",
    category: "호시노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, level with her collarbone, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the cobbles at the bottom, with the stall frame at her hip giving the lens its height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nA soft pink yukata with white morning glories and a navy obi at her waist, wooden sandals. She turns from a stall with one hand lifted to her obi.\n\nHer mouth curves with dry humour, chin rises with a slow breath, eyes widen at the corners.\n\nA festival lane where the lanterns hang in rows and the stalls stand close together. A paper fan left on a stall board, near her outer hip; the far plane pales.\n\nLantern light warms the lane from above, while the wet cobbles keep a warm shine. The light pools on the halo at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-HOSHINOO20",
    title: "호시노 원작 20 · 방한 점퍼 · LoRA 0.5",
    category: "호시노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from chest height, held level, an 85mm lens, framing from the crown of her head to both boots with the packed snow beneath them; the pole bracket at her shoulder fixes the camera height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nA pink padded jacket with a fur-trimmed hood over a navy knit and dark trousers, fleece-lined boots. She picks her way along the drift with both arms out for balance.\n\nHer mouth closes on a held note, her chin settles with a small nod, and her eyes settle into calm.\n\nA snowy lane where the power lines sag and the drifts pile at the doors, a frozen bicycle buried to the axle within a hand span. The open band stays clear.\n\nThe sky hangs pale and even over the lane. The snow returns a faint pale glow, and the rim of it finds the ends of her pink hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-HOSHINOO21",
    title: "호시노 원작 21 · 교복 가디건 · LoRA 0.5",
    category: "호시노",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from just above her brow, tilted down, a 28mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the shelf edge at her shoulder giving the lens its height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nA cream knit cardigan over her white uniform blouse with the navy tie tucked in, a navy skirt below. She leans over an open notebook with a pencil in her hand.\n\nHer mouth quirks to the left and her chin drops toward her chest; her eyes fix on the middle air.\n\nA library table where the reading lamp burns and the shelves climb behind, a bookmark slipped between the pages of a closed volume just inside the edge. The open band stays clear.\n\nThe lamp lays a warm circle on the table, and the shelf glass keeps a dim sheen. The light catches the halo above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-HOSHINOO22",
    title: "호시노 원작 22 · 정비 작업복 · LoRA 0.5",
    category: "호시노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from just above her brow, tilted down, a 35mm lens, framing from the top of her hair to both shoes and a strip of the oily concrete; the tool board at her shoulder fixes the camera height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nNavy overalls over a white tee with the sleeves tied at her waist, a pink rag in her back pocket. She kneels by the bike with a wrench braced in both hands.\n\nHer mouth opens around a single word, chin turns from the middle, eyes hold a steady line.\n\nA workshop where the tool wall is scuffed and a bike lies on its side. An oil can tipped at the bench leg, beyond her far elbow; the far field softens.\n\nA hanging bulb throws a hard cone; the chrome on the bench catches a point of it. The glow settles on the halo above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-HOSHINOO23",
    title: "호시노 원작 23 · 교복 조끼 · LoRA 0.5",
    category: "호시노",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from shoulder height, tipped downward, a 35mm lens, framing from the crown of her head to a point just above her knees; the desk edge at her hip fixes the camera height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nHer white uniform shirt with the sleeves rolled and the tie hanging loose, a navy pleated skirt below. She stacks a chair on a desk with one arm hooked under it.\n\nHer mouth pulls straight for a second, chin holds a stubborn angle, eyes hold a steady line.\n\nThe back of a classroom where the desks are pushed aside and the chalk tray lies empty. A chalk stub resting on the tray, at the frame border. The rearmost plane fades.\n\nAfternoon light comes in over the desks, and the board keeps a dusty sheen. The shine gathers at the ends of her pink hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-HOSHINOO24",
    title: "호시노 원작 24 · 아침 등굣길 · LoRA 0.5",
    category: "호시노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from just above her brow, tilted down, a 35mm lens, framing from the top of her hair to both shoes and a strip of the swept path; the gate post at her shoulder fixes the camera height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nHer abydos blazer over a white shirt and navy tie, a pink scarf wound once at her throat and a navy skirt. She walks through the gate with her bag swinging at her side.\n\nHer mouth puckers at the edge, chin draws up slowly, eyes stay even and cool.\n\nA school gate where the path runs between low hedges and the bell tower shows above, a lost slipper left at the gate post behind her near arm. The depth keeps its calm.\n\nEarly sun comes down the path at a slant, while the gate iron holds a thin bright line. The brightest edge falls on the halo above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-HOSHINOB01",
    title: "호시노 전투 01 · 산탄 사격 · LoRA 0.5",
    category: "호시노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from hip height, looking up, a 24mm lens, framing from the crown of her head to both shoes and a strip of the crumbled concrete; the rubble heap at her hip fixes the camera height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nHer abydos blazer with the sleeves pushed back over a white shirt, the navy tie dragged loose and a navy skirt. She braces a pump shotgun at her shoulder and fires into the far corner.\n\nHer mouth turns wry at one tip; her chin turns toward the light; her eyes settle with a blink.\n\nA ruined classroom where the ceiling has opened and the desks lie broken in the dust. A bent chair leg sticking from the rubble, at her left hand; the upper frame sits open.\n\nSun cuts a hard shaft through the broken roof. The fallen tiles carry its glare. A bright line runs along the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-HOSHINOB02",
    title: "호시노 전투 02 · 엄호 · LoRA 0.5",
    category: "호시노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from hip height, looking up, a 24mm lens, framing from the crown of her head to both shoes and a strip of the loose sand; the dune crest at her hip fixes the camera height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nA navy field jacket over her white shirt with the tie left off and a navy skirt under the belt. She kneels at the crest and lays down fire over the dune edge.\n\nHer mouth carries a faint weight, chin rests low and still, eyes narrow at a thought.\n\nA dune ridge where the wind combs the crest and a rusted truck sits half sunk. A torn canvas flap hanging from the truck bed, at the lower border. The open band stays clear.\n\nThe sun stands high and flattens the sand to one tone, and the truck metal keeps a dull shine. The light catches the ends of her pink hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-HOSHINOB03",
    title: "호시노 전투 03 · 방패 방어 · LoRA 0.5",
    category: "호시노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from a step above her, angled down, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the cracked paving, the pillar base at her hip carrying the lens height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nHer abydos blazer buttoned over a white shirt with a navy tie, a navy skirt and white sneakers. She plants a riot shield at an angle and sets her shoulder behind it.\n\nHer mouth softens by slow degrees while her chin stays softly lowered and her eyes drift to the side.\n\nA broken gate where the stone pillars stand cracked and the fence lies bent aside. A fallen signboard wedged in the fence, in the open at her flank. Open space rests above her.\n\nLate light rakes across the rubble, while the cracked stone keeps a warm edge. The light catches the halo at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-HOSHINOB04",
    title: "호시노 전투 04 · 측면 제압 · LoRA 0.5",
    category: "호시노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from shoulder height, tipped downward, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the split pavement, the broken sign overhead carrying the lens height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nA navy utility vest over her white shirt with the tie neat, a navy skirt and a holster at her belt. She spins from the doorway and sweeps the street with the shotgun.\n\nHer mouth settles back to neutral, chin lifts as she listens, eyes hold a steady line.\n\nA street of half fallen shopfronts where the sidewalk is split down the middle. A torn awning caught on a rail, just inside the edge; the backdrop keeps its hush.\n\nGrey dust hangs in the air and softens the light. The window panes keep a dull face. The shine gathers at the halo above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-HOSHINOB05",
    title: "호시노 전투 05 · 재장전 · LoRA 0.5",
    category: "호시노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from a step above her, angled down, an 85mm lens; the top of her hair sits at the top of the frame and both boots with the road grit beneath them at the bottom, with the tilted ceiling overhead giving the lens its height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nHer white shirt with the sleeves rolled and the blazer tied at her waist, a navy skirt and boots. She works the pump and slides fresh rounds into the tube with her back to the wreck.\n\nHer mouth stays small and shut, her chin rises with a slow breath, and her eyes turn toward a sound.\n\nA bus lying on its side where the windows are gone and the seats face the sky. A spent cartridge belt lying on the pan, just past her right side. The upper reach lies wide.\n\nA cold sky throws flat light on the wreck. The bus panel keeps a pale sheen, and the light pools on the halo above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-HOSHINOB06",
    title: "호시노 전투 06 · 돌격 · LoRA 0.5",
    category: "호시노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, level with her collarbone, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the sand covered asphalt, the brown haze overhead carrying the lens height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nA navy field coat with the collar pulled high over her white shirt and tie, a navy skirt under it. She drives forward through the blowing sand with the shotgun up.\n\nHer mouth opens wide and bright and her chin settles at a lazy tilt; her eyes flicker with thought.\n\nA stretch of road where the wind lifts a wall of sand across the lanes. A traffic cone knocked flat by the gust, beside her forward arm. Depth gathers behind her.\n\nThe sun shows through the sand as a pale disc. The wet road keeps a thin sheen. A bright line runs along the halo at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-HOSHINOB07",
    title: "호시노 전투 07 · 피격 · LoRA 0.5",
    category: "호시노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from hip height, looking up, an 85mm lens, framing from the crown of her head to both shoes and a strip of the broken paving; the crate edge at her hip fixes the camera height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nHer blazer torn at one shoulder and the white shirt grey with dust, the tie gone loose. A blast throws her back a step and she catches herself against the wall.\n\nHer mouth buds into a stubborn pout, chin draws up slowly, eyes sharpen for a moment.\n\nA narrow lane filled with low smoke where the shutters hang loose. A broken crate spilling sand across the lane, behind her near arm; the top edge keeps still.\n\nSmoke dims the lane to a brown half light; the broken glass catches a red point. The light catches the pink halo above her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-HOSHINOB08",
    title: "호시노 전투 08 · 필살 · LoRA 0.5",
    category: "호시노",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호시노",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hoshino (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from chest height, held level, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the tunnel floor at the bottom, with the tile wall at her shoulder giving the lens its height.\n\nAn anime illustration of Hoshino, a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head. A petite light frame with balanced six-and-a-half-head proportions. The pink halo above her head is her own signature piece on every card. She is Hoshino from Blue Archive. Her palette stays pink, white and navy. 1.2::a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions stay exactly the same::\n\nHer navy blazer squared at the shoulders over a white shirt with the tie straight, a heavy belt at her waist and a pressed skirt. She levels the shotgun down the passage and the whole tunnel rings.\n\nHer mouth stays firm at the centre, chin keeps a proud line, eyes drift to the side.\n\nAn underground passage where the tiled walls run on and a dead lamp hangs at the turn. A fallen bucket rolling at the drain, near her outer hip; the air above lies open.\n\nOne emergency lamp burns red at the far turn. The wet tiles carry it in a long smear, and the highlight rests on the pink halo above her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-SHIROKOO09",
    title: "시로코 원작 09 · 아비도스 교복 · LoRA 0.5",
    category: "시로코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시로코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from a step above her, angled down, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the swept concrete, the gate post at her shoulder carrying the lens height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nHer abydos blazer in navy over a white shirt and a navy necktie, a navy pleated skirt and white sneakers. She stands in the gateway with one strap of her bag held at her shoulder.\n\nHer mouth holds a crooked question; her chin lowers by a degree; her eyes lift in surprise.\n\nA school entrance where the gate stands wide and the yard runs to the stairs, a bicycle pump left by the gate post at her left hand. The far line stays faint.\n\nMorning light lies in a clean sheet on the yard, and the gate iron keeps a cool edge. The rim of it finds the ears above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-SHIROKOO10",
    title: "시로코 원작 10 · 후드 집업 · LoRA 0.5",
    category: "시로코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시로코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from hip height, looking up, a 28mm lens, framing from the crown of her head to both shoes and a strip of the sand covered asphalt; the sign edge at her hip fixes the camera height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nA grey hoodie with a small navy mark over a white tee and loose navy trousers, running shoes. She waits at the edge of the road with her hands in her hoodie pocket.\n\nHer mouth puckers at the edge, chin hangs at an easy angle, eyes turn with attention.\n\nA broad avenue where the median is sand and the lamp posts lean out of line. A fallen road sign flat against the median, beyond her far elbow. The distance reads pale.\n\nNoon light beats down on the empty road; the sign face keeps a white glare. The highlight rests on the ends of her silver hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-SHIROKOO11",
    title: "시로코 원작 11 · 체육복 · LoRA 0.5",
    category: "시로코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시로코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from shoulder height, tipped downward, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the gym boards, the wall pad at her shoulder carrying the lens height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nA navy gym shirt with white side stripes over white shorts, white socks and gym shoes. She crouches at the court line with both hands braced on her knees.\n\nHer mouth turns up on one side and her chin angles down and holds; her eyes brighten by a degree.\n\nA gym floor where the court lines are worn and the wall padding sags. A stray shuttlecock lying by the line, near her outer hip. The far field softens.\n\nThe high windows drop a soft even light, while the floor finish keeps a faint shine. The light catches the wolf-ear tufts on her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-SHIROKOO12",
    title: "시로코 원작 12 · 겨울 코트 · LoRA 0.5",
    category: "시로코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시로코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, level with her collarbone, an 85mm lens; the crown of her head sits at the top of the frame and both boots with the packed snow beneath them at the bottom, with the bollard top at her hip giving the lens its height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nA silver grey duffle coat with a blue scarf wound at her throat, navy trousers and dark boots. She stands at the water with both hands in her coat pockets.\n\nHer mouth keeps a closed calm, her chin sits a touch high, and her eyes stay even and cool.\n\nA breakwater where the blocks are capped with snow and the sea runs grey beyond. A rusted bollard standing bare of rope, beyond her far elbow; the margin above stays wide.\n\nA pale winter sky sits on the water. The wet blocks hold a cold sheen. A bright line runs along the silver hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-SHIROKOO13",
    title: "시로코 원작 13 · 자전거 차림 · LoRA 0.5",
    category: "시로코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시로코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, at eye level, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the dry asphalt, the track rail at her hip carrying the lens height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nA blue windbreaker zipped over a white tee and navy cycling shorts, a small pack at her back. She stands astride her bike with one foot flat on the lane.\n\nHer mouth curves with dry humour, her chin draws up slowly, and her eyes turn with attention.\n\nA riverside track where the asphalt runs straight and the willow row leans over it, a small bell lying at the edge of the lane in the open at her flank. The air above lies open.\n\nLate sun comes through the willows in strips; the water keeps a pale line beyond. A bright line runs along the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-SHIROKOO14",
    title: "시로코 원작 14 · 저격 재킷 · LoRA 0.5",
    category: "시로코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시로코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from chest height, held level, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the rooftop gravel at the bottom, with the tank rim overhead giving the lens its height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nA navy field jacket over a white shirt with the collar open and a blue scarf at her neck. She sits on the parapet with a rifle laid across her knee.\n\nHer mouth falls open a moment while her chin holds a quiet poise and her eyes settle into calm.\n\nA rooftop where the tank stands on steel legs and the parapet runs low. A spent casing resting on the parapet, just past her right side. The distance reads pale.\n\nCity light rises soft from the street below. The tank keeps a grey curve of it, and the light pools on the pale blue halo above her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-SHIROKOO15",
    title: "시로코 원작 15 · 여름 교복 · LoRA 0.5",
    category: "시로코",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시로코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from shoulder height, tipped downward, a 35mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the desk edge at her hip carrying the lens height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nA white short-sleeved blouse with a navy tie and a navy skirt, a blue ribbon at her hair. She sits on the desk edge with her ankles crossed on a chair.\n\nHer mouth settles back to neutral and her chin swings half aside; her eyes carry a mild question.\n\nA classroom where the windows stand open and the curtains lift at the sill, a pencil case left open on the desk near her outer hip. The top margin stays bare.\n\nSummer light lies across the desk in a wide band. The sill keeps a warm stripe. The highlight rests on the ears above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-SHIROKOO16",
    title: "시로코 원작 16 · 사복 원피스 · LoRA 0.5",
    category: "시로코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시로코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from chest height, held level, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the path gravel, the hedge line at her shoulder carrying the lens height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nA pale blue cotton dress with a white collar and navy sandals. She walks the path with her hands folded behind her back.\n\nHer mouth keeps its own counsel, chin lowers by a degree, eyes rest in lazy humour.\n\nA park path where the hedge runs waist high and the bench faces a dry pond. A watering can set by the hedge, beside her forward arm; open space rests above her.\n\nLate daylight comes through the hedge in pieces, while the dry pond keeps a pale sheet. A bright line runs along the ears above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-SHIROKOO17",
    title: "시로코 원작 17 · 우비 · LoRA 0.5",
    category: "시로코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시로코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, at eye level, an 85mm lens, framing from the top of her hair to both shoes and a strip of the wet pavement; the bench edge at her hip fixes the camera height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nA navy rain shell with the hood back over her uniform shirt and a blue scarf tucked inside. She stands under the shelter with one hand out to test the rain.\n\nHer mouth rolls into a private smile and her chin sits easy and forward; her eyes sharpen for a moment.\n\nA bus stop where the shelter glass is clouded and the rain runs off the roof, a folded umbrella propped in the corner in the open at her flank. The overhead band sits empty.\n\nRain greys the stop to one flat tone. The shelter glass holds a soft blur. The brightest edge falls on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-SHIROKOO18",
    title: "시로코 원작 18 · 정비 작업복 · LoRA 0.5",
    category: "시로코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시로코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from chest height, held level, a 28mm lens, framing from the crown of her head to both shoes and a strip of the shop concrete; the rack bar overhead fixes the camera height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nNavy work overalls over a white tee with the sleeves rolled, a blue cloth at her waist. She turns a pedal by hand with the bike held upright.\n\nHer mouth opens around a single word while her chin comes up on a laugh and her eyes drift into focus.\n\nA bike shop where the wheels hang from hooks and the tools lie in a tray. A loose chain coiled at the bench edge, within a hand span; the open band stays clear.\n\nA bench lamp lights the work in a narrow pool; the chrome rims catch thin rings. The brightest edge falls on the silver hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-SHIROKOO19",
    title: "시로코 원작 19 · 축제 유카타 · LoRA 0.5",
    category: "시로코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시로코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from shoulder height, tipped downward, a 35mm lens, framing from the crown of her head to both shoes and a strip of the stone walk; the wall top at her hip fixes the camera height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nA pale blue yukata with white waves and a navy obi, wooden sandals. She stands at the wall with a paper fan held at her side.\n\nHer mouth buds into a stubborn pout, her chin stays square and firm, and her eyes soften into patience.\n\nA festival street where the stalls line the river walk and the low wall runs to the water, a paper lantern set on the wall top at the lower border. The backdrop keeps its hush.\n\nLantern light falls warm along the river. The water carries it in long streaks. The highlight rests on the wolf-ear tufts on her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-SHIROKOO20",
    title: "시로코 원작 20 · 방한 점퍼 · LoRA 0.5",
    category: "시로코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시로코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from chest height, held level, a 35mm lens; the top of her hair sits at the top of the frame and both boots with the packed snow beneath them at the bottom, with the milestone cap at her shoulder giving the lens its height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nA blue padded coat with a fur hood over a grey knit and navy trousers, insulated boots. She walks the cleared lane with her scarf drawn over her chin.\n\nHer mouth holds a half formed word while her chin holds a stubborn angle and her eyes hold a quiet challenge.\n\nA road under snow where the plow has left a bank along the verge. A snow covered milestone at the verge, beside her forward arm. The distance settles pale.\n\nThe snowfield throws the flat sky back. The ice crust keeps a pale gleam. The light catches the silver hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-SHIROKOO21",
    title: "시로코 원작 21 · 교복 가디건 · LoRA 0.5",
    category: "시로코",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시로코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from just above her brow, tilted down, a 50mm lens, framing from the top of her hair to a point just above her knees; the shelf upright at her shoulder fixes the camera height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nA grey cardigan over her white uniform blouse with the navy tie neat and a navy skirt. She reaches to a high shelf with one hand steadied on the stool.\n\nHer mouth presses into a thin line while her chin eases into a straight and her eyes hold a private joke.\n\nA library aisle where the shelves run to the ceiling and a step stool stands out. A returned call card lying on the floor, just past her right side; the far field softens.\n\nA soft lamp lights the aisle from the end; the shelf glass keeps a faint glow. The rim of it finds the wolf-ear tufts on her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-SHIROKOO22",
    title: "시로코 원작 22 · 앞치마 · LoRA 0.5",
    category: "시로코",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시로코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from shoulder height, tipped downward, a 35mm lens; the top of her hair sits at the top of the frame and the middle of her thigh at the bottom, with the tray rack at her shoulder giving the lens its height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nA white apron over a blue shirt with the sleeves rolled and a blue band at her hair. She slides a tray of bread onto the rack with both hands.\n\nHer mouth stretches into a yawn; her chin lifts as she listens; her eyes settle with a blink.\n\nA bakery where the trays stand on the rack and the oven door hangs open. A flour dusted board at the counter, just inside the edge; the upper air stays clear.\n\nThe oven throws a warm glow across the counter, while the steel tray keeps a soft shine. The glow settles on the ends of her silver hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-SHIROKOO23",
    title: "시로코 원작 23 · 교복 조끼 · LoRA 0.5",
    category: "시로코",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시로코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from shoulder height, tipped downward, a 24mm lens, framing from the crown of her head to a point just above her knees; the blind head at her shoulder fixes the camera height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nA navy vest over her white uniform blouse with the tie straight and a navy skirt. She stands at the sill with a watering can held to the plant.\n\nHer mouth closes with a small swallow, chin turns from the middle, eyes soften into patience.\n\nA classroom window where the blinds are pulled high and the yard stands bright. A bundle of pencils at the sill, at the lower border. The far side stays quiet.\n\nStraight daylight fills the room from the window, while the glass holds a pale haze. The rim of it finds the silver hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-SHIROKOO24",
    title: "시로코 원작 24 · 겨울 교복 · LoRA 0.5",
    category: "시로코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시로코",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from a step above her, angled down, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the cleared path at the bottom, with the bough overhead giving the lens its height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nHer abydos blazer under a long navy coat with a blue scarf and a navy skirt, dark tights. She stands on the cleared path with her hands drawn into her sleeves.\n\nHer mouth pulls straight for a second, chin keeps a level set, eyes glint with mischief.\n\nA school yard where the paths are cleared in narrow lines and the trees stand black, a snow covered ribbon tied to a tree stake behind her near arm. Open space rests above her.\n\nA low sun lights the snow from the side. The snow wall keeps a warm face. The shine gathers at the wolf-ear tufts on her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-SHIROKOB01",
    title: "시로코 전투 01 · 저격 준비 · LoRA 0.5",
    category: "시로코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시로코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from chest height, held level, a 28mm lens, framing from the crown of her head to both shoes and a strip of the rooftop gravel; the parapet edge at her shoulder fixes the camera height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nA navy combat jacket zipped high over her white shirt with the tie loosened and a navy skirt. She settles behind the parapet with the rifle braced on the bag.\n\nHer mouth opens wide and bright, chin falls toward her collar, eyes keep a soft focus.\n\nA rooftop corner where the vent stack stands square and the city lies out flat. A sandbag set against the parapet, behind her near arm; headroom holds its quiet.\n\nA grey sky lays flat light over the roof, while the mast keeps a thin line of it. The highlight rests on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-SHIROKOB02",
    title: "시로코 전투 02 · 저격 사격 · LoRA 0.5",
    category: "시로코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시로코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, level with her collarbone, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the broken floor at the bottom, with the sill at her shoulder giving the lens its height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nHer white shirt with the sleeves rolled and the blazer off, a navy skirt and a strap at her shoulder. She fires from the window bay with the rifle steady against her cheek.\n\nHer mouth carries a faint weight while her chin rises with a slow breath and her eyes hold an easy level.\n\nA gutted building where the window bays stand empty and the floor has fallen in patches. A loose brick standing on the sill, at the lower border. Headroom holds its quiet.\n\nDust in the air turns the light to a pale curtain. The far windows keep a grey glare, and the light catches the pale blue halo above her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-SHIROKOB03",
    title: "시로코 전투 03 · 엄호 사격 · LoRA 0.5",
    category: "시로코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시로코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, at eye level, a 35mm lens, framing from the crown of her head to both shoes and a strip of the glass strewn road; the sign post at her shoulder fixes the camera height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nA navy tactical vest over her white shirt and navy tie, a navy skirt and knee guards. She keeps low behind the barrier and fires along the lane.\n\nHer mouth closes on a held note and her chin stays softly lowered; her eyes drift to the side.\n\nA street where a concrete barrier divides the lanes and the glass lies in the gutter. A bent street sign lying behind the barrier, within a hand span. The distance reads pale.\n\nCloud light sits soft and even on the street; the barrier face keeps a chipped sheen. The shine gathers at the silver hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-SHIROKOB04",
    title: "시로코 전투 04 · 재장전 · LoRA 0.5",
    category: "시로코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시로코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from shoulder height, tipped downward, a 50mm lens, framing from the crown of her head to both boots with the loose sand beneath them; the dust sky overhead fixes the camera height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nHer abydos blazer grey with dust over a white shirt and tie, a navy skirt and boots. She works the bolt and feeds a fresh round with her eyes on the street.\n\nHer mouth quirks to the left, chin stays square and firm, eyes keep a cool watch.\n\nA dug position where the bags are stacked in a low wall and the sand blows across it. A tin cup left on the bag row, in the open at her flank. Open space rests above her.\n\nThe sun sits behind the dust as a pale disc, and the bag cloth keeps warm light. A bright line runs along the wolf-ear tufts on her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-SHIROKOB05",
    title: "시로코 전투 05 · 기동 · LoRA 0.5",
    category: "시로코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시로코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, level with her collarbone, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the wet alley stones, the wall pipe at her shoulder carrying the lens height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nA blue windbreaker over her white shirt with the tie flying loose, a navy skirt and running shoes. She sprints the alley with the rifle held low at her side.\n\nHer mouth narrows into focus, her chin rests low and still, and her eyes narrow into a grin.\n\nA service alley where the walls stand close and the fire escape climbs one side. An overturned bucket by the drain, beyond her far elbow; the upper reach breathes.\n\nOne window above drops a square of light, while the wet stones carry it in a soft sheet. The glow settles on the silver hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-SHIROKOB06",
    title: "시로코 전투 06 · 지근 사격 · LoRA 0.5",
    category: "시로코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시로코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from chest height, held level, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the cracked pavement, the bench frame at her hip carrying the lens height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nHer loose white shirt with the cuffs buttoned at the wrist and the tie straight, a navy skirt and white sneakers. She fires from behind the shelter post at a target close in.\n\nHer mouth softens by slow degrees, chin keeps a level set, eyes keep a cool watch.\n\nA bus stop where the shelter has lost its glass and the bench sits on its side. A scattered timetable caught under the bench, at her left hand; the top edge stays clear.\n\nLow cloud keeps the street in a grey wash, and the shelter frame keeps a dull edge. The light pools on the silver hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-SHIROKOB07",
    title: "시로코 전투 07 · 피격 · LoRA 0.5",
    category: "시로코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시로코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from a step above her, angled down, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the broken asphalt at the bottom, with the signal box at her shoulder giving the lens its height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nHer coat torn at the sleeve and the white shirt smudged, the skirt grey with dust. The shot throws her against the car and she rolls to one knee.\n\nHer mouth trembles once and steadies, her chin holds its height a moment, and her eyes narrow at a thought.\n\nA crossing where the signal is dark and the smoke drifts between the stopped cars. A fallen mirror lying in the road, just inside the edge; the backdrop lies plain.\n\nThe signal head gives a last red glow, and the car glass keeps a bright shard. The rim of it finds the pale blue halo above her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-SHIROKOB08",
    title: "시로코 전투 08 · 필살 · LoRA 0.5",
    category: "시로코",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "시로코",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, shiroko (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from shoulder height, tipped downward, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the steel platform, the open sky overhead carrying the lens height.\n\nAn anime illustration of Shiroko, a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head. A small light frame. The soft wolf-ear tufts on top of her head are her own signature pieces on every card. She is Shiroko from Blue Archive. Her palette stays silver white, blue and navy. 1.2::a narrow oval face, bright blue eyes and silver-white hair with wolf ears stay exactly the same::\n\nA belted navy field coat over her white shirt and tie, a navy skirt. She stands on the platform and fires down the whole line.\n\nHer mouth turns wry at one tip; her chin eases into a straight; her eyes keep a soft focus.\n\nA transmission tower where the platform is open to the wind and the lines run away. A maintenance hook hanging from the rail, beside her forward arm; the top margin stays bare.\n\nThe wind clears the sky to a cold blue. The wet steel keeps a bright line. The highlight rests on the silver hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-ARISO09",
    title: "아리스 원작 09 · 밀레니엄 교복 · LoRA 0.5",
    category: "아리스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aris (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from just above her brow, tilted down, a 28mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the wall panel at her shoulder carrying the lens height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA white blazer with navy trim over a navy middy style collar blouse, a navy pleated skirt and white shoes. She stands at the board with both hands behind her back.\n\nHer mouth turns wry at one tip; her chin sits easy and forward; her eyes ease off and return.\n\nA school corridor where the walls run white and the floor polish shows every step, a club notice pinned crooked at the board in the open at her flank. The backdrop keeps its hush.\n\nCool white light comes from the ceiling strips. The floor throws it back in a long band. The light pools on the white headband over her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ARISO10",
    title: "아리스 원작 10 · 메이드복 · LoRA 0.5",
    category: "아리스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aris (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from a step above her, angled down, a 50mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the counter lip at her hip giving the lens its height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA navy maid dress with a white apron and white cuffs, a white headband set on her hair. She sets a tray down at the table with one hand steadying it.\n\nHer mouth lifts into a bright edge, her chin eases into a straight, and her eyes turn with attention.\n\nA campus cafe where the tables stand in a row and the counter gleams, a folded menu card set at a table at the frame border. The upper reach lies wide.\n\nWarm pendant lamps hang in a line, while the counter steel keeps a bright curve. The light pools on the navy hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ARISO11",
    title: "아리스 원작 11 · 체육복 · LoRA 0.5",
    category: "아리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aris (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, at eye level, a 28mm lens, framing from the top of her hair to both shoes and a strip of the blue track; the track rail at her shoulder fixes the camera height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA white track jersey with navy side panels over blue shorts, white socks and spikes. She crouches in the starting block with her fingers on the line.\n\nHer mouth turns down at the middle, chin rises with a slow breath, eyes warm at the edges.\n\nA school ground where the track runs blue and the hurdles stand in a row, a spare baton left on the lane near her outer hip. The far side stays quiet.\n\nA bright even sky lights the track. The lane paint keeps a clean shine, and a bright line runs along the white headband over her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ARISO12",
    title: "아리스 원작 12 · 게임 후드 · LoRA 0.5",
    category: "아리스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aris (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from a step above her, angled down, a 35mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the screen edge at her shoulder carrying the lens height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA light blue hoodie with a navy print over a white tee and navy shorts, white trainers. She leans on the cabinet with both hands on the controls.\n\nHer mouth stays firm at the centre while her chin turns toward the light and her eyes slide away and back.\n\nAn arcade where the cabinets stand in rows and the screens throw colour on the floor. A token cup left on the rail, beyond her far elbow. The far plane pales.\n\nCabinet screens wash the aisle in shifting colour. The cabinet glass keeps a bright smear. The highlight rests on the white headband over her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ARISO13",
    title: "아리스 원작 13 · 겨울 코트 · LoRA 0.5",
    category: "아리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aris (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from a step above her, angled down, a 28mm lens; the frame opens on the crown of her head and closes at both boots with the frosted path beneath them, the bench arm at her hip carrying the lens height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA white duffle coat with navy buttons over a blue knit and a navy skirt, white boots. She walks the lit path with her collar drawn up.\n\nHer mouth quirks to the left, her chin stays softly lowered, and her eyes soften into patience.\n\nA campus walk where the lamps are lit early and the hedge holds a line of frost. A folded campus map left on a bench, at the lower border. The margin above stays wide.\n\nEarly lamp light warms the frost along the walk, and the path ice keeps a pale gleam. The brightest edge falls on the white headband over her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ARISO14",
    title: "아리스 원작 14 · 여름 교복 · LoRA 0.5",
    category: "아리스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aris (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from a step above her, angled down, a 50mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the window frame at her shoulder carrying the lens height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA white short-sleeved blouse with a navy ribbon tie and a navy skirt, a white headband on her hair. She stands by the desk with a single sheet held in both hands.\n\nHer mouth settles into a patient curve while her chin settles back to rest and her eyes lift with a slow breath.\n\nA classroom where the fans turn slow and the desks are pushed to the wall, a stack of printouts squared on a desk behind her near arm. The depth keeps its calm.\n\nThe window pours a wide hot light across the room, while the board keeps a pale face. The brightest edge falls on the band across her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ARISO15",
    title: "아리스 원작 15 · 우비 · LoRA 0.5",
    category: "아리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aris (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from a step above her, angled down, a 50mm lens; the crown of her head sits at the top of the frame and both boots with the wet paving beneath them at the bottom, with the kerb step at her hip giving the lens its height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA clear blue raincoat with the hood up over her uniform blouse and a navy skirt, white rain boots. She crosses the yard with one hand holding the hood.\n\nHer mouth draws in on a held breath; her chin tips up at the point; her eyes settle into calm.\n\nA campus yard where the rain drums on the walk and the puddles mirror the lamps, a dropped umbrella lying open on the paving just inside the edge. The backdrop thins away.\n\nRain turns the yard to a soft grey, and the puddles carry the lamp light in pieces. The light catches the white headband over her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ARISO16",
    title: "아리스 원작 16 · 정비 작업복 · LoRA 0.5",
    category: "아리스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aris (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from a step above her, angled down, a 24mm lens, framing from the top of her hair to mid-thigh, above the knee; the lamp arm overhead fixes the camera height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nNavy overalls over a white tee with the sleeves rolled, a blue cloth tucked at the waist. She holds a small gear up to the light between two fingers.\n\nHer mouth flattens into patience while her chin settles at a lazy tilt and her eyes hold a private joke.\n\nA workshop where the parts bins line the wall and a half built frame stands on the bench. A loose bolt lying by the vise, beyond her far elbow. The depth keeps its calm.\n\nA bench lamp throws a clean circle on the work. The frame metal keeps a cold gleam. The light catches the band across her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ARISO17",
    title: "아리스 원작 17 · 축제 유카타 · LoRA 0.5",
    category: "아리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aris (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from chest height, held level, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the square pavers at the bottom, with the pole stay at her shoulder giving the lens its height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA white yukata with blue morning glories and a navy obi, wooden sandals. She waits by a stall with her hands together.\n\nHer mouth narrows into focus, her chin holds its height a moment, and her eyes turn toward a sound.\n\nA festival square where the booths ring the fountain and the paper lights cross overhead. A paper fan laid on the rail, at the frame border; the air above lies open.\n\nPaper lights cross the square in warm rows; the fountain water keeps a bright edge. The shine gathers at the headband at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ARISO18",
    title: "아리스 원작 18 · 방한 점퍼 · LoRA 0.5",
    category: "아리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aris (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from a step above her, angled down, a 24mm lens; the top of her hair sits at the top of the frame and both boots with the trampled snow beneath them at the bottom, with the bench back at her hip giving the lens its height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA blue padded jacket with a white hood over a navy knit and dark trousers, white snow boots. She walks the square with both hands pressed into her pockets.\n\nHer mouth closes with a small swallow while her chin lowers by a degree and her eyes hold an easy level.\n\nA plaza where the benches sit under snow and the clock tower shows above the roofs. A frozen fountain with a pale rim, at the frame border; the backdrop keeps its hush.\n\nThe sky hangs low and pale over the square; the ice rim keeps a blue sheen. The rim of it finds the white headband over her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ARISO19",
    title: "아리스 원작 19 · 교복 가디건 · LoRA 0.5",
    category: "아리스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aris (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from hip height, looking up, a 35mm lens; the crown of her head sits at the top of the frame and the middle of her thigh at the bottom, with the table edge at her hip giving the lens its height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA blue knit cardigan over her white uniform blouse with the navy ribbon neat and a navy skirt. She sits at the table with a finger tracing a line of text.\n\nHer mouth draws a slow line while her chin keeps a level set and her eyes narrow into a grin.\n\nA reading room where the long table runs under the window and the shelves stand quiet. A slim book left open at the table, a half step behind her. The upper reach breathes.\n\nSoft daylight falls across the table. The window glass keeps a pale glow, and a bright line runs along the band across her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ARISO20",
    title: "아리스 원작 20 · 사복 원피스 · LoRA 0.5",
    category: "아리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aris (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from just above her brow, tilted down, a 24mm lens, framing from the top of her hair to both shoes and a strip of the park paving; the fountain rim at her hip fixes the camera height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA white cotton dress with a blue sash and navy sandals. She stands by the water with one hand held out to the spray.\n\nHer mouth turns up on one side, chin settles back to rest, eyes hold a long look.\n\nA park fountain where the water runs low and the benches face the spray. A paper cup left on the fountain rim, just past her right side. The air above lies open.\n\nAfternoon light throws the spray into bright points; the water keeps the sky in one sheet. A bright line runs along the navy hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ARISO21",
    title: "아리스 원작 21 · 트레이닝복 · LoRA 0.5",
    category: "아리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aris (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, at eye level, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the track surface, the marker post at her hip carrying the lens height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA white track jacket with navy sleeves over matching trousers, white trainers. She jogs the track with her arms swinging loose.\n\nHer mouth tightens at the corners, chin settles with a small nod, eyes keep a sleepy calm.\n\nA river track where the distance markers run in a line and the barges sit low. A water bottle left at a marker, just past her right side; the open band stays clear.\n\nLow sun runs long along the water, while the river holds it in a wide band. The highlight rests on the band across her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ARISO22",
    title: "아리스 원작 22 · 앞치마 · LoRA 0.5",
    category: "아리스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aris (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from shoulder height, tipped downward, a 50mm lens; the crown of her head sits at the top of the frame and the middle of her thigh at the bottom, with the hood edge overhead giving the lens its height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA white apron over a blue shirt with the sleeves rolled and a blue headband on her hair. She stirs a deep pan with both hands on the handle.\n\nHer mouth keeps a closed calm, chin turns from the middle, eyes stay half lidded.\n\nA kitchen where the ovens run along one wall and the trays stack by the pass, a round tin resting by the range beyond her far elbow. The upper reach breathes.\n\nThe hood light lays a white band across the work, and the oven glass keeps a warm curve. The glow settles on the headband at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ARISO23",
    title: "아리스 원작 23 · 교복 조끼 · LoRA 0.5",
    category: "아리스",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aris (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from just above her brow, tilted down, a 50mm lens; the frame opens on the crown of her head and closes at mid-thigh, above the knee, the desk top at her hip carrying the lens height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA navy vest over her white uniform blouse with the ribbon straight and a navy skirt. She lifts a chair onto a desk with both hands.\n\nHer mouth curves with dry humour, her chin comes up on a laugh, and her eyes warm at the edges.\n\nA classroom where the chairs are up on the desks and the board has been wiped clean, a stack of notebooks squared at the corner beside her forward arm. The far line stays faint.\n\nLate light comes through the far windows. The wiped board keeps a faint glow. The glow settles on the white headband over her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ARISO24",
    title: "아리스 원작 24 · 밀레니엄 스커트 · LoRA 0.5",
    category: "아리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아리스",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aris (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from chest height, held level, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the stone landing, the rail top at her hip carrying the lens height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA white blouse with a navy ribbon at the collar and a blue pleated skirt, white loafers. She sits on the landing step with her hands folded over her knee.\n\nHer mouth widens by a hair; her chin hangs at an easy angle; her eyes narrow and hold.\n\nA stair landing where the tall window runs to the ceiling and the rail curves down, a leaflet dropped on the top step behind her near arm. Headroom holds its quiet.\n\nCool light falls the length of the window. The stone keeps a pale face. The rim of it finds the navy hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ARISB01",
    title: "아리스 전투 01 · 레일건 충전 · LoRA 0.5",
    category: "아리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아리스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aris (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from chest height, held level, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the broken paving at the bottom, with the open sky overhead giving the lens its height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA navy combat jacket over her white shirt and a navy skirt, a blue band at her hair. She braces the railgun wide and lets the coils light along its length.\n\nHer mouth rises into a light tease, her chin turns into her shoulder, and her eyes stay clear and steady.\n\nA ruined plaza where the paving is split and the tower stumps stand bare. A bent rail plate lying in the crack, near her outer hip; the upper frame sits open.\n\nA hard light falls through the open square. The plates keep a cold shine, and the light pools on the band across her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-ARISB02",
    title: "아리스 전투 02 · 빔 캐논 전개 · LoRA 0.5",
    category: "아리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아리스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aris (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from shoulder height, tipped downward, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the rubble strewn road at the bottom, with the wire end at her shoulder giving the lens its height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA white combat blouse with navy webbing at the chest and a navy skirt, blue gloves. She swings the cannon up and the barrel opens with a rising whine.\n\nHer mouth sets into a stubborn line and her chin rises with a slow breath; her eyes settle on the near air.\n\nA broken street where the shop frames stand open and the wires hang down. A fallen lamp head rolling at the kerb, at her left hand; the margin above stays wide.\n\nSmoke haze softens the light to a pale grey, while the shop glass keeps a dull edge. The shine gathers at the navy hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-ARISB03",
    title: "아리스 전투 03 · 엄호 사격 · LoRA 0.5",
    category: "아리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아리스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aris (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from just above her brow, tilted down, a 35mm lens, framing from the crown of her head to both shoes and a strip of the rooftop gravel; the vent box at her shoulder fixes the camera height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA navy field vest over her white shirt with the collar open and a navy skirt. She kneels at the parapet and fires along the street below.\n\nHer mouth presses into a thin line, her chin rests low and still, and her eyes rest beneath the lashes.\n\nA rooftop where the parapet runs long and the city sits under haze. A cable coil left by the stair head, beside her forward arm. The rearmost plane fades.\n\nCity light rises pale through the haze, while the vent keeps a dull sheen. The brightest edge falls on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-ARISB04",
    title: "아리스 전투 04 · 정밀 사격 · LoRA 0.5",
    category: "아리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아리스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aris (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from a step above her, angled down, a 24mm lens; the frame opens on the crown of her head and closes at both boots with the steel walkway beneath them, the girder at her shoulder carrying the lens height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA crisp white blouse tucked under a navy strap at the shoulder, a navy skirt and white boots. She steadies the railgun on the girder and fires once.\n\nHer mouth carries a faint weight; her chin turns from the middle; her eyes ease into stillness.\n\nA steel bridge where the girders cross overhead and the river shows in gaps. A loose bolt lying on the walkway, behind her near arm; the margin above stays wide.\n\nThe river throws a pale light up through the gaps. The wet steel keeps a bright line. The glow settles on the band across her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-ARISB05",
    title: "아리스 전투 05 · 재장전 · LoRA 0.5",
    category: "아리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아리스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aris (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from just above her brow, tilted down, a 50mm lens, framing from the top of her hair to both shoes and a strip of the road shoulder; the door edge at her shoulder fixes the camera height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nHer navy jacket open over a white shirt and a blue skirt, a tool belt at her waist. She seats a fresh pack into the railgun with both hands.\n\nHer mouth opens around a single word; her chin holds its height a moment; her eyes hold a steady line.\n\nA roadside where a maintenance truck stands with its rear doors open, a crate of spare parts set on the ground at the lower border. The backdrop lies plain.\n\nThe truck light throws a white pool on the ground, while the truck panel keeps a clean shine. The rim of it finds the band across her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-ARISB06",
    title: "아리스 전투 06 · 돌격 · LoRA 0.5",
    category: "아리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아리스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aris (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from chest height, held level, an 85mm lens, framing from the crown of her head to both boots with the broken deck beneath them; the far span overhead fixes the camera height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA white combat shirt with navy straps at the chest and a navy skirt, boots laced high. She runs the tilting deck with the cannon braced at her side.\n\nHer mouth folds into a tired curve and her chin settles back to rest; her eyes fix on the middle air.\n\nA collapsed bridge where the deck tilts and the rebar curls out of the break. A road barrier hanging at the edge, at her left hand. A wide breath opens above.\n\nWind carries dust across the gap, and the wet deck keeps a grey gleam. The light pools on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-ARISB07",
    title: "아리스 전투 07 · 피격 · LoRA 0.5",
    category: "아리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아리스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aris (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from hip height, looking up, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the cracked tiles, the bench frame at her hip carrying the lens height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nHer jacket torn at the elbow and the white blouse grey with ash, the ribbon loose. The blast turns her and she catches the railgun before it falls.\n\nHer mouth melts into a quiet laugh, chin holds its height a moment, eyes hold an easy level.\n\nA plaza filled with low smoke where the benches lie tipped and the tiles are cracked. A fallen sign flat in the rubble, in the open at her flank. Depth gathers behind her.\n\nFires beyond the smoke give a low warm light; the wet tiles carry red points. The shine gathers at the white headband over her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-ARISB08",
    title: "아리스 전투 08 · 필살 · LoRA 0.5",
    category: "아리스",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아리스",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, aris (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, at eye level, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the scorched paving at the bottom, with the plate edge at her shoulder giving the lens its height.\n\nAn anime illustration of Aris, a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown. A light slim frame with narrow shoulders. The white headband over her crown is her own signature piece on every card. She is Aris from Blue Archive. Her palette stays white, navy and sky blue. 1.2::a round face, wide blue eyes and a white headband stay exactly the same::\n\nA pressed white combat blouse under a navy chest rig and a navy skirt, blue gloves drawn tight. She plants both feet and the railgun fires a line of blue white light.\n\nHer mouth settles back to neutral while her chin draws up slowly and her eyes open on a spark.\n\nA ruin where the walls have fallen open and the sky shows over the whole square, a melted plate set in the ground beside her forward arm. The top edge stays clear.\n\nA cold clear light lies over the ruin; the melted plate keeps a silver gleam. The highlight rests on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-MIKAO05",
    title: "미카 원작 05 · 트리니티 교복 · LoRA 0.5",
    category: "미카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from a step above her, angled down, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the cloister stones at the bottom, with the vault overhead giving the lens its height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nA white blazer with gold trim over a white blouse with a gold ribbon, a pastel skirt and white shoes. She walks the cloister with her hands folded at her waist.\n\nHer mouth keeps its own counsel, her chin stays softly lowered, and her eyes turn with attention.\n\nA stone cloister where the arches run in a line and the courtyard shows between them, a hymn sheet left on an arch ledge at her left hand. The far line stays faint.\n\nSoft daylight falls between the pillars; the stone floor keeps a pale band. The glow settles on the pastel halo above her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-MIKAO06",
    title: "미카 원작 06 · 성가대 예복 · LoRA 0.5",
    category: "미카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from a step above her, angled down, a 24mm lens, framing from the top of her hair to a point just above her knees; the stall back at her hip fixes the camera height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nA white surplice robe with gold piping over a pastel dress, a gold band at her waist. She stands at the stall with her hands together before her.\n\nHer mouth narrows into focus while her chin turns into her shoulder and her eyes narrow with interest.\n\nA cathedral side chapel where the stalls run in tiers and the tall windows stand open above. A closed hymn book resting on a stall rail, within a hand span; the top margin stays bare.\n\nColoured light falls long from the high windows, while the polished rail keeps a bright line. The shine gathers at the pastel pink hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-MIKAO07",
    title: "미카 원작 07 · 겨울 코트 · LoRA 0.5",
    category: "미카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from chest height, held level, a 28mm lens; the frame opens on the crown of her head and closes at both boots with the frosted path beneath them, the yew crown overhead carrying the lens height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nA pastel pink wool coat with white fur at the collar over a gold knit and a white skirt, pale boots. She stands at the bench with her gloved hands together.\n\nHer mouth turns wry at one tip; her chin settles with a small nod; her eyes hold an easy level.\n\nA cathedral garden where the hedges are cut square and the path runs to a stone bench. A rimed watering can at the path edge, beside her forward arm; the upper frame sits open.\n\nLow winter light catches the frost along the hedge. The stone bench keeps a pale face. The shine gathers at the pastel halo above her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-MIKAO08",
    title: "미카 원작 08 · 여름 교복 · LoRA 0.5",
    category: "미카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, level with her collarbone, a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the casement frame at her shoulder carrying the lens height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nA white short-sleeved blouse with a gold ribbon and a pastel pleated skirt, a gold clip at her hair. She stands at the sill with one hand on the open casement.\n\nHer mouth eases into an easy hum; her chin hangs at an easy angle; her eyes turn with attention.\n\nA classroom window where the casement stands open and the garden shows below. A watering tray set on the sill, in the open at her flank; headroom holds its quiet.\n\nWarm light comes in across the empty desks, while the glass holds a soft glare. A bright line runs along the pastel halo above her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-MIKAO09",
    title: "미카 원작 09 · 카페 앞치마 · LoRA 0.5",
    category: "미카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, at eye level, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the cafe tiles at the bottom, with the awning bar at her shoulder giving the lens its height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nA white apron over a pastel blouse with the sleeves rolled and a white skirt. She carries a tray of cups between the tables with both hands steady.\n\nHer mouth melts into a quiet laugh, chin tips up at the point, eyes stay half lidded.\n\nA small cafe where the chairs face the square and the awning shades the door, a chalkboard menu propped at the step near her outer hip. The upper air stays clear.\n\nAfternoon light falls warm across the tables. The shop window keeps a bright square, and the light catches the small wings at her back. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-MIKAO10",
    title: "미카 원작 10 · 축제 유카타 · LoRA 0.5",
    category: "미카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from a step above her, angled down, a 24mm lens, framing from the crown of her head to both shoes and a strip of the lane paving; the stall pole at her shoulder fixes the camera height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nA pastel pink yukata over a white under-robe with a gold obi, wooden sandals. She stands at a stall with a small paper bag held to her chest.\n\nHer mouth lifts at the far corner, her chin rises with a slow breath, and her eyes stay wide and clear.\n\nA festival lane where the stalls stand along the river wall and the lights hang low. A paper goldfish set on a crate, just inside the edge. The far depth lies soft.\n\nLantern light warms the whole lane. The river beyond keeps a soft gold, and the shine gathers at the small wings at her back. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-MIKAO11",
    title: "미카 원작 11 · 우비 · LoRA 0.5",
    category: "미카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from a step above her, angled down, an 85mm lens; the frame opens on the top of her hair and closes at both boots with the wet gravel beneath them, the bench frame at her shoulder carrying the lens height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nA pale pink raincoat with the hood up over her uniform blouse and a white skirt, rubber boots. She walks the path with one hand holding the hood close.\n\nHer mouth closes on a held note; her chin stays softly lowered; her eyes rest far away.\n\nA garden where the rain pits the gravel and the hedges drip in lines. A folded bench cover left at the path side, beside her forward arm. The air above lies open.\n\nRain softens the garden to a grey green. The wet leaves keep a bright edge, and the highlight rests on the pastel pink hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-MIKAO12",
    title: "미카 원작 12 · 트레이닝복 · LoRA 0.5",
    category: "미카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, level with her collarbone, a 28mm lens, framing from the top of her hair to both shoes and a strip of the worn grass; the goal post at her hip fixes the camera height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nA white track jacket with gold stripes over matching trousers, white trainers. She stands at the crossbar with one hand resting on the frame.\n\nHer mouth presses into a thin line, her chin lifts as she listens, and her eyes open on a spark.\n\nA small ground where the grass runs to the wall and a lone goal stands. A ball resting against the goal post, just past her right side. The distance reads pale.\n\nLate sun lies long across the grass, and the goal frame keeps a bright edge. The light catches the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-MIKAO13",
    title: "미카 원작 13 · 크림 니트 · LoRA 0.5",
    category: "미카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from chest height, held level, a 28mm lens, framing from the top of her hair to mid-thigh, above the knee; the cornice overhead fixes the camera height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nA cream knit sweater over a white collared blouse and a pastel skirt. She sits with the book closed under one hand.\n\nHer mouth opens on a quiet breath and her chin swings half aside; her eyes settle into calm.\n\nA reading room where the tall windows face the garden and the chairs stand in pairs. A ribbon marker left on the table corner, near her outer hip. The distance settles pale.\n\nDaylight comes through the tall glass in a wide wash; the table polish keeps a soft glow. The rim of it finds the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-MIKAO14",
    title: "미카 원작 14 · 교복 가디건 · LoRA 0.5",
    category: "미카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, level with her collarbone, a 35mm lens, framing from the crown of her head to the middle of her thigh; the desk edge at her hip fixes the camera height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nA white cardigan over her uniform blouse with the gold ribbon neat and a pastel skirt. She leans on a desk with both hands behind her back.\n\nHer mouth holds a sleepy weight while her chin settles back to rest and her eyes turn toward a sound.\n\nA classroom where the desks stand square and the afternoon light comes in low. A folded note left on a desk corner, behind her near arm; the depth keeps its calm.\n\nLow afternoon light crosses the desks, and the board keeps a pale face. A bright line runs along the feathers at her back. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-MIKAO15",
    title: "미카 원작 15 · 방한 점퍼 · LoRA 0.5",
    category: "미카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from a step above her, angled down, a 28mm lens, framing from the top of her hair to both boots with the trampled snow beneath them; the tower clock overhead fixes the camera height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nA white padded coat with a pale pink hood over a gold knit and a pastel skirt, white boots. She stands at the frozen basin with her hands in her coat pockets.\n\nHer mouth tightens at the corners, her chin draws up slowly, and her eyes hold a long look.\n\nA square where the fountain is frozen and the lamp posts wear caps of snow, a frozen lantern glass at the fountain rim at the frame border. The backdrop keeps its hush.\n\nThe sky hangs pale and soft over the square, and the ice keeps a faint blue gleam. The brightest edge falls on the pastel halo above her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-MIKAO16",
    title: "미카 원작 16 · 사복 니트 · LoRA 0.5",
    category: "미카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from just above her brow, tilted down, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the street stones, the lamp post at her shoulder carrying the lens height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nA gold knit vest over a white blouse and a pastel skirt, low white shoes. She pauses on the steps with a paper bag in both hands.\n\nHer mouth quirks to the left; her chin tips away and back; her eyes fix on the middle air.\n\nA street where the shop fronts face the cathedral steps and the lamps stand in pairs, a basket of flowers set by a step just inside the edge. The far plane pales.\n\nLate afternoon light warms the stone fronts. The shop glass keeps a gold edge. The highlight rests on the pastel halo above her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-MIKAO17",
    title: "미카 원작 17 · 앞치마 · LoRA 0.5",
    category: "미카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from just above her brow, tilted down, a 50mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the shelf edge overhead carrying the lens height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nA white apron tied over a pastel blouse with the sleeves turned back and a white skirt. She lifts a tray from the range with both hands wrapped in cloth.\n\nHer mouth sets with quiet resolve, chin stays square and firm, eyes turn toward a sound.\n\nA kitchen where the copper pans hang in rows and the long table is scrubbed pale. A wooden spoon resting on a board, near her outer hip; the backdrop thins away.\n\nWarm light comes from the range at the end. The copper keeps a soft glow, and the glow settles on the small wings at her back. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-MIKAO18",
    title: "미카 원작 18 · 교복 조끼 · LoRA 0.5",
    category: "미카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, level with her collarbone, a 24mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the shelf upright at her shoulder giving the lens its height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nA pastel vest over her white blouse with the gold ribbon straight and a white skirt. She stands at the shelf with a book held open in both hands.\n\nHer mouth rests in a lazy tilt, chin angles down and holds, eyes rest in lazy humour.\n\nA library where the shelves climb to the gallery and the ladder stands out. A dust cloth left on the ladder rung, within a hand span; the far depth lies soft.\n\nOne high window lights the aisle from above, while the shelf glass keeps a dim glow. The brightest edge falls on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-MIKAO19",
    title: "미카 원작 19 · 여름 원피스 · LoRA 0.5",
    category: "미카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, at eye level, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the gravel walk, the rose arch overhead carrying the lens height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nA pale pink cotton dress with a white collar and gold sandals. She walks the gravel with her hands behind her back.\n\nHer mouth stays firm at the centre; her chin swings half aside; her eyes narrow with interest.\n\nA garden walk where the roses run along the wall and the gravel curves to a gate. A pair of shears left on the wall top, at the lower border. The depth keeps its calm.\n\nBright afternoon light falls through the arch, while the gate iron keeps a warm line. The highlight rests on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-MIKAO20",
    title: "미카 원작 20 · 교복 재킷 · LoRA 0.5",
    category: "미카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from just above her brow, tilted down, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the worn steps at the bottom, with the door jamb at her shoulder giving the lens its height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nHer white blazer worn open over a white blouse with the gold ribbon and a pastel skirt. She climbs the steps with one hand on the rail.\n\nHer mouth pulls straight for a second while her chin holds a quiet poise and her eyes keep a cool watch.\n\nA cathedral stair where the steps run wide and the doors stand open above. A fallen leaf pressed against the step edge, beside her forward arm; the upper reach lies wide.\n\nThe open doors throw a long light down the steps, and the step stone keeps a warm face. A bright line runs along the pastel pink hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-MIKAB01",
    title: "미카 전투 01 · 날개 전개 · LoRA 0.5",
    category: "미카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from shoulder height, tipped downward, a 28mm lens, framing from the top of her hair to both shoes and a strip of the roof lead; the bell frame at her shoulder fixes the camera height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nA white combat blouse with gold piping and a pastel skirt, white gloves ready at her sides. She stands on the roof line as the small wings at her back spread wide.\n\nHer mouth falls open a moment; her chin eases into a straight; her eyes flicker with thought.\n\nA cathedral roof where the ridge runs long and the bells hang in their frame. A loose tile lying on the ridge, at the frame border; the far line stays faint.\n\nA clear light stands over the roof. The lead keeps a soft sheen. The light pools on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-MIKAB02",
    title: "미카 전투 02 · 강습 사격 · LoRA 0.5",
    category: "미카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from just above her brow, tilted down, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the courtyard stones at the bottom, with the gallery overhead giving the lens its height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nHer white blazer buttoned over a gold ribbon and a white blouse, a pastel skirt. She strides across the yard firing from the hip.\n\nHer mouth opens around a single word, chin turns into her shoulder, eyes hold the distance.\n\nA courtyard where the paving is set in rings and the fountain stands dry. A dropped collection plate on the paving, at the lower border; the far side stays quiet.\n\nLight falls clean into the open yard, and the fountain basin keeps a pale face. The light pools on the ends of her pink hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-MIKAB03",
    title: "미카 전투 03 · 날개 방어 · LoRA 0.5",
    category: "미카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from shoulder height, tipped downward, a 50mm lens, framing from the top of her hair to both shoes and a strip of the cloister floor; the arch base at her hip fixes the camera height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nA white battle blouse with gold trim and a white skirt, white gloves at her wrists. She turns her back and the wings close into a shield before her.\n\nHer mouth rises into a light tease and her chin turns toward the light; her eyes glint with mischief.\n\nA cloister where the arches face the yard and the pillars stand in shadow. A fallen candlestick on the walk, a half step behind her; the far field softens.\n\nThe yard light reaches one side of the walk; the pillar face keeps a soft band. The rim of it finds the pastel pink hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-MIKAB04",
    title: "미카 전투 04 · 저지 사격 · LoRA 0.5",
    category: "미카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from chest height, held level, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the gate road, the post cap at her shoulder carrying the lens height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nA pastel battle jacket over her white blouse with the ribbon tied tight and a white skirt. She stands in the gateway and fires down the road.\n\nHer mouth stays small and shut and her chin sinks into her collar; her eyes rest beneath the lashes.\n\nA gate where the iron leaves stand open and the road runs away beyond. A bent hinge lying by the gate post, just inside the edge; the rearmost plane fades.\n\nThe road light runs to the gate in a long band. The iron keeps a cold edge, and the glow settles on the feathers at her back. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-MIKAB05",
    title: "미카 전투 05 · 재장전 · LoRA 0.5",
    category: "미카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from hip height, looking up, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the tower stairs, the ledge at her hip carrying the lens height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nHer white blouse with the cuffs turned back and a pastel skirt, the blazer tied at her waist. She swaps the magazine with both hands and her eyes on the stair.\n\nHer mouth settles into a patient curve and her chin draws back a breath; her eyes rest beneath the lashes.\n\nA bell tower where the stair winds up and the bells hang close overhead. A spare pouch set on a window ledge, near her outer hip. The upper reach lies wide.\n\nDaylight comes through the louvres in strips; the bell bronze keeps a warm band. A bright line runs along the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-MIKAB06",
    title: "미카 전투 06 · 돌격 · LoRA 0.5",
    category: "미카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from just above her brow, tilted down, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the plaza paving, the banner pole at her shoulder carrying the lens height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nA short white combat blouse cinched at the waist, a pastel skirt and a gold band. She runs the square with the wings half spread behind her.\n\nHer mouth draws a slow line; her chin angles toward her ear; her eyes ease off and return.\n\nA plaza where the fountain basin is dry and the paving runs out to the steps. A fallen banner lying across the paving, behind her near arm; the overhead band sits empty.\n\nA white sky pours flat light on the square, while the wet basin keeps a grey gleam. The brightest edge falls on the feathers at her back. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-MIKAB07",
    title: "미카 전투 07 · 피격 · LoRA 0.5",
    category: "미카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from a step above her, angled down, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the torn paving, the pillar base at her shoulder carrying the lens height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nHer jacket torn across the back and the white blouse grey with dust, the ribbon loose. The blast knocks her sideways and one wing folds under her.\n\nHer mouth stretches into a yawn; her chin angles down and holds; her eyes rest in lazy humour.\n\nA courtyard filled with dust where the arcade stands broken and the paving is torn. A fallen arch stone half buried, beside her forward arm. Headroom holds its quiet.\n\nDust turns the light to a warm haze. The broken stone keeps a pale face. The light catches the ends of her pink hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-MIKAB08",
    title: "미카 전투 08 · 필살 · LoRA 0.5",
    category: "미카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "미카",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, misono mika (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from just above her brow, tilted down, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the front steps, the step edge at her hip carrying the lens height.\n\nAn anime illustration of Misono Mika, a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back. A small light frame. The pastel halo above her head and the small wings at her back are her own signature pieces on every card. She is Misono Mika from Blue Archive. Her palette stays pastel pink, white and gold. 1.2::a round face, golden eyes, a pastel halo and small white wings stay exactly the same::\n\nThe white battle blouse buttoned high with gold piping, a white skirt and the wings spread full behind her. She spreads both wings wide and the air rings with a bright note.\n\nHer mouth trembles once and steadies; her chin holds its height a moment; her eyes lift in surprise.\n\nA cathedral front where the doors stand wide and the rose window runs above, a fallen torch lying on the steps just inside the edge. The backdrop lies plain.\n\nThe west light comes straight down the steps, while the door brass keeps a warm line. The light pools on the small wings at her back. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-ASUNAO03",
    title: "아스나 (블루 아카이브) 원작 03 · C&C 제복 · LoRA 0.5",
    category: "아스나 (블루 아카이브)",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (블루 아카이브)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from chest height, held level, a 50mm lens, framing from the top of her hair to a point just above her knees; the mirror frame overhead fixes the camera height.\n\nAn anime illustration of Asuna, a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck. A light slim frame with narrow shoulders. The short summer scarf looped at her neck is her own signature piece on every card. She is Asuna from Blue Archive. Her palette stays sandy blonde, white and sky blue. 1.2::a round face, bright blue eyes and long sandy blonde hair stay exactly the same::\n\nA white C&C uniform jacket with blue piping over a white blouse and a blue tie, a white skirt. She straightens a cuff at the mirror with her chin lifted.\n\nHer mouth melts into a quiet laugh and her chin stays square and firm; her eyes stay clear and steady.\n\nA uniform room where the lockers run in a row and a long mirror stands at the end, a folded gloves set on a locker shelf just inside the edge. The top edge keeps still.\n\nCeiling light comes down even and clean. The mirror keeps the room in a pale copy. The light catches the scarf at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ASUNAO04",
    title: "아스나 (블루 아카이브) 원작 04 · 에이전트 수트 · LoRA 0.5",
    category: "아스나 (블루 아카이브)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (블루 아카이브)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, a 35mm lens, framing from the top of her hair to both shoes and a strip of the helipad surface; the aerial stay at her shoulder fixes the camera height.\n\nAn anime illustration of Asuna, a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck. A light slim frame with narrow shoulders. The short summer scarf looped at her neck is her own signature piece on every card. She is Asuna from Blue Archive. Her palette stays sandy blonde, white and sky blue. 1.2::a round face, bright blue eyes and long sandy blonde hair stay exactly the same::\n\nA close fitting white suit jacket with a blue scarf at her neck and white trousers, low white shoes. She stands at the pad edge with one hand pressed to her ear.\n\nHer mouth turns up on one side, her chin angles toward her ear, and her eyes rest far away.\n\nA rooftop where the helipad circle is painted and the aerials stand in a cluster. A headset left on the vent box, behind her near arm; the top edge stays clear.\n\nA high sun throws hard short shadows. The pad paint keeps a white glare, and the light catches the sandy blonde hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ASUNAO05",
    title: "아스나 (블루 아카이브) 원작 05 · 체육복 · LoRA 0.5",
    category: "아스나 (블루 아카이브)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (블루 아카이브)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, a 35mm lens, framing from the top of her hair to both shoes and a strip of the gym boards; the bleacher step at her hip fixes the camera height.\n\nAn anime illustration of Asuna, a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck. A light slim frame with narrow shoulders. The short summer scarf looped at her neck is her own signature piece on every card. She is Asuna from Blue Archive. Her palette stays sandy blonde, white and sky blue. 1.2::a round face, bright blue eyes and long sandy blonde hair stay exactly the same::\n\nA white gym shirt with blue trim over blue shorts, white socks and court shoes. She stands at the centre line with her hands on her hips.\n\nHer mouth folds into a tired curve while her chin draws back a breath and her eyes stay clear and steady.\n\nA gym where the court is marked in blue and the bleachers stand folded, a stray ball resting under the bleacher rail beside her forward arm. The upper air stays clear.\n\nThe high windows lay an even light on the court, while the floor keeps a soft shine. The glow settles on the ends of her blonde hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ASUNAO06",
    title: "아스나 (블루 아카이브) 원작 06 · 겨울 코트 · LoRA 0.5",
    category: "아스나 (블루 아카이브)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (블루 아카이브)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from shoulder height, tipped downward, a 35mm lens, framing from the crown of her head to both boots with the salted road beneath them; the bench arm at her hip fixes the camera height.\n\nAn anime illustration of Asuna, a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck. A light slim frame with narrow shoulders. The short summer scarf looped at her neck is her own signature piece on every card. She is Asuna from Blue Archive. Her palette stays sandy blonde, white and sky blue. 1.2::a round face, bright blue eyes and long sandy blonde hair stay exactly the same::\n\nA white long coat with a blue scarf looped at her neck over a blue knit and white boots. She stands under the shelter with her hands in her coat pockets.\n\nHer mouth pulls straight for a second; her chin turns toward the light; her eyes slide away and back.\n\nA bus stop where the shelter is rimed and the road runs grey to the river. A folded timetable stuck under the bench, at her left hand; a wide breath opens above.\n\nA pale sky sits flat on the river beyond; the shelter glass keeps a cold sheet. The rim of it finds the sandy blonde hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ASUNAO07",
    title: "아스나 (블루 아카이브) 원작 07 · 여름 교복 · LoRA 0.5",
    category: "아스나 (블루 아카이브)",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (블루 아카이브)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, level with her collarbone, a 35mm lens; the frame opens on the crown of her head and closes at mid-thigh, above the knee, the frame at her shoulder carrying the lens height.\n\nAn anime illustration of Asuna, a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck. A light slim frame with narrow shoulders. The short summer scarf looped at her neck is her own signature piece on every card. She is Asuna from Blue Archive. Her palette stays sandy blonde, white and sky blue. 1.2::a round face, bright blue eyes and long sandy blonde hair stay exactly the same::\n\nA white short-sleeved blouse with a blue ribbon at the collar and a blue pleated skirt. She sits on the sill with one knee drawn up.\n\nHer mouth holds a crooked question and her chin sinks into her collar; her eyes stay half lidded.\n\nA stair landing where the tall window stands open and the campus shows below. A fan lying folded on the sill, just past her right side. A still margin sits above.\n\nWarm air comes in with the light. The stone keeps a warm face, and the glow settles on the scarf at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ASUNAO08",
    title: "아스나 (블루 아카이브) 원작 08 · 카페 앞치마 · LoRA 0.5",
    category: "아스나 (블루 아카이브)",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (블루 아카이브)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, a 24mm lens, framing from the crown of her head to mid-thigh, above the knee; the counter lip at her hip fixes the camera height.\n\nAn anime illustration of Asuna, a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck. A light slim frame with narrow shoulders. The short summer scarf looped at her neck is her own signature piece on every card. She is Asuna from Blue Archive. Her palette stays sandy blonde, white and sky blue. 1.2::a round face, bright blue eyes and long sandy blonde hair stay exactly the same::\n\nA blue apron over a white blouse with the sleeves turned back and a white skirt. She sets a cup down at the counter with one hand beneath the saucer.\n\nHer mouth opens around a single word and her chin settles with a small nod; her eyes narrow into a grin.\n\nA cafe where the counter runs along the window and the stools stand in a row. A folded order pad left at the till, beside her forward arm. The top edge keeps still.\n\nWarm lamps hang over the counter in a line, and the machine steel keeps a soft curve. The rim of it finds the scarf at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ASUNAO09",
    title: "아스나 (블루 아카이브) 원작 09 · 우비 · LoRA 0.5",
    category: "아스나 (블루 아카이브)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (블루 아카이브)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, level with her collarbone, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet crossing at the bottom, with the kerb edge at her hip giving the lens its height.\n\nAn anime illustration of Asuna, a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck. A light slim frame with narrow shoulders. The short summer scarf looped at her neck is her own signature piece on every card. She is Asuna from Blue Archive. Her palette stays sandy blonde, white and sky blue. 1.2::a round face, bright blue eyes and long sandy blonde hair stay exactly the same::\n\nA clear white raincoat with the hood back over her uniform blouse and a blue skirt. She crosses the road with one hand holding the coat closed.\n\nHer mouth keeps its own counsel, her chin turns toward the light, and her eyes turn with attention.\n\nA wide street where the rain sweeps the crossing and the signals blink. A soaked flyer pasted flat to the kerb, just past her right side; the far line stays faint.\n\nRain flattens the street to a grey sheen. The signals carry it in long streaks. The brightest edge falls on the sandy blonde hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ASUNAO10",
    title: "아스나 (블루 아카이브) 원작 10 · 트레이닝복 · LoRA 0.5",
    category: "아스나 (블루 아카이브)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (블루 아카이브)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, level with her collarbone, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the rubber track, the marker post at her hip carrying the lens height.\n\nAn anime illustration of Asuna, a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck. A light slim frame with narrow shoulders. The short summer scarf looped at her neck is her own signature piece on every card. She is Asuna from Blue Archive. Her palette stays sandy blonde, white and sky blue. 1.2::a round face, bright blue eyes and long sandy blonde hair stay exactly the same::\n\nA white track jacket with blue panels over matching trousers, white trainers. She stretches by the path edge with one arm across her chest.\n\nHer mouth holds a half formed word, her chin turns from the middle, and her eyes stay dark and level.\n\nA running path where the trees line the curve and the markers stand in white. A dropped towel at a marker, near her outer hip. The far field softens.\n\nMorning light lies in bands across the path, and the wet rubber keeps a dark sheen. The light pools on the scarf looped at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ASUNAO11",
    title: "아스나 (블루 아카이브) 원작 11 · 사복 원피스 · LoRA 0.5",
    category: "아스나 (블루 아카이브)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (블루 아카이브)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from a step above her, angled down, a 35mm lens, framing from the crown of her head to both shoes and a strip of the garden lawn; the wall top at her shoulder fixes the camera height.\n\nAn anime illustration of Asuna, a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck. A light slim frame with narrow shoulders. The short summer scarf looped at her neck is her own signature piece on every card. She is Asuna from Blue Archive. Her palette stays sandy blonde, white and sky blue. 1.2::a round face, bright blue eyes and long sandy blonde hair stay exactly the same::\n\nA white cotton dress with a blue sash and blue sandals. She walks the lawn with the basket on one arm.\n\nHer mouth stays firm at the centre; her chin draws back a breath; her eyes rest in lazy humour.\n\nA campus garden where the lawn runs to a low wall and the benches face the hall. A straw hat left on a bench, just inside the edge. Headroom holds its quiet.\n\nBright daylight stands over the lawn, and the hall windows keep a white face. A bright line runs along the sandy blonde hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ASUNAO12",
    title: "아스나 (블루 아카이브) 원작 12 · 축제 유카타 · LoRA 0.5",
    category: "아스나 (블루 아카이브)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (블루 아카이브)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from chest height, held level, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the river walk stones, the rail top at her hip carrying the lens height.\n\nAn anime illustration of Asuna, a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck. A light slim frame with narrow shoulders. The short summer scarf looped at her neck is her own signature piece on every card. She is Asuna from Blue Archive. Her palette stays sandy blonde, white and sky blue. 1.2::a round face, bright blue eyes and long sandy blonde hair stay exactly the same::\n\nA white yukata with blue waves and a blue obi, wooden sandals. She leans at the rail with a fan held loose in one hand.\n\nHer mouth sets into a stubborn line, chin keeps a proud line, eyes hold an open look.\n\nA river walk where the stalls face the water and the lanterns string along the rail, a paper cup set on the rail top near her outer hip. The air above lies open.\n\nLantern light runs along the rail in a warm line; the water keeps it in long streaks. The rim of it finds the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ASUNAO13",
    title: "아스나 (블루 아카이브) 원작 13 · 방한 점퍼 · LoRA 0.5",
    category: "아스나 (블루 아카이브)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (블루 아카이브)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, level with her collarbone, a 35mm lens; the frame opens on the top of her hair and closes at both boots with the packed snow beneath them, the bank top at her hip carrying the lens height.\n\nAn anime illustration of Asuna, a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck. A light slim frame with narrow shoulders. The short summer scarf looped at her neck is her own signature piece on every card. She is Asuna from Blue Archive. Her palette stays sandy blonde, white and sky blue. 1.2::a round face, bright blue eyes and long sandy blonde hair stay exactly the same::\n\nA white padded coat with a blue hood over a blue knit and white trousers, white boots. She stands at the verge with her scarf pulled high.\n\nHer mouth tightens at the corners while her chin holds a stubborn angle and her eyes stay bright and open.\n\nA wide road under snow where the plow bank runs along the verge and the lamps burn early, a snow covered bench facing the road at the frame border. The distance reads pale.\n\nEarly lamps warm the snow along the verge. The ice keeps a pale gleam, and the light catches the scarf looped at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ASUNAO14",
    title: "아스나 (블루 아카이브) 원작 14 · 교복 가디건 · LoRA 0.5",
    category: "아스나 (블루 아카이브)",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (블루 아카이브)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from hip height, looking up, a 24mm lens; the crown of her head sits at the top of the frame and the middle of her thigh at the bottom, with the sill at her hip giving the lens its height.\n\nAn anime illustration of Asuna, a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck. A light slim frame with narrow shoulders. The short summer scarf looped at her neck is her own signature piece on every card. She is Asuna from Blue Archive. Her palette stays sandy blonde, white and sky blue. 1.2::a round face, bright blue eyes and long sandy blonde hair stay exactly the same::\n\nA blue cardigan over her white blouse with the tie straight and a blue skirt. She sits at the sill with a book closed in her lap.\n\nHer mouth flattens into patience; her chin rests low and still; her eyes narrow at a thought.\n\nA library window where the sill is deep and the reading chairs face the glass. A stack of returns left on the sill, at the frame border. The far side stays quiet.\n\nSoft daylight comes through the deep sill. The glass keeps a pale glow, and the highlight rests on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ASUNAO15",
    title: "아스나 (블루 아카이브) 원작 15 · 앞치마 · LoRA 0.5",
    category: "아스나 (블루 아카이브)",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (블루 아카이브)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, level with her collarbone, an 85mm lens, framing from the top of her hair to mid-thigh, above the knee; the pass lip at her hip fixes the camera height.\n\nAn anime illustration of Asuna, a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck. A light slim frame with narrow shoulders. The short summer scarf looped at her neck is her own signature piece on every card. She is Asuna from Blue Archive. Her palette stays sandy blonde, white and sky blue. 1.2::a round face, bright blue eyes and long sandy blonde hair stay exactly the same::\n\nA white apron over a blue shirt with the sleeves rolled and a blue headband at her hair. She hefts a tray of bowls onto the counter with both hands.\n\nHer mouth eases into an easy hum; her chin keeps a proud line; her eyes hold the distance.\n\nA kitchen where the pass runs to the hall and the trays stand stacked, a folded cloth left at the pass at the frame border. The far plane pales.\n\nThe heat lamp throws a warm band over the pass, and the steel keeps a bright curve. The glow settles on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ASUNAO16",
    title: "아스나 (블루 아카이브) 원작 16 · 교복 조끼 · LoRA 0.5",
    category: "아스나 (블루 아카이브)",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (블루 아카이브)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, level with her collarbone, an 85mm lens, framing from the top of her hair to a point just above her knees; the window frame at her shoulder fixes the camera height.\n\nAn anime illustration of Asuna, a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck. A light slim frame with narrow shoulders. The short summer scarf looped at her neck is her own signature piece on every card. She is Asuna from Blue Archive. Her palette stays sandy blonde, white and sky blue. 1.2::a round face, bright blue eyes and long sandy blonde hair stay exactly the same::\n\nA blue vest over her white blouse with the tie neat and a blue skirt. She stands at the window with the scroll held up for a look.\n\nHer mouth presses into a thin line while her chin rises with a slow breath and her eyes hold a private joke.\n\nA classroom window where the desks are pushed back and the yard stands bright, a rolled map standing against the sill at the lower border. A still margin sits above.\n\nHard noon light comes in across the room, and the poster gloss keeps a white edge. The highlight rests on the scarf looped at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ASUNAO17",
    title: "아스나 (블루 아카이브) 원작 17 · 여름 원피스 · LoRA 0.5",
    category: "아스나 (블루 아카이브)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (블루 아카이브)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from just above her brow, tilted down, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the terrace tiles, the parasol stand at her shoulder carrying the lens height.\n\nAn anime illustration of Asuna, a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck. A light slim frame with narrow shoulders. The short summer scarf looped at her neck is her own signature piece on every card. She is Asuna from Blue Archive. Her palette stays sandy blonde, white and sky blue. 1.2::a round face, bright blue eyes and long sandy blonde hair stay exactly the same::\n\nA white sundress with a blue sash and flat sandals. She stands at the gate with her hands on the latch.\n\nHer mouth rises into a light tease while her chin comes up on a laugh and her eyes turn with attention.\n\nA garden terrace where the hedge stands square and the stone rail looks down the lawn. A folded parasol leaning at the gate, beside her forward arm. The backdrop keeps its hush.\n\nThe fountain throws light up the terrace wall, while the tiles keep a bright sheet. The brightest edge falls on the scarf looped at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ASUNAO18",
    title: "아스나 (블루 아카이브) 원작 18 · 겨울 제복 · LoRA 0.5",
    category: "아스나 (블루 아카이브)",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (블루 아카이브)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from a step above her, angled down, a 24mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the window bar overhead carrying the lens height.\n\nAn anime illustration of Asuna, a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck. A light slim frame with narrow shoulders. The short summer scarf looped at her neck is her own signature piece on every card. She is Asuna from Blue Archive. Her palette stays sandy blonde, white and sky blue. 1.2::a round face, bright blue eyes and long sandy blonde hair stay exactly the same::\n\nHer white C&C jacket buttoned with the blue tie fastened and a white skirt, white gloves. She closes the locker with one gloved hand.\n\nHer mouth stays small and shut; her chin lifts as she listens; her eyes sharpen for a moment.\n\nA uniform room where the window is small and the pressed jackets hang along the rail, a spare cap hung on a hook in the open at her flank. The overhead band sits empty.\n\nA narrow light comes through the small window. The press cloth keeps a dull glow, and a bright line runs along the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-ASUNAB01",
    title: "아스나 (블루 아카이브) 전투 01 · 제압 사격 · LoRA 0.5",
    category: "아스나 (블루 아카이브)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (블루 아카이브)",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, level with her collarbone, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the polished floor at the bottom, with the cart edge at her hip giving the lens its height.\n\nAn anime illustration of Asuna, a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck. A light slim frame with narrow shoulders. The short summer scarf looped at her neck is her own signature piece on every card. She is Asuna from Blue Archive. Her palette stays sandy blonde, white and sky blue. 1.2::a round face, bright blue eyes and long sandy blonde hair stay exactly the same::\n\nHer white uniform jacket with the blue tie neat and a white skirt, gloves on. She kneels behind the cart and fires down the corridor.\n\nHer mouth trembles once and steadies, chin stays softly lowered, eyes narrow into a grin.\n\nA corridor where the doors run in a line and the floor polish throws the lights. A toppled trolley lying across the walk, a half step behind her. The upper reach breathes.\n\nCeiling strips run the corridor in a white line; the floor throws them back. The light pools on the ends of her blonde hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-ASUNAB02",
    title: "아스나 (블루 아카이브) 전투 02 · 추격전 · LoRA 0.5",
    category: "아스나 (블루 아카이브)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (블루 아카이브)",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from just above her brow, tilted down, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the deck surface at the bottom, with the ramp rail at her shoulder giving the lens its height.\n\nAn anime illustration of Asuna, a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck. A light slim frame with narrow shoulders. The short summer scarf looped at her neck is her own signature piece on every card. She is Asuna from Blue Archive. Her palette stays sandy blonde, white and sky blue. 1.2::a round face, bright blue eyes and long sandy blonde hair stay exactly the same::\n\nA white agent suit with the jacket open over a blue shirt and white trousers, a blue scarf at her neck. She runs the deck between the pillars with the rifle up.\n\nHer mouth settles back to neutral and her chin sits easy and forward; her eyes settle with a blink.\n\nA parking deck where the pillars march away and the ramp curves down, a fallen cone lying by a pillar at the lower border. The overhead band sits empty.\n\nFluorescent light falls in cold pools, while the deck paint keeps a pale glare. The glow settles on the scarf looped at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-ASUNAB03",
    title: "아스나 (블루 아카이브) 전투 03 · 엄호 · LoRA 0.5",
    category: "아스나 (블루 아카이브)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (블루 아카이브)",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from shoulder height, tipped downward, a 28mm lens, framing from the crown of her head to both shoes and a strip of the pad surface; the rail bar at her shoulder fixes the camera height.\n\nAn anime illustration of Asuna, a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck. A light slim frame with narrow shoulders. The short summer scarf looped at her neck is her own signature piece on every card. She is Asuna from Blue Archive. Her palette stays sandy blonde, white and sky blue. 1.2::a round face, bright blue eyes and long sandy blonde hair stay exactly the same::\n\nHer white jacket with the sleeves pushed up over a blue shirt and a white skirt. She braces at the pad edge and covers the stair with fire.\n\nHer mouth closes with a small swallow; her chin holds a quiet poise; her eyes keep a cool watch.\n\nA helipad where the circle is marked and the wind pulls at the pad edge, a wind sock standing stiff on its pole just inside the edge. The far side stays quiet.\n\nA pale sky throws flat light on the pad, while the wet pad keeps a grey gleam. A bright line runs along the scarf at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-ASUNAB04",
    title: "아스나 (블루 아카이브) 전투 04 · 근접 제압 · LoRA 0.5",
    category: "아스나 (블루 아카이브)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (블루 아카이브)",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, level with her collarbone, a 50mm lens, framing from the crown of her head to both shoes and a strip of the passage floor; the pipe run at her shoulder fixes the camera height.\n\nAn anime illustration of Asuna, a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck. A light slim frame with narrow shoulders. The short summer scarf looped at her neck is her own signature piece on every card. She is Asuna from Blue Archive. Her palette stays sandy blonde, white and sky blue. 1.2::a round face, bright blue eyes and long sandy blonde hair stay exactly the same::\n\nA white agent jacket with the collar up over a blue shirt and white trousers, gloves drawn tight. She drives the butt of the rifle into the doorway and sweeps inside.\n\nHer mouth draws a slow line, chin keeps a proud line, eyes settle into calm.\n\nA service passage where the pipes run close and the doorway stands narrow, a fallen mop handle across the passage behind her near arm. The distance settles pale.\n\nOne wall lamp lights the passage in a dim wash. The pipe metal keeps a thin shine. A bright line runs along the ends of her blonde hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-ASUNAB05",
    title: "아스나 (블루 아카이브) 전투 05 · 재장전 · LoRA 0.5",
    category: "아스나 (블루 아카이브)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (블루 아카이브)",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from shoulder height, tipped downward, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the stone steps at the bottom, with the rail top at her hip giving the lens its height.\n\nAn anime illustration of Asuna, a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck. A light slim frame with narrow shoulders. The short summer scarf looped at her neck is her own signature piece on every card. She is Asuna from Blue Archive. Her palette stays sandy blonde, white and sky blue. 1.2::a round face, bright blue eyes and long sandy blonde hair stay exactly the same::\n\nHer white blouse with the cuffs rolled back and a blue skirt, the jacket tied at her waist. She seats a fresh magazine and checks the bolt with her thumb.\n\nHer mouth sets with quiet resolve; her chin tips up at the point; her eyes sharpen for a moment.\n\nA stair landing where the rail curves and the window throws light down the steps, a spent casing lying on a step at the frame border. The depth keeps its calm.\n\nThe window lays a bright stripe on the steps, while the rail keeps a cold edge. The light catches the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-ASUNAB06",
    title: "아스나 (블루 아카이브) 전투 06 · 돌격 · LoRA 0.5",
    category: "아스나 (블루 아카이브)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (블루 아카이브)",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, at eye level, a 50mm lens; the crown of her head sits at the top of the frame and both boots with the gate road beneath them at the bottom, with the pillar base at her hip giving the lens its height.\n\nAn anime illustration of Asuna, a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck. A light slim frame with narrow shoulders. The short summer scarf looped at her neck is her own signature piece on every card. She is Asuna from Blue Archive. Her palette stays sandy blonde, white and sky blue. 1.2::a round face, bright blue eyes and long sandy blonde hair stay exactly the same::\n\nA closed white agent jacket with a blue scarf flying at her neck, white trousers and boots. She breaks from the gate at a run with the rifle braced.\n\nHer mouth lifts at the far corner, her chin holds its height a moment, and her eyes drift into focus.\n\nA gate where the pillars stand wide and the road runs straight to the hall. A fallen barrier lying across the gate lane, in the open at her flank; the margin above stays wide.\n\nA hard light comes down the road; the gate brass keeps a warm line. The shine gathers at the scarf at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-ASUNAB07",
    title: "아스나 (블루 아카이브) 전투 07 · 피격 · LoRA 0.5",
    category: "아스나 (블루 아카이브)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (블루 아카이브)",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from a step above her, angled down, a 24mm lens, framing from the top of her hair to both shoes and a strip of the soiled deck; the smoke band overhead fixes the camera height.\n\nAn anime illustration of Asuna, a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck. A light slim frame with narrow shoulders. The short summer scarf looped at her neck is her own signature piece on every card. She is Asuna from Blue Archive. Her palette stays sandy blonde, white and sky blue. 1.2::a round face, bright blue eyes and long sandy blonde hair stay exactly the same::\n\nHer jacket torn at the shoulder and the white blouse smudged, the scarf hanging loose. The blast throws her against a pillar and she slides down to one knee.\n\nHer mouth breaks into a soft grin and her chin holds a stubborn angle; her eyes flicker with thought.\n\nA parking deck filled with smoke where the pillars stand charred and a car burns, a mirror hanging loose from a car door beside her forward arm. The overhead band sits empty.\n\nThe car fire throws a low orange light, and the deck keeps it in a long smear. The brightest edge falls on the fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-ASUNAB08",
    title: "아스나 (블루 아카이브) 전투 08 · 필살 · LoRA 0.5",
    category: "아스나 (블루 아카이브)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (블루 아카이브)",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the rooftop gravel, the open sky overhead carrying the lens height.\n\nAn anime illustration of Asuna, a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck. A light slim frame with narrow shoulders. The short summer scarf looped at her neck is her own signature piece on every card. She is Asuna from Blue Archive. Her palette stays sandy blonde, white and sky blue. 1.2::a round face, bright blue eyes and long sandy blonde hair stay exactly the same::\n\nHer white agent jacket buttoned tight over a blue shirt, white trousers and gloves on both hands. She stands at the edge and fires a burst that runs the whole street below.\n\nHer mouth draws in on a held breath; her chin settles at a lazy tilt; her eyes warm at the edges.\n\nA rooftop edge where the parapet drops away and the whole city lies below. A loose aerial stay swinging at the edge, behind her near arm; the upper air stays clear.\n\nCity light rises and the sky stands clear, while the wet lead keeps a pale line. The brightest edge falls on the ends of her blonde hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-TOKIO01",
    title: "토키 원작 01 · C&C 제복 · LoRA 0.5",
    category: "토키",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "토키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuma toki (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from just above her brow, tilted down, a 24mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the rail at her shoulder carrying the lens height.\n\nAn anime illustration of Asuma Toki, a quiet girl with a narrow oval face, a blunt fringe over pale ash-blonde hair in a long straight cut, icy blue eyes with a flat lid, and a cyan geometric halo above her head. A small slim frame with narrow shoulders. The cyan geometric halo above her head is her own signature piece on every card. She is Asuma Toki from Blue Archive. Her palette stays ash blonde, navy and cyan. 1.2::a narrow oval face, icy blue eyes and a cyan geometric halo stay exactly the same::\n\nA navy C&C jacket with cyan piping over a white blouse and a dark tie, a navy skirt. She buttons the jacket with her chin level and her eyes forward.\n\nHer mouth puckers at the edge, her chin rises with a slow breath, and her eyes hold a quiet challenge.\n\nA uniform room where the jackets hang on a rail and a plain shelf runs along the wall, a pressed collar set on the shelf edge behind her near arm. Open space rests above her.\n\nEven ceiling light fills the room. The shoe polish keeps a dull gleam. A bright line runs along the blunt fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-TOKIO02",
    title: "토키 원작 02 · 메이드 제복 · LoRA 0.5",
    category: "토키",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "토키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuma toki (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, at eye level, an 85mm lens, framing from the top of her hair to a point just above her knees; the door frame at her shoulder fixes the camera height.\n\nAn anime illustration of Asuma Toki, a quiet girl with a narrow oval face, a blunt fringe over pale ash-blonde hair in a long straight cut, icy blue eyes with a flat lid, and a cyan geometric halo above her head. A small slim frame with narrow shoulders. The cyan geometric halo above her head is her own signature piece on every card. She is Asuma Toki from Blue Archive. Her palette stays ash blonde, navy and cyan. 1.2::a narrow oval face, icy blue eyes and a cyan geometric halo stay exactly the same::\n\nA navy maid dress with a white apron and white cuffs, a small white cap on her hair. She stands at the door with a tray held level in both hands.\n\nHer mouth turns down at the middle while her chin draws back a breath and her eyes turn toward a sound.\n\nA house corridor where the carpet runs long and the side tables stand in pairs. A service bell set on a side table, near her outer hip. The open band stays clear.\n\nWarm chandelier light falls in pools. The table polish keeps a warm ring. The shine gathers at the ends of her pale hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-TOKIO03",
    title: "토키 원작 03 · 파일럿 슈트 · LoRA 0.5",
    category: "토키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "토키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuma toki (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from chest height, held level, a 24mm lens, framing from the top of her hair to both shoes and a strip of the hangar plates; the plate seam at her hip fixes the camera height.\n\nAn anime illustration of Asuma Toki, a quiet girl with a narrow oval face, a blunt fringe over pale ash-blonde hair in a long straight cut, icy blue eyes with a flat lid, and a cyan geometric halo above her head. A small slim frame with narrow shoulders. The cyan geometric halo above her head is her own signature piece on every card. She is Asuma Toki from Blue Archive. Her palette stays ash blonde, navy and cyan. 1.2::a narrow oval face, icy blue eyes and a cyan geometric halo stay exactly the same::\n\nA navy pilot suit with cyan seams and a dark chest plate, white gloves. She stands beneath the hook with a helmet under one arm.\n\nHer mouth lifts at the far corner, her chin sinks into her collar, and her eyes stay bright and open.\n\nA hangar where the gantry runs overhead and the floor plates are scored. A coolant hose coiled at the crane foot, in the open at her flank; the far depth lies soft.\n\nRows of work lamps light the hangar from above. The plate metal keeps a cold gleam, and the light catches the halo above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-TOKIO04",
    title: "토키 원작 04 · 체육복 · LoRA 0.5",
    category: "토키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "토키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuma toki (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from shoulder height, tipped downward, a 35mm lens, framing from the crown of her head to both shoes and a strip of the track surface; the light frame overhead fixes the camera height.\n\nAn anime illustration of Asuma Toki, a quiet girl with a narrow oval face, a blunt fringe over pale ash-blonde hair in a long straight cut, icy blue eyes with a flat lid, and a cyan geometric halo above her head. A small slim frame with narrow shoulders. The cyan geometric halo above her head is her own signature piece on every card. She is Asuma Toki from Blue Archive. Her palette stays ash blonde, navy and cyan. 1.2::a narrow oval face, icy blue eyes and a cyan geometric halo stay exactly the same::\n\nA navy track jacket with cyan stripes over dark shorts, white socks and spikes. She stands in the lane with her hands behind her back.\n\nHer mouth pulls straight for a second while her chin tips away and back and her eyes drift to the side.\n\nA ground where the lanes are marked clean and the pole stands bare. A discarded baton lying at the lane edge, near her outer hip; the backdrop keeps its hush.\n\nA flat morning light lies on the track, while the lane paint keeps a clean shine. The highlight rests on the ash blonde hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-TOKIO05",
    title: "토키 원작 05 · 겨울 코트 · LoRA 0.5",
    category: "토키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "토키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuma toki (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, level with her collarbone, an 85mm lens; the frame opens on the top of her hair and closes at both boots with the trampled road beneath them, the gate lamp at her shoulder carrying the lens height.\n\nAn anime illustration of Asuma Toki, a quiet girl with a narrow oval face, a blunt fringe over pale ash-blonde hair in a long straight cut, icy blue eyes with a flat lid, and a cyan geometric halo above her head. A small slim frame with narrow shoulders. The cyan geometric halo above her head is her own signature piece on every card. She is Asuma Toki from Blue Archive. Her palette stays ash blonde, navy and cyan. 1.2::a narrow oval face, icy blue eyes and a cyan geometric halo stay exactly the same::\n\nA navy wool coat with a cyan scarf wound at her throat over a dark knit, dark boots. She stands at the pillar with her hands in her coat pockets.\n\nHer mouth closes with a small swallow; her chin keeps a level set; her eyes keep a level stare.\n\nA gate where the pillars wear snow and the road runs hushed beyond. A swept heap of snow at the pillar base, a half step behind her. The backdrop keeps its hush.\n\nThe lamp light sinks into the falling snow, and the snow keeps a warm tone. The shine gathers at the ash blonde hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-TOKIO06",
    title: "토키 원작 06 · 여름 교복 · LoRA 0.5",
    category: "토키",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "토키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuma toki (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from just above her brow, tilted down, an 85mm lens, framing from the top of her hair to the middle of her thigh; the blind rail at her shoulder fixes the camera height.\n\nAn anime illustration of Asuma Toki, a quiet girl with a narrow oval face, a blunt fringe over pale ash-blonde hair in a long straight cut, icy blue eyes with a flat lid, and a cyan geometric halo above her head. A small slim frame with narrow shoulders. The cyan geometric halo above her head is her own signature piece on every card. She is Asuma Toki from Blue Archive. Her palette stays ash blonde, navy and cyan. 1.2::a narrow oval face, icy blue eyes and a cyan geometric halo stay exactly the same::\n\nA white short-sleeved blouse with a dark ribbon tie and a navy skirt, a cyan clip at her hair. She stands at the desk with a folder held open.\n\nHer mouth opens around a single word, chin turns from the middle, eyes settle into calm.\n\nAn office where the desks face each other and the blinds cut the light thin. A stamp set left on the desk corner, near her outer hip; headroom holds its quiet.\n\nThin light comes through the blinds in bars, while the desk top keeps a pale band. The light catches the cyan halo above her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-TOKIO07",
    title: "토키 원작 07 · 우비 · LoRA 0.5",
    category: "토키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "토키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuma toki (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from chest height, held level, an 85mm lens, framing from the crown of her head to both shoes and a strip of the wet gravel; the drain rim at her hip fixes the camera height.\n\nAn anime illustration of Asuma Toki, a quiet girl with a narrow oval face, a blunt fringe over pale ash-blonde hair in a long straight cut, icy blue eyes with a flat lid, and a cyan geometric halo above her head. A small slim frame with narrow shoulders. The cyan geometric halo above her head is her own signature piece on every card. She is Asuma Toki from Blue Archive. Her palette stays ash blonde, navy and cyan. 1.2::a narrow oval face, icy blue eyes and a cyan geometric halo stay exactly the same::\n\nA navy raincoat with the hood up over her uniform blouse and a navy skirt. She stands at the drain with the hood beaded in rain.\n\nHer mouth draws in on a held breath and her chin holds its height a moment; her eyes ease into stillness.\n\nA rooftop where the rain runs in the gravel and the puddles hold the sky. A bent drain cover lifted at the edge, near her outer hip. The top margin stays bare.\n\nRain greys the roof to one flat tone. The puddles hold a pale sheet. The light pools on the cyan halo above her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-TOKIO08",
    title: "토키 원작 08 · 트레이닝복 · LoRA 0.5",
    category: "토키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "토키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuma toki (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from shoulder height, tipped downward, a 50mm lens, framing from the top of her hair to both shoes and a strip of the stair stone; the rail top at her hip fixes the camera height.\n\nAn anime illustration of Asuma Toki, a quiet girl with a narrow oval face, a blunt fringe over pale ash-blonde hair in a long straight cut, icy blue eyes with a flat lid, and a cyan geometric halo above her head. A small slim frame with narrow shoulders. The cyan geometric halo above her head is her own signature piece on every card. She is Asuma Toki from Blue Archive. Her palette stays ash blonde, navy and cyan. 1.2::a narrow oval face, icy blue eyes and a cyan geometric halo stay exactly the same::\n\nA navy track top with cyan trim over matching trousers, white trainers. She climbs the stairs two at a time with her arms working.\n\nHer mouth presses into a thin line and her chin falls toward her collar; her eyes glint with mischief.\n\nA training stair where the steps run steep and the wall rail climbs beside them. A dropped stopwatch lying on a step, just past her right side. The rearmost plane fades.\n\nOne wall lamp lights the steps in a warm line. The rail keeps a thin shine. The highlight rests on the cyan halo above her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-TOKIO09",
    title: "토키 원작 09 · 사복 셔츠 · LoRA 0.5",
    category: "토키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "토키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuma toki (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, at eye level, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the street paving at the bottom, with the bench arm at her hip giving the lens its height.\n\nAn anime illustration of Asuma Toki, a quiet girl with a narrow oval face, a blunt fringe over pale ash-blonde hair in a long straight cut, icy blue eyes with a flat lid, and a cyan geometric halo above her head. A small slim frame with narrow shoulders. The cyan geometric halo above her head is her own signature piece on every card. She is Asuma Toki from Blue Archive. Her palette stays ash blonde, navy and cyan. 1.2::a narrow oval face, icy blue eyes and a cyan geometric halo stay exactly the same::\n\nA white shirt with the collar open over a dark tee and navy trousers, low white shoes. She waits at the crossing with her hands in her pockets.\n\nHer mouth stays firm at the centre, her chin lifts to meet the frame, and her eyes narrow and hold.\n\nA street where the shop fronts stand quiet and the crossing signal blinks. A folded newspaper left on a bench, beyond her far elbow. The far field softens.\n\nOvercast light lies flat on the paving. The shop glass keeps a grey sheet. The rim of it finds the blunt fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-TOKIO10",
    title: "토키 원작 10 · 축제 유카타 · LoRA 0.5",
    category: "토키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "토키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuma toki (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from just above her brow, tilted down, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the lane stones, the stall frame at her hip carrying the lens height.\n\nAn anime illustration of Asuma Toki, a quiet girl with a narrow oval face, a blunt fringe over pale ash-blonde hair in a long straight cut, icy blue eyes with a flat lid, and a cyan geometric halo above her head. A small slim frame with narrow shoulders. The cyan geometric halo above her head is her own signature piece on every card. She is Asuma Toki from Blue Archive. Her palette stays ash blonde, navy and cyan. 1.2::a narrow oval face, icy blue eyes and a cyan geometric halo stay exactly the same::\n\nA navy yukata with white streaks and a cyan obi, wooden sandals. She walks the lane with her hands folded in front.\n\nHer mouth lifts into a bright edge, chin angles toward her ear, eyes settle into calm.\n\nA festival street where the stalls stand close and the lanterns warm the walls. A paper mask set on a stall corner, at the frame border. The depth keeps its calm.\n\nLantern light falls warm on the lane, while the stone wall keeps a soft glow. The glow settles on the ends of her pale hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-TOKIO11",
    title: "토키 원작 11 · 방한 점퍼 · LoRA 0.5",
    category: "토키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "토키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuma toki (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from shoulder height, tipped downward, a 24mm lens, framing from the top of her hair to both boots with the snowy deck beneath them; the ramp rail at her shoulder fixes the camera height.\n\nAn anime illustration of Asuma Toki, a quiet girl with a narrow oval face, a blunt fringe over pale ash-blonde hair in a long straight cut, icy blue eyes with a flat lid, and a cyan geometric halo above her head. A small slim frame with narrow shoulders. The cyan geometric halo above her head is her own signature piece on every card. She is Asuma Toki from Blue Archive. Her palette stays ash blonde, navy and cyan. 1.2::a narrow oval face, icy blue eyes and a cyan geometric halo stay exactly the same::\n\nA navy padded coat with a cyan hood over a dark knit and navy trousers, insulated boots. She crosses the deck with her shoulders drawn in from the cold.\n\nHer mouth tightens at the corners; her chin drops toward her chest; her eyes hold an open look.\n\nA parking deck where the snow blows in and the pillars stand in a row. A snow covered cone beside a pillar, near her outer hip; the far depth lies soft.\n\nThe deck lamps throw a cold white glow, while the ice keeps a thin shine. The shine gathers at the halo above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-TOKIO12",
    title: "토키 원작 12 · 교복 가디건 · LoRA 0.5",
    category: "토키",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "토키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuma toki (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from just above her brow, tilted down, a 24mm lens; the frame opens on the crown of her head and closes at a point just above her knees, the shelf top at her shoulder carrying the lens height.\n\nAn anime illustration of Asuma Toki, a quiet girl with a narrow oval face, a blunt fringe over pale ash-blonde hair in a long straight cut, icy blue eyes with a flat lid, and a cyan geometric halo above her head. A small slim frame with narrow shoulders. The cyan geometric halo above her head is her own signature piece on every card. She is Asuma Toki from Blue Archive. Her palette stays ash blonde, navy and cyan. 1.2::a narrow oval face, icy blue eyes and a cyan geometric halo stay exactly the same::\n\nA dark cardigan over her white blouse with the tie straight and a navy skirt. She sits with the report squared before her and one hand flat on it.\n\nHer mouth buds into a stubborn pout while her chin rests low and still and her eyes keep a soft focus.\n\nA reading room where the desks run in a line and the lamps stand green. A returned folder left open on the desk, in the open at her flank; a still margin sits above.\n\nGreen lamp light pools on the desk. The desk varnish keeps a soft glow, and the rim of it finds the halo above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-TOKIO13",
    title: "토키 원작 13 · 앞치마 · LoRA 0.5",
    category: "토키",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "토키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuma toki (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from just above her brow, tilted down, an 85mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the lamp cone overhead giving the lens its height.\n\nAn anime illustration of Asuma Toki, a quiet girl with a narrow oval face, a blunt fringe over pale ash-blonde hair in a long straight cut, icy blue eyes with a flat lid, and a cyan geometric halo above her head. A small slim frame with narrow shoulders. The cyan geometric halo above her head is her own signature piece on every card. She is Asuma Toki from Blue Archive. Her palette stays ash blonde, navy and cyan. 1.2::a narrow oval face, icy blue eyes and a cyan geometric halo stay exactly the same::\n\nA navy apron over a white blouse with the sleeves turned back and a navy skirt. She sets a cup on its saucer with exact care.\n\nHer mouth holds a sleepy weight and her chin lifts as she listens; her eyes keep a level stare.\n\nA cafe where the counter faces the street and the cups stand in ranks, a folded napkin left at the counter lip at her left hand. The top edge stays clear.\n\nA lamp cone falls warm on the counter; the machine steel keeps a bright curve. The brightest edge falls on the blunt fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-TOKIO14",
    title: "토키 원작 14 · 교복 조끼 · LoRA 0.5",
    category: "토키",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "토키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuma toki (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from shoulder height, tipped downward, a 24mm lens, framing from the top of her hair to the middle of her thigh; the clock rim overhead fixes the camera height.\n\nAn anime illustration of Asuma Toki, a quiet girl with a narrow oval face, a blunt fringe over pale ash-blonde hair in a long straight cut, icy blue eyes with a flat lid, and a cyan geometric halo above her head. A small slim frame with narrow shoulders. The cyan geometric halo above her head is her own signature piece on every card. She is Asuma Toki from Blue Archive. Her palette stays ash blonde, navy and cyan. 1.2::a narrow oval face, icy blue eyes and a cyan geometric halo stay exactly the same::\n\nA navy vest over her white blouse with the tie neat and a navy skirt. She stands at a desk with both hands at her sides.\n\nHer mouth holds a half formed word, chin holds a quiet poise, eyes stay bright and open.\n\nA classroom where the desks stand in rows and the evening light slants in. A note left folded on a desk top, near her outer hip. Open space rests above her.\n\nEvening light slants across the empty desks. The board keeps a faint glow. A bright line runs along the halo above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-TOKIO15",
    title: "토키 원작 15 · 겨울 제복 · LoRA 0.5",
    category: "토키",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "토키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuma toki (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, at eye level, a 35mm lens, framing from the crown of her head to the middle of her thigh; the rail overhead fixes the camera height.\n\nAn anime illustration of Asuma Toki, a quiet girl with a narrow oval face, a blunt fringe over pale ash-blonde hair in a long straight cut, icy blue eyes with a flat lid, and a cyan geometric halo above her head. A small slim frame with narrow shoulders. The cyan geometric halo above her head is her own signature piece on every card. She is Asuma Toki from Blue Archive. Her palette stays ash blonde, navy and cyan. 1.2::a narrow oval face, icy blue eyes and a cyan geometric halo stay exactly the same::\n\nHer navy C&C jacket buttoned to the throat with cyan piping and a navy skirt, white gloves. She checks the line of her cuff in the mirror.\n\nHer mouth turns wry at one tip; her chin turns into her shoulder; her eyes stay clear and steady.\n\nA fitting room where the mirror runs tall and the spare jackets hang behind, a spare cap set on a stool just past her right side. The backdrop keeps its hush.\n\nA soft light falls from above the mirror. The glass keeps the room in a pale copy. The brightest edge falls on the ends of her pale hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-TOKIO16",
    title: "토키 원작 16 · 밀레니엄 정장 · LoRA 0.5",
    category: "토키",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "토키",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuma toki (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from shoulder height, tipped downward, a 24mm lens, framing from the top of her hair to a point just above her knees; the desk edge at her hip fixes the camera height.\n\nAn anime illustration of Asuma Toki, a quiet girl with a narrow oval face, a blunt fringe over pale ash-blonde hair in a long straight cut, icy blue eyes with a flat lid, and a cyan geometric halo above her head. A small slim frame with narrow shoulders. The cyan geometric halo above her head is her own signature piece on every card. She is Asuma Toki from Blue Archive. Her palette stays ash blonde, navy and cyan. 1.2::a narrow oval face, icy blue eyes and a cyan geometric halo stay exactly the same::\n\nA navy suit jacket over a white blouse and a navy skirt, low dark shoes. She waits by the desk with a folder tucked under one arm.\n\nHer mouth sets into a stubborn line and her chin turns toward the light; her eyes keep a soft focus.\n\nA lobby where the reception desk stands long and the lifts open behind, a visitor badge left on the desk top within a hand span. The air above lies open.\n\nThe lobby lights run in a bright line, while the stone floor keeps a clean sheen. The glow settles on the cyan halo above her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V115-TOKIB01",
    title: "토키 전투 01 · 기체 탑승 · LoRA 0.5",
    category: "토키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "토키",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuma toki (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from a step above her, angled down, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the bay plates at the bottom, with the bay light at her hip giving the lens its height.\n\nAn anime illustration of Asuma Toki, a quiet girl with a narrow oval face, a blunt fringe over pale ash-blonde hair in a long straight cut, icy blue eyes with a flat lid, and a cyan geometric halo above her head. A small slim frame with narrow shoulders. The cyan geometric halo above her head is her own signature piece on every card. She is Asuma Toki from Blue Archive. Her palette stays ash blonde, navy and cyan. 1.2::a narrow oval face, icy blue eyes and a cyan geometric halo stay exactly the same::\n\nA navy flight suit sealed at the chest with gloves locked at the wrist. She steps from the platform into the open cockpit.\n\nHer mouth sets with quiet resolve, her chin holds a stubborn angle, and her eyes stay even and cool.\n\nA hangar bay where the gantry reaches the machine and the floor lights run red. A loose cable hanging from the gantry, just past her right side. The upper air stays clear.\n\nRed bay lights run along the floor. The machine shell keeps a cold gleam. The light catches the ash blonde hair at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-TOKIB02",
    title: "토키 전투 02 · 기체 강습 · LoRA 0.5",
    category: "토키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "토키",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuma toki (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, at eye level, a 50mm lens, framing from the crown of her head to both shoes and a strip of the plaza paving; the tower line overhead fixes the camera height.\n\nAn anime illustration of Asuma Toki, a quiet girl with a narrow oval face, a blunt fringe over pale ash-blonde hair in a long straight cut, icy blue eyes with a flat lid, and a cyan geometric halo above her head. A small slim frame with narrow shoulders. The cyan geometric halo above her head is her own signature piece on every card. She is Asuma Toki from Blue Archive. Her palette stays ash blonde, navy and cyan. 1.2::a narrow oval face, icy blue eyes and a cyan geometric halo stay exactly the same::\n\nHer navy pilot jacket with the chest plate latched and the gloves drawn tight. The machine lands at her call and she drives it forward across the square.\n\nHer mouth settles back to neutral and her chin draws back a breath; her eyes warm at the edges.\n\nA plaza where the paving runs wide and the hall stands at the far end. A fallen sign lying across the paving, just past her right side. The upper reach breathes.\n\nHard light falls across the open square, while the wet paving keeps a grey glare. The shine gathers at the blunt fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-TOKIB03",
    title: "토키 전투 03 · 조준 사격 · LoRA 0.5",
    category: "토키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "토키",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuma toki (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, level with her collarbone, a 28mm lens, framing from the crown of her head to both shoes and a strip of the rooftop gravel; the mast line overhead fixes the camera height.\n\nAn anime illustration of Asuma Toki, a quiet girl with a narrow oval face, a blunt fringe over pale ash-blonde hair in a long straight cut, icy blue eyes with a flat lid, and a cyan geometric halo above her head. A small slim frame with narrow shoulders. The cyan geometric halo above her head is her own signature piece on every card. She is Asuma Toki from Blue Archive. Her palette stays ash blonde, navy and cyan. 1.2::a narrow oval face, icy blue eyes and a cyan geometric halo stay exactly the same::\n\nA navy combat jacket over her white blouse and dark tie, a navy skirt and gloves. She braces the rifle on the parapet and takes a single careful shot.\n\nHer mouth flattens into patience, chin settles back to rest, eyes open on a spark.\n\nA rooftop where the edge drops away and the street runs below in a straight line. A spent case lying at the parapet, beyond her far elbow; the backdrop thins away.\n\nLow light comes up off the street. The vent keeps a dull shine, and the brightest edge falls on the halo above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-TOKIB04",
    title: "토키 전투 04 · 기동전 · LoRA 0.5",
    category: "토키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "토키",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuma toki (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, level with her collarbone, an 85mm lens, framing from the top of her hair to both shoes and a strip of the dry asphalt; the signal head overhead fixes the camera height.\n\nAn anime illustration of Asuma Toki, a quiet girl with a narrow oval face, a blunt fringe over pale ash-blonde hair in a long straight cut, icy blue eyes with a flat lid, and a cyan geometric halo above her head. A small slim frame with narrow shoulders. The cyan geometric halo above her head is her own signature piece on every card. She is Asuma Toki from Blue Archive. Her palette stays ash blonde, navy and cyan. 1.2::a narrow oval face, icy blue eyes and a cyan geometric halo stay exactly the same::\n\nHer pilot suit lit along the seams with the chest plate clipped, white gloves. She dashes the boulevard with the machine pacing her stride.\n\nHer mouth falls open a moment, her chin settles at a lazy tilt, and her eyes settle on the near air.\n\nA boulevard where the lamps run in a line and the crossings stand empty. A fallen barrier lying at the crossing, within a hand span. The upper reach lies wide.\n\nThe lamps come on down the boulevard. The wet asphalt keeps a warm streak, and the glow settles on the halo above her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-TOKIB05",
    title: "토키 전투 05 · 엄호 · LoRA 0.5",
    category: "토키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "토키",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuma toki (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from a step above her, angled down, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the stair stone at the bottom, with the landing wall at her shoulder giving the lens its height.\n\nAn anime illustration of Asuma Toki, a quiet girl with a narrow oval face, a blunt fringe over pale ash-blonde hair in a long straight cut, icy blue eyes with a flat lid, and a cyan geometric halo above her head. A small slim frame with narrow shoulders. The cyan geometric halo above her head is her own signature piece on every card. She is Asuma Toki from Blue Archive. Her palette stays ash blonde, navy and cyan. 1.2::a narrow oval face, icy blue eyes and a cyan geometric halo stay exactly the same::\n\nA navy field jacket over a white blouse with the tie clipped and a navy skirt. She kneels at the stair head and covers the steps below.\n\nHer mouth stays small and shut, chin lowers by a degree, eyes settle into calm.\n\nA stair where the landing opens to the hall and the rail runs down both sides. A fallen folder lying on the landing, just past her right side. A wide breath opens above.\n\nThe hall light reaches up the stair in a pale wash, while the rail keeps a thin shine. A bright line runs along the cyan halo above her head. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-TOKIB06",
    title: "토키 전투 06 · 재장전 · LoRA 0.5",
    category: "토키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "토키",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuma toki (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, level with her collarbone, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the passage floor at the bottom, with the pipe joint at her shoulder giving the lens its height.\n\nAn anime illustration of Asuma Toki, a quiet girl with a narrow oval face, a blunt fringe over pale ash-blonde hair in a long straight cut, icy blue eyes with a flat lid, and a cyan geometric halo above her head. A small slim frame with narrow shoulders. The cyan geometric halo above her head is her own signature piece on every card. She is Asuma Toki from Blue Archive. Her palette stays ash blonde, navy and cyan. 1.2::a narrow oval face, icy blue eyes and a cyan geometric halo stay exactly the same::\n\nHer navy pilot suit with the sleeves pulled back at the wrists and gloves set on the belt. She drops a fresh cell into the rifle and snaps the cover home.\n\nHer mouth narrows into focus, chin holds a stubborn angle, eyes keep a cool watch.\n\nA hangar passage where the pipes run over head and the doors stand open to the bay, a fuel can set against the wall frame beyond her far elbow. Open space rests above her.\n\nBay light spills through the open doors. The pipe metal keeps a thin shine, and the highlight rests on the blunt fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-TOKIB07",
    title: "토키 전투 07 · 피격 · LoRA 0.5",
    category: "토키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "토키",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuma toki (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from a step above her, angled down, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the broken paving at the bottom, with the fountain rim at her hip giving the lens its height.\n\nAn anime illustration of Asuma Toki, a quiet girl with a narrow oval face, a blunt fringe over pale ash-blonde hair in a long straight cut, icy blue eyes with a flat lid, and a cyan geometric halo above her head. A small slim frame with narrow shoulders. The cyan geometric halo above her head is her own signature piece on every card. She is Asuma Toki from Blue Archive. Her palette stays ash blonde, navy and cyan. 1.2::a narrow oval face, icy blue eyes and a cyan geometric halo stay exactly the same::\n\nHer pilot suit scorched along one arm and the chest plate cracked, one glove lost. The hit spins her and she drops to a knee with the rifle still up.\n\nHer mouth turns up on one side; her chin settles at a lazy tilt; her eyes lift in surprise.\n\nA plaza filled with dust where the fountain stands cracked and the paving is broken. A fallen lamp head lying in the rubble, near her outer hip. The upper air stays clear.\n\nDust turns the light to a warm haze; the wet stone keeps a red point. The light pools on the blunt fringe over her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V115-TOKIB08",
    title: "토키 전투 08 · 필살 · LoRA 0.5",
    category: "토키",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "토키",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuma toki (blue archive), blue archive, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, at eye level, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the hangar apron, the frame post at her shoulder carrying the lens height.\n\nAn anime illustration of Asuma Toki, a quiet girl with a narrow oval face, a blunt fringe over pale ash-blonde hair in a long straight cut, icy blue eyes with a flat lid, and a cyan geometric halo above her head. A small slim frame with narrow shoulders. The cyan geometric halo above her head is her own signature piece on every card. She is Asuma Toki from Blue Archive. Her palette stays ash blonde, navy and cyan. 1.2::a narrow oval face, icy blue eyes and a cyan geometric halo stay exactly the same::\n\nA sealed navy pilot suit with every seam lit and the chest plate locked, white gloves. She holds one hand out and the machine answers in a single motion.\n\nHer mouth holds a crooked question and her chin eases into a straight; her eyes slide away and back.\n\nA hangar front where the great doors stand open and the runway shows beyond. A wheel chock lying at the door track, at the lower border. Depth gathers behind her.\n\nThe open doors pour daylight across the apron; the floor plates keep a bright line. A bright line runs along the ends of her pale hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  }
];
