// v92(2026-12-10) 원작 재현 카드 데이터 — 성민 님 지시 3번.
//
// 성민 님 지시(세린 부전달): 「원작 의상·원작 배경·전투 장면 재현 비중을 높여라. 호시노·시로코·
// 아리스 등 기존 주요 캐릭터. 그리고 원작 의상이나 인물들을 활용한 유혹·성관계 암시 같은 성인
// 프롬프트도 성인 캐릭터 위주로 추가해라.」
//
// 이 파일은 카드 본문을 직접 담지 않고 **장면 재료**만 담는다. 조립은
// `scripts/generate-anime-v92.mjs`가 하고, 정본 아이덴티티(DNA·가드)는 `anime-identity.mjs`에서
// 그대로 가져온다. 기존 카드는 한 장도 고치지 않는다(추가만 한다).
//
// 규칙
//  - 미성년·학생 캐릭터(호시노·시로코·아리스·미카)는 일반 카드만. 성인 컷 0.
//  - 일반 카드 의상 색은 캐릭터 시그니처 3색 안에서만. 소품·배경은 원작 소재.
//  - 성인 카드는 성인 캐릭터만. 내면(브라·캐미솔·보디수트 등)을 입혀 앞가슴을 가리고,
//    L6은 뒷모습으로만 쓴다(성기·유륜 어휘 0, 다리 벌림 금지).
//  - 카메라는 `거리 · 앵글 · 렌즈 · 위 크롭 · 아래 크롭 · 시점 근거` 3층 문장으로 조립한다.
//    미성년 캐릭터는 하이앵글을 쓰지 않는다(6.5등신 머리가 커 보이는 원인).

