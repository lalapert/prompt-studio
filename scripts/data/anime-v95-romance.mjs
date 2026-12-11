// v95(2026-12-10) 성인 2인 로맨스·밀착 컷 데이터 — `1boy, 1girl` 비노골적 분위기 카드.
//
// 세린 부장 지시(2026-12-10): 「성관계·체위 같은 노골적 성행위 대신 원작 배경 속에서 서로 밀착해
// 포옹하거나 입맞춤을 나누거나 턱을 맞대며 시선이 얽히는 로맨틱·관능적 긴장감의 성인 2인 컷.」
//
//  - 상대는 성인 남성이고, 카드마다 체격·복장·손의 위치를 다르게 적는다(같은 문장 반복 금지).
//  - 옷은 모두 몸에 걸쳐 있고, 노출은 어깨·목선·치맛단까지다. 성기·유륜·성행위 어휘 0건.
//  - 배경은 그 캐릭터의 원작 장소(공안 사무소·저택·바·다실·요새·정거장 등)를 쓴다.
//  - 카메라는 `거리 · 앵글 · 렌즈 · 위 크롭 · 아래 크롭 · 시점 근거` 3층 문장.

export const ROMANCE_V95 = [
  // ── 마키마 (체인소 맨) ──────────────────────────────────────────────────────
  {
    char: 'makima', level: 'L4', shot: 'upper', title: '늦은 사무소의 손목',
    camera: [1, 'mid', 50, 'the desk edge at their hip'],
    outfit: 'a white dress shirt unbuttoned at the top above a black camisole, the tie gone, black trousers and a thin black choker at her throat',
    man: 'A tall man in a loosened black tie and shirt sleeves',
    gesture: 'takes her wrist and draws it toward his chest, his other hand spread flat at the small of her back',
    expression: 'Her mouth stays in a level smile, her chin lifts toward his jaw, and her ringed eyes turn to the lens.',
    setting: 'A public safety office long past closing with one lamp left on, a coat over a chair, and the blinds shut on the street.',
    light: 'the single desk lamp behind them and the dark glass of the blinds', reflect: 'the polished desktop holds a small warm pool',
    colors: ['black', 'cream'], accent: 'her thin choker'
  },
  {
    char: 'makima', level: 'L5', shot: 'full', title: '옥상 난간의 입맞춤', ground: 'concrete',
    camera: [9, 'low', 35, 'the railing bar at their hip'],
    outfit: 'a black coat over her shoulders and a cream blouse with a black camisole beneath, black trousers and one heel lifted off the concrete',
    man: 'A broad-shouldered man in a grey suit with the jacket open',
    gesture: 'cups her face with one hand and leans in until their mouths are a breath apart',
    expression: 'Her eyes stay open a half second longer than his, and her mouth curves just before they meet.',
    setting: 'The public safety rooftop with the water tank behind them, the parapet low at their hips, and city lights far below.',
    light: 'cold city glow and one warm stairwell bulb behind the tank', reflect: 'the concrete keeps a thin blue sheen',
    colors: ['cream', 'black'], accent: 'her lifted heel'
  },
  // ── 히메노 (체인소 맨) ──────────────────────────────────────────────────────
  {
    char: 'himeno', level: 'L5', shot: 'upper', title: '부스 안의 어깨',
    camera: [2, 'mid', 35, 'the booth table at their elbow'],
    outfit: 'a black shirt hanging open over a grey ribbed camisole, the sleeves rolled, black trousers and a cigarette smouldering in one hand',
    man: 'A younger man in a dark jacket with his hair falling over one eye',
    gesture: 'sits close against her shoulder with his arm along the back of the booth and his forehead tipped to her temple',
    expression: 'Her mouth pulls to one side, her eye drifts half shut, and her chin rests against his hair.',
    setting: 'A bar booth at the end of the night with the ashtray full, two empty glasses, and the barman stacking chairs behind them.',
    light: 'a red booth lamp above and the barman blue at the back', reflect: 'the glass table keeps a red oval',
    colors: ['black', 'olive'], accent: 'her cigarette'
  },
  {
    char: 'himeno', level: 'L4', shot: 'upper', title: '복도 벽의 숨소리',
    camera: [10, 'mid', 85, 'the wall rail at their waist'],
    outfit: 'a black shirt untucked over a grey camisole, the tie hanging loose, one hand braced on the wall',
    man: 'A tall man in a rumpled office shirt with his tie in his pocket',
    gesture: 'presses his palm to the wall beside her head and holds her waist an inch from his belt',
    expression: 'Her mouth is open on a quiet breath, her chin turns up, and her one eye finds the lens over his shoulder.',
    setting: 'A dim office corridor with the lights down to emergency strips and a door left open at the far end.',
    light: 'green emergency strips and the warm slice of the open door', reflect: 'the floor wax carries a green line',
    colors: ['grey', 'black'], accent: 'her braced hand'
  },
  // ── 요르 (스파이 패밀리) ────────────────────────────────────────────────────
  {
    char: 'yor-forger', level: 'L4', shot: 'upper', title: '소파 위의 손',
    camera: [6, 'mid', 50, 'the sofa arm at their hip'],
    outfit: 'a cream knit sweater over a black camisole and a black skirt, the gold hairband still over her crown',
    man: 'A tired blond man in a green cardigan with his sleeves rolled',
    gesture: 'turns on the sofa to face her and takes both her hands in his, their knees touching',
    expression: 'Her mouth opens on a word, her chin drops, and her red eyes go wide and warm.',
    setting: 'A townhouse sitting room at night with one table lamp, a half-knitted scarf on the cushion, and the television dark.',
    light: 'one warm table lamp and the blue of the street through the curtains', reflect: 'the lamp shade glows on the wall behind them',
    colors: ['cream', 'black'], accent: 'her knitted cuff'
  },
  {
    char: 'yor-forger', level: 'L5', shot: 'full', title: '비 오는 발코니의 밀착', ground: 'wet tiles',
    camera: [7, 'low', 28, 'the planter at their knee'],
    outfit: 'a black sleeveless dress with the hem caught by the wind and a wool jacket over her shoulders, wet hair on her neck',
    man: 'A man in a dark coat with the collar turned up against the rain',
    gesture: 'holds her close with one hand at her shoulder blade and his mouth at her temple',
    expression: 'Her eyes are closed, her chin tips up into his collar, and a drop runs from her jaw.',
    setting: 'A townhouse balcony in the rain with wet tiles, the planter box dripping, and the street below shining under a lamp.',
    light: 'one street lamp below and the warm door light behind them', reflect: 'the wet tiles carry a long yellow smear',
    colors: ['black', 'deep red'], accent: 'her wet hair'
  },
  // ── 티파 (파이널 판타지 VII) ────────────────────────────────────────────────
  {
    char: 'tifa-lockhart', level: 'L4', shot: 'upper', title: '문 닫은 바의 왈츠',
    camera: [1, 'mid', 50, 'the bar end at their waist'],
    outfit: 'a white tank top and a black pleated skirt, the red glove on her right hand resting on his shoulder',
    man: 'A broad man in a sleeveless vest with a scar across one arm',
    gesture: 'holds one of her hands high and the other at her waist, turning her a step in the empty room',
    expression: 'Her mouth curves wide, her chin turns up to him, and her eyes laugh at the lens.',
    setting: 'Seventh Heaven with the chairs already up on the tables, the jukebox still lit, and the door sign turned to closed.',
    light: 'the jukebox glow in three colours and one pendant lamp above', reflect: 'the floorboards keep a soft coloured wash',
    colors: ['bone white', 'black'], accent: 'her red glove'
  },
  {
    char: 'tifa-lockhart', level: 'L5', shot: 'upper', title: '뒷방의 어깨에 기댄 이마',
    camera: [14, 'mid', 85, 'the crate stack at their hip'],
    outfit: 'an unbuttoned white shirt over a black camisole, the sleeves rolled, a loosened black skirt',
    man: 'A man in a work shirt with the sleeves pushed to the elbow',
    gesture: 'sits on the crate with his hands at her hips and his forehead pressed to hers',
    expression: 'Her mouth stays barely parted, her chin tilts, and her eyes stay closed under his brow.',
    setting: 'The storeroom behind the bar with bottle crates stacked to the ceiling and a bare bulb hanging over the cot.',
    light: 'one bare bulb above and the dark between the crates', reflect: 'the bottle glass glints in rows',
    colors: ['black', 'bone white'], accent: 'her rolled sleeve'
  },
  // ── 2B (니어 오토마타) ──────────────────────────────────────────────────────
  {
    char: '2b', level: 'L4', shot: 'upper', title: '폐허의 이마',
    camera: [4, 'mid', 50, 'the broken pillar at their shoulder'],
    outfit: 'a black gothic dress with the white feather collar and long sleeves, the blindfold still across her eyes',
    man: 'A lean man in a worn dark jacket with dust on his shoulders',
    gesture: 'rests his brow against the edge of her blindfold with both hands on her upper arms',
    expression: 'Her mouth stays soft and closed, her chin lifts into his, and her head tilts as if listening.',
    setting: 'A ruined chapel with the roof open to white sky, broken pews pushed to the walls, and pale grass in the aisle.',
    light: 'pale flat light falling through the broken roof', reflect: 'the stone floor keeps a pale chalky glow',
    colors: ['black', 'bone white'], accent: 'her feather collar'
  },
  {
    char: '2b', level: 'L5', shot: 'full', title: '캠프 옆의 턱 맞댐', ground: 'forest floor',
    camera: [8, 'low', 35, 'the log at their boots'],
    outfit: 'a black dress over a black bodysuit with the sleeves drawn down one shoulder, boots unlaced and the short cloak left hanging open',
    man: 'A man in a patched coat with a scarf wound to his chin',
    gesture: 'sits on the log behind her and wraps both arms around her waist, his jaw at her temple',
    expression: 'Her mouth rests open, her chin leans into his jaw, and her head rolls slightly toward the lens.',
    setting: 'A forest camp at dusk with a small fire, a bedroll spread by the log, and the trunks closing into blue shadow.',
    light: 'firelight low and the blue dusk coming through the trees', reflect: 'the sword propped on the log keeps one orange line',
    colors: ['black', 'silver'], accent: 'her fallen sleeve'
  },
  // ── 라이덴 쇼군 (원신) ──────────────────────────────────────────────────────
  {
    char: 'raiden-shogun', level: 'L4', shot: 'upper', title: '다실의 마주 앉은 무릎',
    camera: [2, 'mid', 85, 'the tea tray at their knees'],
    outfit: 'a violet kimono with the sleeves tied back and the collar open at the nape over a violet camisole, a pale gold cord at her waist',
    man: 'A man in a dark travelling coat with his gloves set aside',
    gesture: 'kneels facing her with his hands over hers on the tray and his knee against her knee',
    expression: 'Her mouth softens, her chin tips down toward their hands, and her eyes come up slowly.',
    setting: 'A tea room at dawn with the paper door open to a wet garden and two cups cooling between them.',
    light: 'grey dawn through paper and one low lantern', reflect: 'the tea surface keeps a still grey disc',
    colors: ['violet', 'pale gold'], accent: 'her corded sleeve'
  },
  {
    char: 'raiden-shogun', level: 'L5', shot: 'full', title: '천수각 베란다의 포옹', ground: 'wood boards',
    camera: [11, 'low', 28, 'the veranda step at their feet'],
    outfit: 'a violet kimono drawn off both shoulders over a violet camisole, the obi loose, the long braid over one shoulder',
    man: 'A man in a dark haori with the ties undone',
    gesture: 'stands behind her with both arms around her shoulders and his chin on her crown',
    expression: 'Her eyes close, her mouth parts, and her hand comes up to hold his forearm.',
    setting: 'The Tenshukaku veranda over Inazuma with the rooftops below, a storm far out at sea, and a lantern guttering at the rail.',
    light: 'storm light on the horizon and the last of the lantern', reflect: 'the boards hold a faint violet sheen',
    colors: ['violet', 'deep indigo'], accent: 'her loose obi'
  },
  // ── 카프카 (붕괴: 스타레일) ─────────────────────────────────────────────────
  {
    char: 'kafka', level: 'L5', shot: 'upper', title: '선실의 벽에 기댄 등',
    camera: [6, 'mid', 35, 'the bunk frame at their hip'],
    outfit: 'a black coat slipped to her elbows and a burgundy camisole beneath, the violet scarf loose in one hand',
    man: 'A tall man in a grey coat with a high collar',
    gesture: 'leans her back to the wall with a hand beside her head and his thumb at her jaw',
    expression: 'Her mouth tips at the corner, her jaw settling into his thumb, and her magenta eyes stay wide on the lens.',
    setting: 'A starship cabin with the porthole dark, a coat hooked on the hatch, and the bunk light turned to its lowest.',
    light: 'one low bunk lamp and a green console glow', reflect: 'the metal wall keeps a soft green edge',
    colors: ['burgundy', 'violet'], accent: 'her loose scarf'
  },
  {
    char: 'kafka', level: 'L4', shot: 'full', title: '승강장의 마지막 열차', ground: 'platform tiles',
    camera: [12, 'low', 24, 'the platform edge at their feet'],
    outfit: 'a black coat over her shoulders and a violet dress beneath, a small case set down beside her boots',
    man: 'A man in a station coat with a cap pushed back',
    gesture: 'holds her by the waist with her hands on his lapels and their foreheads together',
    expression: 'Her mouth stays closed in a smile, her eyes shut, and her chin rests against his.',
    setting: 'A station platform with the last train idling, a bench and a clock, and steam blurring the far end of the platform.',
    light: 'carriage windows yellow along the platform and a cold overhead tube', reflect: 'the tiles carry the carriage in long yellow bars',
    colors: ['violet', 'black'], accent: 'her set-down case'
  },
  // ── 블랙 스완 (붕괴: 스타레일) ──────────────────────────────────────────────
  {
    char: 'black-swan', level: 'L5', shot: 'upper', title: '호텔 발코니의 손등',
    camera: [10, 'mid', 50, 'the balcony rail at their waist'],
    outfit: 'a black satin gown with a wide violet sash and gloves to the elbow, the gold-threaded veil pushed back from her brow',
    man: 'A man in a black dinner jacket with his bow tie hanging loose',
    gesture: 'raises her gloved hand to his mouth and holds her waist with the other',
    expression: 'Her mouth parts on a breath, her chin tilts, and her heavy eyes stay on the lens.',
    setting: 'A hotel balcony over a lit boulevard with the doors open behind them and a gramophone playing inside.',
    light: 'boulevard lamps far below and the warm room behind', reflect: 'the rail brass holds a warm double line',
    colors: ['violet', 'gold'], accent: 'her gloved hand'
  },
  {
    char: 'black-swan', level: 'L4', shot: 'upper', title: '거울 앞의 턱',
    camera: [4, 'mid', 85, 'the vanity edge at their hip'],
    outfit: 'a black satin blouse with the collar open over a black camisole, a violet wrap at her elbows and gold threads in her hair',
    man: 'A man in a white shirt with the cuffs undone',
    gesture: 'stands behind her at the mirror with his hand under her chin and his mouth near her ear',
    expression: 'Her eyes catch the lens in the glass rather than the room, and her mouth curves.',
    setting: 'A hotel dressing room with a tall mirror, a vanity of small jars, and a curtain drawn over the window.',
    light: 'bulbs around the mirror and a dim lamp at the curtain', reflect: 'the mirror carries a bright ring of bulbs',
    colors: ['black', 'violet'], accent: 'her gold hair thread'
  },
  // ── 제인 도 (젠레스 존 제로) ────────────────────────────────────────────────
  {
    char: 'jane-doe', level: 'L4', shot: 'upper', title: '처마 밑의 비 피하기',
    camera: [1, 'mid', 35, 'the shutter edge at their shoulder'],
    outfit: 'a black jacket zipped to the chest and black shorts, fingerless gloves, her rat tail curled around one ankle',
    man: 'A man in a soaked shirt with his tie pulled off',
    gesture: 'stands close against her with a hand flat on the shutter above her head and the rain running off his sleeve',
    expression: 'Her mouth pulls into a sharp grin, her chin tips up, and her gold eyes catch the sign.',
    setting: 'A shopfront shutter during a downpour with the street running like a river and a vending machine glowing beside them.',
    light: 'vending machine white and the pink of the sign across the road', reflect: 'the puddles hold the sign in pieces',
    colors: ['black', 'ash pink'], accent: 'her fingerless glove'
  },
  {
    char: 'jane-doe', level: 'L5', shot: 'full', title: '세이프하우스의 침대 끝', ground: 'bare floor',
    camera: [5, 'low', 35, 'the bed leg at their boots'],
    outfit: 'an open grey shirt over a black tank top, black shorts, her gloves set on the nightstand',
    man: 'A man in dark trousers and a loosened shirt with his boots off',
    gesture: 'sits on the edge of the bed and pulls her down by the waist until she is standing between his knees',
    expression: 'Her chin drops, her mouth curls, and her eyes look down at him through her lashes.',
    setting: 'A safehouse bedroom with a bare mattress, a map taped to the wall, and a single lamp on a crate.',
    light: 'one crate lamp and the blue of the street through a slatted blind', reflect: 'the floorboards keep thin blue stripes',
    colors: ['ash pink', 'gold'], accent: 'her gloves'
  },
  // ── 버니스 (젠레스 존 제로) ─────────────────────────────────────────────────
  {
    char: 'burnice-white', level: 'L4', shot: 'upper', title: '차고의 기름 묻은 손',
    camera: [15, 'mid', 50, 'the motorcycle seat at their hip'],
    outfit: 'an orange jacket tied at her waist and a black tank top, a smudge of grease on one cheek',
    man: 'A man in a leather jacket with his hands black to the wrist',
    gesture: 'pulls her in by the waist with a greasy handprint left on her hip and his forehead against hers',
    expression: 'Her mouth opens on a laugh, her chin rubs against his, and her red eyes shine.',
    setting: 'The garage after a long job with the bike half stripped on the lift, tools scattered on the mat, and the door rolled down.',
    light: 'one work lamp on the bench and a red heat glow from the forge', reflect: 'the bike tank holds a red curve',
    colors: ['orange', 'black'], accent: 'the print on her hip'
  },
  {
    char: 'burnice-white', level: 'L5', shot: 'full', title: '옥상의 불꽃 아래', ground: 'tar roof',
    camera: [9, 'low', 24, 'the vent pipe at their feet'],
    outfit: 'an orange jacket open over a black tank top and black shorts, her welding glove hanging from one hand',
    man: 'A man in a sleeveless shirt with soot on his forearms',
    gesture: 'dips her back with one arm behind her shoulders while sparks fall past them',
    expression: 'Her mouth is wide open, her chin back, and her eyes on him rather than the lens.',
    setting: 'A tar rooftop with a vent pipe, a bucket of water, and a spray of sparks rising from a fire below the parapet.',
    light: 'orange sparks and blue night behind them', reflect: 'the tar holds each spark for a heartbeat',
    colors: ['orange', 'crimson'], accent: 'her welding glove'
  },
  // ── 위벨 (장송의 프리렌) ───────────────────────────────────────────────────
  {
    char: 'ubel', level: 'L4', shot: 'upper', title: '여관방의 낮은 목소리',
    camera: [2, 'mid', 50, 'the bed post at their shoulder'],
    outfit: 'a deep green robe left loosely laced above a bone white camisole, the side ponytail over one shoulder',
    man: 'A man in a worn cloak with a travelling pack set down',
    gesture: 'sits on the bed beside her with his hand at the back of her neck and his mouth at her temple',
    expression: 'Her mouth curves thin and pleased, her eyes half close, and her chin turns toward the lens.',
    setting: 'A stone-floored inn room with a narrow bed, a pack propped in the corner, and a jug and cup set by the shutter.',
    light: 'a lamp on the sill and a thin grey line under the shutter', reflect: 'the jug keeps a small white crescent',
    colors: ['bone white', 'deep green'], accent: 'her loose lace'
  },
  {
    char: 'ubel', level: 'L4', shot: 'full', title: '숲길의 손목 붙잡기', ground: 'leaf litter',
    camera: [11, 'low', 28, 'the mossy stone at their boots'],
    outfit: 'a deep green robe gathered above her boots, a bone white collar showing, her satchel swung behind her hip',
    man: 'A man in a grey travelling coat with a sword at his belt',
    gesture: 'catches her wrist and pulls her back a step until she turns into his chest',
    expression: 'Her mouth opens on a protest that turns into a smile, her chin lifts, and her eyes narrow with delight.',
    setting: 'A forest path in late light with a mossy marker stone, leaves trodden into the mud, and the trees closing behind them.',
    light: 'low gold light through the trunks and a cool shadow under the canopy', reflect: 'the wet leaves hold small gold points',
    colors: ['deep green', 'charcoal'], accent: 'her caught wrist'
  },
  // ── 야에 미코 (원신) ────────────────────────────────────────────────────────
  {
    char: 'yae-miko', level: 'L5', shot: 'upper', title: '신사 베란다의 부채',
    camera: [10, 'mid', 35, 'the veranda rail at their hip'],
    outfit: 'a pink and violet kimono with the collar open at the nape, a violet camisole beneath, gold fox charms in her hair',
    man: 'A man in a dark kimono with the sleeves tied back',
    gesture: 'holds her chin with two fingers and lifts her face toward his',
    expression: 'Her mouth curls, her eyes stay half lidded, and her gaze slides to the lens instead of him.',
    setting: 'A shrine veranda at dusk with lanterns being lit, a folded fan left on the boards, and the sakura dark against the sky.',
    light: 'lantern warmth below and the last violet at the horizon', reflect: 'the boards carry a long violet line',
    colors: ['pink', 'violet'], accent: 'her folded fan'
  },
  {
    char: 'yae-miko', level: 'L4', shot: 'upper', title: '다실의 무릎 위 손',
    camera: [4, 'mid', 85, 'the tea table at their knees'],
    outfit: 'a violet kimono with a rose-pink collar band and a violet camisole beneath, the fox ears tall and her tail curled at one side',
    man: 'A man in a grey robe left open at the throat',
    gesture: 'sits at the table with her hand held flat between both of his and his thumb moving across her knuckles',
    expression: 'Her mouth sits in a private smile, her chin rests on her free hand, and her eyes watch the lens.',
    setting: 'A shrine tea room at night with one lamp, a scroll of foxes on the wall, and the garden dark past the shoji.',
    light: 'one low lamp and a pale slice of garden light', reflect: 'the lacquer tray holds a small amber pool',
    colors: ['violet', 'pink'], accent: 'her curled tail'
  }
];

/** v100 — 2인 로맨스에서 가드 문장을 내용에 맞게 바꾸는 장면(위 SOLO_CONTENT_GUARD_TITLES와 같은 이유). */
export const ROMANCE_CONTENT_GUARD_TITLES = new Set([
  '늦은 사무소의 손목', '뒷방의 어깨에 기댄 이마', '캠프 옆의 턱 맞댐', '천수각 베란다의 포옹',
  '선실의 벽에 기댄 등', '승강장의 마지막 열차', '거울 앞의 턱', '세이프하우스의 침대 끝'
]);
