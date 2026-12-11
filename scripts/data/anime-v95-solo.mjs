// v95(2026-12-10) 성인 확정 캐릭터 — 원작 의상·원작 배경 기반 성인 솔로 유혹·분위기·그라비아 카드 데이터.
//
// 세린 부장 지시(2026-12-10, 하리 님 전달) — Min 님 측 v94와 겹치지 않게 v95로 편성:
//   「성인 확정 캐릭터만 대상으로, 원작 의상·원작 배경을 살린 성인 솔로 유혹·분위기·그라비아 컷을
//    캐릭터당 2~3장씩 40~60장 규모로 대폭 확충하고, 비노골적 2인 로맨스·밀착 컷을 20~30장 더한다.」
//
// 이 파일은 카드 본문을 담지 않고 **장면 재료**만 담는다. 조립은
// `scripts/generate-anime-v95.mjs`가 하고, 정본 아이덴티티(DNA·가드)는 `anime-identity.mjs`에서
// 그대로 가져온다. 기존 카드는 한 장도 고치지 않는다(추가만 한다).
//
// 안전 경계
//  - 대상은 성인 확정 캐릭터 17명뿐이다. `MINOR_KEYS`(미성년·학생)는 한 명도 넣지 않는다 —
//    블루 아카이브 학생(리오·유우카 포함)은 원작 설정상 학생이라 이번 라인업에서 제외했다.
//  - L4·L5만 쓴다. 직접적인 성관계·체위·노골적 성행위 묘사는 0건. 성기·유륜 어휘 0건.
//  - 앞가슴이 드러나는 컷은 이너웨어(캐미솔·탱크톱·보디수트)를 함께 적어 가림을 유지한다.
//  - 카메라는 `거리 · 앵글 · 렌즈 · 위 크롭 · 아래 크롭 · 시점 근거` 3층 문장으로 조립한다.
//
// camera: [DISTANCES 인덱스, 앵글(mid|low), LENSES 값, 시점 근거]
// shot: upper = 상반신(무릎 위 크롭), full = 전신(ground 필수)