// ── 일반(원작 재현) 카드 ──────────────────────────────────────────────────────
// camera: [DISTANCES 인덱스, 앵글(mid|low), LENSES 값, 시점 근거]
export const GENERAL_V92 = [
  // 호시노 — 아비도스 대책위원회
  {
    char: 'hoshino', kind: '원작 의상', tag: 'abydos uniform', shot: 'upper',
    title: '아비도스 교복',
    camera: [2, 'mid', 85, 'the desk edge at her hip'],
    outfit: 'a white short-sleeved blouse with a navy necktie, a navy pleated skirt and white canvas sneakers, a navy hair clip above one ear',
    pose: 'sits on the edge of a school desk with her elbows on her knees and turns a pencil between two fingers',
    expression: 'Her mouth rests in a lazy half smile, her chin settles on one palm, and her eyes drift toward the window.',
    setting: 'An Abydos classroom with desks pushed into two rows, a chalkboard of half-erased equations, and a drift of sand along the window frame. The back wall stops short of the ceiling.',
    light: 'late morning sun through dusty glass', reflect: 'the chalkboard gives back a soft grey sheen',
    colors: ['white', 'navy'], accent: 'her necktie'
  },
  {
    char: 'hoshino', kind: '원작 의상', tag: 'after-school hoodie', shot: 'full',
    title: '후드 집업', ground: 'paving',
    camera: [15, 'mid', 50, 'the bicycle rack at her thigh'],
    outfit: 'an oversized navy hoodie over a white tee, faded navy shorts and white running shoes, a thin pink cord around her wrist',
    pose: 'walks with both hands pushed into her hoodie pocket and one shoulder dipped forward',
    expression: 'Her mouth stays closed and easy, her chin tilts down toward the path, and her eyes watch her own shoes.',
    setting: 'A paved school lane beside a bicycle rack, a watering can left on the low wall, and the desert bleeding pale at the horizon. Open air fills the top of the frame.',
    light: 'flat afternoon light with a warm edge', reflect: 'the painted wall throws back a dull glow',
    colors: ['navy', 'white'], accent: 'her hood cord'
  },
  {
    char: 'hoshino', kind: '원작 의상', tag: 'council room', shot: 'upper',
    title: '대책위 재킷',
    camera: [10, 'mid', 35, 'the folding table at her elbow'],
    outfit: 'a navy blazer over a white shirt with the tie loosened, a navy skirt and white socks in loafers, a pink sticker on the lapel',
    pose: 'leans back in a folding chair with one ankle crossed over the other knee and a stack of forms in one hand',
    expression: 'Her mouth quirks at one corner, her chin lifts off her collar, and her eyes slide toward the door.',
    setting: 'The Abydos student council room with a single ceiling fan, cardboard boxes stacked against the wall, and a map of the district pinned over a cracked patch. The ceiling is left in shadow.',
    light: 'a single warm bulb and the fan blade cutting it', reflect: 'the laminate table carries a thin band of glare',
    colors: ['navy', 'white'], accent: 'her loosened tie'
  },
  {
    char: 'hoshino', kind: '원작 배경', tag: 'abydos ruins', shot: 'full',
    title: '폐허 거리', ground: 'sand',
    camera: [4, 'low', 28, 'the buried bus step at her knee'],
    outfit: 'a white shirt with rolled sleeves, a navy necktie worn loose, a navy skirt and white sneakers dusted with sand',
    pose: 'stands at the open door of a half-buried bus and rests one hand on its rusted frame',
    expression: 'Her mouth stays level, her chin turns after a sound down the street, and her eyes narrow against the glare.',
    setting: 'A ruined Abydos street with a bus sunk to its windows in sand, a bent road sign, and shell-pocked walls on both sides. The sky opens wide above the rubble.',
    light: 'hard noon sun and long blue shadows', reflect: 'the bus chrome throws a white splinter of light',
    colors: ['white', 'navy'], accent: 'her rolled sleeve'
  },
  {
    char: 'hoshino', kind: '원작 배경', tag: 'desert highway', shot: 'wide',
    title: '사막 고속도로', ground: 'asphalt',
    camera: [11, 'mid', 24, 'the guardrail at her waist'],
    outfit: 'a white tank top under an open navy shirt, navy shorts and white sneakers, a pink bandana tied at her wrist',
    pose: 'leans back against the guardrail with both elbows hooked over it and one knee bent',
    expression: 'Her mouth opens on a slow breath, her chin tips up to the sky, and her eyes follow a distant dust trail.',
    setting: 'A two-lane desert highway running to a white horizon, a toppled mile marker at her feet, and heat shimmer rising off the asphalt. The sky holds the upper half alone.',
    light: 'low sun raking across the asphalt', reflect: 'the asphalt mirrors a hot white streak',
    colors: ['white', 'navy'], accent: 'her bandana'
  },
  {
    char: 'hoshino', kind: '전투', tag: 'rooftop firefight', shot: 'upper',
    title: '옥상 엄호',
    camera: [6, 'low', 35, 'the parapet at her waist'],
    outfit: 'a white shirt with the sleeves rolled to the elbow, a navy necktie, a navy skirt and white sneakers, a canvas strap across her chest',
    pose: 'braces a pump shotgun against her shoulder and racks the slide with her free hand',
    expression: 'Her mouth presses flat, her chin tucks behind the stock, and her eyes stay locked down the sight line.',
    setting: 'A school rooftop with a low parapet, a water tank on steel legs, and empty shell casings scattered on the concrete. The sky is a hard blank above her.',
    light: 'flat daylight and a burst of muzzle glare', reflect: 'the water tank flashes a dull highlight',
    colors: ['white', 'navy'], accent: 'her canvas strap'
  },
  {
    char: 'hoshino', kind: '전투', tag: 'sandstorm cover', shot: 'full',
    title: '모래 폭풍 엄폐', ground: 'grit',
    camera: [9, 'low', 50, 'the broken block at her feet'],
    outfit: 'a white blouse with the cuffs buttoned, a navy skirt over white shorts, white sneakers and a pink scarf wrapped across her mouth',
    pose: 'crouches behind a broken concrete block and feeds shells into the shotgun one at a time',
    expression: 'Her mouth hides behind the scarf, her chin dips to her chest, and her eyes cut toward the open street.',
    setting: 'A street corner swallowed by blowing sand, a fallen traffic light half-buried nearby, and a wall of grit closing the view at both ends. The air itself fills the frame.',
    light: 'diffused sand light in a brown haze', reflect: 'the shotgun barrel keeps one bright line',
    colors: ['white', 'navy'], accent: 'her scarf'
  },
  {
    char: 'hoshino', kind: '원작 배경', tag: 'underground archive', shot: 'upper',
    title: '지하 기록고',
    camera: [13, 'mid', 28, 'the filing shelf at her shoulder'],
    outfit: 'a white shirt with the collar open, a navy necktie hanging loose, a navy skirt and white shoes, a lantern hooked on her belt',
    pose: 'stands between two filing shelves with one drawer pulled open and a folder balanced on her forearm',
    expression: 'Her mouth stays small and still, her chin lowers to the folder, and her eyes move along a line of dates.',
    setting: 'An underground archive below the school with steel shelves, labelled boxes, and a bare bulb swinging at the far end. The ceiling presses low over the aisle.',
    light: 'one bare bulb and the lantern at her belt', reflect: 'damp concrete holds a dim gold pool',
    colors: ['white', 'navy'], accent: 'her lantern hook'
  },

  // 시로코 — 아비도스, 자전거와 저격
  {
    char: 'shiroko', kind: '원작 의상', tag: 'abydos uniform', shot: 'upper',
    title: '아비도스 교복',
    camera: [3, 'mid', 50, 'the window ledge at her hip'],
    outfit: 'a white blouse with a blue ribbon tie, a navy pleated skirt and white sneakers, a thin blue hair tie at her nape',
    pose: 'stands at an open window with both hands braced on the sill and looks out over the yard',
    expression: 'Her mouth sits in a flat line, her chin lifts a little, and her eyes track something small in the distance.',
    setting: 'A classroom wall of windows with one pane propped open, a row of empty lockers behind her, and sand heaped against the outer wall. The far ceiling stays out of the crop.',
    light: 'clear morning light from the side', reflect: 'the glass throws a pale square on the floor',
    colors: ['white', 'navy'], accent: 'her ribbon tie'
  },
  {
    char: 'shiroko', kind: '원작 의상', tag: 'bicycle', shot: 'full',
    title: '자전거', ground: 'grit',
    camera: [7, 'mid', 35, 'the bicycle pedal at her knee'],
    outfit: 'a white shirt with the sleeves pushed up, a navy skirt and blue sneakers, a blue scarf knotted at her throat',
    pose: 'straddles her bicycle at the school gate with one foot on the pedal and both hands on the bars',
    expression: 'Her mouth stays closed, her chin turns over her shoulder, and her eyes hold the road behind her.',
    setting: 'A school gate of rusted bars with a bicycle leaning at the curb, a canvas bag strapped to the rear rack, and the desert road running past. Open sky sits above the gate.',
    light: 'early sun and long thin shadows', reflect: 'the bicycle bell catches one bright point',
    colors: ['white', 'navy'], accent: 'her scarf knot'
  },
  {
    char: 'shiroko', kind: '원작 배경', tag: 'abydos highway', shot: 'wide',
    title: '사막 도로', ground: 'tarmac',
    camera: [5, 'low', 24, 'the road line at her boots'],
    outfit: 'a white blouse with a blue ribbon, a navy skirt and blue boots, a canvas belt around her waist',
    pose: 'walks the centre line of an empty highway with her shadow thrown long to one side',
    expression: 'Her mouth stays neutral, her chin drops toward the road, and her eyes narrow at the horizon.',
    setting: 'A cracked highway crossing open desert, a dead streetlight leaning at the shoulder, and heat lines rising off the tarmac. The emptiness runs to both edges.',
    light: 'hard sun low behind her', reflect: 'the tarmac keeps a soft silver sheen',
    colors: ['white', 'navy'], accent: 'her canvas belt'
  },
  {
    char: 'shiroko', kind: '원작 배경', tag: 'abandoned classroom', shot: 'upper',
    title: '폐교 교실',
    camera: [9, 'mid', 28, 'the desk frame at her hip'],
    outfit: 'a white shirt with a blue tie, a navy skirt and white sneakers, a blue armband on one sleeve',
    pose: 'sits sideways on a desk with one leg swinging and a folded map open across her lap',
    expression: 'Her mouth relaxes by a degree, her chin tips toward the map, and her eyes move across the marked streets.',
    setting: 'An abandoned classroom with desks tipped on their sides, wind pushing a curtain through a broken window, and sand on the floorboards. The ceiling sags out of the top of the frame.',
    light: 'soft light through a broken window cut by a moving curtain', reflect: 'the floorboards hold a pale strip of light',
    colors: ['white', 'navy'], accent: 'her armband'
  },
  {
    char: 'shiroko', kind: '원작 배경', tag: 'underground server room', shot: 'upper',
    title: '지하 서버실',
    camera: [13, 'mid', 35, 'the rack rail at her elbow'],
    outfit: 'a white blouse with the top button open, a navy skirt and white shoes, a blue lanyard around her neck',
    pose: 'stands at an open server rack with a cable coiled over one forearm and a panel light blinking beside her',
    expression: 'Her mouth stays quiet, her chin lowers toward the panel, and her eyes move from light to light.',
    setting: 'A narrow server room under the school with racks down both sides, dust in the cooling fans, and a bundle of cables taped along the floor. The aisle closes tight behind her.',
    light: 'cool panel glow against a warm service lamp', reflect: 'the rack door mirrors a blue grid',
    colors: ['white', 'navy'], accent: 'her lanyard'
  },
  {
    char: 'shiroko', kind: '전투', tag: 'prone overwatch', shot: 'wide',
    title: '저격 엄호', ground: 'roof gravel',
    camera: [8, 'low', 50, 'the bipod legs on the ledge'],
    outfit: 'a white blouse with the sleeves down, a navy skirt with white shorts beneath, blue boots and a blue armband',
    pose: 'lies prone on a rooftop ledge with the rifle bipod planted and one eye behind the scope',
    expression: 'Her mouth stays shut against the stock, her chin presses the cheek rest, and her eyes fix down the glass.',
    setting: 'A rooftop ledge above a ruined block, a spent casing next to the bipod, and the street laid out far below. The sky is a flat sheet above the parapet.',
    light: 'hard overhead sun and a hard shadow line', reflect: 'the scope lens holds a white glint',
    colors: ['white', 'navy'], accent: 'her boot lace'
  },
  {
    char: 'shiroko', kind: '전투', tag: 'street cover', shot: 'upper',
    title: '거리 사격',
    camera: [15, 'low', 35, 'the doorway frame at her hip'],
    outfit: 'a white shirt with rolled sleeves, a navy necktie, a navy skirt and blue boots, a blue scarf pulled up to her chin',
    pose: 'stands at the edge of a doorway with the rifle stock in her shoulder and her finger straight along the guard',
    expression: 'Her mouth is hidden behind the scarf, her chin stays low, and her eyes stay wide and fixed.',
    setting: 'A ruined street corner with sand drifted against a shop front, a fallen awning overhead, and empty road beyond the doorway. The wall fills the near edge.',
    light: 'bright sun and deep door shadow', reflect: 'the shop glass keeps one dull plate',
    colors: ['white', 'navy'], accent: 'her scarf edge'
  },
  {
    char: 'shiroko', kind: '원작 의상', tag: 'schoolyard run', shot: 'full',
    title: '교정 달리기', ground: 'track',
    camera: [2, 'mid', 24, 'the track line under her shoes'],
    outfit: 'a white tee under a navy track jacket, navy shorts and white running shoes, a blue headband across her brow',
    pose: 'runs along the track with her arms loose and one foot lifting off the line',
    expression: 'Her mouth parts on a breath, her chin stays level, and her eyes look past the camera.',
    setting: 'A school running track beside a dry field, a bench and a line of water bottles at the edge, and sand blowing low across the lane. The sky stays open above the fence.',
    light: 'low afternoon sun from the west', reflect: 'the track surface gives back a warm sheen',
    colors: ['white', 'navy'], accent: 'her headband'
  },

  // 아리스 — 밀레니엄 사이언스
  {
    char: 'aris', kind: '원작 의상', tag: 'millennium uniform', shot: 'upper',
    title: '밀레니엄 교복',
    camera: [2, 'mid', 85, 'the lab bench edge at her waist'],
    outfit: 'a white tailored blazer over a white shirt, a navy ribbon tie, a navy pleated skirt and navy loafers, a white headband over her crown',
    pose: 'stands behind a lab bench with a game console held against her chest and both elbows tucked in',
    expression: 'Her mouth curls into a small round smile, her chin lifts with open delight, and her eyes stay bright and fixed on something bright.',
    setting: 'A Millennium classroom of white lab benches, a stack of game cartridges at one corner, and a wall screen showing a blue grid. The ceiling runs clean above her.',
    light: 'clean overhead light and soft fill', reflect: 'the bench surface mirrors a pale blue block',
    colors: ['white', 'navy'], accent: 'her ribbon tie'
  },
  {
    char: 'aris', kind: '원작 의상', tag: 'arcade', shot: 'upper',
    title: '게임센터',
    camera: [3, 'mid', 35, 'the cabinet ledge at her hip'],
    outfit: 'a white blouse under a navy sleeveless vest, a navy skirt and white sneakers, a white headband over her crown',
    pose: 'leans into an arcade cabinet with both hands on the control stick and her shoulder braced on the glass',
    expression: 'Her mouth opens in a small gasp, her chin tips toward the screen, and her eyes track the light across it.',
    setting: 'A dim game centre with rows of cabinets, a token cup on the ledge, and blue screen light washing the aisle. The ceiling is lost above the cabinets.',
    light: 'blue cabinet glow and a warm lamp down the aisle', reflect: 'the screen light paints her collar',
    colors: ['white', 'navy'], accent: 'her token cup'
  },
  {
    char: 'aris', kind: '원작 배경', tag: 'millennium courtyard', shot: 'full',
    title: '밀레니엄 교정', ground: 'paving',
    camera: [5, 'low', 28, 'the planter rim at her knee'],
    outfit: 'a white blazer over a white shirt with a navy ribbon, a navy skirt and navy loafers, a book under one arm',
    pose: 'stands on a clean paved courtyard with her weight on one hip and her free hand shading her eyes',
    expression: 'Her mouth forms a soft open curve, her chin lifts into the light, and her eyes widen at the towers above.',
    setting: 'A Millennium courtyard of pale paving and glass towers, a planter of trimmed shrubs at the edge, and a copper plaque near her elbow. The towers cut the sky into strips.',
    light: 'bright reflected daylight off the glass', reflect: 'the paving holds a cool white glare',
    colors: ['white', 'navy'], accent: 'her book spine'
  },
  {
    char: 'aris', kind: '원작 배경', tag: 'library', shot: 'upper',
    title: '도서실',
    camera: [10, 'mid', 50, 'the shelf upright at her shoulder'],
    outfit: 'a white shirt under a navy cardigan, a navy skirt and white shoes, a white headband holding her fringe',
    pose: 'sits on the floor between two shelves with a book open across her knees and a finger under a line',
    expression: 'Her mouth moves around a silent word, her chin drops toward the page, and her eyes stay wide and still.',
    setting: 'A quiet library aisle with tall shelves, a step stool at the far end, and a reading lamp on the floor beside her. The shelf tops close the frame above.',
    light: 'low reading-lamp glow in a dim aisle', reflect: 'the polished floor carries a thin gold line',
    colors: ['white', 'navy'], accent: 'her cardigan button'
  },
  {
    char: 'aris', kind: '원작 배경', tag: 'ruined street', shot: 'wide',
    title: '폐허 지구', ground: 'rubble',
    camera: [11, 'low', 24, 'the rubble rise at her feet'],
    outfit: 'a white shirt with the sleeves rolled, a navy skirt over white shorts, navy boots and a white headband',
    pose: 'stands on a heap of broken concrete with one hand raised flat above her brow and the other loose at her side',
    expression: 'Her mouth stays slightly open, her chin turns along the street, and her eyes search the gaps between buildings.',
    setting: 'A collapsed city block with rebar bent out of broken walls, a dead vending machine on its side, and dust hanging in the air. The sky runs wide over the wreckage.',
    light: 'hazy sunlight through dust', reflect: 'the vending glass holds a dull shine',
    colors: ['white', 'navy'], accent: 'her rolled cuff'
  },
  {
    char: 'aris', kind: '전투', tag: 'railgun charge', shot: 'upper',
    title: '레일건 충전',
    camera: [6, 'low', 35, 'the barricade at her waist'],
    outfit: 'a white combat blouse with a navy harness, a navy skirt and navy boots, a white headband across her brow',
    pose: 'braces a long railgun on a barricade with both hands and watches the coils light along the barrel',
    expression: 'Her mouth presses thin, her chin tucks behind the sight, and her eyes narrow against the glow.',
    setting: 'A shattered street junction with a barricade of sandbags, a fallen sign across the road, and dust drifting through the light. Ruined towers rise behind her.',
    light: 'cold coil light on a warm dusty street', reflect: 'the barrel throws a thin white line',
    colors: ['white', 'navy'], accent: 'her harness clip'
  },
  {
    char: 'aris', kind: '전투', tag: 'support fire', shot: 'full',
    title: '엄호 사격', ground: 'dust',
    camera: [8, 'low', 50, 'the sandbag line at her shoes'],
    outfit: 'a white shirt under a navy chest rig, a navy skirt, white knee socks in navy boots and a white headband over her crown',
    pose: 'kneels behind sandbags with the railgun propped on the top bag and one hand steadying the stock',
    expression: 'Her mouth sets into a determined line, her chin drops to the sight, and her eyes stay on the far street.',
    setting: 'A defended checkpoint of stacked sandbags, a broken barrier arm beside her, and the road running away between ruined buildings. The skyline stays jagged and open.',
    light: 'hard afternoon sun and a deep shadow behind', reflect: 'the railgun housing catches a white edge',
    colors: ['white', 'navy'], accent: 'her chest rig strap'
  },
  {
    char: 'aris', kind: '원작 의상', tag: 'night game', shot: 'upper',
    title: '한밤 게임',
    camera: [13, 'mid', 28, 'the low table edge at her knee'],
    outfit: 'a white tee under an unzipped navy hoodie, navy shorts and white socks, a white headband holding her fringe back',
    pose: 'sits cross-legged at a low table with a controller in both hands and the screen reflected in her eyes',
    expression: 'Her mouth is a small soft curve, her chin rests near her collar, and her eyes stay locked on the light.',
    setting: 'A small dorm room at night with a low table, a cushion at her back, and a monitor throwing blue across the wall. The dark corner swallows the rest of the room.',
    light: 'blue monitor glow and one dim desk lamp', reflect: 'the tabletop keeps a pale screen ghost',
    colors: ['white', 'navy'], accent: 'her hoodie zip'
  },

  // 미카 — 트리니티
  {
    char: 'misono-mika', kind: '원작 의상', tag: 'trinity uniform', shot: 'upper',
    title: '트리니티 교복',
    camera: [2, 'mid', 50, 'the pew back at her waist'],
    outfit: 'a white blouse with a pastel pink ribbon, a pastel pink skirt and white shoes, a small gold clasp at her collar',
    pose: 'stands in a chapel aisle with both hands folded behind her back and her shoulders square',
    expression: 'Her mouth opens in a bright smile, her chin lifts toward the window, and her eyes shine wide.',
    setting: 'A Trinity chapel aisle of pale stone columns, wooden pews on both sides, and tall windows of colored glass above the altar. The vaulted ceiling rises out of the crop.',
    light: 'colored light from tall glass falling in bands', reflect: 'the polished floor holds a long blue reflection',
    colors: ['white', 'pastel pink'], accent: 'her ribbon'
  },
  {
    char: 'misono-mika', kind: '원작 의상', tag: 'trinity garden', shot: 'full',
    title: '대성당 정원', ground: 'gravel',
    camera: [5, 'low', 35, 'the hedge line at her knee'],
    outfit: 'a white summer dress with pastel pink trim, white sandals and a gold hair ribbon, a small white parasol over one shoulder',
    pose: 'walks a gravel path between hedges with the parasol tipped back and one hand brushing the top of the hedge',
    expression: 'Her mouth curves up with her eyes nearly closed, her chin turns over her shoulder, and her gaze comes back to the camera.',
    setting: 'A formal garden beside a stone cathedral, low hedges cut in straight lines, a fountain behind her, and white doves on the path. The towers fill the sky behind.',
    light: 'bright open daylight with a soft edge', reflect: 'the fountain water throws a bright scatter',
    colors: ['white', 'pastel pink'], accent: 'her parasol rim'
  },
  {
    char: 'misono-mika', kind: '원작 배경', tag: 'cathedral hall', shot: 'upper',
    title: '성당 회랑',
    camera: [10, 'mid', 28, 'the column base at her hip'],
    outfit: 'a white blouse tied with a pastel pink sash, a pleated pastel pink skirt, white shoes and a gold cross pin on her chest',
    pose: 'leans against a stone column with her arms folded and one white wing brushed against the stone',
    expression: 'Her mouth holds a small knowing smile, her chin tips down, and her eyes stay half lidded and warm.',
    setting: 'A cloister corridor of stone arches, a narrow window at the far end, and ivy creeping along the capitals. The arches step away into shadow.',
    light: 'cool stone shade with a warm far window', reflect: 'the polished floor mirrors an arch',
    colors: ['white', 'pastel pink'], accent: 'her cross pin'
  },
  {
    char: 'misono-mika', kind: '전투', tag: 'winged guard', shot: 'upper',
    title: '날개 방어',
    camera: [6, 'low', 35, 'the low wall at her waist'],
    outfit: 'a white combat blouse with pastel pink trim, a pastel pink skirt over white shorts, white boots and a gold clasp at her collar',
    pose: 'stands with both wings spread wide and a long rifle held across her front in both hands',
    expression: 'Her mouth sets firm, her chin stays level, and her eyes go hard and clear.',
    setting: 'A cathedral terrace above a courtyard, a broken balustrade at her hip, and smoke rising from the town beyond. The sky is a bright hard sheet.',
    light: 'bright sun and a white rim along her wings', reflect: 'the balustrade stone keeps a pale glow',
    colors: ['white', 'pastel pink'], accent: 'her wing edge'
  }
];

