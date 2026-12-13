// 카라 애니메(v113) 원작 의상·공식 스킨·전투씬 카탈로그 — scripts/generate-anime-v113.mjs 가 생성한다. 직접 고치지 말 것.
// 세린 부장 전달(2026-12-13): 설계안 3차 로드맵(잔여 57명) 6배치 — 캐릭터 6명 × 24장 = 144장.
// A형 6명(호두·아스나(SAO)·레이 아야나미·아스카·마코토·아르토리아).
// A 16+8(전투 48장). 의상은 scripts/data/original-outfits.mjs의 원작 복장 사전 중 batch 11에서만 뽑는다.
// 카드 본문은 빈 줄(\n\n) 8블록이다.

const ANIME_V113_WORKS = [
  {
    title: "Fate/Grand Order",
    anime: [
  {
    id: "KA-V113-ARTORIAO03",
    title: "아르토리아 원작 03 · 기사 갑옷 · LoRA 0.5",
    category: "아르토리아",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아르토리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, artoria pendragon, Fate/Grand Order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from knee height, angled up, a 35mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the banner rail above giving the lens its height.\n\nAn anime illustration of Artoria Pendragon, a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar. A small compact frame with straight shoulders. The short strand standing at her crown is her own signature piece on every card. She is Artoria Pendragon from Fate/Grand Order. Her palette stays blonde, navy and white. 1.2::a round face, emerald green eyes and a blonde braided bun stay exactly the same::\n\nHer navy battle dress under polished silver armour plates. She stands at the gate with one hand on the sword hilt.\n\nHer mouth eases into a small curve and her chin tips toward the glow; her eyes narrow with interest.\n\nA castle gate where the banners hang still and the road runs down to the town. A spear left against the gate post, at the frame edge near her. The upper reach stays empty.\n\nClear daylight stands over the gate in a wide wash. The polished plate keeps a pale gleam, and the light pools on the ribbon end at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ARTORIAO04",
    title: "아르토리아 원작 04 · 기사 예복 · LoRA 0.5",
    category: "아르토리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아르토리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, artoria pendragon, Fate/Grand Order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from shoulder height, tipped downward, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the dark hall stone at the bottom, with the chair back at her hip giving the lens its height.\n\nAn anime illustration of Artoria Pendragon, a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar. A small compact frame with straight shoulders. The short strand standing at her crown is her own signature piece on every card. She is Artoria Pendragon from Fate/Grand Order. Her palette stays blonde, navy and white. 1.2::a round face, emerald green eyes and a blonde braided bun stay exactly the same::\n\nA navy court dress with white trim and a silver belt. She stands at the chair with a fan held open.\n\nHer mouth turns down at the end, chin hangs just under centre, eyes rest unblinking.\n\nA castle hall with the tables set along the walls and the banners hanging low. A folded napkin left on a chair, beyond the frame corner; the backdrop keeps quiet.\n\nLamp light pools low along the walls. The dark stone keeps a warm band. The light pools on the strand above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ARTORIAO05",
    title: "아르토리아 원작 05 · 갑옷 벗은 차림 · LoRA 0.5",
    category: "아르토리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아르토리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, artoria pendragon, Fate/Grand Order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, level with her collarbone, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the packed earth at the bottom, with the rack edge at her hip giving the lens its height.\n\nAn anime illustration of Artoria Pendragon, a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar. A small compact frame with straight shoulders. The short strand standing at her crown is her own signature piece on every card. She is Artoria Pendragon from Fate/Grand Order. Her palette stays blonde, navy and white. 1.2::a round face, emerald green eyes and a blonde braided bun stay exactly the same::\n\nA worn navy battle dress with the sleeves rolled and the belt drawn. She sets her feet and lifts the practice blade level.\n\nHer mouth stays gravely still and her chin draws back a half inch; her eyes stay wide and calm.\n\nA training yard where the posts stand in a ring and the armour rack sits by the wall, a whetstone left on the rack shelf just past her knee. The distance stays pale.\n\nHard daylight crosses the yard and throws short shadows, while the sand keeps a bright face. A bright line runs along the blue knot at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ARTORIAO06",
    title: "아르토리아 원작 06 · 흰 셔츠 차림 · LoRA 0.5",
    category: "아르토리아",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아르토리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, artoria pendragon, Fate/Grand Order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from shoulder height, tipped downward, an 85mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the table edge at her waist giving the lens its height.\n\nAn anime illustration of Artoria Pendragon, a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar. A small compact frame with straight shoulders. The short strand standing at her crown is her own signature piece on every card. She is Artoria Pendragon from Fate/Grand Order. Her palette stays blonde, navy and white. 1.2::a round face, emerald green eyes and a blonde braided bun stay exactly the same::\n\nA white shirt with the collar open and a navy vest. She sits at the table with the cup held in both hands.\n\nHer mouth stays firm and forward, her chin holds a steady set, and her eyes harden for a moment.\n\nA small tea house with the tables set by the glass and the counter at the far end. A folded napkin left on the window ledge, between her and the light. The corners stay still.\n\nSoft daylight comes through the glass in a wide sheet, and the cup keeps a small bright edge. The rim of it finds the short strand standing at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ARTORIAO07",
    title: "아르토리아 원작 07 · 정장 차림 · LoRA 0.5",
    category: "아르토리아",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아르토리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, artoria pendragon, Fate/Grand Order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from hip height, looking up, a 28mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the shelf top above giving the lens its height.\n\nAn anime illustration of Artoria Pendragon, a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar. A small compact frame with straight shoulders. The short strand standing at her crown is her own signature piece on every card. She is Artoria Pendragon from Fate/Grand Order. Her palette stays blonde, navy and white. 1.2::a round face, emerald green eyes and a blonde braided bun stay exactly the same::\n\nA black tailored suit with a white shirt and a navy tie. She stands at the desk with both hands behind her back.\n\nHer mouth stays closed and even, chin swings past the centre, eyes stay fixed and sure.\n\nA study with the desks against the wall and the shelves of records behind, a sealed letter left on the desk edge at her forward edge. The frame keeps its margin.\n\nThe lamp over the desk throws a narrow gold cone; the letter seal keeps a small shine. The shine gathers at the blue knot at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ARTORIAO08",
    title: "아르토리아 원작 08 · 겨울 코트 · LoRA 0.5",
    category: "아르토리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아르토리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, artoria pendragon, Fate/Grand Order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, at eye level, a 35mm lens, framing from the crown of her head to both shoes and a strip of the packed snow; the packed snow at her boots fixes the camera height.\n\nAn anime illustration of Artoria Pendragon, a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar. A small compact frame with straight shoulders. The short strand standing at her crown is her own signature piece on every card. She is Artoria Pendragon from Fate/Grand Order. Her palette stays blonde, navy and white. 1.2::a round face, emerald green eyes and a blonde braided bun stay exactly the same::\n\nA long navy coat with a white scarf at her throat. She walks the wall with one hand holding the scarf in place.\n\nHer mouth draws in on a breath while her chin falls level with her shoulders and her eyes keep a measured distance.\n\nA wall walk under snow where the crenellations stand and the far hills go white. A snow covered crate set at the wall foot, between her and the light. The air clears above her.\n\nLow winter light stretches along the wall. The snow returns it in a wide soft field. The light pools on the blue knot at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ARTORIAO09",
    title: "아르토리아 원작 09 · 비옷 · LoRA 0.5",
    category: "아르토리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아르토리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, artoria pendragon, Fate/Grand Order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from knee height, angled up, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet slabs at the bottom, with the eave line above giving the lens its height.\n\nAn anime illustration of Artoria Pendragon, a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar. A small compact frame with straight shoulders. The short strand standing at her crown is her own signature piece on every card. She is Artoria Pendragon from Fate/Grand Order. Her palette stays blonde, navy and white. 1.2::a round face, emerald green eyes and a blonde braided bun stay exactly the same::\n\nA navy rain cloak with the hood folded at her back. She stands under the eave with the cloak dripping at her cuffs.\n\nHer mouth holds a knowing curl while her chin angles off the vertical and her eyes settle into a stare.\n\nA village lane where the rain runs off the eaves and the street stands empty. A cracked jar set against the step, beyond the frame corner. Clear air holds the upper frame.\n\nRain greys the lane to one soft tone. The standing water holds the eave line, and the highlight rests on the ribbon end at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ARTORIAO10",
    title: "아르토리아 원작 10 · 여름 원피스 · LoRA 0.5",
    category: "아르토리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아르토리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, artoria pendragon, Fate/Grand Order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from a step above her, angled down, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the garden gravel at the bottom, with the bed edge at her hip giving the lens its height.\n\nAn anime illustration of Artoria Pendragon, a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar. A small compact frame with straight shoulders. The short strand standing at her crown is her own signature piece on every card. She is Artoria Pendragon from Fate/Grand Order. Her palette stays blonde, navy and white. 1.2::a round face, emerald green eyes and a blonde braided bun stay exactly the same::\n\nA white summer dress with a navy sash. She walks the path with a basket on one arm.\n\nHer mouth opens once and closes, her chin eases down a touch, and her eyes stay wide and calm.\n\nA walled garden where the beds run in rows and the fountain plays at the centre. A watering can set by the bed edge, past her near arm; the upper frame stays clear.\n\nHard summer sun stands overhead and throws short shadows. The water keeps a bright white glare. The light pools on the short strand standing at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ARTORIAO11",
    title: "아르토리아 원작 11 · 훈련복 · LoRA 0.5",
    category: "아르토리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아르토리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, artoria pendragon, Fate/Grand Order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from hip height, looking up, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the scored earth at the bottom, with the wall top above giving the lens its height.\n\nAn anime illustration of Artoria Pendragon, a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar. A small compact frame with straight shoulders. The short strand standing at her crown is her own signature piece on every card. She is Artoria Pendragon from Fate/Grand Order. Her palette stays blonde, navy and white. 1.2::a round face, emerald green eyes and a blonde braided bun stay exactly the same::\n\nA white training shirt with navy trim and dark trousers. She draws the practice blade back to her shoulder.\n\nHer mouth opens on half a breath while her chin turns to the far side and her eyes stay fixed and sure.\n\nA training ground where the targets lean against the wall and the ground is scored. A split target board lying on the earth, at the frame edge near her. The far depth drops away.\n\nFlat daylight lies over the ground in a pale band. The scored marks keep a dull colour, and the highlight rests on the blue ribbon at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ARTORIAO12",
    title: "아르토리아 원작 12 · 연회 드레스 · LoRA 0.5",
    category: "아르토리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아르토리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, artoria pendragon, Fate/Grand Order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from chest height, held level, an 85mm lens, framing from the top of her hair to both shoes and a strip of the dark hall stone; the chair back at her hip fixes the camera height.\n\nAn anime illustration of Artoria Pendragon, a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar. A small compact frame with straight shoulders. The short strand standing at her crown is her own signature piece on every card. She is Artoria Pendragon from Fate/Grand Order. Her palette stays blonde, navy and white. 1.2::a round face, emerald green eyes and a blonde braided bun stay exactly the same::\n\nA navy evening dress with a white lace collar. She stands at the chair with her hands folded before her.\n\nHer mouth holds a private thought while her chin draws back a half inch and her eyes hold a dry amusement.\n\nA great hall with the tables set and a bank of lamps burning low at the far end. A folded card left on a chair, just past her knee; the far depth drops away.\n\nThe lamps warm the hall from the high beams, and the dark stone keeps a dull gold. The light catches the ribbon against her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ARTORIAO13",
    title: "아르토리아 원작 13 · 여행 망토 · LoRA 0.5",
    category: "아르토리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아르토리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, artoria pendragon, Fate/Grand Order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from a step above her, angled down, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the needle fall at the bottom, with the branch end at her hip giving the lens its height.\n\nAn anime illustration of Artoria Pendragon, a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar. A small compact frame with straight shoulders. The short strand standing at her crown is her own signature piece on every card. She is Artoria Pendragon from Fate/Grand Order. Her palette stays blonde, navy and white. 1.2::a round face, emerald green eyes and a blonde braided bun stay exactly the same::\n\nA white travelling cloak over the navy dress. She walks the road with the cloak gathered at one shoulder.\n\nHer mouth rises to a challenge while her chin settles a little lower and her eyes move away and return.\n\nA forest road where the trunks rise straight and the light comes down in pieces. A fallen branch lying across the path, by her rear foot; the top band stays open.\n\nGreen daylight filters through the leaves in soft pieces, while the wet bark keeps a dark shine. The shine gathers at the blue ribbon at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ARTORIAO14",
    title: "아르토리아 원작 14 · 마을 차림 · LoRA 0.5",
    category: "아르토리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아르토리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, artoria pendragon, Fate/Grand Order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from chest height, held level, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the cobbles, the well rim at her waist carrying the lens height.\n\nAn anime illustration of Artoria Pendragon, a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar. A small compact frame with straight shoulders. The short strand standing at her crown is her own signature piece on every card. She is Artoria Pendragon from Fate/Grand Order. Her palette stays blonde, navy and white. 1.2::a round face, emerald green eyes and a blonde braided bun stay exactly the same::\n\nA cream blouse with a navy skirt and a short cape. She crosses the square with a small parcel in one hand.\n\nHer mouth stays cut and still, her chin keeps its own height, and her eyes rest past her shoulder.\n\nA village square with a well at the centre and the houses standing close, a wooden bucket set by the well rim by her rear foot. The upper reach stays empty.\n\nMorning daylight comes down the square in a long wash, and the well stone keeps a pale band. The light pools on the blue ribbon at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ARTORIAO15",
    title: "아르토리아 원작 15 · 겨울 망토 · LoRA 0.5",
    category: "아르토리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아르토리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, artoria pendragon, Fate/Grand Order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, level with her collarbone, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the packed snow, the packed snow at her boots carrying the lens height.\n\nAn anime illustration of Artoria Pendragon, a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar. A small compact frame with straight shoulders. The short strand standing at her crown is her own signature piece on every card. She is Artoria Pendragon from Fate/Grand Order. Her palette stays blonde, navy and white. 1.2::a round face, emerald green eyes and a blonde braided bun stay exactly the same::\n\nA heavy navy cloak with a white fur collar. She stands at the stump with the cloak drawn at her throat.\n\nHer mouth curves at a passing thought; her chin tips back slightly; her eyes hold the lens calm.\n\nA forest under snow where the trunks stand black and the branches hold the drift, a snow covered boulder at the tree line near her trailing hand. The distance stays pale.\n\nFlat winter light lies across the snow; the snow keeps a pale blue tone. The shine gathers at the ribbon against her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ARTORIAO16",
    title: "아르토리아 원작 16 · 기사 제복 · LoRA 0.5",
    category: "아르토리아",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아르토리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, artoria pendragon, Fate/Grand Order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from a step above her, angled down, an 85mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the window arch above carrying the lens height.\n\nAn anime illustration of Artoria Pendragon, a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar. A small compact frame with straight shoulders. The short strand standing at her crown is her own signature piece on every card. She is Artoria Pendragon from Fate/Grand Order. Her palette stays blonde, navy and white. 1.2::a round face, emerald green eyes and a blonde braided bun stay exactly the same::\n\nThe navy knight coat with a white belt and a silver clasp. She stands in the corridor with one hand resting on the hilt.\n\nHer mouth settles into a grave set; her chin comes up on the inhale; her eyes settle into a stare.\n\nA stone corridor with the banners along the wall and the tall glass at the end. A folded dispatch left on a stone bench, at her forward edge; the corners stay still.\n\nCool daylight comes through the tall glass in a soft sheet. The polished stone keeps a pale band. A bright line runs along the blue ribbon at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ARTORIAO17",
    title: "아르토리아 원작 17 · 정찰 차림 · LoRA 0.5",
    category: "아르토리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아르토리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, artoria pendragon, Fate/Grand Order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from just above her brow, tilted down, a 35mm lens, framing from the top of her hair to both shoes and a strip of the broken road; the shield rim at her hip fixes the camera height.\n\nAn anime illustration of Artoria Pendragon, a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar. A small compact frame with straight shoulders. The short strand standing at her crown is her own signature piece on every card. She is Artoria Pendragon from Fate/Grand Order. Her palette stays blonde, navy and white. 1.2::a round face, emerald green eyes and a blonde braided bun stay exactly the same::\n\nA navy scout coat with a white belt and a short blade. She kneels by the wall and looks along the road.\n\nHer mouth draws back a fraction; her chin settles a little lower; her eyes rise to meet the view.\n\nA ruined wall where the stones have fallen and the road runs below it, a broken shield lying in the rubble within reach of her hand. The frame holds its air.\n\nGrey light falls through the dust in long shafts. The wet rubble carries a thin shine, and the rim of it finds the blue knot at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ARTORIAO18",
    title: "아르토리아 원작 18 · 응접 차림 · LoRA 0.5",
    category: "아르토리아",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아르토리아",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, artoria pendragon, Fate/Grand Order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, at eye level, an 85mm lens; the frame opens on the top of her hair and closes at the middle of her thigh, the crest frame above carrying the lens height.\n\nAn anime illustration of Artoria Pendragon, a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar. A small compact frame with straight shoulders. The short strand standing at her crown is her own signature piece on every card. She is Artoria Pendragon from Fate/Grand Order. Her palette stays blonde, navy and white. 1.2::a round face, emerald green eyes and a blonde braided bun stay exactly the same::\n\nThe navy court dress with a silver chain at the waist. She stands by the table with both hands folded behind her.\n\nHer mouth stays level and shut; her chin keeps a quiet level; her eyes rest on the near edge.\n\nA reception room with a low table and the crest above the hearth. A tea tray set on the side stand, at the frame edge near her. The top of the picture stays bare.\n\nLamp light warms the room from one side, while the table varnish keeps a small shine. The brightest edge falls on the ribbon end at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ARTORIAB01",
    title: "아르토리아 전투 01 · 엑스칼리버 · LoRA 0.5",
    category: "아르토리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아르토리아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, artoria pendragon, Fate/Grand Order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from hip height, looking up, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the trampled grass at the bottom, with the grass at her boots giving the lens its height.\n\nAn anime illustration of Artoria Pendragon, a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar. A small compact frame with straight shoulders. The short strand standing at her crown is her own signature piece on every card. She is Artoria Pendragon from Fate/Grand Order. Her palette stays blonde, navy and white. 1.2::a round face, emerald green eyes and a blonde braided bun stay exactly the same::\n\nA navy battle dress under plate with the sword raised in both hands. She brings the sword down and gold light runs along the blade.\n\nHer mouth holds faint amusement and her chin swings past the centre; her eyes keep a measured distance.\n\nA battlefield of trampled grass where the banners lie fallen and the far hill stands bare. A broken lance lying in the grass, at her forward edge; depth thins out behind her.\n\nA cold sky throws the only light on the field, and the wet grass keeps a grey band. The light catches the ribbon end at her throat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-ARTORIAB02",
    title: "아르토리아 전투 02 · 인비저블 에어 · LoRA 0.5",
    category: "아르토리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아르토리아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, artoria pendragon, Fate/Grand Order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from knee height, angled up, an 85mm lens, framing from the crown of her head to both shoes and a strip of the wet grass; the mist above fixes the camera height.\n\nAn anime illustration of Artoria Pendragon, a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar. A small compact frame with straight shoulders. The short strand standing at her crown is her own signature piece on every card. She is Artoria Pendragon from Fate/Grand Order. Her palette stays blonde, navy and white. 1.2::a round face, emerald green eyes and a blonde braided bun stay exactly the same::\n\nA navy coat with the plate at the shoulders and the air rippling at her side. She sweeps the hidden blade and the mist parts in a line.\n\nHer mouth narrows into a line; her chin tucks toward her collarbone; her eyes carry a quiet weight.\n\nA field under low mist where the grass runs flat and the far trees stand pale, a broken helm lying in the grass, a pace to her left. The overhead band stays quiet.\n\nMist softens the daylight to one grey tone, and the wet grass holds a pale band. The rim of it finds the strand above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-ARTORIAB03",
    title: "아르토리아 전투 03 · 방패 · LoRA 0.5",
    category: "아르토리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아르토리아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, artoria pendragon, Fate/Grand Order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from hip height, looking up, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the wet paving, the paving at her boots carrying the lens height.\n\nAn anime illustration of Artoria Pendragon, a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar. A small compact frame with straight shoulders. The short strand standing at her crown is her own signature piece on every card. She is Artoria Pendragon from Fate/Grand Order. Her palette stays blonde, navy and white. 1.2::a round face, emerald green eyes and a blonde braided bun stay exactly the same::\n\nThe navy battle dress under fitted plate with a round shield on her arm. She sets the shield high and braces behind it.\n\nHer mouth eases toward a smile and her chin falls level with her shoulders; her eyes lower beneath the lashes.\n\nA gate yard where the doors stand barred and the wall runs tall on either side. A spent arrow lying on the paving, past her near arm; headroom opens wide.\n\nGrey daylight comes through the gate in one band. The wet stone keeps a dull shine, and the shine gathers at the short strand standing at her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-ARTORIAB04",
    title: "아르토리아 전투 04 · 돌격 · LoRA 0.5",
    category: "아르토리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아르토리아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, artoria pendragon, Fate/Grand Order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from just above her brow, tilted down, a 28mm lens, framing from the top of her hair to both shoes and a strip of the plain road; the standard pole at her hip fixes the camera height.\n\nAn anime illustration of Artoria Pendragon, a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar. A small compact frame with straight shoulders. The short strand standing at her crown is her own signature piece on every card. She is Artoria Pendragon from Fate/Grand Order. Her palette stays blonde, navy and white. 1.2::a round face, emerald green eyes and a blonde braided bun stay exactly the same::\n\nA white battle coat with navy trim and the sword held back. She drives forward in one long line with the blade low.\n\nHer mouth sets with quiet weight; her chin hangs just under centre; her eyes hold a steady line.\n\nAn open plain road where the grass runs wide and the far tower stands alone. A dropped standard lying by the road, a pace to her left. The top band stays open.\n\nClear daylight stands over the plain in a wide wash. The dry grass holds a warm tone, and a bright line runs along the strand above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-ARTORIAB05",
    title: "아르토리아 전투 05 · 회피 · LoRA 0.5",
    category: "아르토리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아르토리아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, artoria pendragon, Fate/Grand Order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from shoulder height, tipped downward, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the broken stone, the rubble at her boots carrying the lens height.\n\nAn anime illustration of Artoria Pendragon, a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar. A small compact frame with straight shoulders. The short strand standing at her crown is her own signature piece on every card. She is Artoria Pendragon from Fate/Grand Order. Her palette stays blonde, navy and white. 1.2::a round face, emerald green eyes and a blonde braided bun stay exactly the same::\n\nA dust grey navy battle dress with the plate dull at one side. She turns aside as the stones come down past her shoulder.\n\nHer mouth stays wide and easy, chin tucks toward her collarbone, eyes hold a dry amusement.\n\nA broken curtain wall where the merlons lie in the ditch and the dust hangs. A fallen merlon lying in the rubble, near her trailing hand. The far field stays open.\n\nDust dims the daylight to a flat grey; the broken stone carries a dull band. The highlight rests on the ribbon against her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-ARTORIAB06",
    title: "아르토리아 전투 06 · 연격 · LoRA 0.5",
    category: "아르토리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아르토리아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, artoria pendragon, Fate/Grand Order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from knee height, angled up, a 24mm lens, framing from the crown of her head to both shoes and a strip of the packed sand; the yard wall above fixes the camera height.\n\nAn anime illustration of Artoria Pendragon, a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar. A small compact frame with straight shoulders. The short strand standing at her crown is her own signature piece on every card. She is Artoria Pendragon from Fate/Grand Order. Her palette stays blonde, navy and white. 1.2::a round face, emerald green eyes and a blonde braided bun stay exactly the same::\n\nA white training coat with the sleeves bound and the gloves tight. She lays three quick cuts across the post.\n\nHer mouth holds a flat line and her chin turns toward her shoulder; her eyes rest where the light lands.\n\nA training ground where the posts stand in rows and the racks hold practice blades. A snapped practice blade in the sand, at her forward edge. The backdrop keeps quiet.\n\nSharp daylight cuts across the yard in a hard band; the sand keeps a bright face. The highlight rests on the blue knot at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-ARTORIAB07",
    title: "아르토리아 전투 07 · 피격 · LoRA 0.5",
    category: "아르토리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아르토리아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, artoria pendragon, Fate/Grand Order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from a step above her, angled down, a 35mm lens, framing from the crown of her head to both shoes and a strip of the trampled grass; the shield rim at her hip fixes the camera height.\n\nAn anime illustration of Artoria Pendragon, a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar. A small compact frame with straight shoulders. The short strand standing at her crown is her own signature piece on every card. She is Artoria Pendragon from Fate/Grand Order. Her palette stays blonde, navy and white. 1.2::a round face, emerald green eyes and a blonde braided bun stay exactly the same::\n\nHer plate dented at the shoulder and the coat grey with ash. A shock throws her back and she plants the sword to stay upright.\n\nHer mouth presses into a thin seam; her chin lifts toward the light; her eyes narrow at the outside corner.\n\nA field filled with low smoke where the banners lie broken on the ground, a fallen shield lying in the grass at the frame edge near her. The frame keeps its margin.\n\nFires behind the smoke give a low orange light, and the wet grass carries red points of it. The shine gathers at the strand above her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-ARTORIAB08",
    title: "아르토리아 전투 08 · 필살 · LoRA 0.5",
    category: "아르토리아",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아르토리아",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, artoria pendragon, Fate/Grand Order, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, level with her collarbone, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the tower stone at the bottom, with the parapet at her hip giving the lens its height.\n\nAn anime illustration of Artoria Pendragon, a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar. A small compact frame with straight shoulders. The short strand standing at her crown is her own signature piece on every card. She is Artoria Pendragon from Fate/Grand Order. Her palette stays blonde, navy and white. 1.2::a round face, emerald green eyes and a blonde braided bun stay exactly the same::\n\nA white ceremonial coat with navy lining and the blade bright. She raises the sword high and a column of light falls on the blade.\n\nHer mouth stays soft in the middle, chin stays square to the view, eyes settle low and firm.\n\nThe top of a castle tower where the wind runs hard and the field lies far below, a snapped banner staff on the parapet near her trailing hand. The distance reads faint.\n\nOne break in the clouds throws a bright column on the tower, and the swept stone holds a white band. The brightest edge falls on the blue ribbon at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  },
  {
    title: "신세기 에반게리온",
    anime: [
  {
    id: "KA-V113-REIO01",
    title: "레이 아야나미 원작 01 · 교복 · LoRA 0.5",
    category: "레이 아야나미",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레이 아야나미",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ayanami rei, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, level with her collarbone, a 35mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the desk edge at her waist carrying the lens height.\n\nAn anime illustration of Rei Ayanami, a quiet young woman with a narrow oval face, a blunt fringe over short pale blue hair cut at the jaw, red eyes with a flat calm lid, white interface headset clips at her temples, and pale porcelain cheeks. A small light frame with narrow shoulders. The white interface headset clips at her temples are her own signature pieces on every card. She is Rei Ayanami from Neon Genesis Evangelion. Her palette stays pale blue, white and black. 1.2::a narrow oval face, red eyes and a short pale blue cut with a blunt fringe stay exactly the same::\n\nHer grey school blouse with the dark pleated skirt and a white collar. She stands at the desk with a book closed under her hand.\n\nHer mouth sets with quiet weight, chin tips toward the glow, eyes settle low and firm.\n\nA classroom of pale desks with the blackboard wiped clean and the windows along one side. A chalk stub left on the tray, within reach of her hand. The distance stays pale.\n\nSoft daylight comes across the desks in a long band, while the wiped board keeps a grey sheen. The rim of it finds the pale clip above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-REIO02",
    title: "레이 아야나미 원작 02 · 하복 교복 · LoRA 0.5",
    category: "레이 아야나미",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레이 아야나미",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ayanami rei, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from just above her brow, tilted down, a 24mm lens; the crown of her head sits at the top of the frame and a point just above her knees at the bottom, with the locker edge at her hip giving the lens its height.\n\nAn anime illustration of Rei Ayanami, a quiet young woman with a narrow oval face, a blunt fringe over short pale blue hair cut at the jaw, red eyes with a flat calm lid, white interface headset clips at her temples, and pale porcelain cheeks. A small light frame with narrow shoulders. The white interface headset clips at her temples are her own signature pieces on every card. She is Rei Ayanami from Neon Genesis Evangelion. Her palette stays pale blue, white and black. 1.2::a narrow oval face, red eyes and a short pale blue cut with a blunt fringe stay exactly the same::\n\nA white short sleeved blouse with a pale blue ribbon and a dark skirt. She waits by the lockers with her hands at her sides.\n\nHer mouth keeps a dry corner while her chin tucks toward her collarbone and her eyes stay open and still.\n\nA school corridor with the lockers along one wall and the doors standing open. A folded notice left on the sill, past her near arm. The setting reads plain and soft.\n\nFlat daylight fills the corridor from the far end. The locker metal keeps a dull shine. The light pools on the interface clip at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-REIO03",
    title: "레이 아야나미 원작 03 · 교복 재킷 · LoRA 0.5",
    category: "레이 아야나미",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레이 아야나미",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ayanami rei, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, level with her collarbone, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the stair treads at the bottom, with the handrail at her waist giving the lens its height.\n\nAn anime illustration of Rei Ayanami, a quiet young woman with a narrow oval face, a blunt fringe over short pale blue hair cut at the jaw, red eyes with a flat calm lid, white interface headset clips at her temples, and pale porcelain cheeks. A small light frame with narrow shoulders. The white interface headset clips at her temples are her own signature pieces on every card. She is Rei Ayanami from Neon Genesis Evangelion. Her palette stays pale blue, white and black. 1.2::a narrow oval face, red eyes and a short pale blue cut with a blunt fringe stay exactly the same::\n\nThe dark school jacket buttoned over the white blouse. She pauses on the landing with one hand on the rail.\n\nHer mouth lifts toward a reply, chin tips back slightly, eyes stay dark and level.\n\nA stairwell of pale concrete where the steps turn and a tall pane lights the landing. A stack of notices set on the sill, by her rear foot. The frame holds its air.\n\nCool daylight comes down the stairwell in one shaft. The painted rail keeps a pale line. The glow settles on the interface clip at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-REIO04",
    title: "레이 아야나미 원작 04 · 플러그슈트 · LoRA 0.5",
    category: "레이 아야나미",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레이 아야나미",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ayanami rei, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from chest height, held level, a 50mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the frame rib above giving the lens its height.\n\nAn anime illustration of Rei Ayanami, a quiet young woman with a narrow oval face, a blunt fringe over short pale blue hair cut at the jaw, red eyes with a flat calm lid, white interface headset clips at her temples, and pale porcelain cheeks. A small light frame with narrow shoulders. The white interface headset clips at her temples are her own signature pieces on every card. She is Rei Ayanami from Neon Genesis Evangelion. Her palette stays pale blue, white and black. 1.2::a narrow oval face, red eyes and a short pale blue cut with a blunt fringe stay exactly the same::\n\nHer white interface suit with pale blue panels and black ports at the collar. She stands on the gantry with her arms at her sides.\n\nHer mouth keeps a cool curve, her chin lifts a degree off her collar, and her eyes hold the open air.\n\nA vast hangar where the steel frames rise and the cables hang in long loops. A tool case left on the deck edge, in the soft foreground. The air clears above her.\n\nCool light comes down from the hangar roof in a flat wash. The steel keeps a pale sheen. The glow settles on the white interface clips at her temples. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-REIO05",
    title: "레이 아야나미 원작 05 · 플러그슈트 목 · LoRA 0.5",
    category: "레이 아야나미",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레이 아야나미",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ayanami rei, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from a step above her, angled down, a 28mm lens, framing from the top of her hair to mid-thigh, above the knee; the curved wall above fixes the camera height.\n\nAn anime illustration of Rei Ayanami, a quiet young woman with a narrow oval face, a blunt fringe over short pale blue hair cut at the jaw, red eyes with a flat calm lid, white interface headset clips at her temples, and pale porcelain cheeks. A small light frame with narrow shoulders. The white interface headset clips at her temples are her own signature pieces on every card. She is Rei Ayanami from Neon Genesis Evangelion. Her palette stays pale blue, white and black. 1.2::a narrow oval face, red eyes and a short pale blue cut with a blunt fringe stay exactly the same::\n\nA sealed white interface suit with the collar tight to the throat. She stands inside the capsule with both hands at the grips.\n\nHer mouth settles into a grave set and her chin comes up on the inhale; her eyes rise to meet the view.\n\nA narrow capsule where the walls curve close and the light comes from every seam, a control handle set at the wall seam at her forward edge. The frame keeps its margin.\n\nThe capsule fills with a soft pale light, while the curved wall holds a faint blue tone. The brightest edge falls on the white clip against her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-REIO06",
    title: "레이 아야나미 원작 06 · 정비복 · LoRA 0.5",
    category: "레이 아야나미",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레이 아야나미",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ayanami rei, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from just above her brow, tilted down, a 50mm lens; the top of her hair sits at the top of the frame and the middle of her thigh at the bottom, with the tool rail above giving the lens its height.\n\nAn anime illustration of Rei Ayanami, a quiet young woman with a narrow oval face, a blunt fringe over short pale blue hair cut at the jaw, red eyes with a flat calm lid, white interface headset clips at her temples, and pale porcelain cheeks. A small light frame with narrow shoulders. The white interface headset clips at her temples are her own signature pieces on every card. She is Rei Ayanami from Neon Genesis Evangelion. Her palette stays pale blue, white and black. 1.2::a narrow oval face, red eyes and a short pale blue cut with a blunt fringe stay exactly the same::\n\nA grey coverall with the sleeves tied at the waist. She stands at the trolley with a cloth in one hand.\n\nHer mouth opens on half a breath and her chin stays gently back; her eyes settle low and firm.\n\nA maintenance bay where the tools hang in rows and the floor is marked with painted lines, a rag left on the tool trolley near her trailing hand. Clear air holds the upper frame.\n\nOverhead lamps lay a flat white light on the floor, while the tool steel keeps a thin gleam. The shine gathers at the pale clip above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-REIO07",
    title: "레이 아야나미 원작 07 · 사복 셔츠 · LoRA 0.5",
    category: "레이 아야나미",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레이 아야나미",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ayanami rei, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from just above her brow, tilted down, a 24mm lens; the top of her hair sits at the top of the frame and the middle of her thigh at the bottom, with the bed frame at her waist giving the lens its height.\n\nAn anime illustration of Rei Ayanami, a quiet young woman with a narrow oval face, a blunt fringe over short pale blue hair cut at the jaw, red eyes with a flat calm lid, white interface headset clips at her temples, and pale porcelain cheeks. A small light frame with narrow shoulders. The white interface headset clips at her temples are her own signature pieces on every card. She is Rei Ayanami from Neon Genesis Evangelion. Her palette stays pale blue, white and black. 1.2::a narrow oval face, red eyes and a short pale blue cut with a blunt fringe stay exactly the same::\n\nA plain white shirt with a dark skirt and a thin belt. She sits on the bed edge with her hands folded in her lap.\n\nHer mouth presses thin and level; her chin sets with her jaw; her eyes rest on the near edge.\n\nA bare room with a single bed and a window that looks onto the street. A folded blanket on the bed end, near her trailing hand; the top band stays open.\n\nThe street light comes in through the blind in bars, while the bed frame keeps a pale edge. The light catches the white headset at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-REIO08",
    title: "레이 아야나미 원작 08 · 겨울 코트 · LoRA 0.5",
    category: "레이 아야나미",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레이 아야나미",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ayanami rei, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from chest height, held level, a 50mm lens, framing from the crown of her head to both shoes and a strip of the packed snow; the packed snow at her shoes fixes the camera height.\n\nAn anime illustration of Rei Ayanami, a quiet young woman with a narrow oval face, a blunt fringe over short pale blue hair cut at the jaw, red eyes with a flat calm lid, white interface headset clips at her temples, and pale porcelain cheeks. A small light frame with narrow shoulders. The white interface headset clips at her temples are her own signature pieces on every card. She is Rei Ayanami from Neon Genesis Evangelion. Her palette stays pale blue, white and black. 1.2::a narrow oval face, red eyes and a short pale blue cut with a blunt fringe stay exactly the same::\n\nA long black coat with a pale blue scarf at her neck. She walks the street with one hand holding the scarf in place.\n\nHer mouth loosens after the breath and her chin lifts toward the light; her eyes drift down and back.\n\nA city street under snow where the lamps stand lit and the shutters are closed, a snow covered crate at the kerb past her near arm. Headroom opens wide.\n\nLow winter light stretches along the street; the snow returns it in a wide soft field. The glow settles on the white clip against her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-REIO09",
    title: "레이 아야나미 원작 09 · 비옷 · LoRA 0.5",
    category: "레이 아야나미",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레이 아야나미",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ayanami rei, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from knee height, angled up, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet pavement at the bottom, with the sign base at her hip giving the lens its height.\n\nAn anime illustration of Rei Ayanami, a quiet young woman with a narrow oval face, a blunt fringe over short pale blue hair cut at the jaw, red eyes with a flat calm lid, white interface headset clips at her temples, and pale porcelain cheeks. A small light frame with narrow shoulders. The white interface headset clips at her temples are her own signature pieces on every card. She is Rei Ayanami from Neon Genesis Evangelion. Her palette stays pale blue, white and black. 1.2::a narrow oval face, red eyes and a short pale blue cut with a blunt fringe stay exactly the same::\n\nA pale grey rain coat with the hood folded at her back. She stands under the awning with the coat dripping at her cuffs.\n\nHer mouth turns down at the end; her chin turns half toward the frame; her eyes turn toward the sound.\n\nA pavement where the rain runs in the gutters and the signs stand unlit. A dropped umbrella leaning at the wall, just past her knee. The frame keeps its margin.\n\nRain greys the street to one soft tone. The standing water holds the sign shape. A bright line runs along the white headset at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-REIO10",
    title: "레이 아야나미 원작 10 · 체육복 · LoRA 0.5",
    category: "레이 아야나미",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레이 아야나미",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ayanami rei, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, level with her collarbone, a 28mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the gym floor, the bar rail at her waist carrying the lens height.\n\nAn anime illustration of Rei Ayanami, a quiet young woman with a narrow oval face, a blunt fringe over short pale blue hair cut at the jaw, red eyes with a flat calm lid, white interface headset clips at her temples, and pale porcelain cheeks. A small light frame with narrow shoulders. The white interface headset clips at her temples are her own signature pieces on every card. She is Rei Ayanami from Neon Genesis Evangelion. Her palette stays pale blue, white and black. 1.2::a narrow oval face, red eyes and a short pale blue cut with a blunt fringe stay exactly the same::\n\nA white gym shirt with pale blue trim and dark track trousers. She stands at the bars with her hands behind her back.\n\nHer mouth drops a little at the corner, her chin comes up on the inhale, and her eyes hold a steady line.\n\nA gymnasium with the floor lines painted and the wall bars running along one side. A folded mat leaning at the wall, behind her stance; the air clears above her.\n\nClear daylight comes down from the high window in one column; the polished floor keeps a pale band. The light pools on the clip edge at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-REIO11",
    title: "레이 아야나미 원작 11 · 카디건 차림 · LoRA 0.5",
    category: "레이 아야나미",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레이 아야나미",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ayanami rei, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, at eye level, a 35mm lens, framing from the top of her hair to mid-thigh, above the knee; the shelf top above fixes the camera height.\n\nAn anime illustration of Rei Ayanami, a quiet young woman with a narrow oval face, a blunt fringe over short pale blue hair cut at the jaw, red eyes with a flat calm lid, white interface headset clips at her temples, and pale porcelain cheeks. A small light frame with narrow shoulders. The white interface headset clips at her temples are her own signature pieces on every card. She is Rei Ayanami from Neon Genesis Evangelion. Her palette stays pale blue, white and black. 1.2::a narrow oval face, red eyes and a short pale blue cut with a blunt fringe stay exactly the same::\n\nA pale grey cardigan over the white shirt with a dark skirt. She stands at the trolley with one book held against her arm.\n\nHer mouth rests flat and plain, her chin tips toward the glow, and her eyes travel back to the camera.\n\nA reading room with the shelves set in rows and the tables under low lamps. A stack of forms set on the trolley, within reach of her hand. A still band sits overhead.\n\nThe lamps over the tables throw warm pools. The shelf glass keeps a pale line. The highlight rests on the pale clip above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-REIO12",
    title: "레이 아야나미 원작 12 · 사복 원피스 · LoRA 0.5",
    category: "레이 아야나미",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레이 아야나미",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ayanami rei, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from a step above her, angled down, a 24mm lens, framing from the crown of her head to both shoes and a strip of the gravel path; the bare branch above fixes the camera height.\n\nAn anime illustration of Rei Ayanami, a quiet young woman with a narrow oval face, a blunt fringe over short pale blue hair cut at the jaw, red eyes with a flat calm lid, white interface headset clips at her temples, and pale porcelain cheeks. A small light frame with narrow shoulders. The white interface headset clips at her temples are her own signature pieces on every card. She is Rei Ayanami from Neon Genesis Evangelion. Her palette stays pale blue, white and black. 1.2::a narrow oval face, red eyes and a short pale blue cut with a blunt fringe stay exactly the same::\n\nA pale blue dress with a white collar and a thin black belt. She walks the path with her hands loose at her sides.\n\nHer mouth draws in on a breath and her chin draws back a half inch; her eyes hold the foreground.\n\nA gravel path through the park with the low hedge and the bare branches overhead, a paper wrapper caught in the hedge by her rear foot. A wide margin sits overhead.\n\nLate daylight comes through the branches in pieces, and the wet gravel picks up a thin shine. The highlight rests on the interface clip at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-REIO13",
    title: "레이 아야나미 원작 13 · 겨울 망토 · LoRA 0.5",
    category: "레이 아야나미",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레이 아야나미",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ayanami rei, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, level with her collarbone, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the packed snow at the bottom, with the bench rail at her hip giving the lens its height.\n\nAn anime illustration of Rei Ayanami, a quiet young woman with a narrow oval face, a blunt fringe over short pale blue hair cut at the jaw, red eyes with a flat calm lid, white interface headset clips at her temples, and pale porcelain cheeks. A small light frame with narrow shoulders. The white interface headset clips at her temples are her own signature pieces on every card. She is Rei Ayanami from Neon Genesis Evangelion. Her palette stays pale blue, white and black. 1.2::a narrow oval face, red eyes and a short pale blue cut with a blunt fringe stay exactly the same::\n\nA white wool cloak over the black coat. She stands at the bench with the cloak drawn at her throat.\n\nHer mouth curves at a passing thought and her chin turns to the far side; her eyes stay grey and even.\n\nA square under snow where the shelters stand empty and the far street goes white. A snow covered bench at the square edge, behind her stance. The distance reads faint.\n\nFlat winter light lies over the square. The snow keeps a pale blue tone. The rim of it finds the white headset at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-REIO14",
    title: "레이 아야나미 원작 14 · 방수 재킷 · LoRA 0.5",
    category: "레이 아야나미",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레이 아야나미",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ayanami rei, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from a step above her, angled down, a 28mm lens, framing from the top of her hair to both shoes and a strip of the broken road; the sign edge at her hip fixes the camera height.\n\nAn anime illustration of Rei Ayanami, a quiet young woman with a narrow oval face, a blunt fringe over short pale blue hair cut at the jaw, red eyes with a flat calm lid, white interface headset clips at her temples, and pale porcelain cheeks. A small light frame with narrow shoulders. The white interface headset clips at her temples are her own signature pieces on every card. She is Rei Ayanami from Neon Genesis Evangelion. Her palette stays pale blue, white and black. 1.2::a narrow oval face, red eyes and a short pale blue cut with a blunt fringe stay exactly the same::\n\nA grey field jacket with a pale blue lining at the collar. She kneels by the wall and looks along the empty street.\n\nHer mouth draws back a fraction while her chin turns toward her shoulder and her eyes keep a slow watch.\n\nA ruined street where the walls stand broken and the rubble spills across the road. A bent sign lying in the rubble, at the frame edge near her; clear air holds the upper frame.\n\nGrey light falls through the dust in long shafts, and the wet rubble carries a thin shine. The brightest edge falls on the pale clip above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-REIO15",
    title: "레이 아야나미 원작 15 · 교복 조끼 · LoRA 0.5",
    category: "레이 아야나미",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레이 아야나미",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ayanami rei, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from knee height, angled up, a 28mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the shelf row above carrying the lens height.\n\nAn anime illustration of Rei Ayanami, a quiet young woman with a narrow oval face, a blunt fringe over short pale blue hair cut at the jaw, red eyes with a flat calm lid, white interface headset clips at her temples, and pale porcelain cheeks. A small light frame with narrow shoulders. The white interface headset clips at her temples are her own signature pieces on every card. She is Rei Ayanami from Neon Genesis Evangelion. Her palette stays pale blue, white and black. 1.2::a narrow oval face, red eyes and a short pale blue cut with a blunt fringe stay exactly the same::\n\nThe dark school vest over the white blouse with the ribbon tied. She stands with a folder held against one arm.\n\nHer mouth opens once and closes and her chin stays square to the view; her eyes rest past the frame edge.\n\nA library with the shelves running high and the tables set between them. A stack of bound reports at the shelf base, behind her stance; open air sits over her.\n\nDaylight comes down the aisle in a narrow band, and the shelf wood keeps a dull shine. The glow settles on the pale clip above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-REIO16",
    title: "레이 아야나미 원작 16 · 훈련복 · LoRA 0.5",
    category: "레이 아야나미",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레이 아야나미",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ayanami rei, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from hip height, looking up, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the padded floor, the ceiling grid above carrying the lens height.\n\nAn anime illustration of Rei Ayanami, a quiet young woman with a narrow oval face, a blunt fringe over short pale blue hair cut at the jaw, red eyes with a flat calm lid, white interface headset clips at her temples, and pale porcelain cheeks. A small light frame with narrow shoulders. The white interface headset clips at her temples are her own signature pieces on every card. She is Rei Ayanami from Neon Genesis Evangelion. Her palette stays pale blue, white and black. 1.2::a narrow oval face, red eyes and a short pale blue cut with a blunt fringe stay exactly the same::\n\nA white training suit with pale blue seams and a plain belt. She stands at the mark with her arms lifted level.\n\nHer mouth stays wide and easy, chin turns from the view, eyes settle into a stare.\n\nA training room with the floor padded and the cable runs along the ceiling. A timing clock set at the wall bracket, between her and the light. The far depth drops away.\n\nA hard white light fills the room from the ceiling; the padded floor keeps a matte face. The light pools on the white headset at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-REIB01",
    title: "레이 아야나미 전투 01 · 팔레트 라이플 · LoRA 0.5",
    category: "레이 아야나미",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레이 아야나미",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ayanami rei, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from just above her brow, tilted down, a 24mm lens, framing from the crown of her head to both shoes and a strip of the walk deck; the walk deck at her boots fixes the camera height.\n\nAn anime illustration of Rei Ayanami, a quiet young woman with a narrow oval face, a blunt fringe over short pale blue hair cut at the jaw, red eyes with a flat calm lid, white interface headset clips at her temples, and pale porcelain cheeks. A small light frame with narrow shoulders. The white interface headset clips at her temples are her own signature pieces on every card. She is Rei Ayanami from Neon Genesis Evangelion. Her palette stays pale blue, white and black. 1.2::a narrow oval face, red eyes and a short pale blue cut with a blunt fringe stay exactly the same::\n\nThe white interface suit braced at the collar with the rifle up. She sets the rifle against her shoulder and fires.\n\nHer mouth stays cut and still; her chin settles a little lower; her eyes rest unblinking.\n\nA hangar walk where the frame feet stand in shadows and the cables run overhead. A spent canister lying at the walk edge, between her and the light; the distance stays pale.\n\nThe hangar lamps lay a cold white line down the walk, and the steel keeps a pale reflection. A bright line runs along the interface clip at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-REIB02",
    title: "레이 아야나미 전투 02 · AT 필드 · LoRA 0.5",
    category: "레이 아야나미",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레이 아야나미",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ayanami rei, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from knee height, angled up, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the torn road, the tower line above carrying the lens height.\n\nAn anime illustration of Rei Ayanami, a quiet young woman with a narrow oval face, a blunt fringe over short pale blue hair cut at the jaw, red eyes with a flat calm lid, white interface headset clips at her temples, and pale porcelain cheeks. A small light frame with narrow shoulders. The white interface headset clips at her temples are her own signature pieces on every card. She is Rei Ayanami from Neon Genesis Evangelion. Her palette stays pale blue, white and black. 1.2::a narrow oval face, red eyes and a short pale blue cut with a blunt fringe stay exactly the same::\n\nA white suit under a short jacket with the seams lit pale blue. She lifts one hand and a pale wall of light opens before her.\n\nHer mouth holds a private thought while her chin lifts toward the light and her eyes rest past her shoulder.\n\nA street between the broken towers where the dust drifts and the road is torn open. A broken traffic light lying in the debris, beyond the frame corner. A still band sits overhead.\n\nCold light comes through the dust in a flat band. The wet road keeps a grey sheen, and the rim of it finds the white interface clips at her temples. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-REIB03",
    title: "레이 아야나미 전투 03 · 근접 · LoRA 0.5",
    category: "레이 아야나미",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레이 아야나미",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ayanami rei, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, at eye level, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the painted floor, the frame head above carrying the lens height.\n\nAn anime illustration of Rei Ayanami, a quiet young woman with a narrow oval face, a blunt fringe over short pale blue hair cut at the jaw, red eyes with a flat calm lid, white interface headset clips at her temples, and pale porcelain cheeks. A small light frame with narrow shoulders. The white interface headset clips at her temples are her own signature pieces on every card. She is Rei Ayanami from Neon Genesis Evangelion. Her palette stays pale blue, white and black. 1.2::a narrow oval face, red eyes and a short pale blue cut with a blunt fringe stay exactly the same::\n\nThe white suit sealed at the sleeves with the gloves tight. She drives a straight punch into the practice frame.\n\nHer mouth curves with old patience while her chin holds its line and her eyes settle on the distance.\n\nA training hall where the steel frames stand in a row and the floor is painted with marks, a bent guard rail lying at the frame foot within reach of her hand. The upper frame keeps its air.\n\nHard light falls from the ceiling in a white wash. The frame steel keeps a cold shine, and the shine gathers at the white interface clips at her temples. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-REIB04",
    title: "레이 아야나미 전투 04 · 롱기너스 · LoRA 0.5",
    category: "레이 아야나미",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레이 아야나미",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ayanami rei, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, level with her collarbone, a 35mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the slope earth, the open ridge above carrying the lens height.\n\nAn anime illustration of Rei Ayanami, a quiet young woman with a narrow oval face, a blunt fringe over short pale blue hair cut at the jaw, red eyes with a flat calm lid, white interface headset clips at her temples, and pale porcelain cheeks. A small light frame with narrow shoulders. The white interface headset clips at her temples are her own signature pieces on every card. She is Rei Ayanami from Neon Genesis Evangelion. Her palette stays pale blue, white and black. 1.2::a narrow oval face, red eyes and a short pale blue cut with a blunt fringe stay exactly the same::\n\nA white suit with the shoulder plates fitted. She drives the long spear down into the ground.\n\nHer mouth stays level and shut, her chin falls level with her shoulders, and her eyes keep their own counsel.\n\nA hill above the ruined city where the towers lean and the dust hangs far below. A fallen pillar lying across the slope, by her rear foot. The depth behind her softens.\n\nA cold sky throws the only light on the hill. The bare stone keeps a grey curve of it. The light pools on the white clip against her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-REIB05",
    title: "레이 아야나미 전투 05 · 방벽 · LoRA 0.5",
    category: "레이 아야나미",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레이 아야나미",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ayanami rei, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from knee height, angled up, a 24mm lens, framing from the top of her hair to both shoes and a strip of the deck plate; the concrete rib above fixes the camera height.\n\nAn anime illustration of Rei Ayanami, a quiet young woman with a narrow oval face, a blunt fringe over short pale blue hair cut at the jaw, red eyes with a flat calm lid, white interface headset clips at her temples, and pale porcelain cheeks. A small light frame with narrow shoulders. The white interface headset clips at her temples are her own signature pieces on every card. She is Rei Ayanami from Neon Genesis Evangelion. Her palette stays pale blue, white and black. 1.2::a narrow oval face, red eyes and a short pale blue cut with a blunt fringe stay exactly the same::\n\nHer white suit with the pale blue panels dark at the seams. She sets both feet and the air ahead turns pale.\n\nHer mouth stays soft in the middle; her chin rests low at her neck; her eyes settle into the shade.\n\nAn underground bay where the concrete ribs run overhead and the lights flicker. A loose cable lying on the deck, just past her knee. The background lies flat.\n\nThe bay lights give a cold, uneven wash. The wet deck keeps a thin shine, and the brightest edge falls on the interface clip at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-REIB06",
    title: "레이 아야나미 전투 06 · 회피 · LoRA 0.5",
    category: "레이 아야나미",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레이 아야나미",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ayanami rei, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from just above her brow, tilted down, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the broken span, the hanging stay above carrying the lens height.\n\nAn anime illustration of Rei Ayanami, a quiet young woman with a narrow oval face, a blunt fringe over short pale blue hair cut at the jaw, red eyes with a flat calm lid, white interface headset clips at her temples, and pale porcelain cheeks. A small light frame with narrow shoulders. The white interface headset clips at her temples are her own signature pieces on every card. She is Rei Ayanami from Neon Genesis Evangelion. Her palette stays pale blue, white and black. 1.2::a narrow oval face, red eyes and a short pale blue cut with a blunt fringe stay exactly the same::\n\nThe white suit grey with dust at one side. She twists aside as the span comes down past her hip.\n\nHer mouth rises to a challenge; her chin stays drawn low; her eyes rest where the light lands.\n\nA broken bridge where the span has fallen and the cables hang loose. A snapped tension cable coiled at the break, past her near arm; the distance reads faint.\n\nGrey light comes through the gaps in a wide field, and the wet steel keeps a dull band. The glow settles on the clip edge at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-REIB07",
    title: "레이 아야나미 전투 07 · 피격 · LoRA 0.5",
    category: "레이 아야나미",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레이 아야나미",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ayanami rei, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from a step above her, angled down, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the broken paving, the debris at her boots carrying the lens height.\n\nAn anime illustration of Rei Ayanami, a quiet young woman with a narrow oval face, a blunt fringe over short pale blue hair cut at the jaw, red eyes with a flat calm lid, white interface headset clips at her temples, and pale porcelain cheeks. A small light frame with narrow shoulders. The white interface headset clips at her temples are her own signature pieces on every card. She is Rei Ayanami from Neon Genesis Evangelion. Her palette stays pale blue, white and black. 1.2::a narrow oval face, red eyes and a short pale blue cut with a blunt fringe stay exactly the same::\n\nHer white suit streaked with dust and split at one sleeve. The shock throws her against the frame and she slides down to one knee.\n\nHer mouth narrows into a line while her chin keeps a slight angle and her eyes warm by a degree.\n\nA street filled with smoke where the shop fronts stand broken and the road is split. A fallen sign lying in the debris, a pace to her left; clear air holds the upper frame.\n\nFires behind the smoke give a low orange light, and the wet rubble carries red points of it. The light catches the clip edge at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-REIB08",
    title: "레이 아야나미 전투 08 · 필살 · LoRA 0.5",
    category: "레이 아야나미",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "레이 아야나미",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, ayanami rei, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from knee height, angled up, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the deck plate, the chain end at her hip carrying the lens height.\n\nAn anime illustration of Rei Ayanami, a quiet young woman with a narrow oval face, a blunt fringe over short pale blue hair cut at the jaw, red eyes with a flat calm lid, white interface headset clips at her temples, and pale porcelain cheeks. A small light frame with narrow shoulders. The white interface headset clips at her temples are her own signature pieces on every card. She is Rei Ayanami from Neon Genesis Evangelion. Her palette stays pale blue, white and black. 1.2::a narrow oval face, red eyes and a short pale blue cut with a blunt fringe stay exactly the same::\n\nThe white suit with the seams burning pale blue. She brings both fists together and the field folds inward.\n\nHer mouth eases into a small curve and her chin tips toward the glow; her eyes hold the open air.\n\nThe centre of the hangar where the floor is clear and the frames stand back in shadow. A snapped chain lying on the deck, by her rear foot. The corners stay still.\n\nOne hard light falls straight down the centre. The deck keeps a bright ring of it. The light catches the white interface clips at her temples. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-ASUKAO01",
    title: "아스카 원작 01 · 교복 · LoRA 0.5",
    category: "아스카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, souryuu asuka langley, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from just above her brow, tilted down, a 50mm lens; the crown of her head sits at the top of the frame and the middle of her thigh at the bottom, with the clock face above giving the lens its height.\n\nAn anime illustration of Asuka Langley Soryu, a proud young woman with a pointed face and a pointed chin, a swept fringe over long orange-red hair with a side part, blue eyes with a sharp proud upper lid, and red interface headset clips at her temples. A compact light frame with straight shoulders. The red interface headset clips at her temples are her own signature pieces on every card. She is Asuka Langley Soryu from Neon Genesis Evangelion. Her palette stays orange red, red and white. 1.2::a pointed chin, sharp blue eyes and long orange-red hair with a side part stay exactly the same::\n\nHer grey school blouse with a red ribbon and a dark skirt. She stands at the desk with one hand on the chair back.\n\nHer mouth opens once and closes; her chin stays drawn low; her eyes turn aside and return.\n\nA classroom of pale desks with the chairs pushed in and the clock above the board. A stack of notebooks left at the desk corner, past her near arm; a wide margin sits overhead.\n\nMorning daylight comes across the desks in a long band, while the wiped board keeps a grey sheen. The highlight rests on the dark clip above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUKAO02",
    title: "아스카 원작 02 · 하복 교복 · LoRA 0.5",
    category: "아스카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, souryuu asuka langley, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from chest height, held level, a 35mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the corridor tiles at the bottom, with the door lintel above giving the lens its height.\n\nAn anime illustration of Asuka Langley Soryu, a proud young woman with a pointed face and a pointed chin, a swept fringe over long orange-red hair with a side part, blue eyes with a sharp proud upper lid, and red interface headset clips at her temples. A compact light frame with straight shoulders. The red interface headset clips at her temples are her own signature pieces on every card. She is Asuka Langley Soryu from Neon Genesis Evangelion. Her palette stays orange red, red and white. 1.2::a pointed chin, sharp blue eyes and long orange-red hair with a side part stay exactly the same::\n\nA white short sleeved blouse with the red ribbon at the collar. She walks the corridor with her bag over one shoulder.\n\nHer mouth eases into a small curve and her chin settles a little lower; her eyes keep a measured distance.\n\nA school corridor with the notice boards along the wall and the doors standing open. A folded poster left on the floor, behind her stance. The depth behind her softens.\n\nFlat daylight fills the corridor from the far end; the glass cases keep a pale line. The rim of it finds the dark clip above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUKAO03",
    title: "아스카 원작 03 · 교복 재킷 · LoRA 0.5",
    category: "아스카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, souryuu asuka langley, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, at eye level, a 24mm lens, framing from the crown of her head to both shoes and a strip of the roof concrete; the fence rail at her waist fixes the camera height.\n\nAn anime illustration of Asuka Langley Soryu, a proud young woman with a pointed face and a pointed chin, a swept fringe over long orange-red hair with a side part, blue eyes with a sharp proud upper lid, and red interface headset clips at her temples. A compact light frame with straight shoulders. The red interface headset clips at her temples are her own signature pieces on every card. She is Asuka Langley Soryu from Neon Genesis Evangelion. Her palette stays orange red, red and white. 1.2::a pointed chin, sharp blue eyes and long orange-red hair with a side part stay exactly the same::\n\nThe dark school jacket worn open over the white blouse. She stands at the fence with both hands on the rail.\n\nHer mouth turns down at the end while her chin rises with a breath and her eyes narrow at the outside corner.\n\nA rooftop of pale concrete with the fence along the edge and the city laid out below. A water tank standing at the far corner, between her and the light. The upper reach stays empty.\n\nClear daylight stands over the roof in a wide wash; the fence wire keeps a cold edge. The light catches the red interface clips at her temples. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUKAO04",
    title: "아스카 원작 04 · 교복 원피스 · LoRA 0.5",
    category: "아스카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, souryuu asuka langley, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, level with her collarbone, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the stair treads at the bottom, with the handrail at her waist giving the lens its height.\n\nAn anime illustration of Asuka Langley Soryu, a proud young woman with a pointed face and a pointed chin, a swept fringe over long orange-red hair with a side part, blue eyes with a sharp proud upper lid, and red interface headset clips at her temples. A compact light frame with straight shoulders. The red interface headset clips at her temples are her own signature pieces on every card. She is Asuka Langley Soryu from Neon Genesis Evangelion. Her palette stays orange red, red and white. 1.2::a pointed chin, sharp blue eyes and long orange-red hair with a side part stay exactly the same::\n\nA dark jumper dress over the white blouse with red trim. She leans on the rail with one foot on the step above.\n\nHer mouth settles into a quiet line, her chin tips back slightly, and her eyes stay open and still.\n\nA stairwell of pale concrete where the steps turn and the landing light comes in, a dropped book lying on the landing in the soft foreground. The far depth drops away.\n\nDaylight falls down the stairwell in a soft sheet, and the painted rail keeps a white line. The shine gathers at the red interface clips at her temples. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUKAO05",
    title: "아스카 원작 05 · 플러그슈트 · LoRA 0.5",
    category: "아스카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, souryuu asuka langley, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from shoulder height, tipped downward, a 50mm lens; the crown of her head sits at the top of the frame and a point just above her knees at the bottom, with the cable loop at her hip giving the lens its height.\n\nAn anime illustration of Asuka Langley Soryu, a proud young woman with a pointed face and a pointed chin, a swept fringe over long orange-red hair with a side part, blue eyes with a sharp proud upper lid, and red interface headset clips at her temples. A compact light frame with straight shoulders. The red interface headset clips at her temples are her own signature pieces on every card. She is Asuka Langley Soryu from Neon Genesis Evangelion. Her palette stays orange red, red and white. 1.2::a pointed chin, sharp blue eyes and long orange-red hair with a side part stay exactly the same::\n\nHer red interface suit with black seams and the ports at the collar. She stands on the gantry with her arms crossed.\n\nHer mouth opens on a held note while her chin stays gently back and her eyes turn aside and return.\n\nA vast hangar where the frames stand in shadow and the cables run overhead. A tool case left on the deck edge, behind her stance; a wide margin sits overhead.\n\nThe hangar lamps lay a cold white line on the deck; the steel keeps a pale sheen. The brightest edge falls on the dark clip above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUKAO06",
    title: "아스카 원작 06 · 플러그슈트 재킷 · LoRA 0.5",
    category: "아스카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, souryuu asuka langley, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from knee height, angled up, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the corridor deck, the pipe run at her hip carrying the lens height.\n\nAn anime illustration of Asuka Langley Soryu, a proud young woman with a pointed face and a pointed chin, a swept fringe over long orange-red hair with a side part, blue eyes with a sharp proud upper lid, and red interface headset clips at her temples. A compact light frame with straight shoulders. The red interface headset clips at her temples are her own signature pieces on every card. She is Asuka Langley Soryu from Neon Genesis Evangelion. Her palette stays orange red, red and white. 1.2::a pointed chin, sharp blue eyes and long orange-red hair with a side part stay exactly the same::\n\nThe red interface suit under a grey jacket at the shoulders. She walks the corridor with the jacket open.\n\nHer mouth presses thin and level and her chin holds a steady set; her eyes lower beneath the lashes.\n\nA service corridor where the pipework runs along the ceiling and the lamps glow at intervals. A canvas bag set at the wall side, beyond the frame corner. The corners stay still.\n\nThe lamps lay a warm band along the corridor; the pipe metal keeps a dull shine. The highlight rests on the red clip against her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUKAO07",
    title: "아스카 원작 07 · 정비복 · LoRA 0.5",
    category: "아스카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, souryuu asuka langley, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from hip height, looking up, a 50mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the tool rail above carrying the lens height.\n\nAn anime illustration of Asuka Langley Soryu, a proud young woman with a pointed face and a pointed chin, a swept fringe over long orange-red hair with a side part, blue eyes with a sharp proud upper lid, and red interface headset clips at her temples. A compact light frame with straight shoulders. The red interface headset clips at her temples are her own signature pieces on every card. She is Asuka Langley Soryu from Neon Genesis Evangelion. Her palette stays orange red, red and white. 1.2::a pointed chin, sharp blue eyes and long orange-red hair with a side part stay exactly the same::\n\nA grey coverall with the sleeves tied at her waist. She stands at the trolley with a wrench in one hand.\n\nHer mouth narrows into a line, chin turns from the view, eyes stay dark and level.\n\nA maintenance bay where the tools hang in rows and the floor is marked with painted lines. A rag left on the tool trolley, within reach of her hand. A still band sits overhead.\n\nOverhead lamps lay a flat white light on the floor; the tool steel keeps a thin gleam. The light catches the interface clip at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUKAO08",
    title: "아스카 원작 08 · 사복 셔츠 · LoRA 0.5",
    category: "아스카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, souryuu asuka langley, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, at eye level, a 35mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the table edge at her waist giving the lens its height.\n\nAn anime illustration of Asuka Langley Soryu, a proud young woman with a pointed face and a pointed chin, a swept fringe over long orange-red hair with a side part, blue eyes with a sharp proud upper lid, and red interface headset clips at her temples. A compact light frame with straight shoulders. The red interface headset clips at her temples are her own signature pieces on every card. She is Asuka Langley Soryu from Neon Genesis Evangelion. Her palette stays orange red, red and white. 1.2::a pointed chin, sharp blue eyes and long orange-red hair with a side part stay exactly the same::\n\nA white shirt with the sleeves rolled and a red ribbon at the throat. She stands by the table with her arms folded.\n\nHer mouth holds faint amusement and her chin stays proud and high; her eyes stay open and still.\n\nA small living room with a low table and a window onto the street. A folded newspaper left on the table, in the soft foreground. A broad margin opens upward.\n\nStreet light comes through the blind in bars; the table varnish keeps a small shine. The glow settles on the interface clip at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUKAO09",
    title: "아스카 원작 09 · 겨울 코트 · LoRA 0.5",
    category: "아스카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, souryuu asuka langley, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, level with her collarbone, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the packed snow, the crate top at her hip carrying the lens height.\n\nAn anime illustration of Asuka Langley Soryu, a proud young woman with a pointed face and a pointed chin, a swept fringe over long orange-red hair with a side part, blue eyes with a sharp proud upper lid, and red interface headset clips at her temples. A compact light frame with straight shoulders. The red interface headset clips at her temples are her own signature pieces on every card. She is Asuka Langley Soryu from Neon Genesis Evangelion. Her palette stays orange red, red and white. 1.2::a pointed chin, sharp blue eyes and long orange-red hair with a side part stay exactly the same::\n\nA long grey coat with a red scarf wound at her neck. She walks the street with one hand holding the scarf in place.\n\nHer mouth stays cut and still; her chin draws back a half inch; her eyes soften at the rim.\n\nA city street under snow where the lamps stand lit and the shutters are closed. A snow covered crate at the kerb, near her trailing hand; the air clears above her.\n\nLow winter light stretches along the street; the snow returns it in a wide soft field. The glow settles on the red clip against her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUKAO10",
    title: "아스카 원작 10 · 비옷 · LoRA 0.5",
    category: "아스카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, souryuu asuka langley, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from the floor, tilted upward, an 85mm lens, framing from the top of her hair to both shoes and a strip of the wet pavement; the awning edge above fixes the camera height.\n\nAn anime illustration of Asuka Langley Soryu, a proud young woman with a pointed face and a pointed chin, a swept fringe over long orange-red hair with a side part, blue eyes with a sharp proud upper lid, and red interface headset clips at her temples. A compact light frame with straight shoulders. The red interface headset clips at her temples are her own signature pieces on every card. She is Asuka Langley Soryu from Neon Genesis Evangelion. Her palette stays orange red, red and white. 1.2::a pointed chin, sharp blue eyes and long orange-red hair with a side part stay exactly the same::\n\nA red rain coat with the hood folded at her back. She stands under the awning with the coat dripping at her cuffs.\n\nHer mouth parts on a caught answer and her chin hangs just under centre; her eyes carry a quiet weight.\n\nA pavement where the rain runs in the gutters and the shop signs stand unlit. A dropped umbrella leaning at the wall, near her trailing hand. The depth behind her softens.\n\nRain greys the street to one soft tone; the standing water holds the sign shape. The highlight rests on the clip edge at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUKAO11",
    title: "아스카 원작 11 · 체육복 · LoRA 0.5",
    category: "아스카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, souryuu asuka langley, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from knee height, angled up, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the gym floor at the bottom, with the bar rail at her waist giving the lens its height.\n\nAn anime illustration of Asuka Langley Soryu, a proud young woman with a pointed face and a pointed chin, a swept fringe over long orange-red hair with a side part, blue eyes with a sharp proud upper lid, and red interface headset clips at her temples. A compact light frame with straight shoulders. The red interface headset clips at her temples are her own signature pieces on every card. She is Asuka Langley Soryu from Neon Genesis Evangelion. Her palette stays orange red, red and white. 1.2::a pointed chin, sharp blue eyes and long orange-red hair with a side part stay exactly the same::\n\nA white gym shirt with red trim and dark track trousers. She stands at the bars with one hand on the rail.\n\nHer mouth thins toward the edge; her chin lifts toward the light; her eyes stay cool and level.\n\nA gymnasium with the floor lines painted and the wall bars along one side, a folded mat leaning at the wall at her forward edge. A still band sits overhead.\n\nClear daylight comes down from the high window in one column; the polished floor keeps a pale band. The shine gathers at the interface clip at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUKAO12",
    title: "아스카 원작 12 · 여름 원피스 · LoRA 0.5",
    category: "아스카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, souryuu asuka langley, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, level with her collarbone, a 28mm lens, framing from the top of her hair to both shoes and a strip of the dry asphalt; the crate top at her hip fixes the camera height.\n\nAn anime illustration of Asuka Langley Soryu, a proud young woman with a pointed face and a pointed chin, a swept fringe over long orange-red hair with a side part, blue eyes with a sharp proud upper lid, and red interface headset clips at her temples. A compact light frame with straight shoulders. The red interface headset clips at her temples are her own signature pieces on every card. She is Asuka Langley Soryu from Neon Genesis Evangelion. Her palette stays orange red, red and white. 1.2::a pointed chin, sharp blue eyes and long orange-red hair with a side part stay exactly the same::\n\nA cream summer dress with a red belt at the waist. She waits at the corner with a small bag over one shoulder.\n\nHer mouth keeps its own counsel; her chin drops in a thought; her eyes settle into a stare.\n\nA sunlit street where the shop fronts stand open and the traffic passes at the corner. A crate of bottles stacked by the door, near her trailing hand. The far depth drops away.\n\nHard summer sun stands overhead and throws short shadows. The shop glass gives back a white glare. The glow settles on the dark clip above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUKAO13",
    title: "아스카 원작 13 · 카디건 차림 · LoRA 0.5",
    category: "아스카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, souryuu asuka langley, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, at eye level, an 85mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the table edge at her waist carrying the lens height.\n\nAn anime illustration of Asuka Langley Soryu, a proud young woman with a pointed face and a pointed chin, a swept fringe over long orange-red hair with a side part, blue eyes with a sharp proud upper lid, and red interface headset clips at her temples. A compact light frame with straight shoulders. The red interface headset clips at her temples are her own signature pieces on every card. She is Asuka Langley Soryu from Neon Genesis Evangelion. Her palette stays orange red, red and white. 1.2::a pointed chin, sharp blue eyes and long orange-red hair with a side part stay exactly the same::\n\nA grey cardigan over the white blouse with the ribbon. She stands at the trolley with a book held open.\n\nHer mouth curves with the lips closed; her chin turns half toward the frame; her eyes soften at the rim.\n\nA reading room with the shelves set in rows and the tables under low lamps. A stack of forms set on the trolley, past her near arm. The corners stay still.\n\nThe lamps over the tables throw warm pools. The shelf glass keeps a pale line, and the rim of it finds the red clip against her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUKAO14",
    title: "아스카 원작 14 · 겨울 망토 · LoRA 0.5",
    category: "아스카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, souryuu asuka langley, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from just above her brow, tilted down, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the packed snow, the shelter roof above carrying the lens height.\n\nAn anime illustration of Asuka Langley Soryu, a proud young woman with a pointed face and a pointed chin, a swept fringe over long orange-red hair with a side part, blue eyes with a sharp proud upper lid, and red interface headset clips at her temples. A compact light frame with straight shoulders. The red interface headset clips at her temples are her own signature pieces on every card. She is Asuka Langley Soryu from Neon Genesis Evangelion. Her palette stays orange red, red and white. 1.2::a pointed chin, sharp blue eyes and long orange-red hair with a side part stay exactly the same::\n\nA red wool cloak over the grey coat. She stands at the bench with the cloak drawn at her throat.\n\nHer mouth loosens after the breath and her chin keeps a slight angle; her eyes ease into calm.\n\nA square under snow where the shelters stand empty and the far street goes white, a snow covered bench at the square edge, a pace to her left. The frame keeps its margin.\n\nFlat winter light lies over the square; the snow keeps a pale blue tone. A bright line runs along the interface clip at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUKAO15",
    title: "아스카 원작 15 · 방수 재킷 · LoRA 0.5",
    category: "아스카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, souryuu asuka langley, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from shoulder height, tipped downward, a 50mm lens, framing from the crown of her head to both shoes and a strip of the broken road; the broken wall above fixes the camera height.\n\nAn anime illustration of Asuka Langley Soryu, a proud young woman with a pointed face and a pointed chin, a swept fringe over long orange-red hair with a side part, blue eyes with a sharp proud upper lid, and red interface headset clips at her temples. A compact light frame with straight shoulders. The red interface headset clips at her temples are her own signature pieces on every card. She is Asuka Langley Soryu from Neon Genesis Evangelion. Her palette stays orange red, red and white. 1.2::a pointed chin, sharp blue eyes and long orange-red hair with a side part stay exactly the same::\n\nA red field jacket with the collar turned up. She kneels by the wall and looks along the empty street.\n\nHer mouth settles into a quiet set, chin swings past the centre, eyes flick aside and back.\n\nA ruined street where the walls stand broken and the rubble spills across the road. A bent sign lying in the rubble, near her trailing hand; the frame keeps its margin.\n\nGrey light falls through the dust in long shafts, while the wet rubble carries a thin shine. The light pools on the red clip against her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUKAO16",
    title: "아스카 원작 16 · 교복 조끼 · LoRA 0.5",
    category: "아스카",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스카",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, souryuu asuka langley, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from shoulder height, tipped downward, a 24mm lens; the top of her hair sits at the top of the frame and mid-thigh, above the knee at the bottom, with the shelf row above giving the lens its height.\n\nAn anime illustration of Asuka Langley Soryu, a proud young woman with a pointed face and a pointed chin, a swept fringe over long orange-red hair with a side part, blue eyes with a sharp proud upper lid, and red interface headset clips at her temples. A compact light frame with straight shoulders. The red interface headset clips at her temples are her own signature pieces on every card. She is Asuka Langley Soryu from Neon Genesis Evangelion. Her palette stays orange red, red and white. 1.2::a pointed chin, sharp blue eyes and long orange-red hair with a side part stay exactly the same::\n\nThe dark school vest with the red ribbon knotted close. She stands at the trolley with one hand on the shelf.\n\nHer mouth melts into a short laugh, her chin keeps a slight angle, and her eyes stay fixed and sure.\n\nA library with the shelves running high and the tables set between them. A stack of bound reports at the shelf base, at the frame edge near her; the frame keeps its margin.\n\nDaylight comes down the aisle in a narrow band, while the shelf wood keeps a dull shine. The light catches the dark clip above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUKAB01",
    title: "아스카 전투 01 · 팔레트 라이플 · LoRA 0.5",
    category: "아스카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스카",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, souryuu asuka langley, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from knee height, angled up, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the walk deck at the bottom, with the walk deck at her boots giving the lens its height.\n\nAn anime illustration of Asuka Langley Soryu, a proud young woman with a pointed face and a pointed chin, a swept fringe over long orange-red hair with a side part, blue eyes with a sharp proud upper lid, and red interface headset clips at her temples. A compact light frame with straight shoulders. The red interface headset clips at her temples are her own signature pieces on every card. She is Asuka Langley Soryu from Neon Genesis Evangelion. Her palette stays orange red, red and white. 1.2::a pointed chin, sharp blue eyes and long orange-red hair with a side part stay exactly the same::\n\nA red interface suit braced at the collar with the rifle up. She sets the rifle against her shoulder and fires twice.\n\nHer mouth lifts toward a reply; her chin tucks toward her collarbone; her eyes drift down and back.\n\nA hangar walk where the frame feet stand in deep shade and the cables run high. A spent canister lying at the walk edge, at the frame edge near her. The far depth drops away.\n\nThe bay lamps lay a cold white line along the deck, and the steel keeps a pale reflection. The rim of it finds the red interface clips at her temples. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-ASUKAB02",
    title: "아스카 전투 02 · 근접 격투 · LoRA 0.5",
    category: "아스카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스카",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, souryuu asuka langley, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from knee height, angled up, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the torn road at the bottom, with the light housing at her hip giving the lens its height.\n\nAn anime illustration of Asuka Langley Soryu, a proud young woman with a pointed face and a pointed chin, a swept fringe over long orange-red hair with a side part, blue eyes with a sharp proud upper lid, and red interface headset clips at her temples. A compact light frame with straight shoulders. The red interface headset clips at her temples are her own signature pieces on every card. She is Asuka Langley Soryu from Neon Genesis Evangelion. Her palette stays orange red, red and white. 1.2::a pointed chin, sharp blue eyes and long orange-red hair with a side part stay exactly the same::\n\nThe red suit with the sleeves sealed and the gloves tight. She drives her heel into the fallen frame.\n\nHer mouth keeps a dry corner while her chin lifts a degree off her collar and her eyes carry a quiet weight.\n\nA street between the broken towers where the road is torn open and the dust drifts. A broken traffic light lying in the debris, behind her stance; the far depth drops away.\n\nCold light comes through the dust in a flat band; the wet road keeps a grey sheen. The light pools on the dark clip above her ear. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-ASUKAB03",
    title: "아스카 전투 03 · 진행 방어 · LoRA 0.5",
    category: "아스카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스카",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, souryuu asuka langley, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, level with her collarbone, a 35mm lens, framing from the crown of her head to both shoes and a strip of the deck plate; the concrete rib above fixes the camera height.\n\nAn anime illustration of Asuka Langley Soryu, a proud young woman with a pointed face and a pointed chin, a swept fringe over long orange-red hair with a side part, blue eyes with a sharp proud upper lid, and red interface headset clips at her temples. A compact light frame with straight shoulders. The red interface headset clips at her temples are her own signature pieces on every card. She is Asuka Langley Soryu from Neon Genesis Evangelion. Her palette stays orange red, red and white. 1.2::a pointed chin, sharp blue eyes and long orange-red hair with a side part stay exactly the same::\n\nThe red suit under a short jacket with black seams bright. She throws both forearms up and the air ahead turns pale.\n\nHer mouth keeps a cool curve, chin rises with a breath, eyes carry a quiet weight.\n\nAn underground bay where the concrete ribs run overhead and the lights flicker. A loose cable lying on the deck, behind her stance. The upper frame stays clear.\n\nThe bay lights give a cold uneven wash. The wet deck keeps a thin shine, and the glow settles on the red interface clips at her temples. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-ASUKAB04",
    title: "아스카 전투 04 · 돌격 · LoRA 0.5",
    category: "아스카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스카",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, souryuu asuka langley, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from hip height, looking up, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the slope earth, the pillar edge at her hip carrying the lens height.\n\nAn anime illustration of Asuka Langley Soryu, a proud young woman with a pointed face and a pointed chin, a swept fringe over long orange-red hair with a side part, blue eyes with a sharp proud upper lid, and red interface headset clips at her temples. A compact light frame with straight shoulders. The red interface headset clips at her temples are her own signature pieces on every card. She is Asuka Langley Soryu from Neon Genesis Evangelion. Her palette stays orange red, red and white. 1.2::a pointed chin, sharp blue eyes and long orange-red hair with a side part stay exactly the same::\n\nA red suit with the shoulder plates fitted. She runs the slope and drives her shoulder into the frame knee.\n\nHer mouth sets with quiet weight, chin lifts toward the light, eyes rest on the near edge.\n\nA hill above the ruined city where the towers lean and the dust hangs far below. A fallen pillar lying across the slope, past her near arm; the backdrop keeps quiet.\n\nA cold sky throws the only light on the hill; the bare stone keeps a grey curve of it. The shine gathers at the red headset at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-ASUKAB05",
    title: "아스카 전투 05 · 회피 · LoRA 0.5",
    category: "아스카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스카",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, souryuu asuka langley, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, from the floor, tilted upward, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the broken span, the hanging stay above carrying the lens height.\n\nAn anime illustration of Asuka Langley Soryu, a proud young woman with a pointed face and a pointed chin, a swept fringe over long orange-red hair with a side part, blue eyes with a sharp proud upper lid, and red interface headset clips at her temples. A compact light frame with straight shoulders. The red interface headset clips at her temples are her own signature pieces on every card. She is Asuka Langley Soryu from Neon Genesis Evangelion. Her palette stays orange red, red and white. 1.2::a pointed chin, sharp blue eyes and long orange-red hair with a side part stay exactly the same::\n\nThe red suit grey with dust at one side. She twists aside as the span comes down past her hip.\n\nHer mouth holds a private thought while her chin drops in a thought and her eyes stay grey and even.\n\nA broken bridge where the span has fallen and the cables hang loose. A snapped tension cable coiled at the break, past her near arm. A still band sits overhead.\n\nGrey light comes through the gaps in a wide field, while the wet steel keeps a dull band. The shine gathers at the red clip against her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-ASUKAB06",
    title: "아스카 전투 06 · 피격 · LoRA 0.5",
    category: "아스카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스카",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, souryuu asuka langley, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, level with her collarbone, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the broken paving, the debris at her boots carrying the lens height.\n\nAn anime illustration of Asuka Langley Soryu, a proud young woman with a pointed face and a pointed chin, a swept fringe over long orange-red hair with a side part, blue eyes with a sharp proud upper lid, and red interface headset clips at her temples. A compact light frame with straight shoulders. The red interface headset clips at her temples are her own signature pieces on every card. She is Asuka Langley Soryu from Neon Genesis Evangelion. Her palette stays orange red, red and white. 1.2::a pointed chin, sharp blue eyes and long orange-red hair with a side part stay exactly the same::\n\nHer red suit streaked with dust and split at one sleeve. The shock throws her against the frame and she slides down to one knee.\n\nHer mouth curves at a passing thought; her chin comes up on the inhale; her eyes rest past her shoulder.\n\nA street filled with smoke where the shop fronts stand broken and the road is split, a fallen sign lying in the debris in the soft foreground. Depth thins out behind her.\n\nFires behind the smoke give a low orange light, while the wet rubble carries red points of it. The rim of it finds the interface clip at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-ASUKAB07",
    title: "아스카 전투 07 · 연격 · LoRA 0.5",
    category: "아스카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스카",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, souryuu asuka langley, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from the floor, tilted upward, a 24mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the painted floor, the painted mark at her boots carrying the lens height.\n\nAn anime illustration of Asuka Langley Soryu, a proud young woman with a pointed face and a pointed chin, a swept fringe over long orange-red hair with a side part, blue eyes with a sharp proud upper lid, and red interface headset clips at her temples. A compact light frame with straight shoulders. The red interface headset clips at her temples are her own signature pieces on every card. She is Asuka Langley Soryu from Neon Genesis Evangelion. Her palette stays orange red, red and white. 1.2::a pointed chin, sharp blue eyes and long orange-red hair with a side part stay exactly the same::\n\nHer red suit sealed at the collar with the gloves drawn tight. She lands three quick blows on the frame post.\n\nHer mouth stays level and shut and her chin rises with a breath; her eyes narrow with interest.\n\nA training hall where the steel frames stand in a row and the floor is painted with marks. A bent guard rail lying at the frame foot, at the frame edge near her. The distance reads faint.\n\nHard light falls from the ceiling in a white wash. The frame steel keeps a cold shine. A bright line runs along the red clip against her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-ASUKAB08",
    title: "아스카 전투 08 · 필살 · LoRA 0.5",
    category: "아스카",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스카",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, souryuu asuka langley, neon genesis evangelion, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from a step above her, angled down, a 50mm lens, framing from the top of her hair to both shoes and a strip of the deck plate; the roof truss above fixes the camera height.\n\nAn anime illustration of Asuka Langley Soryu, a proud young woman with a pointed face and a pointed chin, a swept fringe over long orange-red hair with a side part, blue eyes with a sharp proud upper lid, and red interface headset clips at her temples. A compact light frame with straight shoulders. The red interface headset clips at her temples are her own signature pieces on every card. She is Asuka Langley Soryu from Neon Genesis Evangelion. Her palette stays orange red, red and white. 1.2::a pointed chin, sharp blue eyes and long orange-red hair with a side part stay exactly the same::\n\nThe red suit glowing at every seam. She plants both feet and throws the rifle aside for the last blow.\n\nHer mouth rises to a challenge and her chin sets with her jaw; her eyes hold the foreground.\n\nThe centre of the hangar where the floor is clear and the frames stand back in shadow, a snapped chain lying on the deck, a pace to her left. Clear air holds the upper frame.\n\nOne hard light falls straight down the centre; the deck keeps a bright ring of it. The light pools on the red headset at her temple. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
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
    id: "KA-V113-HUTAOO02",
    title: "호두 원작 02 · 왕생당 의상 · LoRA 0.5",
    category: "호두",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호두",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hu tao, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, level with her collarbone, a 28mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the side table edge at her hip giving the lens its height.\n\nAn anime illustration of Hu Tao, a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it. A small light frame. The dark hat with plum blossoms on her head is her own signature piece on every card. She is Hu Tao from Genshin Impact. Her palette stays dark brown, crimson and black. 1.2::a round face, red eyes with flower-shaped pupils and brown twintails stay exactly the same::\n\nHer black undertaker coat with long crimson tails and a gold plum clasp. She stands beside the line with one hand lifted to the beam.\n\nHer mouth opens once and closes; her chin lifts toward the light; her eyes rise to meet the view.\n\nA parlour of the funeral house with dark beams and rows of paper charms drying on a line. A brass seal left on the side table, behind her stance. The overhead band stays quiet.\n\nLamp glow from the corridor warms the drying paper, while the lacquered cabinet keeps a soft crimson sheen. The highlight rests on the blossom pin at her hat edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-HUTAOO03",
    title: "호두 원작 03 · 의뢰 접수 · LoRA 0.5",
    category: "호두",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호두",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hu tao, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from a step above her, angled down, a 35mm lens, framing from the crown of her head to the middle of her thigh; the red pillar top above fixes the camera height.\n\nAn anime illustration of Hu Tao, a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it. A small light frame. The dark hat with plum blossoms on her head is her own signature piece on every card. She is Hu Tao from Genshin Impact. Her palette stays dark brown, crimson and black. 1.2::a round face, red eyes with flower-shaped pupils and brown twintails stay exactly the same::\n\nThe black coat with the crimson trim showing at the cuffs. She reads the board with her arms folded and her weight on one hip.\n\nHer mouth melts into a short laugh; her chin holds its line; her eyes rest unblinking.\n\nA government corridor of red pillars and a long board of posted notices. A small ink pot set on the ledge, near her trailing hand; a broad margin opens upward.\n\nDaylight falls into the corridor from the open court, and the polished stone holds a pale band. The light catches the plum pins on her hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-HUTAOO04",
    title: "호두 원작 04 · 장의 예복 · LoRA 0.5",
    category: "호두",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호두",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hu tao, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from chest height, held level, an 85mm lens, framing from the crown of her head to both shoes and a strip of the hall stone; the offering table at her hip fixes the camera height.\n\nAn anime illustration of Hu Tao, a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it. A small light frame. The dark hat with plum blossoms on her head is her own signature piece on every card. She is Hu Tao from Genshin Impact. Her palette stays dark brown, crimson and black. 1.2::a round face, red eyes with flower-shaped pupils and brown twintails stay exactly the same::\n\nA black ceremonial robe with crimson piping at every seam. She bows over the table with both hands held flat.\n\nHer mouth curves at a passing thought while her chin stays proud and high and her eyes turn toward the sound.\n\nA hall set for a funeral with white banners hanging and a low table of offerings. A bowl of pale ash on the table, a pace to her left. The far field stays open.\n\nSoft lamp light settles over the offerings, and the white banners carry a faint warmth. The light catches the dark hat above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-HUTAOO05",
    title: "호두 원작 05 · 제사 망토 · LoRA 0.5",
    category: "호두",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호두",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hu tao, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from a step above her, angled down, an 85mm lens, framing from the crown of her head to both shoes and a strip of the hill grass; the altar rim at her hip fixes the camera height.\n\nAn anime illustration of Hu Tao, a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it. A small light frame. The dark hat with plum blossoms on her head is her own signature piece on every card. She is Hu Tao from Genshin Impact. Her palette stays dark brown, crimson and black. 1.2::a round face, red eyes with flower-shaped pupils and brown twintails stay exactly the same::\n\nA crimson stole over the black coat with a bone white border. She sets a folded paper on the altar with one hand steady.\n\nHer mouth eases toward a smile, chin sets forward and still, eyes settle low and even.\n\nA stone altar on a hill where the grass runs flat and the far peaks go pale. A small bronze censer left at the altar foot, past her near arm; the setting reads plain and soft.\n\nHigh daylight lies over the altar in a wide wash. The bronze keeps a dull gold, and a bright line runs along the plum pins on her hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-HUTAOO06",
    title: "호두 원작 06 · 작업 앞치마 · LoRA 0.5",
    category: "호두",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호두",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hu tao, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from a step above her, angled down, an 85mm lens; the crown of her head sits at the top of the frame and mid-thigh, above the knee at the bottom, with the tool rail above giving the lens its height.\n\nAn anime illustration of Hu Tao, a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it. A small light frame. The dark hat with plum blossoms on her head is her own signature piece on every card. She is Hu Tao from Genshin Impact. Her palette stays dark brown, crimson and black. 1.2::a round face, red eyes with flower-shaped pupils and brown twintails stay exactly the same::\n\nA plain charcoal apron over a black work robe. She smooths a cloth along the coffin lid with both hands.\n\nHer mouth warms by small degrees and her chin stays gently back; her eyes settle into the shade.\n\nA workroom where the coffins stand on trestles and the tools hang in a row, a jar of dark varnish on the bench behind her stance. Depth thins out behind her.\n\nA lamp over the bench throws a warm cone, while the varnish jar holds a small bright point. The light catches the dark hat with plum blossoms. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-HUTAOO07",
    title: "호두 원작 07 · 겨울 코트 · LoRA 0.5",
    category: "호두",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호두",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hu tao, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from the floor, tilted upward, a 50mm lens, framing from the top of her hair to both shoes and a strip of the packed snow; the eave above fixes the camera height.\n\nAn anime illustration of Hu Tao, a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it. A small light frame. The dark hat with plum blossoms on her head is her own signature piece on every card. She is Hu Tao from Genshin Impact. Her palette stays dark brown, crimson and black. 1.2::a round face, red eyes with flower-shaped pupils and brown twintails stay exactly the same::\n\nA long black winter coat with a crimson scarf at her neck. She walks the street with one hand holding the scarf in place.\n\nHer mouth stays wide and easy, chin tips toward the glow, eyes hold the far corner.\n\nA stone street under snow where the shop fronts stand shuttered and the lanterns hang cold. A crate of oranges set by a door, at the frame edge near her. The upper frame stays clear.\n\nLow winter light stretches along the street; the snow returns it in a wide soft field. The highlight rests on the dark hat with plum blossoms. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-HUTAOO08",
    title: "호두 원작 08 · 여름 차림 · LoRA 0.5",
    category: "호두",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호두",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hu tao, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from the floor, tilted upward, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the stone quay at the bottom, with the stone quay at her shoes giving the lens its height.\n\nAn anime illustration of Hu Tao, a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it. A small light frame. The dark hat with plum blossoms on her head is her own signature piece on every card. She is Hu Tao from Genshin Impact. Her palette stays dark brown, crimson and black. 1.2::a round face, red eyes with flower-shaped pupils and brown twintails stay exactly the same::\n\nA light crimson tunic with wide sleeves and dark trousers. She waits at the quay with one hand shading her eyes.\n\nHer mouth draws back a fraction, chin eases down a touch, eyes fix on the far line.\n\nA harbour quay where the junks lie in a row and the ropes run along the moorings. A coiled hawser left on the dock, in the soft foreground; clear air holds the upper frame.\n\nHard summer sun stands overhead and throws short shadows, while the water keeps a bright white glare. The glow settles on the gold plum clasp at her hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-HUTAOO09",
    title: "호두 원작 09 · 비옷 · LoRA 0.5",
    category: "호두",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호두",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hu tao, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from just above her brow, tilted down, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the wet slabs at the bottom, with the crate edge at her hip giving the lens its height.\n\nAn anime illustration of Hu Tao, a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it. A small light frame. The dark hat with plum blossoms on her head is her own signature piece on every card. She is Hu Tao from Genshin Impact. Her palette stays dark brown, crimson and black. 1.2::a round face, red eyes with flower-shaped pupils and brown twintails stay exactly the same::\n\nA black oiled rain cloak with the hood folded at her back. She stands under the eave with the cloak dripping at her cuffs.\n\nHer mouth lifts at the far corner and her chin stays proud and high; her eyes keep their own counsel.\n\nA narrow lane where the rain runs off the tiles and the gutters carry it away. A cracked jar set against the step, at her forward edge; the frame keeps its margin.\n\nRain greys the lane to one soft tone, and the standing water holds the eave line. A bright line runs along the gold plum clasp at her hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-HUTAOO10",
    title: "호두 원작 10 · 해등절 예복 · LoRA 0.5",
    category: "호두",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호두",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hu tao, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA short stride away, from knee height, angled up, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the cobbles at the bottom, with the lantern string above giving the lens its height.\n\nAn anime illustration of Hu Tao, a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it. A small light frame. The dark hat with plum blossoms on her head is her own signature piece on every card. She is Hu Tao from Genshin Impact. Her palette stays dark brown, crimson and black. 1.2::a round face, red eyes with flower-shaped pupils and brown twintails stay exactly the same::\n\nA crimson festival robe with gold plum embroidery at the hem. She turns at a stall with a paper fan held up.\n\nHer mouth stays gravely still while her chin stays square to the view and her eyes hold a dry amusement.\n\nA festival street where the paper lanterns hang in long strings and the stalls glow, a paper fish lantern set on a stall rail in the soft foreground. The backdrop keeps quiet.\n\nLantern light warms the street from above, while the stall boards keep a warm tone. A bright line runs along the dark hat with plum blossoms. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-HUTAOO11",
    title: "호두 원작 11 · 서재 차림 · LoRA 0.5",
    category: "호두",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호두",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hu tao, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from knee height, angled up, a 35mm lens, framing from the crown of her head to the middle of her thigh; the shelf top above fixes the camera height.\n\nAn anime illustration of Hu Tao, a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it. A small light frame. The dark hat with plum blossoms on her head is her own signature piece on every card. She is Hu Tao from Genshin Impact. Her palette stays dark brown, crimson and black. 1.2::a round face, red eyes with flower-shaped pupils and brown twintails stay exactly the same::\n\nA dove grey scholar robe with a crimson sash at her waist. She sits at the desk with a scroll unrolled under one hand.\n\nHer mouth thins toward the edge, chin hangs just under centre, eyes hold the lens calm.\n\nA study where the scrolls fill the shelves and a desk sits under a tall lamp. A brush rest left on the desk, a pace to her left; a broad margin opens upward.\n\nA lamp over the desk throws a narrow gold cone; the scroll cases keep a dull shine. The highlight rests on the plum pins on her hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-HUTAOO12",
    title: "호두 원작 12 · 산길 여행복 · LoRA 0.5",
    category: "호두",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호두",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hu tao, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from chest height, held level, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the path stone, the rock shelf at her hip carrying the lens height.\n\nAn anime illustration of Hu Tao, a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it. A small light frame. The dark hat with plum blossoms on her head is her own signature piece on every card. She is Hu Tao from Genshin Impact. Her palette stays dark brown, crimson and black. 1.2::a round face, red eyes with flower-shaped pupils and brown twintails stay exactly the same::\n\nA black travelling coat with a rope belt and a small satchel. She pauses on the path with one hand flat on the rock.\n\nHer mouth turns down at the end while her chin keeps a slight angle and her eyes stay cool and level.\n\nA mountain path where the rock rises close on one side and the valley opens on the other, a loose stone resting against the slope just past her knee. The backdrop falls off plain.\n\nHigh daylight crosses the ridge in a clear band, while the wet rock carries a grey shine. The shine gathers at the dark hat with plum blossoms. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-HUTAOO13",
    title: "호두 원작 13 · 여관 차림 · LoRA 0.5",
    category: "호두",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호두",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hu tao, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA few paces away, from just above her brow, tilted down, a 35mm lens; the frame opens on the top of her hair and closes at a point just above her knees, the ceiling beam above carrying the lens height.\n\nAn anime illustration of Hu Tao, a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it. A small light frame. The dark hat with plum blossoms on her head is her own signature piece on every card. She is Hu Tao from Genshin Impact. Her palette stays dark brown, crimson and black. 1.2::a round face, red eyes with flower-shaped pupils and brown twintails stay exactly the same::\n\nA charcoal cotton house robe with crimson ties at the waist. She folds a thin quilt across the bed foot.\n\nHer mouth stays cut and still; her chin holds its line; her eyes move away and return.\n\nA small inn room with a low bed and a wash stand against the plaster, a folded towel laid over the stand rail past her near arm. A still band sits overhead.\n\nOne lantern on the sill warms the room. The wash basin keeps a pale ring of it, and the rim of it finds the plum pins on her hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-HUTAOO14",
    title: "호두 원작 14 · 행렬 예복 · LoRA 0.5",
    category: "호두",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호두",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hu tao, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from shoulder height, tipped downward, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the road stone at the bottom, with the cart edge at her hip giving the lens its height.\n\nAn anime illustration of Hu Tao, a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it. A small light frame. The dark hat with plum blossoms on her head is her own signature piece on every card. She is Hu Tao from Genshin Impact. Her palette stays dark brown, crimson and black. 1.2::a round face, red eyes with flower-shaped pupils and brown twintails stay exactly the same::\n\nA layered crimson coat with black wide sleeves and gold thread. She stands at the cart with one hand on the pole.\n\nHer mouth turns with long patience while her chin angles off the vertical and her eyes slide toward the glow.\n\nA stone road where the procession banners stand ready and the incense smoke drifts, a folded cloth draped over a bale just past her knee. Clear air holds the upper frame.\n\nFlat daylight lies over the road in a pale band. The silk keeps a soft colour. The shine gathers at the gold plum clasp at her hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-HUTAOO15",
    title: "호두 원작 15 · 비단 예복 · LoRA 0.5",
    category: "호두",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호두",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hu tao, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, at eye level, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the dark floor at the bottom, with the table edge at her waist giving the lens its height.\n\nAn anime illustration of Hu Tao, a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it. A small light frame. The dark hat with plum blossoms on her head is her own signature piece on every card. She is Hu Tao from Genshin Impact. Her palette stays dark brown, crimson and black. 1.2::a round face, red eyes with flower-shaped pupils and brown twintails stay exactly the same::\n\nA black silk coat with crimson piped edges and a gold hip chain. She kneels at the table with a cup lifted in both hands.\n\nHer mouth presses thin and level; her chin angles off the vertical; her eyes stay fixed and sure.\n\nA reception hall with the screens painted and a low table set for tea. A folded napkin left on the table edge, in the soft foreground; the backdrop holds its distance.\n\nLamp light pools low along the screens; the lacquer table keeps a warm band. The brightest edge falls on the plum pins on her hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-HUTAOO16",
    title: "호두 원작 16 · 두꺼운 망토 · LoRA 0.5",
    category: "호두",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호두",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hu tao, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, at eye level, an 85mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the packed snow at the bottom, with the milestone top at her hip giving the lens its height.\n\nAn anime illustration of Hu Tao, a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it. A small light frame. The dark hat with plum blossoms on her head is her own signature piece on every card. She is Hu Tao from Genshin Impact. Her palette stays dark brown, crimson and black. 1.2::a round face, red eyes with flower-shaped pupils and brown twintails stay exactly the same::\n\nA crimson wool cloak over the black undertaker coat. She stands at the milestone with the cloak drawn at her throat.\n\nHer mouth settles into a grave set; her chin sets with her jaw; her eyes follow the glow down.\n\nA mountain road under snow where the pines stand loaded and the path narrows. A snow covered stone at the bend, behind her stance; the air clears above her.\n\nFlat winter light lies across the snow; the snow keeps a pale blue tone. The glow settles on the plum pins on her hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-HUTAOO17",
    title: "호두 원작 17 · 응대 차림 · LoRA 0.5",
    category: "호두",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호두",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hu tao, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from the floor, tilted upward, an 85mm lens, framing from the top of her hair to a point just above her knees; the wall scroll above fixes the camera height.\n\nAn anime illustration of Hu Tao, a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it. A small light frame. The dark hat with plum blossoms on her head is her own signature piece on every card. She is Hu Tao from Genshin Impact. Her palette stays dark brown, crimson and black. 1.2::a round face, red eyes with flower-shaped pupils and brown twintails stay exactly the same::\n\nThe black undertaker coat with the collar turned high and black gloves. She sits on the cushion with both hands folded on the desk.\n\nHer mouth curves with the lips closed, chin lifts a degree off her collar, eyes stay cool and level.\n\nA small reception room with a low desk and a cushion set before it. An ink stone set at the desk corner, a pace to her left. The upper reach stays empty.\n\nAfternoon light comes in across the desk; the ink stone keeps a small sheen. The shine gathers at the blossom pin at her hat edge. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-HUTAOB01",
    title: "호두 전투 01 · 장대 창 · LoRA 0.5",
    category: "호두",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호두",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hu tao, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from just above her brow, tilted down, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the stone flags at the bottom, with the flags at her boots giving the lens its height.\n\nAn anime illustration of Hu Tao, a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it. A small light frame. The dark hat with plum blossoms on her head is her own signature piece on every card. She is Hu Tao from Genshin Impact. Her palette stays dark brown, crimson and black. 1.2::a round face, red eyes with flower-shaped pupils and brown twintails stay exactly the same::\n\nHer black battle coat cut short at the hip with the sleeves bound back. She drives the polearm forward and the blade blooms with crimson fire.\n\nHer mouth stays closed and even; her chin draws back a half inch; her eyes drift down and back.\n\nA courtyard of the funeral house where the stone flags are swept and the gate stands open. A broken practice pole lying by the wall, within reach of her hand; the overhead band stays quiet.\n\nLate daylight comes into the yard in a long band, and the swept flags keep a pale face. The rim of it finds the brim of her dark hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-HUTAOB02",
    title: "호두 전투 02 · 유령 불꽃 · LoRA 0.5",
    category: "호두",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호두",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hu tao, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, level with her collarbone, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the wet cobbles, the eave shadow above carrying the lens height.\n\nAn anime illustration of Hu Tao, a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it. A small light frame. The dark hat with plum blossoms on her head is her own signature piece on every card. She is Hu Tao from Genshin Impact. Her palette stays dark brown, crimson and black. 1.2::a round face, red eyes with flower-shaped pupils and brown twintails stay exactly the same::\n\nA crimson battle robe with the tails pinned back. She lifts one hand and a pale flame curls above her palm.\n\nHer mouth settles into a quiet set while her chin settles into a square and her eyes hold the open air.\n\nA night lane where the lanterns burn low and the shutters stand closed, a dropped paper charm in the dust within reach of her hand. The background lies flat.\n\nOne lamp lights the lane and the rest goes blue. The shutters keep a dull shine. The glow settles on the dark hat with plum blossoms. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-HUTAOB03",
    title: "호두 전투 03 · 피안화 · LoRA 0.5",
    category: "호두",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호두",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hu tao, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from hip height, looking up, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the path earth, the far wall top above carrying the lens height.\n\nAn anime illustration of Hu Tao, a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it. A small light frame. The dark hat with plum blossoms on her head is her own signature piece on every card. She is Hu Tao from Genshin Impact. Her palette stays dark brown, crimson and black. 1.2::a round face, red eyes with flower-shaped pupils and brown twintails stay exactly the same::\n\nA black fighting robe with crimson cords at her wrists. She sets her feet and the heads turn toward her.\n\nHer mouth keeps a dry corner and her chin tips back slightly; her eyes hold a steady line.\n\nA garden of crimson lilies where the path runs between the beds and the far wall is low. A snapped stem lying in the soil, behind her stance; the depth behind her softens.\n\nDusk light lies over the beds in one long band, and the petals hold a deep colour. The light pools on the dark hat above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-HUTAOB04",
    title: "호두 전투 04 · 혼령 · LoRA 0.5",
    category: "호두",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호두",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hu tao, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from a step above her, angled down, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the floor tiles, the high shelf above carrying the lens height.\n\nAn anime illustration of Hu Tao, a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it. A small light frame. The dark hat with plum blossoms on her head is her own signature piece on every card. She is Hu Tao from Genshin Impact. Her palette stays dark brown, crimson and black. 1.2::a round face, red eyes with flower-shaped pupils and brown twintails stay exactly the same::\n\nThe undertaker coat with the sleeves rolled to the elbow. She raises both arms and pale shapes gather at her shoulders.\n\nHer mouth eases into a small curve, chin turns toward her shoulder, eyes stay open and still.\n\nA hall of records where the shelves run high and the floor is bare, a fallen scroll case on the floor past her near arm. The frame holds its air.\n\nA cold light comes down from the roof gap. The tile floor keeps a pale sheen. The light catches the brim of her dark hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-HUTAOB05",
    title: "호두 전투 05 · 왕생의 비밀 · LoRA 0.5",
    category: "호두",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호두",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hu tao, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from hip height, looking up, a 24mm lens, framing from the top of her hair to both shoes and a strip of the step stone; the gate beam above fixes the camera height.\n\nAn anime illustration of Hu Tao, a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it. A small light frame. The dark hat with plum blossoms on her head is her own signature piece on every card. She is Hu Tao from Genshin Impact. Her palette stays dark brown, crimson and black. 1.2::a round face, red eyes with flower-shaped pupils and brown twintails stay exactly the same::\n\nA crimson sashed black coat with a gold clasp at the collar. She sweeps the polearm in a wide arc and the air burns white.\n\nHer mouth draws in on a breath and her chin settles into a square; her eyes turn toward the sound.\n\nA hilltop shrine where the stone steps climb and the gate stands alone. A snapped bell rope beside the gate, past her near arm; the top of the picture stays bare.\n\nLow light comes across the hill in a wide field, while the wet stone carries a faint glow. The shine gathers at the dark hat above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-HUTAOB06",
    title: "호두 전투 06 · 불꽃 참격 · LoRA 0.5",
    category: "호두",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호두",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hu tao, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from just above her brow, tilted down, a 24mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the worn planks at the bottom, with the dark water above giving the lens its height.\n\nAn anime illustration of Hu Tao, a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it. A small light frame. The dark hat with plum blossoms on her head is her own signature piece on every card. She is Hu Tao from Genshin Impact. Her palette stays dark brown, crimson and black. 1.2::a round face, red eyes with flower-shaped pupils and brown twintails stay exactly the same::\n\nA black coat with crimson flame stitching at the cuffs. She steps in and cuts upward, leaving a line of flame.\n\nHer mouth loosens after the breath, her chin turns half toward the frame, and her eyes keep a private focus.\n\nA riverside pier where the planks run out over the water and the moorings stand empty. A coiled rope left on the planks, near her trailing hand; the upper reach stays empty.\n\nThe river holds the last light in one sheet, and the water answers in a pale band. The brightest edge falls on the brim of her dark hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-HUTAOB07",
    title: "호두 전투 07 · 피격 · LoRA 0.5",
    category: "호두",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호두",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hu tao, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nHalf a room away, from just above her brow, tilted down, an 85mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the broken stone, the rubble at her boots carrying the lens height.\n\nAn anime illustration of Hu Tao, a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it. A small light frame. The dark hat with plum blossoms on her head is her own signature piece on every card. She is Hu Tao from Genshin Impact. Her palette stays dark brown, crimson and black. 1.2::a round face, red eyes with flower-shaped pupils and brown twintails stay exactly the same::\n\nHer coat torn at one shoulder and grey with ash. A blast throws her back and she catches herself on one knee.\n\nHer mouth sets with quiet weight and her chin turns toward her shoulder; her eyes soften at the rim.\n\nA collapsed shrine where the roof has fallen and the dust hangs in the air. A split beam lying across the steps, a pace to her left; a still band sits overhead.\n\nDust dims the daylight to a flat grey; the broken stone carries a dull band. The light pools on the brim of her dark hat. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-HUTAOB08",
    title: "호두 전투 08 · 필살 · LoRA 0.5",
    category: "호두",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "호두",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, hu tao, genshin impact, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, level with her collarbone, a 35mm lens, framing from the crown of her head to both shoes and a strip of the marker stone; the marker base at her boots fixes the camera height.\n\nAn anime illustration of Hu Tao, a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it. A small light frame. The dark hat with plum blossoms on her head is her own signature piece on every card. She is Hu Tao from Genshin Impact. Her palette stays dark brown, crimson and black. 1.2::a round face, red eyes with flower-shaped pupils and brown twintails stay exactly the same::\n\nA black ceremonial coat with the gold clasp bright. She plants the polearm and a ring of ghost fire opens around her feet.\n\nHer mouth tips up at one side and her chin holds a steady set; her eyes rest where the light lands.\n\nThe top of the hill shrine at dusk where the whole valley lies below. A stone marker standing at the stair head, at her forward edge. Depth thins out behind her.\n\nThe last light leaves the valley in a pale wash; the stone marker keeps a white face. The brightest edge falls on the dark hat above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  },
  {
    title: "소드 아트 온라인",
    anime: [
  {
    id: "KA-V113-ASUNAO01",
    title: "아스나 (SAO) 원작 01 · 혈기사단 제복 · LoRA 0.5",
    category: "아스나 (SAO)",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (SAO)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (sao), sword art online, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from the floor, tilted upward, a 50mm lens, framing from the top of her hair to a point just above her knees; the window arch above fixes the camera height.\n\nAn anime illustration of Asuna, a graceful young woman with a soft oval face, a centre-parted fringe over long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist. A slim frame with a narrow waist. The thin braid over her shoulder and the belted white and crimson knight coat are her own signature pieces on every card. She is Asuna from Sword Art Online. Her palette stays chestnut brown, white and crimson. 1.2::a soft oval face, hazel eyes and long chestnut hair with one thin braid stay exactly the same::\n\nHer white and crimson knight coat belted at the waist with a silver breastplate. She stands in the corridor with one hand resting on the hilt.\n\nHer mouth rises to a challenge and her chin keeps its own height; her eyes rest where the light lands.\n\nA stone corridor of the knights headquarters with tall windows and a long red runner, a folded dispatch left on a stone bench at the frame edge near her. The corners stay still.\n\nCool daylight comes through the tall glass in a soft sheet. The polished stone keeps a pale band. The light catches the crimson belt at her waist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUNAO02",
    title: "아스나 (SAO) 원작 02 · 제복 재킷 차림 · LoRA 0.5",
    category: "아스나 (SAO)",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (SAO)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (sao), sword art online, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from chest height, held level, a 28mm lens; the crown of her head sits at the top of the frame and a point just above her knees at the bottom, with the banner rail above giving the lens its height.\n\nAn anime illustration of Asuna, a graceful young woman with a soft oval face, a centre-parted fringe over long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist. A slim frame with a narrow waist. The thin braid over her shoulder and the belted white and crimson knight coat are her own signature pieces on every card. She is Asuna from Sword Art Online. Her palette stays chestnut brown, white and crimson. 1.2::a soft oval face, hazel eyes and long chestnut hair with one thin braid stay exactly the same::\n\nThe crimson tunic under the white coat with the belt drawn tight. She leans over the map with a marker held between two fingers.\n\nHer mouth opens on half a breath, her chin drops in a thought, and her eyes hold the open air.\n\nA command room with a wide map laid on the table and the banners hanging still. A brass compass left at the corner, near her trailing hand. The top edge stays calm.\n\nGrey daylight comes in flat across the room, while the tabletop keeps a thin sheen. A bright line runs along the crimson belt at her waist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUNAO03",
    title: "아스나 (SAO) 원작 03 · 여행 망토 · LoRA 0.5",
    category: "아스나 (SAO)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (SAO)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (sao), sword art online, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, a 35mm lens, framing from the top of her hair to both shoes and a strip of the meadow grass; the grass at her shoes fixes the camera height.\n\nAn anime illustration of Asuna, a graceful young woman with a soft oval face, a centre-parted fringe over long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist. A slim frame with a narrow waist. The thin braid over her shoulder and the belted white and crimson knight coat are her own signature pieces on every card. She is Asuna from Sword Art Online. Her palette stays chestnut brown, white and crimson. 1.2::a soft oval face, hazel eyes and long chestnut hair with one thin braid stay exactly the same::\n\nA white travelling cloak over the crimson tunic. She pauses at the bend with the cloak gathered at one shoulder.\n\nHer mouth stays closed and even while her chin turns toward her shoulder and her eyes rest where the light lands.\n\nAn open meadow road where the grass runs high and the far towers stand pale, a milestone standing where the road forks just past her knee. The top band stays open.\n\nClear daylight stands over the meadow in a wide wash, while the grass holds a warm pale tone. The brightest edge falls on the braid laying across her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUNAO04",
    title: "아스나 (SAO) 원작 04 · 요리 앞치마 · LoRA 0.5",
    category: "아스나 (SAO)",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (SAO)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (sao), sword art online, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from shoulder height, tipped downward, a 35mm lens, framing from the crown of her head to the middle of her thigh; the bench edge at her waist fixes the camera height.\n\nAn anime illustration of Asuna, a graceful young woman with a soft oval face, a centre-parted fringe over long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist. A slim frame with a narrow waist. The thin braid over her shoulder and the belted white and crimson knight coat are her own signature pieces on every card. She is Asuna from Sword Art Online. Her palette stays chestnut brown, white and crimson. 1.2::a soft oval face, hazel eyes and long chestnut hair with one thin braid stay exactly the same::\n\nA bone white apron over the crimson dress with the sleeves rolled. She sets a covered dish on the bench with both hands steady.\n\nHer mouth lifts at the far corner; her chin comes up on the inhale; her eyes stay level and clear.\n\nA guild kitchen with copper pans on hooks and a long bench under the window. A folded cloth laid by the board, at her forward edge; the air clears above her.\n\nAfternoon light falls across the bench in one band; the copper pans hold small bright points. The light catches the braid end at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUNAO05",
    title: "아스나 (SAO) 원작 05 · 마을 원피스 · LoRA 0.5",
    category: "아스나 (SAO)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (SAO)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (sao), sword art online, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from a step above her, angled down, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the cobbles, the well rim at her waist carrying the lens height.\n\nAn anime illustration of Asuna, a graceful young woman with a soft oval face, a centre-parted fringe over long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist. A slim frame with a narrow waist. The thin braid over her shoulder and the belted white and crimson knight coat are her own signature pieces on every card. She is Asuna from Sword Art Online. Her palette stays chestnut brown, white and crimson. 1.2::a soft oval face, hazel eyes and long chestnut hair with one thin braid stay exactly the same::\n\nA simple cream dress with a crimson sash and a short cape. She crosses the square with a basket on one arm.\n\nHer mouth holds a stubborn set and her chin stays proud and high; her eyes settle into the shade.\n\nA village square with a well at the centre and the houses standing close. A wooden bucket set by the well rim, past her near arm. A broad margin opens upward.\n\nMorning daylight comes down the square in a long wash. The well stone keeps a pale band, and the rim of it finds the coat edge at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUNAO06",
    title: "아스나 (SAO) 원작 06 · 겨울 코트 · LoRA 0.5",
    category: "아스나 (SAO)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (SAO)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (sao), sword art online, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, a 24mm lens, framing from the crown of her head to both shoes and a strip of the packed snow; the packed snow at her shoes fixes the camera height.\n\nAn anime illustration of Asuna, a graceful young woman with a soft oval face, a centre-parted fringe over long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist. A slim frame with a narrow waist. The thin braid over her shoulder and the belted white and crimson knight coat are her own signature pieces on every card. She is Asuna from Sword Art Online. Her palette stays chestnut brown, white and crimson. 1.2::a soft oval face, hazel eyes and long chestnut hair with one thin braid stay exactly the same::\n\nA long white winter coat with a crimson scarf at her throat. She walks the wall with one hand holding the scarf in place.\n\nHer mouth eases into a small curve and her chin stays drawn low; her eyes hold the far corner.\n\nA wall walk under snow where the crenellations stand and the far hills go white. A snow covered crate set at the wall foot, just past her knee. The corners stay still.\n\nLow winter light stretches along the wall, and the snow returns it in a wide soft field. The highlight rests on the white coat at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUNAO07",
    title: "아스나 (SAO) 원작 07 · 비옷 · LoRA 0.5",
    category: "아스나 (SAO)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (SAO)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (sao), sword art online, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from the floor, tilted upward, a 24mm lens, framing from the crown of her head to both shoes and a strip of the wet boards; the wet boards at her shoes fixes the camera height.\n\nAn anime illustration of Asuna, a graceful young woman with a soft oval face, a centre-parted fringe over long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist. A slim frame with a narrow waist. The thin braid over her shoulder and the belted white and crimson knight coat are her own signature pieces on every card. She is Asuna from Sword Art Online. Her palette stays chestnut brown, white and crimson. 1.2::a soft oval face, hazel eyes and long chestnut hair with one thin braid stay exactly the same::\n\nA pale grey rain cloak with the hood folded at her back. She stands at the quay edge with the cloak dripping at her cuffs.\n\nHer mouth draws back a fraction and her chin lifts toward the light; her eyes narrow with interest.\n\nA harbour where the rain runs off the roofs and the water slaps at the pilings, a coiled line left by the post in the soft foreground. The distance stays pale.\n\nRain greys the whole harbour to one tone, while the standing water holds the roof shape. The light pools on the braid laying across her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUNAO08",
    title: "아스나 (SAO) 원작 08 · 훈련복 · LoRA 0.5",
    category: "아스나 (SAO)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (SAO)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (sao), sword art online, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, at eye level, an 85mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the packed sand, the yard wall above carrying the lens height.\n\nAn anime illustration of Asuna, a graceful young woman with a soft oval face, a centre-parted fringe over long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist. A slim frame with a narrow waist. The thin braid over her shoulder and the belted white and crimson knight coat are her own signature pieces on every card. She is Asuna from Sword Art Online. Her palette stays chestnut brown, white and crimson. 1.2::a soft oval face, hazel eyes and long chestnut hair with one thin braid stay exactly the same::\n\nA white training shirt with crimson trim and dark trousers. She sets her feet and lifts the practice blade level.\n\nHer mouth tightens near the middle, chin eases down a touch, eyes hold a long watch.\n\nA training yard of packed sand where the posts stand in a ring and the racks hold practice blades, a coiled belt lying in the sand at her forward edge. The upper frame keeps its air.\n\nClear daylight stands over the yard in a wide wash. The sand holds a pale tone, and the glow settles on the white coat at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUNAO09",
    title: "아스나 (SAO) 원작 09 · 연회 드레스 · LoRA 0.5",
    category: "아스나 (SAO)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (SAO)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (sao), sword art online, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from shoulder height, tipped downward, a 50mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the dark hall stone, the chair back at her hip carrying the lens height.\n\nAn anime illustration of Asuna, a graceful young woman with a soft oval face, a centre-parted fringe over long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist. A slim frame with a narrow waist. The thin braid over her shoulder and the belted white and crimson knight coat are her own signature pieces on every card. She is Asuna from Sword Art Online. Her palette stays chestnut brown, white and crimson. 1.2::a soft oval face, hazel eyes and long chestnut hair with one thin braid stay exactly the same::\n\nA long white evening dress with a crimson sash and a narrow belt. She stands at the chair with the programme in one hand.\n\nHer mouth thins toward the edge; her chin keeps a slight angle; her eyes harden for a moment.\n\nA castle hall with the tables set along the walls and a bank of lamps burning low. A folded napkin lying on a chair, between her and the light; a wide margin sits overhead.\n\nLamp light pools low along the walls, while the dark stone keeps a warm band. The rim of it finds the white coat at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUNAO10",
    title: "아스나 (SAO) 원작 10 · 여관 차림 · LoRA 0.5",
    category: "아스나 (SAO)",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (SAO)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (sao), sword art online, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from chest height, held level, an 85mm lens; the frame opens on the crown of her head and closes at mid-thigh, above the knee, the stand rail at her hip carrying the lens height.\n\nAn anime illustration of Asuna, a graceful young woman with a soft oval face, a centre-parted fringe over long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist. A slim frame with a narrow waist. The thin braid over her shoulder and the belted white and crimson knight coat are her own signature pieces on every card. She is Asuna from Sword Art Online. Her palette stays chestnut brown, white and crimson. 1.2::a soft oval face, hazel eyes and long chestnut hair with one thin braid stay exactly the same::\n\nA cream cotton tunic with a crimson sash and dark leggings. She sits on the bed edge with one boot pulled off.\n\nHer mouth opens on a quiet word, chin turns from the view, eyes warm by a degree.\n\nA small inn room with a low bed and a wash stand against the plaster, a folded towel laid over the stand rail behind her stance. The upper reach stays empty.\n\nOne lantern on the sill warms the room; the wash basin keeps a pale ring of it. The brightest edge falls on the crimson belt at her waist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUNAO11",
    title: "아스나 (SAO) 원작 11 · 숲길 차림 · LoRA 0.5",
    category: "아스나 (SAO)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (SAO)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (sao), sword art online, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from knee height, angled up, an 85mm lens, framing from the top of her hair to both shoes and a strip of the needle fall; the branch end at her hip fixes the camera height.\n\nAn anime illustration of Asuna, a graceful young woman with a soft oval face, a centre-parted fringe over long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist. A slim frame with a narrow waist. The thin braid over her shoulder and the belted white and crimson knight coat are her own signature pieces on every card. She is Asuna from Sword Art Online. Her palette stays chestnut brown, white and crimson. 1.2::a soft oval face, hazel eyes and long chestnut hair with one thin braid stay exactly the same::\n\nA crimson hooded tunic with a leather belt and dark leggings. She walks the road with her hood resting at her shoulders.\n\nHer mouth keeps a dry corner while her chin holds a steady set and her eyes turn aside and return.\n\nA forest road where the trunks rise straight and the light comes down in pieces. A fallen branch lying across the path, by her rear foot. The corners stay still.\n\nGreen daylight filters through the leaves in soft pieces, while the wet bark keeps a dark shine. A bright line runs along the thin braid over her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUNAO12",
    title: "아스나 (SAO) 원작 12 · 응접 차림 · LoRA 0.5",
    category: "아스나 (SAO)",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (SAO)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (sao), sword art online, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, from just above her brow, tilted down, a 24mm lens; the crown of her head sits at the top of the frame and the middle of her thigh at the bottom, with the crest frame above giving the lens its height.\n\nAn anime illustration of Asuna, a graceful young woman with a soft oval face, a centre-parted fringe over long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist. A slim frame with a narrow waist. The thin braid over her shoulder and the belted white and crimson knight coat are her own signature pieces on every card. She is Asuna from Sword Art Online. Her palette stays chestnut brown, white and crimson. 1.2::a soft oval face, hazel eyes and long chestnut hair with one thin braid stay exactly the same::\n\nThe knight coat worn over a white blouse with a crimson ribbon. She stands by the table with both hands folded behind her.\n\nHer mouth melts into a short laugh; her chin falls level with her shoulders; her eyes hold the foreground.\n\nA reception room with a low table and the guild crest above the hearth. A tea tray set on the side stand, at the frame edge near her. The depth behind her softens.\n\nLamp light warms the room from one side. The table varnish keeps a small shine, and the light pools on the braid end at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUNAO13",
    title: "아스나 (SAO) 원작 13 · 겨울 망토 · LoRA 0.5",
    category: "아스나 (SAO)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (SAO)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (sao), sword art online, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, level with her collarbone, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the packed snow at the bottom, with the eave above giving the lens its height.\n\nAn anime illustration of Asuna, a graceful young woman with a soft oval face, a centre-parted fringe over long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist. A slim frame with a narrow waist. The thin braid over her shoulder and the belted white and crimson knight coat are her own signature pieces on every card. She is Asuna from Sword Art Online. Her palette stays chestnut brown, white and crimson. 1.2::a soft oval face, hazel eyes and long chestnut hair with one thin braid stay exactly the same::\n\nA heavy white cloak with a crimson lining over the tunic. She walks the lane with the cloak drawn at her throat.\n\nHer mouth holds a private thought, her chin stays gently back, and her eyes rest unblinking.\n\nA village lane where the roofs carry snow and the shutters stand drawn, a snow covered barrel beside a door within reach of her hand. The distance stays pale.\n\nFlat winter light lies over the lane, and the snow keeps a pale blue tone. The shine gathers at the white coat at her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUNAO14",
    title: "아스나 (SAO) 원작 14 · 마을 축제 · LoRA 0.5",
    category: "아스나 (SAO)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (SAO)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (sao), sword art online, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from hip height, looking up, a 35mm lens, framing from the crown of her head to both shoes and a strip of the cobbles; the stall board at her waist fixes the camera height.\n\nAn anime illustration of Asuna, a graceful young woman with a soft oval face, a centre-parted fringe over long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist. A slim frame with a narrow waist. The thin braid over her shoulder and the belted white and crimson knight coat are her own signature pieces on every card. She is Asuna from Sword Art Online. Her palette stays chestnut brown, white and crimson. 1.2::a soft oval face, hazel eyes and long chestnut hair with one thin braid stay exactly the same::\n\nA crimson festival dress with white embroidery at the collar. She pauses at a stall with a coin held between two fingers.\n\nHer mouth curves with the lips closed; her chin turns from the view; her eyes soften at the rim.\n\nA street of stalls with the lanterns lit and the paper flags strung between the poles. A paper lantern propped on a stall post, at her forward edge; the depth behind her softens.\n\nLantern light warms the street from above, while the stall boards keep a warm tone. The highlight rests on the coat edge at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUNAO15",
    title: "아스나 (SAO) 원작 15 · 항구 차림 · LoRA 0.5",
    category: "아스나 (SAO)",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (SAO)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (sao), sword art online, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from the floor, tilted upward, an 85mm lens; the frame opens on the top of her hair and closes at mid-thigh, above the knee, the crate edge at her waist carrying the lens height.\n\nAn anime illustration of Asuna, a graceful young woman with a soft oval face, a centre-parted fringe over long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist. A slim frame with a narrow waist. The thin braid over her shoulder and the belted white and crimson knight coat are her own signature pieces on every card. She is Asuna from Sword Art Online. Her palette stays chestnut brown, white and crimson. 1.2::a soft oval face, hazel eyes and long chestnut hair with one thin braid stay exactly the same::\n\nA white collared blouse with a crimson ribbon and a dark skirt. She checks the manifest with one hand on the crate.\n\nHer mouth presses thin and level; her chin sets with her jaw; her eyes soften at the rim.\n\nA harbour dock where the cargo lies stacked and the cranes stand at the far end. A folded tarpaulin left on a crate lid, behind her stance. A broad margin opens upward.\n\nOverhead light comes down in a flat white wash. The crate lids keep a dull shine, and the shine gathers at the coat edge at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUNAO16",
    title: "아스나 (SAO) 원작 16 · 정찰 차림 · LoRA 0.5",
    category: "아스나 (SAO)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (SAO)",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (sao), sword art online, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from just above her brow, tilted down, a 24mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the broken road, the broken wall top above carrying the lens height.\n\nAn anime illustration of Asuna, a graceful young woman with a soft oval face, a centre-parted fringe over long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist. A slim frame with a narrow waist. The thin braid over her shoulder and the belted white and crimson knight coat are her own signature pieces on every card. She is Asuna from Sword Art Online. Her palette stays chestnut brown, white and crimson. 1.2::a soft oval face, hazel eyes and long chestnut hair with one thin braid stay exactly the same::\n\nA grey scout coat with a crimson belt and a short blade at her hip. She kneels by the wall and looks along the road.\n\nHer mouth settles into a quiet line; her chin turns to the far side; her eyes hold the open air.\n\nA ruined wall where the stones have fallen and the road runs below it, a broken shield lying in the rubble within reach of her hand. The backdrop holds its distance.\n\nGrey light falls through the dust in long shafts. The wet rubble carries a thin shine, and the shine gathers at the braid laying across her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-ASUNAB01",
    title: "아스나 (SAO) 전투 01 · 레이피어 · LoRA 0.5",
    category: "아스나 (SAO)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (SAO)",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (sao), sword art online, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFour paces out, level with her collarbone, a 28mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the plain grass at the bottom, with the grass at her boots giving the lens its height.\n\nAn anime illustration of Asuna, a graceful young woman with a soft oval face, a centre-parted fringe over long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist. A slim frame with a narrow waist. The thin braid over her shoulder and the belted white and crimson knight coat are her own signature pieces on every card. She is Asuna from Sword Art Online. Her palette stays chestnut brown, white and crimson. 1.2::a soft oval face, hazel eyes and long chestnut hair with one thin braid stay exactly the same::\n\nHer white knight coat with the sleeves bound and the rapier low at her side. She steps through and runs the rapier in a straight line.\n\nHer mouth keeps a cool curve, chin stays gently back, eyes hold the far corner.\n\nAn open plain where the grass runs flat and the far tree line is thin. A snapped spear lying in the grass, in the soft foreground. The frame holds its air.\n\nClear daylight stands over the plain in a wide band; the grass holds a pale tone. The light catches the braid laying across her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-ASUNAB02",
    title: "아스나 (SAO) 전투 02 · 연격 · LoRA 0.5",
    category: "아스나 (SAO)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (SAO)",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (sao), sword art online, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from knee height, angled up, an 85mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the forest floor at the bottom, with the trunk top at her hip giving the lens its height.\n\nAn anime illustration of Asuna, a graceful young woman with a soft oval face, a centre-parted fringe over long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist. A slim frame with a narrow waist. The thin braid over her shoulder and the belted white and crimson knight coat are her own signature pieces on every card. She is Asuna from Sword Art Online. Her palette stays chestnut brown, white and crimson. 1.2::a soft oval face, hazel eyes and long chestnut hair with one thin braid stay exactly the same::\n\nA crimson battle tunic with the belt cinched and the sleeves short. She turns her wrist and lays four quick cuts across the air.\n\nHer mouth narrows into a line and her chin lifts to the far corner; her eyes stay grey and even.\n\nA clearing where the trees stand close and the light falls in strips, a fallen log lying across the clearing edge near her trailing hand. The backdrop holds its distance.\n\nGreen daylight drops through the leaves in thin strips, while the wet bark carries a dark sheen. The glow settles on the thin braid over her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-ASUNAB03",
    title: "아스나 (SAO) 전투 03 · 패링 · LoRA 0.5",
    category: "아스나 (SAO)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (SAO)",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (sao), sword art online, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, level with her collarbone, a 50mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the packed sand at the bottom, with the fence rail at her hip giving the lens its height.\n\nAn anime illustration of Asuna, a graceful young woman with a soft oval face, a centre-parted fringe over long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist. A slim frame with a narrow waist. The thin braid over her shoulder and the belted white and crimson knight coat are her own signature pieces on every card. She is Asuna from Sword Art Online. Her palette stays chestnut brown, white and crimson. 1.2::a soft oval face, hazel eyes and long chestnut hair with one thin braid stay exactly the same::\n\nThe coat open over a white blouse with the rapier raised. She snaps the blade up and the practice post splits at the shoulder.\n\nHer mouth holds a flat line, chin turns to the far side, eyes slide toward the glow.\n\nA gravel drill yard where practice posts stand in a wide circle, a splintered target board leaning at the fence in the soft foreground. The far field stays open.\n\nHard daylight crosses the yard and throws short shadows. The sand keeps a bright face. The highlight rests on the crimson belt at her waist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-ASUNAB04",
    title: "아스나 (SAO) 전투 04 · 돌진 · LoRA 0.5",
    category: "아스나 (SAO)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (SAO)",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (sao), sword art online, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, level with her collarbone, a 50mm lens, framing from the crown of her head to both shoes and a strip of the wet paving; the wet paving at her boots fixes the camera height.\n\nAn anime illustration of Asuna, a graceful young woman with a soft oval face, a centre-parted fringe over long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist. A slim frame with a narrow waist. The thin braid over her shoulder and the belted white and crimson knight coat are her own signature pieces on every card. She is Asuna from Sword Art Online. Her palette stays chestnut brown, white and crimson. 1.2::a soft oval face, hazel eyes and long chestnut hair with one thin braid stay exactly the same::\n\nA white coat with crimson piping and the rapier held back. She drives forward in one long line, the blade a white streak.\n\nHer mouth stays wide and easy, chin turns from the view, eyes travel back to the camera.\n\nA gate road where the doors stand open and the paving runs wet, a dropped banner lying across the road beyond the frame corner. Open air sits over her.\n\nGrey daylight comes through the arch in one band. The wet stone keeps a dull shine. The brightest edge falls on the braid end at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-ASUNAB05",
    title: "아스나 (SAO) 전투 05 · 회피 · LoRA 0.5",
    category: "아스나 (SAO)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (SAO)",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (sao), sword art online, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from a step above her, angled down, a 24mm lens, framing from the top of her hair to both shoes and a strip of the broken floor; the broken floor at her boots fixes the camera height.\n\nAn anime illustration of Asuna, a graceful young woman with a soft oval face, a centre-parted fringe over long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist. A slim frame with a narrow waist. The thin braid over her shoulder and the belted white and crimson knight coat are her own signature pieces on every card. She is Asuna from Sword Art Online. Her palette stays chestnut brown, white and crimson. 1.2::a soft oval face, hazel eyes and long chestnut hair with one thin braid stay exactly the same::\n\nA crimson cloak over the tunic with a short blade at her belt. She drops under the falling beam and rolls clear of the dust.\n\nHer mouth keeps its own counsel, her chin settles into a square, and her eyes stay wide and calm.\n\nA collapsed corridor where the beams lean in and the dust hangs. A fallen pillar lying across the floor, just past her knee; the top edge stays calm.\n\nGrey light drops through the broken roof in long threads, while the wet stone carries a pale sheen. The light pools on the thin braid over her shoulder. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-ASUNAB06",
    title: "아스나 (SAO) 전투 06 · 투척 · LoRA 0.5",
    category: "아스나 (SAO)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (SAO)",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (sao), sword art online, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from a step above her, angled down, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the dusty stone, the dust at her boots carrying the lens height.\n\nAn anime illustration of Asuna, a graceful young woman with a soft oval face, a centre-parted fringe over long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist. A slim frame with a narrow waist. The thin braid over her shoulder and the belted white and crimson knight coat are her own signature pieces on every card. She is Asuna from Sword Art Online. Her palette stays chestnut brown, white and crimson. 1.2::a soft oval face, hazel eyes and long chestnut hair with one thin braid stay exactly the same::\n\nA grey battle coat with a crimson belt and a dagger sheath. She throws a short blade that stands in the post.\n\nHer mouth settles into a grave set, her chin keeps a slight angle, and her eyes stay quiet and level.\n\nA wall foot where the old stones stand in a long row and the dust runs at the base. A broken spear lying in the dust, a pace to her left. A wide margin sits overhead.\n\nHard daylight comes across the wall and casts short shadows. The cut stone holds a white line. The shine gathers at the crimson belt at her waist. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-ASUNAB07",
    title: "아스나 (SAO) 전투 07 · 피격 · LoRA 0.5",
    category: "아스나 (SAO)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (SAO)",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (sao), sword art online, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from chest height, held level, a 28mm lens, framing from the top of her hair to both shoes and a strip of the broken paving; the smoke above fixes the camera height.\n\nAn anime illustration of Asuna, a graceful young woman with a soft oval face, a centre-parted fringe over long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist. A slim frame with a narrow waist. The thin braid over her shoulder and the belted white and crimson knight coat are her own signature pieces on every card. She is Asuna from Sword Art Online. Her palette stays chestnut brown, white and crimson. 1.2::a soft oval face, hazel eyes and long chestnut hair with one thin braid stay exactly the same::\n\nHer coat torn at the sleeve and grey with dust. A shock throws her across the grass and she comes up on one knee.\n\nHer mouth eases toward a smile, chin turns from the view, eyes move away and return.\n\nA street filled with low smoke where the shop fronts stand broken, a fallen sign lying flat in the debris at her forward edge. The backdrop holds its distance.\n\nFires behind the smoke give a low orange light; the wet rubble carries red points of it. A bright line runs along the braid end at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-ASUNAB08",
    title: "아스나 (SAO) 전투 08 · 필살 · LoRA 0.5",
    category: "아스나 (SAO)",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "아스나 (SAO)",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, asuna (sao), sword art online, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from hip height, looking up, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the tower stone, the tower stone at her boots carrying the lens height.\n\nAn anime illustration of Asuna, a graceful young woman with a soft oval face, a centre-parted fringe over long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist. A slim frame with a narrow waist. The thin braid over her shoulder and the belted white and crimson knight coat are her own signature pieces on every card. She is Asuna from Sword Art Online. Her palette stays chestnut brown, white and crimson. 1.2::a soft oval face, hazel eyes and long chestnut hair with one thin braid stay exactly the same::\n\nA white ceremonial coat with crimson lining and the rapier bright. She lifts the rapier overhead and light runs the length of the blade.\n\nHer mouth stays level and shut and her chin tucks toward her collarbone; her eyes hold the open air.\n\nThe top of a castle tower where the wind runs hard and the plain lies far below. A snapped shaft lying on the parapet, just past her knee; the upper frame keeps its air.\n\nOne break in the clouds throws a bright column on the tower; the swept stone holds a white band. The light pools on the coat edge at her collar. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  },
  {
    title: "페르소나 5",
    anime: [
  {
    id: "KA-V113-MAKOTOO01",
    title: "마코토 원작 01 · 슈진 교복 · LoRA 0.5",
    category: "마코토",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마코토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, niijima makoto, persona 5, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree paces off, from shoulder height, tipped downward, a 50mm lens, framing from the top of her hair to mid-thigh, above the knee; the blind rail above fixes the camera height.\n\nAn anime illustration of Niijima Makoto, a serious young woman with an oval face, a straight fringe over short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear. A slim upright frame with narrow shoulders. The braided headband across her crown is her own signature piece on every card. She is Niijima Makoto from Persona 5. Her palette stays dark brown, black and crimson. 1.2::an oval face, crimson eyes and short dark brown hair with a braided headband stay exactly the same::\n\nHer dark school blazer with a crimson ribbon and a checkered skirt. She stands at the desk with a folder held against one arm.\n\nHer mouth eases into a small curve while her chin falls level with her shoulders and her eyes hold the foreground.\n\nA classroom of dark desks with the blinds drawn high and a row of notices at the board. A chalk case left on the tray, past her near arm; the top band stays open.\n\nDaylight comes through the blinds in thin bars, and the wiped board keeps a grey sheen. The light pools on the braid of her headband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-MAKOTOO02",
    title: "마코토 원작 02 · 하복 교복 · LoRA 0.5",
    category: "마코토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마코토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, niijima makoto, persona 5, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from chest height, held level, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the corridor tiles, the door lintel above carrying the lens height.\n\nAn anime illustration of Niijima Makoto, a serious young woman with an oval face, a straight fringe over short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear. A slim upright frame with narrow shoulders. The braided headband across her crown is her own signature piece on every card. She is Niijima Makoto from Persona 5. Her palette stays dark brown, black and crimson. 1.2::an oval face, crimson eyes and short dark brown hair with a braided headband stay exactly the same::\n\nA white short sleeved blouse with a crimson bow at the collar. She walks the corridor with a bag over one shoulder.\n\nHer mouth stays gravely still while her chin eases down a touch and her eyes stay quiet and level.\n\nA school corridor with the lockers along the wall and the doors standing open. A folded notice left on the sill, at the frame edge near her. The far depth drops away.\n\nFlat daylight fills the corridor from the far end, while the locker metal keeps a dull shine. The rim of it finds the headband edge at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-MAKOTOO03",
    title: "마코토 원작 03 · 교복 조끼 · LoRA 0.5",
    category: "마코토",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마코토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, niijima makoto, persona 5, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from a step above her, angled down, a 50mm lens, framing from the crown of her head to the middle of her thigh; the table edge at her waist fixes the camera height.\n\nAn anime illustration of Niijima Makoto, a serious young woman with an oval face, a straight fringe over short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear. A slim upright frame with narrow shoulders. The braided headband across her crown is her own signature piece on every card. She is Niijima Makoto from Persona 5. Her palette stays dark brown, black and crimson. 1.2::an oval face, crimson eyes and short dark brown hair with a braided headband stay exactly the same::\n\nThe dark school vest over the white shirt with a crimson tie. She stands at the table with both hands on the edge.\n\nHer mouth thins toward the edge while her chin keeps a slight angle and her eyes narrow at the outside corner.\n\nA student council room with a long table and the shelves of files along the wall. A stacked file box left on the side desk, near her trailing hand. The top band stays open.\n\nAfternoon light falls across the table in one band. The table varnish keeps a thin shine. The glow settles on the silver clasp of her headband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-MAKOTOO04",
    title: "마코토 원작 04 · 체육복 · LoRA 0.5",
    category: "마코토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마코토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, niijima makoto, persona 5, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nAn arm length out, level with her collarbone, a 50mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the gym floor at the bottom, with the gym floor at her shoes giving the lens its height.\n\nAn anime illustration of Niijima Makoto, a serious young woman with an oval face, a straight fringe over short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear. A slim upright frame with narrow shoulders. The braided headband across her crown is her own signature piece on every card. She is Niijima Makoto from Persona 5. Her palette stays dark brown, black and crimson. 1.2::an oval face, crimson eyes and short dark brown hair with a braided headband stay exactly the same::\n\nA white gym shirt with dark track trousers and a plain belt. She stands at the bars with her hands on her hips.\n\nHer mouth rises to a challenge, her chin stays square to the view, and her eyes stay fixed and sure.\n\nA gymnasium with the floor lines painted and the wall bars along one side, a folded mat leaning at the wall at her forward edge. The frame holds its air.\n\nClear daylight comes down from the high window in one column. The polished floor keeps a pale band. The light catches the woven band over her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-MAKOTOO05",
    title: "마코토 원작 05 · 사복 니트 · LoRA 0.5",
    category: "마코토",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마코토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, niijima makoto, persona 5, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the far side, from knee height, angled up, a 28mm lens; the crown of her head sits at the top of the frame and the middle of her thigh at the bottom, with the table edge at her waist giving the lens its height.\n\nAn anime illustration of Niijima Makoto, a serious young woman with an oval face, a straight fringe over short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear. A slim upright frame with narrow shoulders. The braided headband across her crown is her own signature piece on every card. She is Niijima Makoto from Persona 5. Her palette stays dark brown, black and crimson. 1.2::an oval face, crimson eyes and short dark brown hair with a braided headband stay exactly the same::\n\nA cream knit over a dark skirt with a thin belt. She sits at the table with a notebook open before her.\n\nHer mouth holds a knowing curl and her chin rises with a breath; her eyes turn toward the sound.\n\nA small cafe with the tables set along the glass and the counter at the far end. A folded napkin left on the window ledge, behind her stance. The depth behind her softens.\n\nSoft daylight comes through the glass in a wide sheet. The cup keeps a small bright edge, and the shine gathers at the headband edge at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-MAKOTOO06",
    title: "마코토 원작 06 · 겨울 코트 · LoRA 0.5",
    category: "마코토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마코토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, niijima makoto, persona 5, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from just above her brow, tilted down, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the packed snow, the crate top at her hip carrying the lens height.\n\nAn anime illustration of Niijima Makoto, a serious young woman with an oval face, a straight fringe over short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear. A slim upright frame with narrow shoulders. The braided headband across her crown is her own signature piece on every card. She is Niijima Makoto from Persona 5. Her palette stays dark brown, black and crimson. 1.2::an oval face, crimson eyes and short dark brown hair with a braided headband stay exactly the same::\n\nA long charcoal coat with a crimson scarf at her neck. She walks the crossing with one hand holding the scarf in place.\n\nHer mouth turns down at the end and her chin tucks toward her collarbone; her eyes harden for a moment.\n\nA street under snow where the shop fronts stand lit and the crossing is empty. A snow covered crate at the kerb, between her and the light. Depth thins out behind her.\n\nLow winter light stretches along the street; the snow returns it in a wide soft field. A bright line runs along the braided headband across her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-MAKOTOO07",
    title: "마코토 원작 07 · 학생회 정장 · LoRA 0.5",
    category: "마코토",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마코토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, niijima makoto, persona 5, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from knee height, angled up, a 28mm lens; the top of her hair sits at the top of the frame and a point just above her knees at the bottom, with the door plate above giving the lens its height.\n\nAn anime illustration of Niijima Makoto, a serious young woman with an oval face, a straight fringe over short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear. A slim upright frame with narrow shoulders. The braided headband across her crown is her own signature piece on every card. She is Niijima Makoto from Persona 5. Her palette stays dark brown, black and crimson. 1.2::an oval face, crimson eyes and short dark brown hair with a braided headband stay exactly the same::\n\nA black tailored jacket over a white shirt with a crimson ribbon. She stands by the bench with the forms held at her side.\n\nHer mouth draws in on a breath, her chin stays drawn low, and her eyes move away and return.\n\nA corridor outside the staff room with the doors closed and a bench against the wall, a bundle of letters tied with string on the bench within reach of her hand. The top of the picture stays bare.\n\nCool daylight comes down the corridor in a flat wash. The door glass keeps a pale square. The light catches the headband above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-MAKOTOO08",
    title: "마코토 원작 08 · 앞치마 · LoRA 0.5",
    category: "마코토",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마코토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, niijima makoto, persona 5, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from shoulder height, tipped downward, a 28mm lens, framing from the crown of her head to mid-thigh, above the knee; the hood above fixes the camera height.\n\nAn anime illustration of Niijima Makoto, a serious young woman with an oval face, a straight fringe over short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear. A slim upright frame with narrow shoulders. The braided headband across her crown is her own signature piece on every card. She is Niijima Makoto from Persona 5. Her palette stays dark brown, black and crimson. 1.2::an oval face, crimson eyes and short dark brown hair with a braided headband stay exactly the same::\n\nA white apron over the school blouse with the sleeves turned. She sets a tray on the counter with both hands steady.\n\nHer mouth keeps its own counsel while her chin stays gently back and her eyes rest past the frame edge.\n\nA home economics room with the counters in rows and the ovens set along the wall, a set of measuring cups left on the counter end between her and the light. A broad margin opens upward.\n\nOven light warms the room from one end. The steel hood keeps a dull shine. The highlight rests on the headband above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-MAKOTOO09",
    title: "마코토 원작 09 · 비옷 · LoRA 0.5",
    category: "마코토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마코토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, niijima makoto, persona 5, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from the floor, tilted upward, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the wet pavement, the wet pavement at her shoes carrying the lens height.\n\nAn anime illustration of Niijima Makoto, a serious young woman with an oval face, a straight fringe over short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear. A slim upright frame with narrow shoulders. The braided headband across her crown is her own signature piece on every card. She is Niijima Makoto from Persona 5. Her palette stays dark brown, black and crimson. 1.2::an oval face, crimson eyes and short dark brown hair with a braided headband stay exactly the same::\n\nA grey rain coat with the hood folded at her back. She stands under the awning with the coat dripping at her cuffs.\n\nHer mouth narrows into a line while her chin settles into a square and her eyes hold a long watch.\n\nA street where the rain runs in the gutters and the neon signs reflect in the wet. A dropped umbrella leaning at the wall, a pace to her left. A broad margin opens upward.\n\nRain greys the street to one soft tone; the standing water holds a bright colour. The shine gathers at the braid of her headband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-MAKOTOO10",
    title: "마코토 원작 10 · 여름 원피스 · LoRA 0.5",
    category: "마코토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마코토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, niijima makoto, persona 5, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from knee height, angled up, a 35mm lens; the frame opens on the crown of her head and closes at both shoes and a strip of the path gravel, the path gravel at her shoes carrying the lens height.\n\nAn anime illustration of Niijima Makoto, a serious young woman with an oval face, a straight fringe over short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear. A slim upright frame with narrow shoulders. The braided headband across her crown is her own signature piece on every card. She is Niijima Makoto from Persona 5. Her palette stays dark brown, black and crimson. 1.2::an oval face, crimson eyes and short dark brown hair with a braided headband stay exactly the same::\n\nA cream summer dress with a crimson sash. She walks the path with a small bag over one shoulder.\n\nHer mouth drops a little at the corner, her chin lifts a degree off her collar, and her eyes turn aside and return.\n\nA park path where the grass runs high and the benches stand along the walk, a paper wrapper caught at the bench leg within reach of her hand. The depth behind her softens.\n\nHard summer sun stands overhead and throws short shadows. The grass holds a warm pale tone, and the highlight rests on the woven band over her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-MAKOTOO11",
    title: "마코토 원작 11 · 서점 차림 · LoRA 0.5",
    category: "마코토",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마코토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, niijima makoto, persona 5, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from the floor, tilted upward, a 24mm lens, framing from the crown of her head to the middle of her thigh; the table edge at her waist fixes the camera height.\n\nAn anime illustration of Niijima Makoto, a serious young woman with an oval face, a straight fringe over short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear. A slim upright frame with narrow shoulders. The braided headband across her crown is her own signature piece on every card. She is Niijima Makoto from Persona 5. Her palette stays dark brown, black and crimson. 1.2::an oval face, crimson eyes and short dark brown hair with a braided headband stay exactly the same::\n\nA pale grey blouse with a dark skirt and a cardigan over one arm. She stands at the table with a book held open.\n\nHer mouth stays cut and still and her chin holds its line; her eyes stay grey and even.\n\nA bookshop aisle with the shelves running high and a reading table at the end, a stack of new releases left on the table at the frame edge near her. The air clears above her.\n\nLamp light falls along the aisle in a warm band. The covers keep a row of small colours. The highlight rests on the silver clasp of her headband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-MAKOTOO12",
    title: "마코토 원작 12 · 겨울 망토 · LoRA 0.5",
    category: "마코토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마코토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, niijima makoto, persona 5, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFive paces back, from shoulder height, tipped downward, a 28mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the packed snow, the bench rail at her hip carrying the lens height.\n\nAn anime illustration of Niijima Makoto, a serious young woman with an oval face, a straight fringe over short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear. A slim upright frame with narrow shoulders. The braided headband across her crown is her own signature piece on every card. She is Niijima Makoto from Persona 5. Her palette stays dark brown, black and crimson. 1.2::an oval face, crimson eyes and short dark brown hair with a braided headband stay exactly the same::\n\nA dark wool cloak over the charcoal coat. She stands at the bench with the cloak drawn at her throat.\n\nHer mouth loosens after the breath, her chin sets with her jaw, and her eyes harden for a moment.\n\nA square under snow where the shelters stand empty and the far street goes white. A snow covered bench at the square edge, past her near arm. The distance reads faint.\n\nFlat winter light lies over the square. The snow keeps a pale blue tone. The light catches the silver clasp of her headband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-MAKOTOO13",
    title: "마코토 원작 13 · 운동부 차림 · LoRA 0.5",
    category: "마코토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마코토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, niijima makoto, persona 5, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from just above her brow, tilted down, a 24mm lens, framing from the crown of her head to both shoes and a strip of the running track; the bench edge at her waist fixes the camera height.\n\nAn anime illustration of Niijima Makoto, a serious young woman with an oval face, a straight fringe over short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear. A slim upright frame with narrow shoulders. The braided headband across her crown is her own signature piece on every card. She is Niijima Makoto from Persona 5. Her palette stays dark brown, black and crimson. 1.2::an oval face, crimson eyes and short dark brown hair with a braided headband stay exactly the same::\n\nA white jersey with crimson trim and dark track trousers. She stands on the track with her hands at her sides.\n\nHer mouth sets with quiet weight, chin holds a steady set, eyes rest where the light lands.\n\nA school field where the track runs around and the goal frames stand at the far end. A whistle left on the bench, in the soft foreground. The frame keeps its margin.\n\nGrey daylight lies over the field in a wide wash. The wet track keeps a dull band. The shine gathers at the silver clasp of her headband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-MAKOTOO14",
    title: "마코토 원작 14 · 응접 차림 · LoRA 0.5",
    category: "마코토",
    shot: "upper",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마코토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, niijima makoto, persona 5, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, from hip height, looking up, a 28mm lens; the frame opens on the crown of her head and closes at the middle of her thigh, the side table at her waist carrying the lens height.\n\nAn anime illustration of Niijima Makoto, a serious young woman with an oval face, a straight fringe over short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear. A slim upright frame with narrow shoulders. The braided headband across her crown is her own signature piece on every card. She is Niijima Makoto from Persona 5. Her palette stays dark brown, black and crimson. 1.2::an oval face, crimson eyes and short dark brown hair with a braided headband stay exactly the same::\n\nThe black jacket with the collar open over the white shirt. She waits by the desk with her bag held in one hand.\n\nHer mouth parts on a caught answer, her chin settles a little lower, and her eyes hold the foreground.\n\nA hotel lobby with the desks along one wall and the lamps burning low, a folded brochure left on a side table between her and the light. The far field stays open.\n\nThe lamps warm the lobby from the corners; the polished desk keeps a thin shine. The light pools on the braided headband across her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-MAKOTOO15",
    title: "마코토 원작 15 · 방수 재킷 · LoRA 0.5",
    category: "마코토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마코토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, niijima makoto, persona 5, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from a step above her, angled down, a 50mm lens; the frame opens on the top of her hair and closes at both shoes and a strip of the broken road, the broken wall above carrying the lens height.\n\nAn anime illustration of Niijima Makoto, a serious young woman with an oval face, a straight fringe over short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear. A slim upright frame with narrow shoulders. The braided headband across her crown is her own signature piece on every card. She is Niijima Makoto from Persona 5. Her palette stays dark brown, black and crimson. 1.2::an oval face, crimson eyes and short dark brown hair with a braided headband stay exactly the same::\n\nA charcoal field jacket with the zip closed. She kneels by the wall and looks along the empty street.\n\nHer mouth opens once and closes while her chin stays proud and high and her eyes drift down and back.\n\nA ruined street where the walls stand broken and the rubble spills across the road. A bent sign lying in the rubble, between her and the light. The frame keeps its margin.\n\nGrey light falls through the dust in long shafts. The wet rubble carries a thin shine. The brightest edge falls on the braided headband across her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-MAKOTOO16",
    title: "마코토 원작 16 · 정찰 차림 · LoRA 0.5",
    category: "마코토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마코토",
      "원작 재현"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, niijima makoto, persona 5, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo steps to her left, from the floor, tilted upward, a 28mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the tiled floor at the bottom, with the lamp bracket at her hip giving the lens its height.\n\nAn anime illustration of Niijima Makoto, a serious young woman with an oval face, a straight fringe over short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear. A slim upright frame with narrow shoulders. The braided headband across her crown is her own signature piece on every card. She is Niijima Makoto from Persona 5. Her palette stays dark brown, black and crimson. 1.2::an oval face, crimson eyes and short dark brown hair with a braided headband stay exactly the same::\n\nA grey coat with a crimson belt and a small bag at her hip. She pauses at the turn with one hand on the rail.\n\nHer mouth opens on a held note while her chin tips back slightly and her eyes keep their own counsel.\n\nAn underpass where the tiles run in long rows and the lamps hang at intervals. A dropped ticket lying on the floor, behind her stance; the far field stays open.\n\nThe lamps lay a cold white line down the passage; the tiles keep a pale band. The glow settles on the woven band over her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look."
  },
  {
    id: "KA-V113-MAKOTOB01",
    title: "마코토 전투 01 · 격투 · LoRA 0.5",
    category: "마코토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마코토",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, niijima makoto, persona 5, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nSix paces off, from a step above her, angled down, a 24mm lens, framing from the top of her hair to both shoes and a strip of the garage floor; the pillar edge at her hip fixes the camera height.\n\nAn anime illustration of Niijima Makoto, a serious young woman with an oval face, a straight fringe over short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear. A slim upright frame with narrow shoulders. The braided headband across her crown is her own signature piece on every card. She is Niijima Makoto from Persona 5. Her palette stays dark brown, black and crimson. 1.2::an oval face, crimson eyes and short dark brown hair with a braided headband stay exactly the same::\n\nA black fighting jacket with crimson piping and the gloves tight. She sets her stance and drives a straight punch into the pillar.\n\nHer mouth stays soft in the middle while her chin turns to the far side and her eyes stay quiet and level.\n\nAn underground garage where the pillars stand in rows and the lamps hang low. A dropped wrench lying between the bays, beyond the frame corner. The backdrop falls off plain.\n\nThe lamps lay a cold line across the concrete, and the wet floor keeps a dull band. The glow settles on the braided headband across her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-MAKOTOB02",
    title: "마코토 전투 02 · 발차기 · LoRA 0.5",
    category: "마코토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마코토",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, niijima makoto, persona 5, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA pace inside the space, from a step above her, angled down, a 35mm lens; the crown of her head sits at the top of the frame and both shoes and a strip of the platform tiles at the bottom, with the yellow line at her boots giving the lens its height.\n\nAn anime illustration of Niijima Makoto, a serious young woman with an oval face, a straight fringe over short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear. A slim upright frame with narrow shoulders. The braided headband across her crown is her own signature piece on every card. She is Niijima Makoto from Persona 5. Her palette stays dark brown, black and crimson. 1.2::an oval face, crimson eyes and short dark brown hair with a braided headband stay exactly the same::\n\nA dark fighting coat with the sleeves bound and black gloves. She turns on one foot and sends a kick across the air.\n\nHer mouth tightens near the middle and her chin falls level with her shoulders; her eyes turn toward the sound.\n\nA tiled platform where the route board hangs and the edge line runs long. A dropped ticket under the yellow line, between her and the light; the far depth drops away.\n\nStrip lights run the platform in a hard white line; the tile wall mirrors the platform empty. The rim of it finds the headband above her fringe. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-MAKOTOB03",
    title: "마코토 전투 03 · 연격 · LoRA 0.5",
    category: "마코토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마코토",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, niijima makoto, persona 5, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nThree steps back, at eye level, a 50mm lens, framing from the crown of her head to both shoes and a strip of the dusty floor; the ceiling pipe above fixes the camera height.\n\nAn anime illustration of Niijima Makoto, a serious young woman with an oval face, a straight fringe over short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear. A slim upright frame with narrow shoulders. The braided headband across her crown is her own signature piece on every card. She is Niijima Makoto from Persona 5. Her palette stays dark brown, black and crimson. 1.2::an oval face, crimson eyes and short dark brown hair with a braided headband stay exactly the same::\n\nA black jacket torn at one cuff over the shirt. She lands three quick blows and turns away.\n\nHer mouth holds a stubborn set, chin holds a steady set, eyes rest past her shoulder.\n\nA derelict corridor where the doors hang loose and the dust covers the floor. A fallen door lying at the corner, in the soft foreground. Clear air holds the upper frame.\n\nGrey light falls through the broken roof in shafts. The wet wall carries a thin shine. The rim of it finds the braided headband across her crown. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-MAKOTOB04",
    title: "마코토 전투 04 · 돌진 · LoRA 0.5",
    category: "마코토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마코토",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, niijima makoto, persona 5, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, from knee height, angled up, an 85mm lens, framing from the top of her hair to both shoes and a strip of the road surface; the deck edge above fixes the camera height.\n\nAn anime illustration of Niijima Makoto, a serious young woman with an oval face, a straight fringe over short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear. A slim upright frame with narrow shoulders. The braided headband across her crown is her own signature piece on every card. She is Niijima Makoto from Persona 5. Her palette stays dark brown, black and crimson. 1.2::an oval face, crimson eyes and short dark brown hair with a braided headband stay exactly the same::\n\nA crimson sashed fighting coat with the gloves drawn tight. She runs the pillar line and drives her shoulder forward.\n\nHer mouth stays wide and easy and her chin keeps its own height; her eyes rest where the light lands.\n\nA road under the expressway where the pillars run in a row and the traffic hums above, a fallen traffic cone in the road between her and the light. A wide margin sits overhead.\n\nHard light cuts under the deck in a wide band; the pillar concrete keeps a pale face. The rim of it finds the silver clasp of her headband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-MAKOTOB05",
    title: "마코토 전투 05 · 회피 · LoRA 0.5",
    category: "마코토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마코토",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, niijima makoto, persona 5, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nJust beyond arm reach, level with her collarbone, a 50mm lens, framing from the top of her hair to both shoes and a strip of the broken stair; the landing above fixes the camera height.\n\nAn anime illustration of Niijima Makoto, a serious young woman with an oval face, a straight fringe over short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear. A slim upright frame with narrow shoulders. The braided headband across her crown is her own signature piece on every card. She is Niijima Makoto from Persona 5. Her palette stays dark brown, black and crimson. 1.2::an oval face, crimson eyes and short dark brown hair with a braided headband stay exactly the same::\n\nA grey scout coat with a crimson belt. She twists past the falling step and comes up on the landing.\n\nHer mouth tips up at one side and her chin lifts toward the light; her eyes hold a long watch.\n\nA stairwell where the steps have broken away and the rail hangs bent. A broken step lying at the turn, at the frame edge near her. Open air sits over her.\n\nGrey light comes down the stairwell in one shaft. The painted rail keeps a white line, and a bright line runs along the braid of her headband. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-MAKOTOB06",
    title: "마코토 전투 06 · 오토바이 · LoRA 0.5",
    category: "마코토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마코토",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, niijima makoto, persona 5, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nA step to her right, from just above her brow, tilted down, a 35mm lens, framing from the crown of her head to both shoes and a strip of the wet asphalt; the asphalt at her boots fixes the camera height.\n\nAn anime illustration of Niijima Makoto, a serious young woman with an oval face, a straight fringe over short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear. A slim upright frame with narrow shoulders. The braided headband across her crown is her own signature piece on every card. She is Niijima Makoto from Persona 5. Her palette stays dark brown, black and crimson. 1.2::an oval face, crimson eyes and short dark brown hair with a braided headband stay exactly the same::\n\nA black riding coat with a crimson stripe and the gloves drawn tight. She leans the machine into the turn with one hand low.\n\nHer mouth settles into a quiet line; her chin eases down a touch; her eyes rise to meet the view.\n\nA night road where the lamps run in a line and the far city stands bright, a dropped helmet lying on the shoulder by her rear foot. The distance stays pale.\n\nLamp light runs the road in a long white band, while the wet lane keeps a bright line. The shine gathers at the woven band over her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-MAKOTOB07",
    title: "마코토 전투 07 · 피격 · LoRA 0.5",
    category: "마코토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마코토",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, niijima makoto, persona 5, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nTwo paces back, from chest height, held level, a 24mm lens; the top of her hair sits at the top of the frame and both shoes and a strip of the broken concrete at the bottom, with the smoke above giving the lens its height.\n\nAn anime illustration of Niijima Makoto, a serious young woman with an oval face, a straight fringe over short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear. A slim upright frame with narrow shoulders. The braided headband across her crown is her own signature piece on every card. She is Niijima Makoto from Persona 5. Her palette stays dark brown, black and crimson. 1.2::an oval face, crimson eyes and short dark brown hair with a braided headband stay exactly the same::\n\nHer jacket grey with dust and the sleeve split. A shock throws her across the bay and she rolls to one knee.\n\nHer mouth rests flat and plain and her chin settles a little lower; her eyes drift down and back.\n\nA garage filled with low smoke where the pillars stand broken and the lamps flicker. A fallen sign lying at the ramp, beyond the frame corner; the upper reach stays empty.\n\nSmoke dims the lamps to a flat grey. The wet floor carries a dull band. A bright line runs along the woven band over her hair. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  },
  {
    id: "KA-V113-MAKOTOB08",
    title: "마코토 전투 08 · 필살 · LoRA 0.5",
    category: "마코토",
    shot: "full",
    ratio: "2:3 (832×1248)",
    lora: "LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)",
    tags: [
      "일반",
      "카라 애니메",
      "마코토",
      "원작 재현",
      "전투",
      "액션"
    ],
    body: "masterpiece, best quality, very aesthetic, 1girl, solo, niijima makoto, persona 5, top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.\n\nFrom the other end, from chest height, held level, a 50mm lens, framing from the crown of her head to both shoes and a strip of the deck concrete; the deck at her boots fixes the camera height.\n\nAn anime illustration of Niijima Makoto, a serious young woman with an oval face, a straight fringe over short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear. A slim upright frame with narrow shoulders. The braided headband across her crown is her own signature piece on every card. She is Niijima Makoto from Persona 5. Her palette stays dark brown, black and crimson. 1.2::an oval face, crimson eyes and short dark brown hair with a braided headband stay exactly the same::\n\nA black fighting coat with the crimson sash bright. She brings her fist down and the deck rings under her.\n\nHer mouth holds a flat line and her chin stays square to the view; her eyes hold the foreground.\n\nThe top deck of a garage where the lamps stand at the corners and the city lies around. A snapped chain lying at the ramp, just past her knee; the overhead band stays quiet.\n\nThe city light rises and the sky stays dark, and the deck keeps a pale band. The brightest edge falls on the headband edge at her brow. tasteful non-explicit framing, every garment stays fully in place and opaque.\n\nDazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    battleTags: [
      "무기",
      "스킬"
    ]
  }
]
  }
];