export const SOLO_V95 = [
  // ── 마키마 (체인소 맨) — 공안 사무소·회의실·옥상 ─────────────────────────────
  {
    char: 'makima', level: 'L4', tag: '유혹구도', shot: 'upper', title: '자정의 공안 사무소',
    camera: [10, 'mid', 50, 'the desk edge at her hip'],
    outfit: 'a white dress shirt with the collar open over a black silk camisole, a black necktie wound once around one hand, black trousers and a thin black belt',
    pose: 'sits back on the corner of the desk with her ankles crossed and her chin propped on two fingers',
    expression: 'Her mouth holds a level smile, her chin stays low, and her ringed eyes look straight down the lens.',
    setting: 'A public safety office after midnight with one desk lamp burning, files stacked past the window edge, and the blinds drawn on a dark street.',
    light: 'a single warm desk lamp against a cold spill from the blinds', reflect: 'the desktop keeps a long amber smear',
    colors: ['black', 'cream'], accent: 'her knotted tie'
  },
  {
    char: 'makima', level: 'L5', tag: '행위묘사', shot: 'upper', title: '브리핑룸의 지도',
    camera: [2, 'mid', 85, 'the table edge at her waist'],
    outfit: 'a black tailored suit with the jacket hooked over one shoulder and a black satin camisole beneath, a thin gold chain resting at her throat',
    pose: 'stands at the head of the table with one palm flat on a spread map and her hip cocked against the edge',
    expression: 'Her mouth parts on a slow breath, her chin turns over one shoulder, and her eyes stay on the lens without blinking.',
    setting: 'A briefing room with a projector cart pushed aside, a wall map of the wards, and one chair turned away from the table.',
    light: 'cold overhead tubes and one warm desk lamp at the far end', reflect: 'the table surface returns a pale ceiling strip',
    colors: ['black', 'cream'], accent: 'her gold chain'
  },
  {
    char: 'makima', level: 'L4', tag: '분위기', shot: 'full', title: '옥상의 바람', ground: 'concrete',
    camera: [3, 'low', 28, 'the railing post at her knee'],
    outfit: 'a white dress shirt with the sleeves rolled to the elbow, a black necktie hanging loose, black trousers and black loafers',
    pose: 'leans back against the rooftop railing with one heel hooked on the bottom bar and her hands behind her',
    expression: 'Her mouth curves at one corner, her chin lifts with the wind, and her eyes narrow the smallest amount.',
    setting: 'A public safety rooftop with a water tank on steel legs, a coiled hose by the parapet, and the city laid out below under a low grey sky.',
    light: 'flat dusk light and the first office windows switching on', reflect: 'the tank paint throws a dull silver line',
    colors: ['cream', 'black'], accent: 'her loosened tie'
  },
  // ── 히메노 (체인소 맨) — 휴게실·술집·침실 ────────────────────────────────────
  {
    char: 'himeno', level: 'L4', tag: '분위기', shot: 'upper', title: '휴게실의 라커',
    camera: [4, 'mid', 50, 'the bench back at her waist'],
    outfit: 'a black dress shirt with the top buttons undone over a grey camisole, a black tie pulled loose, black trousers and a worn leather belt',
    pose: 'sits on the bench with one knee up against a locker and a paper cup balanced on it',
    expression: 'Her mouth sits in a tired half smile, her chin tips toward the cup, and her single visible eye drifts to the lens.',
    setting: 'A public safety break room with dented lockers down one wall, a coffee machine ticking on the counter, and a chipped table under the clock.',
    light: 'a fluorescent strip and the small red eye of the machine', reflect: 'the locker doors give back a dull grey sheen',
    colors: ['black', 'grey'], accent: 'her loosened tie'
  },
  {
    char: 'himeno', level: 'L5', tag: '유혹구도', shot: 'upper', title: '이자카야 구석',
    camera: [15, 'mid', 35, 'the table lip at her elbow'],
    outfit: 'a black shirt hanging open over a black lace camisole, the sleeves shoved up, a thin silver chain at her collarbone',
    pose: 'leans over the corner table with one elbow planted and a glass held at an angle',
    expression: 'Her mouth pulls to one side, her chin rests on her knuckles, and her eye holds the lens over the rim of the glass.',
    setting: 'A narrow izakaya corner with paper lanterns above the counter, a row of bottles behind it, and the door curtain stirring at the draught.',
    light: 'lantern orange and one blue tube over the counter', reflect: 'the glass throws a small amber disc on the table',
    colors: ['black', 'olive'], accent: 'her silver chain'
  },
  {
    char: 'himeno', level: 'L5', tag: '그라비아', shot: 'full', title: '아침의 침대', ground: 'bedsheet',
    camera: [0, 'low', 35, 'the mattress edge at her knee'],
    outfit: 'a grey tank top slipping off one shoulder and black shorts, the bed sheet pulled across her lap and one bare foot hanging over the frame',
    pose: 'sits at the edge of the bed with her shoulders loose and a cigarette not yet lit between two fingers',
    expression: 'Her mouth stays closed, her chin drops toward her shoulder, and her eye finds the lens without hurry.',
    setting: 'A cramped apartment bedroom with a low bed by the wall, an ashtray and a can on the floor, and a shirt hung over the lamp shade.',
    light: 'thin morning grey through a half-open blind', reflect: 'the wall paint keeps a faint blue wash',
    colors: ['grey', 'black'], accent: 'the unlit cigarette'
  },
  // ── 요르 (스파이 패밀리) — 저택 거실·부엌·발코니 ─────────────────────────────
  {
    char: 'yor-forger', level: 'L4', tag: '유혹구도', shot: 'upper', title: '저택 거실의 검은 드레스',
    camera: [6, 'mid', 50, 'the sofa back at her hip'],
    outfit: 'a fitted black sleeveless dress with gold buttons down the front and a thigh-high slit, black heels, a gold hairband over her crown',
    pose: 'sits on the arm of the sofa with her legs crossed and one glove held loose in her fingers',
    expression: 'Her mouth lifts in a small private smile, her chin turns over her shoulder, and her red eyes rest on the lens.',
    setting: 'A quiet townhouse living room with a low sofa, a side table of stacked plates, and a framed picture hung slightly crooked.',
    light: 'a floor lamp in one corner and the hall light left on', reflect: 'the polished floor holds a long oval of gold',
    colors: ['black', 'cream'], accent: 'her gold hairband'
  },
  {
    char: 'yor-forger', level: 'L4', tag: '분위기', shot: 'upper', title: '부엌의 스웨터',
    camera: [1, 'mid', 85, 'the counter edge at her waist'],
    outfit: 'a cream cable-knit sweater with the sleeves pushed to the elbows over a black camisole, a black skirt and dark tights',
    pose: 'stands at the counter with a knife resting on the board and one hand tucked under her opposite arm',
    expression: 'Her mouth moves on a word she does not finish, her chin tilts toward the window, and her eyes come back to the lens.',
    setting: 'A small family kitchen with a hanging rack of pans, a kettle steaming on the hob, and a dish towel folded over the oven rail.',
    light: 'warm bulb over the hob and cold winter light at the glass', reflect: 'the kettle keeps a bright curl of steam',
    colors: ['cream', 'black'], accent: 'her pushed sleeve'
  },
  {
    char: 'yor-forger', level: 'L5', tag: '그라비아', shot: 'full', title: '발코니의 밤', ground: 'tiles',
    camera: [9, 'low', 28, 'the planter box at her shin'],
    outfit: 'a black satin dress over a black lace bodysuit, a cropped wool jacket hanging from one shoulder, black stockings and heels',
    pose: 'leans on the balcony rail with one shoulder bare and her hair lifted off her neck by the wind',
    expression: 'Her mouth opens on a quiet breath, her chin rides high, and her eyes look away from the lens into the dark.',
    setting: 'A narrow apartment balcony with a planter of herbs, a folding chair, and the neighbouring windows glowing across the street.',
    light: 'blue night air and one warm window across the way', reflect: 'the metal rail carries a thin silver highlight',
    colors: ['black', 'deep red'], accent: 'her bare shoulder'
  },
  // ── 티파 (파이널 판타지 VII) — 세븐스 헤븐·바 뒷방·미드가르 골목 ──────────────
  {
    char: 'tifa-lockhart', level: 'L4', tag: '유혹구도', shot: 'upper', title: '세븐스 헤븐 카운터',
    camera: [10, 'mid', 50, 'the bar counter at her waist'],
    outfit: 'a white tank top under a black leather suspender harness, a black pleated skirt and one red glove on her right hand',
    pose: 'leans across the bar with both forearms down and a glass resting between her hands',
    expression: 'Her mouth curves wide and easy, her chin tips up, and her crimson eyes hold the lens with a challenge in them.',
    setting: 'A basement bar with a wooden counter, a chalkboard of prices, and shelves of mismatched bottles behind her.',
    light: 'amber pendant lamps over the counter and a cold spill from the stairwell', reflect: 'the bottle glass scatters small amber dots',
    colors: ['black', 'bone white'], accent: 'her red glove'
  },
  {
    char: 'tifa-lockhart', level: 'L5', tag: '행위묘사', shot: 'upper', title: '바 뒷방의 마사지',
    camera: [4, 'mid', 35, 'the cot frame at her thigh'],
    outfit: 'a black sports bra under an unbuttoned white shirt, the sleeves rolled, black shorts and bare feet',
    pose: 'kneels on the cot with her weight forward and her hands working the air above the sheet',
    expression: 'Her mouth is parted in concentration, a strand of hair sticks to her cheek, and her eyes lift to the lens.',
    setting: 'A storage room behind the bar with crates of bottles, a folding cot, and a bare bulb on a cord.',
    light: 'one bare bulb swinging slightly above the cot', reflect: 'the crate plastic catches a hard white glare',
    colors: ['bone white', 'black'], accent: 'her rolled sleeve'
  },
  {
    char: 'tifa-lockhart', level: 'L4', tag: '분위기', shot: 'full', title: '미드가르의 젖은 골목', ground: 'wet cobbles',
    camera: [5, 'low', 24, 'the pipe at her knee'],
    outfit: 'a white tank top with the hem knotted, a black skirt and red boots laced high, a red glove on one hand',
    pose: 'stands with one boot up on a low pipe and her arms folded loose across her waist',
    expression: 'Her mouth stays flat and steady, her chin turns down the alley, and her eyes cut back toward the lens.',
    setting: 'A Midgar back alley with steam venting from a grate, pipes bundled along the brick, and a neon sign buzzing above the door.',
    light: 'green neon overhead and a warm bulb in the doorway', reflect: 'the wet cobbles break the neon into long green shards',
    colors: ['black', 'crimson'], accent: 'her red glove'
  },
  // ── 2B (니어 오토마타) — 폐허 도시·벙커·숲 ──────────────────────────────────
  {
    char: '2b', level: 'L4', tag: '분위기', shot: 'upper', title: '폐허의 계단',
    camera: [2, 'mid', 85, 'the stair rail at her waist'],
    outfit: 'a black gothic dress with a white feather collar and wide detached sleeves, a black blindfold across her eyes, black thigh-high boots',
    pose: 'stands on the broken steps with one hand on the rail and her sword hung at her back',
    expression: 'Her mouth stays level under the blindfold, her chin lifts slightly, and her head turns as if she were listening.',
    setting: 'A collapsed city block with a stairway open to the sky, rusted rebar in the concrete, and pale grass pushing through the rubble.',
    light: 'flat white daylight from the broken roof', reflect: 'the blindfold keeps a soft matte sheen',
    colors: ['black', 'bone white'], accent: 'her feather collar'
  },
  {
    char: '2b', level: 'L5', tag: '그라비아', shot: 'upper', title: '벙커의 정비대',
    camera: [14, 'mid', 35, 'the console shelf at her hip'],
    outfit: 'a black bodysuit with white panel seams, the front zip drawn down to the sternum over a bone white underlayer, thigh-high boots set aside',
    pose: 'sits on the maintenance bench with one knee drawn up and a data cable coiled in her fingers',
    expression: 'Her mouth rests slightly open, her chin angles toward the cable, and her head tilts a fraction toward the lens.',
    setting: 'A buried android bunker with a console of dead screens, cable trays along the ceiling, and a bench lit by one working strip.',
    light: 'one working strip light and the faint green of standby lamps', reflect: 'the bench steel holds a narrow white line',
    colors: ['black', 'silver'], accent: 'her coiled cable'
  },
  {
    char: '2b', level: 'L4', tag: '분위기', shot: 'full', title: '숲의 캠프', ground: 'moss',
    camera: [7, 'low', 28, 'the fallen log at her boot'],
    outfit: 'a black dress with the feather collar and long sleeves, boots laced to the knee, a short cloak of dark cloth over one shoulder',
    pose: 'stands beside a cold camp with her sword planted point down and both hands resting on the pommel',
    expression: 'Her mouth stays closed, her chin dips toward the empty fire, and her head turns at a sound in the trees.',
    setting: 'A forest clearing with a ring of stones for a fire, a fallen log for a seat, and tall trunks disappearing into mist.',
    light: 'low green light through the canopy and a pale patch of sky', reflect: 'the sword edge catches one thin white line',
    colors: ['black', 'bone white'], accent: 'her sword pommel'
  },
  // ── 라이덴 쇼군 (원신) — 천수각 집무실·다실·발코니 ───────────────────────────
  {
    char: 'raiden-shogun', level: 'L4', tag: '유혹구도', shot: 'upper', title: '천수각의 집무실',
    camera: [6, 'mid', 50, 'the writing desk at her waist'],
    outfit: 'a violet kimono with a deep indigo obi and pale gold cords, the collar drawn back from the nape, the violet hair ornament above one ear',
    pose: 'sits behind the low desk with a brush held upright and a scroll half unrolled',
    expression: 'Her mouth stays still, her chin turns a little to one side, and her amethyst eyes settle on the lens.',
    setting: 'The Tenshukaku audience room with a lacquered desk, folding screens of gold leaf, and the purple crest hung on the far wall.',
    light: 'warm lamplight from paper lanterns and cool light from the open shutter', reflect: 'the lacquer desk mirrors a soft gold band',
    colors: ['violet', 'deep indigo'], accent: 'her hair ornament'
  },
  {
    char: 'raiden-shogun', level: 'L4', tag: '분위기', shot: 'upper', title: '다실의 찻잔',
    camera: [1, 'mid', 85, 'the tatami chest at her knee'],
    outfit: 'a soft violet kimono with the sleeves tied back with a pale gold cord, an indigo under-layer showing at the collar, bare feet on the mat',
    pose: 'kneels beside a tea tray with both hands around a warm cup and her shoulders lowered',
    expression: 'Her mouth relaxes by a degree, her chin dips toward the steam, and her eyes come up over the cup.',
    setting: 'A small tea room with tatami mats, a tokonoma holding one branch of plum, and a paper door slid half open to the garden.',
    light: 'soft garden light through paper and a low iron kettle glow', reflect: 'the tea surface holds a bright ring',
    colors: ['violet', 'pale gold'], accent: 'her corded sleeve'
  },
  {
    char: 'raiden-shogun', level: 'L5', tag: '그라비아', shot: 'full', title: '발코니의 뇌광', ground: 'wood planks',
    camera: [9, 'low', 35, 'the balustrade at her hip'],
    outfit: 'a violet silk kimono drawn off one shoulder over a violet camisole, the obi loosened, the hem trailing on the boards',
    pose: 'stands at the balustrade with one sleeve fallen to her elbow and her braid lifted by the wind',
    expression: 'Her mouth opens on a quiet word, her chin lifts to the sky, and her eyes narrow at a distant flash.',
    setting: 'A high wooden balcony above Inazuma with the city roofs below, a storm building over the sea, and a lantern unlit at the corner.',
    light: 'storm glare from the horizon and one warm lantern at her back', reflect: 'the boards take a faint violet cast',
    colors: ['violet', 'deep indigo'], accent: 'her fallen sleeve'
  },
  // ── 카프카 (붕괴: 스타레일) — 정거장 바·선실·폐광 행성 ──────────────────────
  {
    char: 'kafka', level: 'L5', tag: '유혹구도', shot: 'upper', title: '정거장의 바',
    camera: [15, 'mid', 35, 'the bar rail at her elbow'],
    outfit: 'a long black coat worn open over a burgundy camisole, a violet scarf hanging from one shoulder, black trousers and heeled boots',
    pose: 'sits sideways on a bar stool with one boot hooked on the rail and a low glass turned in her fingers',
    expression: 'Her mouth curves on one side, her chin rests against her shoulder, and her magenta eyes hold the lens lazily.',
    setting: 'A station bar with a curved counter of dark glass, a wall of bottles lit from behind, and a departure board ticking above.',
    light: 'bottle-glow amber behind the counter and a cold board above', reflect: 'the dark glass counter keeps a doubled row of lights',
    colors: ['burgundy', 'violet'], accent: 'her violet scarf'
  },
  {
    char: 'kafka', level: 'L4', tag: '분위기', shot: 'upper', title: '선실의 창',
    camera: [2, 'mid', 50, 'the bunk edge at her hip'],
    outfit: 'a black tank top under an open black shirt, loose trousers, sunglasses pushed up into her hair',
    pose: 'sits on the bunk with her back against the wall and one leg stretched along the mattress',
    expression: 'Her mouth stays closed, her chin tilts down toward the lens, and her eyes half narrow in amusement.',
    setting: 'A small starship cabin with a single porthole, a folded blanket on the bunk, and a stack of cards left on the shelf.',
    light: 'starlight through the porthole and one red standby lamp', reflect: 'the porthole rim catches a thin white edge',
    colors: ['violet', 'black'], accent: 'her sunglasses'
  },
  {
    char: 'kafka', level: 'L4', tag: '그라비아', shot: 'full', title: '폐광 행성의 먼지', ground: 'red dust',
    camera: [11, 'low', 24, 'the ore cart at her thigh'],
    outfit: 'a black coat with the collar up over a burgundy top, dark trousers tucked into boots, a long violet scarf wound at her throat',
    pose: 'stands with one boot on the ore cart and her coat pulled close against the wind',
    expression: 'Her mouth stays easy, her chin turns into the scarf, and her eyes cut toward the lens through the grit.',
    setting: 'A strip-mined plain under a rust-red sky with an abandoned ore cart, broken rails, and dust drifting across the ground.',
    light: 'red dust light and a low sun behind the haze', reflect: 'the cart iron holds a dull copper gleam',
    colors: ['burgundy', 'black'], accent: 'her wrapped scarf'
  },
  // ── 블랙 스완 (붕괴: 스타레일) — 호텔·거울 회랑·응접실 ──────────────────────
  {
    char: 'black-swan', level: 'L5', tag: '유혹구도', shot: 'upper', title: '호텔의 응접 의자',
    camera: [10, 'mid', 50, 'the chair arm at her waist'],
    outfit: 'a black gown with a violet sash and a gold-threaded veil pinned at her crown, one bare shoulder, long gloves to the elbow',
    pose: 'sits in a velvet armchair with her legs crossed and one glove drawn slowly from her fingertips',
    expression: 'Her mouth rests in a knowing line, her chin lowers, and her heavy-lidded eyes stay on the lens.',
    setting: 'A grand hotel lounge with a velvet armchair, a low table of crystal, and heavy drapes gathered at the tall windows.',
    light: 'a chandelier dimmed low and a red lamp at the table', reflect: 'the crystal decanter splits the light into small stars',
    colors: ['violet', 'gold'], accent: 'her gold-threaded veil'
  },
  {
    char: 'black-swan', level: 'L4', tag: '분위기', shot: 'full', title: '거울 회랑의 발소리', ground: 'marble',
    camera: [13, 'low', 28, 'the mirror frame at her knee'],
    outfit: 'a black gown with a long train, a violet shawl over the arms, gold thread at her temples and a thin gold chain at her waist',
    pose: 'walks the corridor with one hand trailing the wall and her train sweeping behind her',
    expression: 'Her mouth stays secretive, her chin turns toward a mirror, and her eyes find the lens in the glass.',
    setting: 'A corridor of tall mirrors with marble underfoot, sconces spaced along the wall, and one curtain left open on the far end.',
    light: 'sconce flames repeated down the glass', reflect: 'the marble floor carries a soft doubled glow',
    colors: ['black', 'violet'], accent: 'her trailing shawl'
  },
  {
    char: 'black-swan', level: 'L4', tag: '그라비아', shot: 'upper', title: '카드 테이블',
    camera: [4, 'mid', 35, 'the table edge at her forearm'],
    outfit: 'a black satin blouse with the collar pinned by a gold brooch, a violet sash at the waist, gold threads woven through her hair',
    pose: 'leans over the card table with one card held up between two fingers and her other hand flat on the felt',
    expression: 'Her mouth tips up at one corner, her chin stays down, and her eyes lift through her lashes.',
    setting: 'A private card room with green felt, a single brass lamp, and a fan of cards laid face down in an arc.',
    light: 'one brass lamp with a green shade', reflect: 'the felt swallows the light and the gold brooch catches it',
    colors: ['black', 'gold'], accent: 'her gold brooch'
  },
  // ── 제인 도 (젠레스 존 제로) — 라멘 바·세이프하우스·네온 골목 ────────────────
  {
    char: 'jane-doe', level: 'L4', tag: '유혹구도', shot: 'upper', title: '라멘 바의 늦은 손님',
    camera: [1, 'mid', 50, 'the counter stool at her hip'],
    outfit: 'a black short-sleeve shirt with the top buttons open over a black tank top, a grey necktie pulled loose, black shorts and fingerless gloves',
    pose: 'sits on a counter stool with her chin on one fist and chopsticks balanced in the other hand',
    expression: 'Her mouth pulls into a pointed grin, her chin tips sideways, and her sharp gold eyes hold the lens.',
    setting: 'A late-night ramen bar with a narrow counter, steam curling off the pots, and paper menus taped to the wall.',
    light: 'warm steam-lit bulbs over the counter and a cold street sign beyond', reflect: 'the broth surface carries a bright wobble of light',
    colors: ['ash pink', 'black'], accent: 'her loosened tie'
  },
  {
    char: 'jane-doe', level: 'L5', tag: '행위묘사', shot: 'upper', title: '세이프하우스의 서류',
    camera: [6, 'mid', 35, 'the desk corner at her thigh'],
    outfit: 'a black bodysuit with the sleeves pushed off her shoulders and a grey shirt hanging open over it, a thin chain belt at her waist',
    pose: 'perches on the desk corner with one leg swung over the edge and a folder balanced on her knee',
    expression: 'Her mouth stays closed in a smirk, her chin drops toward the folder, and her eyes slide up to the lens.',
    setting: 'A safehouse room with a bare desk, a pinned map of the district, and a duffel bag open on the floor.',
    light: 'one desk lamp and the blue glow of a wall screen', reflect: 'the folder gloss returns a cold blue rectangle',
    colors: ['ash pink', 'gold'], accent: 'her chain belt'
  },
  {
    char: 'jane-doe', level: 'L4', tag: '분위기', shot: 'full', title: '네온 골목의 추적', ground: 'wet asphalt',
    camera: [12, 'low', 28, 'the shutter rail at her knee'],
    outfit: 'a black jacket zipped to the chest, black shorts, fingerless gloves and buckled boots, her rat tail flicking behind her',
    pose: 'stands under a shutter with one boot on the kerb and her hands loose at her sides',
    expression: 'Her mouth curls at the corner, her chin turns over her shoulder, and her eyes catch the neon.',
    setting: 'A narrow alley behind a noodle shop with wet asphalt, stacked crates, and a neon sign buzzing in three colours.',
    light: 'pink and green neon on the wet ground', reflect: 'the asphalt drags the sign into a long blur',
    colors: ['ash pink', 'black'], accent: 'her fingerless glove'
  },
  // ── 버니스 (젠레스 존 제로) — 차고·바 카운터·옥상 ───────────────────────────
  {
    char: 'burnice-white', level: 'L4', tag: '유혹구도', shot: 'upper', title: '캘리돈 차고의 불꽃',
    camera: [2, 'mid', 50, 'the workbench at her waist'],
    outfit: 'an orange cropped jacket over a black tank top, a black choker, black shorts and heavy boots, ash smudged on one cheek',
    pose: 'perches on the workbench with a wrench in one hand and a lit burner in the other',
    expression: 'Her mouth splits into a wide grin, her chin lifts, and her red eyes shine with mischief.',
    setting: 'A garage workshop with tools hung in rows, a stripped motorcycle on the lift, and a fireproof mat under the bench.',
    light: 'a work lamp on the bench and the blue flame in her hand', reflect: 'the motorcycle chrome returns a warped orange glow',
    colors: ['orange', 'black'], accent: 'her lit burner'
  },
  {
    char: 'burnice-white', level: 'L5', tag: '그라비아', shot: 'upper', title: '바 카운터의 불쇼',
    camera: [4, 'mid', 35, 'the bar top at her elbow'],
    outfit: 'a black tank top with the neckline pulled off one shoulder, an orange jacket tied at her waist, black shorts and a choker',
    pose: 'leans back on the bar with both elbows up and a pair of bottles held high',
    expression: 'Her mouth is open on a laugh, her chin tips back, and her eyes come down to the lens.',
    setting: 'A loud bar with a mirror behind the counter, a row of spirit bottles, and paper streamers left from a party.',
    light: 'red bar lamps and the white flash of a camera somewhere off frame', reflect: 'the mirror doubles every lamp into a red smear',
    colors: ['orange', 'crimson'], accent: 'her raised bottles'
  },
  {
    char: 'burnice-white', level: 'L4', tag: '분위기', shot: 'full', title: '옥상의 불티', ground: 'tar roof',
    camera: [7, 'low', 24, 'the vent box at her knee'],
    outfit: 'an orange jacket zipped halfway over a black tank top, black shorts, boots and a pair of welding gloves hanging from her belt',
    pose: 'stands on the roof with one boot on a vent box and her face lifted to the sparks she is throwing',
    expression: 'Her mouth is open in delight, her chin high, and her eyes wide and bright.',
    setting: 'A tar rooftop with an AC vent, a water tank, and the city lights rising beyond the parapet.',
    light: 'orange sparks against blue city night', reflect: 'the tar surface catches each spark for a moment',
    colors: ['orange', 'black'], accent: 'her welding glove'
  },
  // ── 위벨 (장송의 프리렌) — 여관방·숲·귀족 서재 ──────────────────────────────
  {
    char: 'ubel', level: 'L4', tag: '분위기', shot: 'upper', title: '여관의 촛대 없는 방',
    camera: [10, 'mid', 50, 'the bed frame at her hip'],
    outfit: 'a deep green travelling robe with the front laced loose over a bone white camisole, the sleeves pushed back, her side ponytail loose',
    pose: 'sits on the edge of the bed with one knee drawn up and a small knife turning in her hand',
    expression: 'Her mouth curves thin and sure, her chin tilts, and her half-lidded eyes consider the lens.',
    setting: 'A stone inn room with a narrow bed, a wash basin on the stand, and the shutter closed against the street.',
    light: 'a lamp on the stand and a thin line under the shutter', reflect: 'the basin water holds a small round light',
    colors: ['deep green', 'bone white'], accent: 'her turning knife'
  },
  {
    char: 'ubel', level: 'L4', tag: '그라비아', shot: 'full', title: '숲의 지름길', ground: 'pine needles',
    camera: [11, 'low', 28, 'the tree root at her boot'],
    outfit: 'a deep green robe with the hem gathered above her boots, a bone white under-layer at the collar, a leather satchel on one hip',
    pose: 'steps over a root with her robe gathered in one hand and her eyes already on the path ahead',
    expression: 'Her mouth sits in a pleased line, her chin turns back over her shoulder, and her eyes narrow with interest.',
    setting: 'A pine forest with a root-tangled path, grey light between the trunks, and a stone marker half swallowed by moss.',
    light: 'cool filtered light from above and a pale opening ahead', reflect: 'the damp roots gleam where the light reaches',
    colors: ['deep green', 'charcoal'], accent: 'her gathered hem'
  },
  {
    char: 'ubel', level: 'L5', tag: '유혹구도', shot: 'upper', title: '서재의 마법서',
    camera: [4, 'mid', 35, 'the reading desk at her waist'],
    outfit: 'a charcoal dress with a deep green shawl slipping from one shoulder, a bone white collar, green light flickering along her fingers',
    pose: 'leans over the desk with one palm flat on an open book and her weight on that arm',
    expression: 'Her mouth parts in delight, her chin lifts, and her eyes catch the green glow.',
    setting: 'A noble library with shelves to the ceiling, a rolling ladder, and a reading desk under a tall arched window.',
    light: 'cool daylight from the arch and a green shimmer off the page', reflect: 'the desk leather holds a narrow window stripe',
    colors: ['charcoal', 'deep green'], accent: 'her slipping shawl'
  },
  // ── 야에 미코 (원신) — 신사 내전·다실·베란다 ────────────────────────────────
  {
    char: 'yae-miko', level: 'L4', tag: '유혹구도', shot: 'upper', title: '나루카미 신사의 내전',
    camera: [6, 'mid', 50, 'the shrine chest at her knee'],
    outfit: 'a white and violet shrine maiden kimono with a gold obi, the sleeves long, the pink hair falling straight, gold fox charms in her hair',
    pose: 'sits on the shrine chest with her legs folded to one side and a fan held closed against her chin',
    expression: 'Her mouth curves with private amusement, her chin rests on the fan, and her violet eyes hold the lens.',
    setting: 'The inner hall of the Grand Narukami Shrine with a lacquered chest, paper lanterns in a row, and the sacred sakura visible past the open door.',
    light: 'lantern glow and a cool spill from the courtyard', reflect: 'the gold obi takes a long warm highlight',
    colors: ['pink', 'violet'], accent: 'her closed fan'
  },
  {
    char: 'yae-miko', level: 'L4', tag: '분위기', shot: 'upper', title: '다실의 찻잔과 꼬리',
    camera: [1, 'mid', 85, 'the tea table edge at her waist'],
    outfit: 'a violet kimono with a pink under-collar, the fox ears tall above her head, a gold charm dangling at one ear',
    pose: 'kneels at the tea table with a cup raised and her fox tail curled around one hip',
    expression: 'Her mouth tips at the corner, her chin settles, and her eyes watch the lens over the cup.',
    setting: 'A shrine tea room with tatami, a hanging scroll of a fox, and a porcelain set laid on a black tray.',
    light: 'soft courtyard light through shoji', reflect: 'the porcelain rim holds a white crescent',
    colors: ['violet', 'pink'], accent: 'her dangling ear charm'
  },
  {
    char: 'yae-miko', level: 'L5', tag: '그라비아', shot: 'full', title: '베란다의 밤 벚꽃', ground: 'wood boards',
    camera: [9, 'low', 35, 'the veranda post at her hip'],
    outfit: 'a pink and violet kimono drawn back from the shoulders over a violet camisole, the obi loosened, the hem pooling on the boards',
    pose: 'kneels on the veranda with one sleeve fallen and a sakura branch held across her shoulder',
    expression: 'Her mouth opens on a quiet laugh, her chin turns into the branch, and her eyes come back to the lens.',
    setting: 'A shrine veranda at night with a sakura tree in bloom, stone lanterns lit below, and the mountain dark beyond.',
    light: 'stone lantern amber and cold night air', reflect: 'the boards catch a soft amber sheen',
    colors: ['pink', 'gold'], accent: 'her sakura branch'
  },
  // ── 미사토 (신세기 에반게리온) — 브리핑룸·아파트 ─────────────────────────────
  {
    char: 'katsuragi-misato', level: 'L4', tag: '유혹구도', shot: 'upper', title: 'NERV 브리핑룸의 야근',
    camera: [10, 'mid', 50, 'the console desk at her hip'],
    outfit: 'a red NERV jacket worn open over a black camisole, a black skirt and a silver cross pendant at her throat',
    pose: 'sits on the console desk with one leg crossed and a tablet resting on her knee',
    expression: 'Her mouth pulls into a tired smile, her chin tips down, and her brown eyes stay warm on the lens.',
    setting: 'A NERV briefing room with a bank of dead monitors, a coffee cup ringed on the desk, and a ceiling light buzzing overhead.',
    light: 'one ceiling panel and the blue standby glow of the monitors', reflect: 'the tablet glass returns a pale blue wash',
    colors: ['purple', 'deep red'], accent: 'her silver pendant'
  },
  {
    char: 'katsuragi-misato', level: 'L5', tag: '그라비아', shot: 'full', title: '아파트의 늦은 맥주', ground: 'floor mat',
    camera: [5, 'low', 28, 'the low table at her knee'],
    outfit: 'a purple tank top and loose shorts, an unzipped red jacket falling off one shoulder, bare feet on the mat',
    pose: 'sits on the floor with her back against the sofa and a can balanced on one knee',
    expression: 'Her mouth curves loose, her head drops back on the cushion, and her eyes find the lens sideways.',
    setting: 'A messy apartment with takeout boxes on the low table, a jacket over the sofa arm, and the balcony door open on the night.',
    light: 'a standing lamp and the orange street glow through the open door', reflect: 'the can top holds a small white star',
    colors: ['purple', 'khaki'], accent: 'her can'
  },
  // ── 모토코 (공각기동대) — 펜트하우스·부두 ────────────────────────────────────
  {
    char: 'kusanagi-motoko', level: 'L5', tag: '유혹구도', shot: 'upper', title: '펜트하우스의 단말',
    camera: [2, 'mid', 50, 'the window frame at her hip'],
    outfit: 'an indigo combat suit unzipped to the collarbone over a black bodysuit, the sleeves stripped to the waist, a cable port at her neck',
    pose: 'stands at the glass with one shoulder turned and a hand resting on the frame',
    expression: 'Her mouth stays level, her chin turns over her shoulder, and her crimson-violet eyes hold the lens.',
    setting: 'A glass-walled penthouse above a night city with a low couch behind her, a terminal blinking on the desk, and the skyline pressing in.',
    light: 'city light from below and the cool blue of the terminal', reflect: 'the glass doubles the skyline in a dim second layer',
    colors: ['indigo', 'violet'], accent: 'her cable port'
  },
  {
    char: 'kusanagi-motoko', level: 'L4', tag: '분위기', shot: 'full', title: '비 온 뒤의 부두', ground: 'wet concrete',
    camera: [12, 'low', 24, 'the bollard at her boot'],
    outfit: 'a black jacket zipped to the throat over an indigo top, dark trousers and boots, a rifle slung behind her shoulder',
    pose: 'stands at the pier edge with one boot on a bollard and the water black below',
    expression: 'Her mouth stays flat, her chin turns along the pier, and her eyes cut to the lens without warmth.',
    setting: 'A working pier after rain with containers stacked along the quay, a crane arm overhead, and the harbour lights smeared on the water.',
    light: 'harbour lamps through wet air and a cold sky', reflect: 'the puddles carry the crane in a broken line',
    colors: ['indigo', 'black'], accent: 'her rifle sling'
  },
  // ── 아를레키노 (원신) — 서재·저택 회랑 ──────────────────────────────────────
  {
    char: 'arlecchino', level: 'L5', tag: '유혹구도', shot: 'upper', title: '하스 오브 더 하스의 서재',
    camera: [15, 'mid', 35, 'the desk lip at her hip'],
    outfit: 'a black tailcoat over a bone white shirt with the collar open above a black camisole, a crimson glove on her right hand, her white-and-black ponytail low over one shoulder',
    pose: 'leans on the desk with her gloved hand flat on a ledger and her weight on that arm',
    expression: 'Her mouth stays flat, her chin lowers, and her red cross-pupiled eyes pin the lens.',
    setting: 'The House of the Hearth study with a heavy desk, shelves of ledgers, and a single lamp burning against the dark wood.',
    light: 'one lamp on the desk and the embers of a hearth', reflect: 'the ledger cover keeps a dull red edge',
    colors: ['black', 'bone white'], accent: 'her crimson glove'
  },
  {
    char: 'arlecchino', level: 'L4', tag: '분위기', shot: 'full', title: '저택 회랑의 그림자', ground: 'stone tiles',
    camera: [8, 'low', 28, 'the column base at her knee'],
    outfit: 'a black coat with the collar high, a bone white waistcoat beneath, black trousers and boots, the crimson glove on one hand',
    pose: 'walks the corridor with one hand behind her back and the coat swinging at her heels',
    expression: 'Her mouth stays set, her chin turns a fraction, and her eyes slide toward the lens.',
    setting: 'A Snezhnayan manor corridor with stone columns, a row of closed doors, and the tall windows shuttered against the snow.',
    light: 'cold light seeping round the shutters and a warm sconce', reflect: 'the stone tiles hold a pale reflection of the sconce',
    colors: ['black', 'bone white'], accent: 'her high collar'
  },
  // ── 카멜리아 (명조: 워더링 웨이브) — 극장·동백 정원 ─────────────────────────
  {
    char: 'camellya', level: 'L5', tag: '그라비아', shot: 'upper', title: '폐허 극장의 무대',
    camera: [4, 'mid', 35, 'the stage edge at her knee'],
    outfit: 'a bone white dress with crimson ribbons at the waist and shoulders, a red camellia tucked above one ear, her white-crimson hair loose',
    pose: 'sits on the stage edge with her legs hanging down and a ribbon wound around one wrist',
    expression: 'Her mouth curves wide and feral, her chin lifts, and her ruby eyes hold the lens.',
    setting: 'An abandoned theatre with a sagging curtain, rows of broken seats, and a single spotlight still burning above the stage.',
    light: 'one spotlight from above and the red of the exit sign', reflect: 'the stage boards keep a long white stripe',
    colors: ['bone white', 'crimson'], accent: 'her red camellia'
  },
  {
    char: 'camellya', level: 'L4', tag: '분위기', shot: 'full', title: '동백 정원의 비', ground: 'fallen petals',
    camera: [7, 'low', 28, 'the stone basin at her knee'],
    outfit: 'a bone white dress with the hem dark with rain, a crimson sash trailing, bare arms and a single red camellia in her hair',
    pose: 'stands in the rain with her arms open and her face turned up to the sky',
    expression: 'Her mouth is open in a laugh, her chin high, and her eyes shut against the water.',
    setting: 'A walled garden of camellia bushes with a stone basin, fallen petals on the path, and the wall dark with rain.',
    light: 'grey rain light and the red of the blossoms', reflect: 'the basin water shakes the blossoms into red streaks',
    colors: ['crimson', 'black'], accent: 'her wet sash'
  },
  // ── 스카사하 (Fate/Grand Order) — 요새 성벽·룬 훈련장 ────────────────────────
  {
    char: 'scathach', level: 'L4', tag: '유혹구도', shot: 'upper', title: '그림자 요새의 성벽',
    camera: [10, 'mid', 50, 'the battlement at her waist'],
    outfit: 'a wine red bodysuit with dark straps at the shoulders and a silver chain across her shoulder guard, a spear planted at her side',
    pose: 'leans on the battlement with one hip against the stone and her spear held loose in one hand',
    expression: 'Her mouth curves on one side, her chin turns to the wind, and her crimson eyes come back to the lens.',
    setting: 'The Land of Shadows fortress with black stone battlements, a dead plain below, and red sky burning at the horizon.',
    light: 'red sky glow and the cold stone shadow', reflect: 'the spear head catches a single red point',
    colors: ['wine red', 'silver'], accent: 'her spear'
  },
  {
    char: 'scathach', level: 'L5', tag: '행위묘사', shot: 'upper', title: '룬 훈련장의 불빛',
    camera: [1, 'mid', 85, 'the rack of spears at her shoulder'],
    outfit: 'a wine red bodysuit with the shoulder straps loosened, a silver chain hanging across her collarbone, runes glowing red along one forearm',
    pose: 'stands at the spear rack with one arm raised and runes burning above her palm',
    expression: 'Her mouth parts, her chin drops toward her hand, and her eyes look through the glow at the lens.',
    setting: 'A training hall of black stone with racks of spears, a rune circle burned into the floor, and shadows deep in the rafters.',
    light: 'red rune light from her palm and a low brazier', reflect: 'the polished spear heads hold small red pinpoints',
    colors: ['wine red', 'black'], accent: 'her burning runes'
  }
];

/**
 * v100(2026-12-11) — 카드 내용과 '모든 의상이 제자리에' 가드가 부딪히는 장면.
 *
 * 이 장면들은 의상 블록이 어깨 노출·지퍼·단추·넥타이 이완을 이미 서술한다. 그래서
 * `every garment stays fully in place and opaque` 가드는 같은 카드에서 정면으로 모순된다.
 * 수위·포즈·의상은 그대로 두고 편집증적 가드 문장만
 * `nothing is removed and no skin beyond the described neckline and shoulders is shown.` 으로 바꾼다
 * (설계안 v1 §2.5·§7.3 판단).
 */
export const SOLO_CONTENT_GUARD_TITLES = new Set([
  '브리핑룸의 지도', '옥상의 바람', '휴게실의 라커', '바 뒷방의 마사지', '벙커의 정비대',
  '발코니의 뇌광', '베란다의 밤 벚꽃', '정거장의 바', '선실의 창', '폐광 행성의 먼지',
  '라멘 바의 늦은 손님', '아파트의 늦은 맥주', '펜트하우스의 단말', '룬 훈련장의 불빛'
]);