// ── 성인(원작 의상·배경) 카드 ────────────────────────────────────────────────
// 성인 캐릭터만. 미성년·학생 캐릭터는 한 장도 넣지 않는다(MINOR_KEYS 경계).
// level: L4·L5·L6. L6은 뒷모습으로만 쓴다. inner: 앞가슴을 가리는 이너웨어(항상 포함).
export const ADULT_V92 = [
  {
    char: 'makima', level: 'L4', tag: '유혹구도', shot: 'upper',
    title: '공안 사무소의 야근',
    camera: [10, 'mid', 50, 'the desk edge at her waist'],
    setting: 'A public safety office after hours with a single desk lamp, files stacked to the window, and the blinds drawn against the street.',
    outfit: 'a white dress shirt with the collar open, a black necktie pulled loose, black trousers and a black belt, a black lace bra visible at the open collar',
    pose: 'sits on the edge of a desk with one leg crossed and her tie wound once around her hand',
    expression: 'Her mouth rests in a level smile, her chin tilts down at the camera, and her ringed eyes hold steady.',
    light: 'one warm desk lamp and a cold spill from the blinds', reflect: 'the desktop keeps a long amber reflection',
    colors: ['black', 'cream'], accent: 'her loosened tie'
  },
  {
    char: 'makima', level: 'L5', tag: '행위묘사', shot: 'upper',
    title: '회의실의 서류',
    camera: [15, 'mid', 35, 'the conference chair back at her shoulder'],
    setting: 'A dark conference room with a long table, one chair pushed back, and a projector screen glowing blank on the far wall.',
    outfit: 'a black trousers suit with the shirt unbuttoned to the waist over a black satin camisole, a thin gold chain at her throat',
    pose: 'leans over the table with both palms flat on a spread document and her shoulders low',
    expression: 'Her mouth parts on a slow breath, her chin stays down, and her eyes lift without moving her head.',
    light: 'cold projector light and one warm ceiling spot', reflect: 'the table surface carries a white screen glow',
    colors: ['black', 'cream'], accent: 'her gold chain'
  },
  {
    char: 'makima', level: 'L6', tag: '유혹구도', shot: 'full', rear: true,
    title: '창가의 뒷모습', ground: 'carpet',
    camera: [3, 'mid', 50, 'the window ledge at her hip'],
    setting: 'A high-rise office at dusk with floor-to-ceiling glass and the city lights coming on below, a single chair turned toward the window, a man\'s jacket over its back and the desk drawer left open.',
    outfit: 'a backless black satin shirt cut low over her shoulder blades and black trousers hanging at her hips',
    pose: 'stands with her back to the room and one hand drawing the blind aside',
    expression: 'Her face is turned away toward the glass, and her shoulders stay level and easy.',
    light: 'cool dusk through the glass and a warm interior falloff', reflect: 'the window pane returns a faint interior ghost',
    colors: ['black', 'cream'], accent: 'her bare shoulder blade'
  },
  {
    char: 'himeno', level: 'L4', tag: '유혹구도', shot: 'upper',
    title: '옥상의 담배',
    camera: [4, 'mid', 50, 'the railing at her waist'],
    setting: 'An office rooftop with a water tank, a sagging clothesline, and the city spread out under a heavy sky.',
    outfit: 'a white shirt with the sleeves rolled and the front open over a black lace bra, an olive skirt hiked above one knee, black stockings',
    pose: 'leans back on the railing with a cigarette between two fingers and her jacket hooked on one shoulder',
    expression: 'Her mouth holds a lazy line, her chin lifts with the smoke, and her one visible eye stays half shut.',
    light: 'flat overcast light and a low warm break at the horizon', reflect: 'the tank metal keeps a dull sheen',
    colors: ['black', 'olive'], accent: 'her rolled cuff'
  },
  {
    char: 'himeno', level: 'L5', tag: '행위묘사', shot: 'upper',
    title: '술집의 마지막 잔',
    camera: [13, 'mid', 35, 'the bar stool back at her hip'],
    setting: 'A narrow bar with one amber lamp over the counter, bottles in a low row, and the door chained for the night.',
    outfit: 'a black camisole under an olive open shirt, a black skirt slit at the thigh, and a thin gold chain at her neck',
    pose: 'sits sideways on a stool with one elbow on the bar and a glass tipped at her lips',
    expression: 'Her mouth stays against the glass, her chin drops, and her eye holds the camera over the rim.',
    light: 'one amber lamp and deep shadow past the counter', reflect: 'the bottles carry a doubled amber line',
    colors: ['black', 'olive'], accent: 'her chain'
  },
  {
    char: 'yor-forger', level: 'L4', tag: '유혹구도', shot: 'upper',
    title: '성 복도의 암살복',
    camera: [10, 'mid', 35, 'the stone column at her shoulder'],
    setting: 'A castle corridor of cold stone, tall narrow windows, and a long red carpet running to a closed door.',
    outfit: 'a black fitted dress with a slit to the thigh, a sheer black stocking, a gold hairband over her crown and a thin dagger sheath at her thigh',
    pose: 'stands with one shoulder against a column and the dagger half drawn in her hand',
    expression: 'Her mouth stays calm and soft, her chin tips toward the door, and her red eyes cut sideways.',
    light: 'cold window shafts across the carpet', reflect: 'the carpet drinks the light and the blade returns it',
    colors: ['black', 'deep red'], accent: 'her hairband'
  },
  {
    char: 'yor-forger', level: 'L5', tag: '행위묘사', shot: 'upper',
    title: '침실의 검은 드레스',
    camera: [5, 'mid', 50, 'the bed footboard at her hip'],
    setting: 'A dark bedroom with heavy curtains, one candle-shaped lamp, a dresser with a hairbrush, a folded note and a man\'s watch still ticking.',
    outfit: 'a black satin dress with a deep neckline over a black lace bra, sheer stockings, a gold band holding her hair and a man\'s tie knotted loose around one wrist',
    pose: 'sits on the edge of the bed with one heel hanging from her toes and the dress strap slipping down one arm',
    expression: 'Her mouth opens a little, her chin turns toward the lamp, and her eyes slide back to the lens.',
    light: 'warm lamp light and a soft dark falloff', reflect: 'the dresser mirror keeps a small warm pool',
    colors: ['black', 'deep red'], accent: 'her dress strap'
  },
  {
    char: 'tifa-lockhart', level: 'L4', tag: '유혹구도', shot: 'upper',
    title: '바의 마지막 손님',
    camera: [10, 'mid', 50, 'the bar counter at her waist'],
    setting: 'A small bar after closing with one lamp over the counter, stools stacked on tables, and a shutter half drawn at the door.',
    outfit: 'a white cropped top with a black suspender strap, a black mini skirt, black stockings and her white hair ribbon',
    pose: 'leans on the counter with one elbow and a cloth in the other hand, her weight on one hip',
    expression: 'Her mouth curves with one corner, her chin drops toward her shoulder, and her crimson eyes stay on the lens.',
    light: 'one warm counter lamp and a cool street spill', reflect: 'the bottle row holds a warm line',
    colors: ['black', 'bone white'], accent: 'her hair ribbon'
  },
  {
    char: 'tifa-lockhart', level: 'L6', tag: '유혹구도', shot: 'full', rear: true,
    title: '샤워 후의 등', ground: 'tile',
    camera: [3, 'mid', 35, 'the tiled ledge at her hip'],
    setting: 'A steamy bathroom with a fogged mirror, a towel rail, a man\'s shirt dropped on the tiles and water still running in the next room.',
    outfit: 'a towel held at her front with her back bare, her white hair ribbon still tied',
    pose: 'stands with her back to the room and one hand lifting her hair off her neck',
    expression: 'Her face is turned to the mirror, and her shoulders drop with an easy breath.',
    light: 'warm steam-softened light from above', reflect: 'the fogged glass holds a soft bright square',
    colors: ['black', 'bone white'], accent: 'her hair ribbon'
  },
  {
    char: '2b', level: 'L4', tag: '유혹구도', shot: 'upper',
    title: '폐허의 드레스',
    camera: [6, 'mid', 50, 'the collapsed wall at her hip'],
    setting: 'A ruined white plaza with broken pillars, tall grass pushing through the paving, and a dead machine slumped at the far edge.',
    outfit: 'a black dress with a high slit and a white feather collar, black thigh-highs, and her black blindfold across her eyes',
    pose: 'sits on a fallen pillar with one knee raised and her hands folded over it',
    expression: 'Her mouth stays smooth and still, her chin turns toward the light, and the blindfold keeps her eyes hidden.',
    light: 'pale sun through dust and a cold rim', reflect: 'the white stone gives back a flat glow',
    colors: ['black', 'bone white'], accent: 'her feather collar'
  },
  {
    char: '2b', level: 'L6', tag: '유혹구도', shot: 'full', rear: true,
    title: '젖은 등', ground: 'shallow water',
    camera: [5, 'mid', 35, 'the pool edge at her feet'],
    setting: 'An empty flooded hall with shallow water across the floor and a broken skylight dropping pale light.',
    outfit: 'a black backless dress with the zip pulled down to her waist, black thigh-highs and her blindfold in place',
    pose: 'stands with her back to the lens and both hands gathering her short hair above her neck',
    expression: 'Her face is turned away toward the water, and her shoulders stay still.',
    light: 'pale skylight and a wet floor reflection', reflect: 'the shallow water doubles the light',
    colors: ['black', 'bone white'], accent: 'her open back'
  },
  {
    char: 'raiden-shogun', level: 'L5', tag: '행위묘사', shot: 'upper',
    title: '다실의 기모노',
    camera: [10, 'mid', 50, 'the low table at her knee'],
    setting: 'A quiet tea room with paper screens, a low table of cups, and one lamp behind a screen.',
    outfit: 'a violet kimono loosened at the collar with the obi dropped to her hips over a black camisole, her violet hair ornament pinned above one ear',
    pose: 'sits on her heels beside the table with one sleeve fallen off her shoulder and a cup held in both hands',
    expression: 'Her mouth stays calm and closed, her chin lowers over the cup, and her amethyst eyes lift.',
    light: 'warm screen light and a soft shadow behind', reflect: 'the lacquer tray catches one bright point',
    colors: ['violet', 'deep indigo'], accent: 'her hair ornament'
  }
];
