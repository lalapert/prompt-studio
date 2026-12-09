// 카라 애니메(v73) 장면 사전 — scripts/generate-anime-v73.mjs 전용.
//
// 2026-12-09 v78: 675장 전면 재집필(장면·카메라 3층)용 소재 사전.
// 카드 본문은 아래 조각들을 카드마다 겹치지 않게 조합해 만든다. 조각은 모두 7단어 이하로
// 유지해 두 카드가 8단어 이상 같은 문장 토막을 공유하지 않도록 한다(검사: scripts/verify-anime-v73.mjs).
//
// 금지 어휘(스크립트 불변식): window light · candlelight · moonlight · qipao · cheongsam ·
// windowsill · dutch angle · half-closed eyes · slip · bralette · bustier · bandeau ·
// nude · naked · topless · lingerie · 속옷/성기 어휘.

export const WORK_VIBES = {
  '원신': ['heritage', 'nature', 'urban'],
  '붕괴: 스타레일': ['urban', 'heritage', 'night'],
  '젠레스 존 제로': ['urban', 'industrial', 'night'],
  '명조: 워더링 웨이브': ['heritage', 'nature', 'urban'],
  '체인소 맨': ['urban', 'night', 'industrial'],
  '스파이 패밀리': ['urban', 'cozy', 'heritage'],
  'Fate/Grand Order': ['heritage', 'urban', 'night'],
  '신세기 에반게리온': ['industrial', 'urban', 'night'],
  '원펀맨': ['urban', 'industrial', 'night'],
  '아카메가 벌한다': ['heritage', 'nature', 'industrial'],
  '파이널 판타지 VII': ['urban', 'industrial', 'nature'],
  '니어 오토마타': ['industrial', 'nature', 'heritage'],
  '이 멋진 세계에 축복을!': ['nature', 'heritage', 'cozy'],
  '공각기동대': ['industrial', 'urban', 'night'],
  '카우보이 비밥': ['urban', 'night', 'industrial'],
  '명일방주': ['industrial', 'urban', 'nature'],
  '니케': ['industrial', 'nature', 'urban'],
  '장송의 프리렌': ['nature', 'heritage', 'cozy'],
  '귀멸의 칼날': ['heritage', 'nature', 'cozy'],
  '블루 아카이브': ['urban', 'cozy', 'nature'],
  '최애의 아이': ['urban', 'night', 'cozy'],
  '진격의 거인': ['heritage', 'industrial', 'nature'],
  '봇치 더 록!': ['urban', 'cozy', 'night'],
  '리코리스 리코일': ['urban', 'night', 'cozy'],
  '약사의 혼잣말': ['heritage', 'cozy', 'nature'],
  '주술회전': ['urban', 'heritage', 'night'],
  '페르소나 5': ['urban', 'night', 'cozy'],
  '그 비스크 돌은 사랑을 한다': ['urban', 'cozy', 'night'],
  '달링 인 더 프랑키스': ['nature', 'industrial', 'urban', 'night']
};

// 장소: base 앞에 The setting is 가 붙고, detail + placement 가 뒤에 이어진다.
// planes = 카메라 높이 근거 면(낮은 면·눈높이 선·높은 면), ground = 전신 크롭 아래 여백.
export const PLACES = [
  { id: 'lane', ko: '옛 거리', tag: 'old street', vibes: ['heritage', 'urban'], base: 'a narrow lane of stone steps',
    planes: ['the worn step beneath her boot', 'the shutter line crossing behind her hip', 'the tiled eaves above her head'],
    ground: 'the stone steps', props: ['a paper bag of persimmons', 'a small clay teapot', 'a bundle of dried herbs'] },
  { id: 'crossing', ko: '횡단보도', tag: 'crossing', vibes: ['urban'], base: 'a wide quiet intersection',
    planes: ['the painted stop line at her feet', 'the signal pole level with her shoulder', 'the tram wire overhead'],
    ground: 'the white stripes', props: ['a folded map', 'a takeaway cup', 'a ring of keys'] },
  { id: 'riverside', ko: '강변 산책로', tag: 'riverside', vibes: ['urban', 'nature'], base: 'a riverside path above the river',
    planes: ['the low stone railing at her hip', 'the far bank running level with her waist', 'the bridge arch above the water'],
    ground: 'the paved path', props: ['a paper cup of iced tea', 'a library book', 'a cheap pair of sunglasses'] },
  { id: 'footbridge', ko: '철교 인도', tag: 'footbridge', vibes: ['urban', 'industrial'], base: 'a steel footbridge over the tracks',
    planes: ['the riveted deck under her shoes', 'the mesh fence crossing at her shoulder', 'the signal gantry overhead'],
    ground: 'the steel deck', props: ['a camera on a strap', 'a paper train ticket', 'a folded jacket'] },
  { id: 'park', ko: '공원 산책길', tag: 'park path', vibes: ['urban', 'nature'], base: 'a gravel path through the park',
    planes: ['the loose gravel at her toes', 'the low hedge crossing behind her hip', 'the bare branches overhead'],
    ground: 'the gravel', props: ['a paper cone of roasted nuts', 'a tennis ball', 'a folded blanket'] },
  { id: 'busstop', ko: '버스 정류장', tag: 'bus stop', vibes: ['urban'], base: 'a glass shelter by the road',
    planes: ['the curb under the bench', 'the timetable panel at her shoulder', 'the shelter roof above her hair'],
    ground: 'the pavement', props: ['a bus card', 'a paper cup', 'a folded umbrella'] },
  { id: 'market', ko: '시장 골목', tag: 'market lane', vibes: ['urban', 'cozy'], base: 'a covered market lane of stalls',
    planes: ['the wet floor tiles at her feet', 'the stall counter at her waist', 'the awning ribs above her head'],
    ground: 'the wet tiles', props: ['a paper bag of greens', 'a bunch of scallions', 'a dented tin pail'] },
  { id: 'platform', ko: '역 승강장', tag: 'station platform', vibes: ['urban', 'industrial'], base: 'a platform edge under a canopy',
    planes: ['the yellow safety line at her feet', 'the platform clock behind her shoulder', 'the canopy beams above'],
    ground: 'the platform tiles', props: ['a folded timetable', 'a paper cup of coffee', 'a canvas duffel'] },
  { id: 'subway', ko: '지하철 칸', tag: 'subway car', vibes: ['urban', 'night'], base: 'an empty subway car, orange seats',
    planes: ['the floor strip under the seats', 'the grab rail at her shoulder', 'the curved handrail overhead'],
    ground: 'the car floor', props: ['a phone held flat', 'a paper coffee cup', 'a tote bag'] },
  { id: 'rooftop', ko: '루프탑', tag: 'rooftop', vibes: ['urban', 'night'], base: 'a rooftop terrace above the city',
    planes: ['the tarred roof at her heels', 'the parapet level with her hip', 'the water tank above her head'],
    ground: 'the tarred roof', props: ['a folding chair', 'a cold can of soda', 'a pair of binoculars'] },
  { id: 'laundryroof', ko: '옥상 빨랫줄', tag: 'laundry roof', vibes: ['urban', 'cozy'], base: 'a rooftop crossed by laundry lines',
    planes: ['the concrete slab under her feet', 'the sagging line at her shoulder', 'the sheets lifting overhead'],
    ground: 'the concrete', props: ['a plastic laundry basket', 'a wooden peg bag', 'a damp towel'] },
  { id: 'stairwell', ko: '계단참', tag: 'stairwell', vibes: ['urban', 'industrial'], base: 'a concrete stairwell with tall pane',
    planes: ['the stair nose under her heel', 'the handrail crossing at her waist', 'the landing light above her'],
    ground: 'the stair treads', props: ['a stack of mail', 'a bicycle pump', 'a paper bag of groceries'] },
  { id: 'arcade', ko: '오락실', tag: 'arcade', vibes: ['urban', 'night'], base: 'an arcade aisle of glowing cabinets',
    planes: ['the scuffed floor at her feet', 'the joystick deck at her waist', 'the marquee glow overhead'],
    ground: 'the dark floor', props: ['a plastic token cup', 'a paper ticket strip', 'a can of soda'] },
  { id: 'parkingdeck', ko: '주차장 옥상', tag: 'parking deck', vibes: ['urban', 'industrial'], base: 'a parking deck open to sky',
    planes: ['the painted bay line under her boots', 'the low barrier at her hip', 'the light mast overhead'],
    ground: 'the asphalt', props: ['a car key fob', 'a paper parking ticket', 'a folded coat'] },
  { id: 'alley', ko: '골목 계단', tag: 'alley stairs', vibes: ['urban', 'heritage'], base: 'a stone stairway climbing between houses',
    planes: ['the cracked tread under her shoe', 'the painted pipe at her shoulder', 'the hanging wires overhead'],
    ground: 'the old steps', props: ['a glass bottle of milk', 'a straw broom', 'a laundry basket'] },
  { id: 'neon', ko: '네온 골목', tag: 'neon street', vibes: ['urban', 'night'], base: 'a back street of neon signs',
    planes: ['the wet paving under her boots', 'the shuttered grille at her shoulder', 'the sign brackets above'],
    ground: 'the wet paving', props: ['a folded umbrella', 'a paper food tray', 'a lighter'] },
  { id: 'cafe', ko: '카페', tag: 'cafe', vibes: ['cozy', 'urban'], base: 'a corner cafe with wide windows',
    planes: ['the tiled floor under her chair', 'the table edge at her waist', 'the pendant lamps above'],
    ground: 'the tiled floor', props: ['a ceramic cup on a saucer', 'a paper napkin', 'a small brass spoon'] },
  { id: 'latecafe', ko: '심야 카페', tag: 'late cafe', vibes: ['cozy', 'night'], base: 'a late cafe with chairs stacked',
    planes: ['the dark floorboards at her feet', 'the bar edge at her hip', 'the low lamps above the counter'],
    ground: 'the dark boards', props: ['a glass of water', 'a folded newspaper', 'a phone face down'] },
  { id: 'bookshop', ko: '서점', tag: 'bookshop', vibes: ['cozy', 'urban'], base: 'a bookshop aisle of tall shelves',
    planes: ['the low step under her heel', 'the shelf edge at her waist', 'the top row above her hair'],
    ground: 'the wooden floor', props: ['an open paperback', 'a paper bookmark', 'a stack of two books'] },
  { id: 'library', ko: '도서관', tag: 'library', vibes: ['cozy', 'heritage'], base: 'a reading room of oak tables',
    planes: ['the chair leg beside her ankle', 'the tabletop at her hip', 'the green lamps above the aisle'],
    ground: 'the parquet floor', props: ['a hardback held open', 'a pencil stub', 'a folded card'] },
  { id: 'recordshop', ko: '레코드숍', tag: 'record shop', vibes: ['cozy', 'urban'], base: 'a record shop counter of sleeves',
    planes: ['the crate corner at her knee', 'the counter lip at her waist', 'the poster row above'],
    ground: 'the worn boards', props: ['a vinyl sleeve', 'a pair of headphones', 'a paper bag'] },
  { id: 'bakery', ko: '빵집', tag: 'bakery', vibes: ['cozy', 'urban'], base: 'a bakery counter of bread trays',
    planes: ['the tiled step at her feet', 'the tray rail at her waist', 'the menu board above'],
    ground: 'the checkered tiles', props: ['a paper bag of rolls', 'a pair of tongs', 'a small tray'] },
  { id: 'teahouse', ko: '찻집', tag: 'tea house', vibes: ['cozy', 'heritage'], base: 'a tea house of low tables',
    planes: ['the floor cushion at her knee', 'the table edge at her hip', 'the paper shade above'],
    ground: 'the tatami', props: ['a small teapot', 'a handleless cup', 'a folded cloth'] },
  { id: 'flowershop', ko: '꽃집', tag: 'flower shop', vibes: ['cozy', 'urban'], base: 'a flower shop crowded with buckets',
    planes: ['the wet floor at her shoes', 'the bucket rims at her knee', 'the hanging ferns above'],
    ground: 'the wet tiles', props: ['a bunch of asters', 'a pair of shears', 'a paper sleeve of stems'] },
  { id: 'kitchen', ko: '부엌', tag: 'kitchen', vibes: ['cozy'], base: 'a small kitchen with one window',
    planes: ['the mat under her feet', 'the counter edge at her waist', 'the shelf of jars above'],
    ground: 'the kitchen mat', props: ['a chipped mug', 'a wooden spoon', 'a folded towel'] },
  { id: 'livingroom', ko: '거실', tag: 'living room', vibes: ['cozy'], base: 'a living room with low sofa',
    planes: ['the rug under her heels', 'the sofa back at her waist', 'the ceiling beam above'],
    ground: 'the rug', props: ['a cushion held to her chest', 'a remote control', 'a mug on the arm rest'] },
  { id: 'balcony', ko: '발코니', tag: 'balcony', vibes: ['cozy', 'urban'], base: 'a narrow apartment balcony',
    planes: ['the drain grate at her toes', 'the railing at her hip', 'the line of windows above'],
    ground: 'the balcony tiles', props: ['a watering can', 'a plastic pot', 'a folded shirt'] },
  { id: 'studio', ko: '사진 스튜디오', tag: 'photo studio', vibes: ['cozy', 'industrial'], base: 'a studio with paper backdrops',
    planes: ['the taped floor mark at her feet', 'the light stand at her shoulder', 'the softbox above her head'],
    ground: 'the paper sweep', props: ['a reflector disc', 'a clapper board', 'a paper contact sheet'] },
  { id: 'dressing', ko: '분장실', tag: 'dressing room', vibes: ['cozy', 'night'], base: 'a dressing room ringed with bulbs',
    planes: ['the counter edge at her knee', 'the mirror frame at her shoulder', 'the bulb row above'],
    ground: 'the tiled floor', props: ['a powder brush', 'a folded script', 'a hair clip'] },
  { id: 'attic', ko: '다락 작업실', tag: 'attic studio', vibes: ['cozy', 'heritage'], base: 'an attic studio under sloped roof',
    planes: ['the plank floor at her feet', 'the easel leg at her hip', 'the skylight above her'],
    ground: 'the bare boards', props: ['a brush in a jar', 'a sketchbook', 'a folded canvas'] },
  { id: 'greenhouse', ko: '온실', tag: 'greenhouse', vibes: ['nature', 'cozy'], base: 'a glass greenhouse dense with ferns',
    planes: ['the wet gravel under her shoes', 'the bench edge at her waist', 'the glass ribs above'],
    ground: 'the wet gravel', props: ['a clay pot', 'a watering can', 'a pair of gloves'] },
  { id: 'conservatory', ko: '유리온실', tag: 'conservatory', vibes: ['heritage', 'cozy'], base: 'a conservatory under a glass roof',
    planes: ['the mossy tiles at her feet', 'the fern fronds at her shoulder', 'the iron span overhead'],
    ground: 'the mossy tiles', props: ['a brass mister', 'a folded note', 'a small trowel'] },
  { id: 'museum', ko: '미술관', tag: 'museum hall', vibes: ['heritage', 'urban'], base: 'a museum hall of white columns',
    planes: ['the polished floor at her shoes', 'the plinth at her hip', 'the coffered ceiling overhead'],
    ground: 'the polished floor', props: ['a folded brochure', 'a pencil', 'a paper ticket'] },
  { id: 'gallery', ko: '화랑', tag: 'gallery', vibes: ['urban', 'cozy'], base: 'a gallery room with one bench',
    planes: ['the bench edge at her knee', 'the canvas line at her shoulder', 'the ceiling track above'],
    ground: 'the pale floor', props: ['a gallery guide', 'a paper cup', 'a small notebook'] },
  { id: 'cinema', ko: '영화관 로비', tag: 'cinema lobby', vibes: ['urban', 'night'], base: 'a cinema lobby with velvet ropes',
    planes: ['the carpet under her heels', 'the rope post at her hip', 'the marquee panel above'],
    ground: 'the carpet', props: ['a paper ticket', 'a bag of popcorn', 'a folded poster'] },
  { id: 'aquarium', ko: '수족관', tag: 'aquarium', vibes: ['nature', 'cozy'], base: 'an aquarium tunnel under blue water',
    planes: ['the dark floor at her feet', 'the glass seam at her shoulder', 'the water surface overhead'],
    ground: 'the dark floor', props: ['a folded map', 'a paper cup', 'a small plush toy'] },
  { id: 'hotellobby', ko: '호텔 로비', tag: 'hotel lobby', vibes: ['night', 'urban'], base: 'a hotel lobby of marble, brass',
    planes: ['the marble at her heels', 'the desk edge at her waist', 'the chandelier above'],
    ground: 'the marble', props: ['a key card', 'a leather folio', 'a glass of water'] },
  { id: 'shrine', ko: '신사 참배길', tag: 'shrine path', vibes: ['heritage', 'nature'], base: 'a shrine path under red gates',
    planes: ['the gravel at her toes', 'the gate post at her shoulder', 'the torii beam overhead'],
    ground: 'the raked gravel', props: ['a paper fortune', 'a wooden plaque', 'a small bell'] },
  { id: 'temple', ko: '절 마당', tag: 'temple courtyard', vibes: ['heritage', 'nature'], base: 'a temple courtyard of raked gravel',
    planes: ['the swept gravel at her feet', 'the stone lantern at her hip', 'the temple eaves above'],
    ground: 'the gravel', props: ['a folded prayer note', 'a wooden ladle', 'a string of beads'] },
  { id: 'castle', ko: '성 복도', tag: 'castle corridor', vibes: ['heritage'], base: 'a castle corridor of polished boards',
    planes: ['the shining boards at her feet', 'the pillar base at her shoulder', 'the beam ceiling above'],
    ground: 'the polished boards', props: ['a candlestick', 'a folded banner', 'a brass key'] },
  { id: 'manor', ko: '저택 홀', tag: 'manor hall', vibes: ['heritage', 'night'], base: 'a manor hall with great staircase',
    planes: ['the marble step at her shoe', 'the newel post at her hip', 'the gallery rail above'],
    ground: 'the marble steps', props: ['a letter folded twice', 'a silver tray', 'a pair of gloves'] },
  { id: 'cathedral', ko: '대성당 회랑', tag: 'cathedral nave', vibes: ['heritage'], base: 'a nave of tall stone pillars',
    planes: ['the worn flagstones at her feet', 'the pillar base at her shoulder', 'the vaulted ribs overhead'],
    ground: 'the flagstones', props: ['a slim book', 'a folded shawl', 'a single stem'] },
  { id: 'alchemy', ko: '연금술 작업실', tag: 'alchemy workroom', vibes: ['heritage', 'industrial'], base: 'an alchemy room of glass vessels',
    planes: ['the stone floor at her feet', 'the bench edge at her hip', 'the hanging herbs above'],
    ground: 'the stone floor', props: ['a stoppered flask', 'a brass scale', 'a folded chart'] },
  { id: 'archive', ko: '기록 보관실', tag: 'archive room', vibes: ['heritage', 'industrial'], base: 'an archive room of labeled drawers',
    planes: ['the floor runner at her feet', 'the drawer front at her waist', 'the high shelves above'],
    ground: 'the runner', props: ['a labeled folder', 'a brass key ring', 'a wool duster'] },
  { id: 'tavern', ko: '선술집', tag: 'tavern', vibes: ['heritage', 'night'], base: 'a tavern room of long benches',
    planes: ['the sawdust floor at her feet', 'the bench back at her waist', 'the beam ceiling above'],
    ground: 'the sawdust floor', props: ['a wooden tankard', 'a folded napkin', 'a lit taper'] },
  { id: 'courtyard', ko: '캠퍼스 안뜰', tag: 'courtyard', vibes: ['urban', 'heritage'], base: 'a courtyard under bare trees',
    planes: ['the stone flags at her feet', 'the low wall at her hip', 'the branches overhead'],
    ground: 'the flagstones', props: ['a stack of handouts', 'a can of coffee', 'a folded coat'] },
  { id: 'guild', ko: '길드 홀', tag: 'guild hall', vibes: ['heritage', 'cozy'], base: 'a guild hall with notice wall',
    planes: ['the plank floor at her feet', 'the counter edge at her waist', 'the rafter beams above'],
    ground: 'the plank floor', props: ['a pinned notice', 'a leather ledger', 'a small brass stamp'] },
  { id: 'clocktower', ko: '시계탑', tag: 'clock tower', vibes: ['heritage', 'industrial'], base: 'a clock tower room of gears',
    planes: ['the planked floor at her boots', 'the gear rim at her shoulder', 'the bell housing overhead'],
    ground: 'the plank floor', props: ['a brass oil can', 'a folded blueprint', 'a small wrench'] },
  { id: 'forge', ko: '대장간', tag: 'forge', vibes: ['heritage', 'industrial'], base: 'a forge with cold anvils',
    planes: ['the ash floor at her boots', 'the anvil face at her knee', 'the hood above her head'],
    ground: 'the ash floor', props: ['a pair of tongs', 'a leather apron', 'a horseshoe'] },
  { id: 'meadow', ko: '들길', tag: 'meadow path', vibes: ['nature'], base: 'a meadow path through tall grass',
    planes: ['the trodden path at her feet', 'the grass heads at her waist', 'the open sky above'],
    ground: 'the grass', props: ['a straw hat', 'a bundle of cut stems', 'a folded scarf'] },
  { id: 'forest', ko: '숲길', tag: 'forest trail', vibes: ['nature', 'heritage'], base: 'a forest trail of roots, moss',
    planes: ['the root at her boot', 'the fern line at her waist', 'the canopy above'],
    ground: 'the forest floor', props: ['a foragers basket', 'a walking stick', 'a folded map'] },
  { id: 'lakeside', ko: '호숫가 부두', tag: 'lakeside dock', vibes: ['nature'], base: 'a lakeside dock of old planks',
    planes: ['the plank gap at her toes', 'the mooring post at her hip', 'the open water beyond'],
    ground: 'the dock planks', props: ['a coiled rope', 'a tin cup', 'a folded blanket'] },
  { id: 'beach', ko: '해변 보드워크', tag: 'beach boardwalk', vibes: ['nature', 'urban'], base: 'a boardwalk above the tide line',
    planes: ['the sand drift at her feet', 'the rail at her hip', 'the open horizon above'],
    ground: 'the boardwalk', props: ['sandals carried by the straps', 'a paper cone', 'a woven bag'] },
  { id: 'cliff', ko: '절벽길', tag: 'cliff path', vibes: ['nature'], base: 'a cliff path above the sea',
    planes: ['the loose stones at her feet', 'the wind-bent grass at her knee', 'the open sky above'],
    ground: 'the cliff path', props: ['a windbreaker tied at her waist', 'a folded postcard', 'a small camera'] },
  { id: 'snowpath', ko: '눈길', tag: 'snow path', vibes: ['nature'], base: 'a snow path between pines',
    planes: ['the packed snow under her boots', 'the pine bough at her shoulder', 'the grey sky above'],
    ground: 'the snow', props: ['a wool scarf', 'a metal thermos', 'a pair of mittens'] },
  { id: 'bamboo', ko: '대나무숲', tag: 'bamboo grove', vibes: ['nature', 'heritage'], base: 'a bamboo grove, stone lantern',
    planes: ['the moss at her feet', 'the lantern top at her hip', 'the bamboo tops above'],
    ground: 'the mossy path', props: ['a folded letter', 'a bamboo cup', 'a small pouch'] },
  { id: 'orchard', ko: '과수원', tag: 'orchard', vibes: ['nature'], base: 'an orchard row of low branches',
    planes: ['the fallen fruit at her feet', 'the branch fork at her shoulder', 'the leaves above'],
    ground: 'the grass rows', props: ['a wicker basket', 'a pruning hook', 'a cloth bag'] },
  { id: 'onsen', ko: '료칸 툇마루', tag: 'inn veranda', vibes: ['heritage', 'nature'], base: 'an inn veranda above a garden',
    planes: ['the wooden edge at her toes', 'the shoji frame at her shoulder', 'the eaves above'],
    ground: 'the wooden boards', props: ['a folded yukata belt', 'a porcelain cup', 'a paper fan'] },
  { id: 'observatory', ko: '천문대', tag: 'observatory', vibes: ['nature', 'industrial'], base: 'a hilltop observatory under open sky',
    planes: ['the concrete pad at her shoes', 'the railing at her hip', 'the dome slot above'],
    ground: 'the concrete pad', props: ['a star chart', 'a folding chair', 'a thermos'] },
  { id: 'pier', ko: '방파제', tag: 'pier', vibes: ['nature'], base: 'a wooden pier over open water',
    planes: ['the wet boards at her feet', 'the bollard at her hip', 'the open sky above'],
    ground: 'the wet boards', props: ['a fishing float', 'a folded net', 'a tin bucket'] },
  { id: 'jazzbar', ko: '재즈바', tag: 'jazz bar', vibes: ['night', 'cozy'], base: 'a jazz bar with low stage',
    planes: ['the carpet at her heels', 'the bar edge at her waist', 'the spotlights above the stage'],
    ground: 'the dark carpet', props: ['a coupe glass', 'a folded flyer', 'a matchbook'] },
  { id: 'whiskybar', ko: '위스키 바', tag: 'whisky bar', vibes: ['night'], base: 'a bar of amber shelves',
    planes: ['the brass foot rail at her ankle', 'the counter edge at her wrist', 'the bottle rows above'],
    ground: 'the dark floor', props: ['a tumbler', 'a paper coaster', 'a small brass key'] },
  { id: 'karaoke', ko: '노래방', tag: 'karaoke room', vibes: ['night'], base: 'a small karaoke room, low table',
    planes: ['the carpet under her knees', 'the table edge at her waist', 'the ceiling lights above'],
    ground: 'the carpet', props: ['a microphone', 'a paper cup', 'a tambourine'] },
  { id: 'izakaya', ko: '이자카야', tag: 'izakaya', vibes: ['night', 'cozy'], base: 'an izakaya counter of paper menus',
    planes: ['the stool rung under her foot', 'the counter edge at her elbow', 'the paper lantern row above'],
    ground: 'the worn floor', props: ['a small sake cup', 'a paper menu', 'a cloth towel'] },
  { id: 'office', ko: '사무실', tag: 'office floor', vibes: ['industrial', 'urban'], base: 'an open office of empty desks',
    planes: ['the carpet tiles at her feet', 'the desk edge at her hip', 'the ceiling panels above'],
    ground: 'the carpet tiles', props: ['a printed report', 'a mug', 'a lanyard'] },
  { id: 'meetingroom', ko: '회의실', tag: 'meeting room', vibes: ['industrial', 'urban'], base: 'a meeting room of frosted glass',
    planes: ['the floor under her chair', 'the table edge at her waist', 'the light bar above'],
    ground: 'the carpet', props: ['a stack of folders', 'a whiteboard marker', 'a glass of water'] },
  { id: 'serverroom', ko: '서버실', tag: 'server room', vibes: ['industrial', 'night'], base: 'a server aisle of humming racks',
    planes: ['the raised floor at her boots', 'the rack frame at her shoulder', 'the cable trays above'],
    ground: 'the raised floor', props: ['a tablet', 'a coiled cable', 'a badge on a lanyard'] },
  { id: 'garage', ko: '정비고', tag: 'garage', vibes: ['industrial', 'urban'], base: 'a garage with a tool wall',
    planes: ['the concrete at her boots', 'the bench edge at her hip', 'the lamp housing above'],
    ground: 'the concrete', props: ['a wrench', 'a shop rag', 'a dented oil can'] },
  { id: 'workshop', ko: '공방', tag: 'workshop bench', vibes: ['industrial', 'cozy'], base: 'a workshop bench of hand tools',
    planes: ['the shavings at her feet', 'the vise jaw at her waist', 'the hanging saws above'],
    ground: 'the shop floor', props: ['a chisel', 'a wood plane', 'a folded apron'] },
  { id: 'railyard', ko: '차량기지', tag: 'rail yard', vibes: ['industrial'], base: 'a rail yard of idle cars',
    planes: ['the ballast at her boots', 'the buffer beam at her hip', 'the catenary above'],
    ground: 'the ballast', props: ['a signal flag', 'a lantern', 'a folded roster'] },
  { id: 'hangar', ko: '격납고', tag: 'hangar', vibes: ['industrial', 'nature'], base: 'a hangar with one small plane',
    planes: ['the oil-stained floor at her boots', 'the wing strut at her shoulder', 'the trusses above'],
    ground: 'the hangar floor', props: ['a checklist', 'a pair of goggles', 'a coil of cord'] },
  { id: 'lab', ko: '실험실', tag: 'clean lab', vibes: ['industrial'], base: 'a clean lab of steel benches',
    planes: ['the sealed floor at her shoes', 'the bench edge at her waist', 'the fume hood above'],
    ground: 'the sealed floor', props: ['a rack of vials', 'a clipboard', 'a sealed tray'] },
  { id: 'stationhall', ko: '역 대합실', tag: 'station hall', vibes: ['urban', 'industrial'], base: 'a station hall with one board',
    planes: ['the worn floor at her feet', 'the barrier line at her hip', 'the departure board above'],
    ground: 'the worn floor', props: ['a paper ticket', 'a travel mug', 'a folded coat'] },
  { id: 'piernight', ko: '밤의 부두', tag: 'pier at night', vibes: ['night', 'nature'], base: 'a pier with lamps at night',
    planes: ['the damp boards at her feet', 'the lamp post at her shoulder', 'the black sky above'],
    ground: 'the damp boards', props: ['a bucket of ice', 'a folded jacket', 'a phone held up'] }
];

// 장소 결에 맞춘 소품 위치. detail + placement 로 장면 두 번째 요소를 만든다.
export const PLACEMENTS = [
  'at her elbow', 'a few steps away', 'off to one side', 'just past her shoulder',
  'near the far edge', 'behind her heel', 'in the middle of the space', 'at the frame edge',
  'beyond her reach', 'within arm length', 'a little behind her', 'close to her hip',
  'out past her shoulder', 'at the near edge', 'to her left', 'in the far corner'
];

// 공간 여백 문구(block 6 뒷부분)
export const SPACES = [
  'the upper third stays plain and open', 'open air above her carries the frame',
  'bare wall keeps the top quiet', 'flat sky above the roofline leaves room',
  'the far depth falls away soft', 'clear space above her hair stays unbroken',
  'the ceiling runs out clean', 'empty distance sits behind her undisturbed',
  'the far corner stays empty', 'the wall runs plain to edge', 'nothing crowds the space above her',
  'the background falls into flat tone', 'the upper quarter is left bare', 'air and distance fill the rest',
  'the back of the room goes quiet', 'a wide gap opens over her head', 'the ceiling drops away out of sight',
  'the frame keeps a clean margin above', 'open floor stretches behind her', 'the far line stays unbroken',
  'room to breathe sits around her', 'the upper frame is left to silence', 'the back plane stays flat and calm'
];

// 장소 결(vibe)별로 어울리는 배경 소품·조명·반사면.
export const DETAILS = {
  urban: [
    'a bicycle leaning on its kickstand', 'a stack of delivery crates', 'a folded newspaper on the ledge',
    'a traffic cone tipped over', 'a chalkboard of today prices', 'a row of parked scooters',
    'a plastic stool left outside', 'a scatter of fallen leaves', 'a steel bollard with chipped paint',
    'a menu stand by the curb', 'a coiled hose on a hook', 'a bicycle pump on the ground',
    'a vending machine humming', 'a stack of cardboard flats', 'a handcart with a squeaky wheel',
    'a planter box of rosemary', 'a loose railing missing a bolt', 'a delivery bike with a warm box',
    'a string of dead bulbs', 'a puddle holding the whole sky'
  ],
  cozy: [
    'a stack of mismatched cups', 'a folded quilt over a chair', 'a jar of wooden stirrers',
    'a paper bag of pastries', 'a small brass bell', 'a radio with a bent aerial',
    'a basket of folded napkins', 'a mug ring on the counter', 'a vase of cut stems',
    'a stack of old magazines', 'a hand broom in the corner', 'a tin of loose tea',
    'a pair of reading glasses', 'a chair pulled out of line', 'a folded card propped up',
    'a scarf over the chair back', 'a tray of small spoons', 'a chipped enamel jug',
    'a paper bag with the top rolled', 'a cushion sagging at one corner'
  ],
  heritage: [
    'a stone basin of still water', 'a brass lamp on a chain', 'a rolled banner against the wall',
    'a wooden chest with iron bands', 'a rope of dried peppers', 'a stack of ledgers',
    'a barrel with a loose hoop', 'a worn tapestry folded', 'a bowl of dark fruit',
    'a broom of twigs', 'a ladder to the loft', 'a water jug under a cloth',
    'a hanging scale with one pan', 'a row of clay jars', 'a wooden bucket by the step',
    'a bundle of quills', 'a folded map gone soft', 'a shield leaning on its rim',
    'a small shrine with a bowl', 'a crate of glass bottles'
  ],
  nature: [
    'a fallen log with pale rings', 'a clump of white flowers', 'a mossy stone half sunk',
    'a bee working a thistle', 'a row of fence posts', 'a rusted gate left open',
    'a bird track in the mud', 'a fern uncurling', 'a cairn of flat stones',
    'a low branch with a rope swing', 'a pile of cut firewood', 'a drift of dry leaves',
    'a wooden stile over the fence', 'a quiet pool with a stone rim', 'a wheel rut filled with rain',
    'a fallen apple split open', 'a scatter of pine cones', 'a weathered sign gone pale',
    'a rope tied to a stake', 'a hollow stump with dark inside'
  ],
  night: [
    'a bowl of matchsticks', 'a bottle with a handwritten label', 'a stack of coasters', 'a worn velvet stool',
    'a low lamp turned down', 'a tray of clean glasses', 'a small speaker on a bracket', 'a folded menu in a stand',
    'a pack of cards left out', 'a red curtain half drawn', 'a brass rail polished bright', 'a phone lighting up face down',
    'a worn leather booth', 'a bucket of ice going clear', 'a paper coaster with a ring', 'a key on a tagged ring',
    'a cigarette left in an ashtray', 'a narrow mirror behind the shelf', 'a set list taped to the wall', 'a cold bottle beading'
  ],
  industrial: [
    'a steel drum with a dent', 'a coiled air hose', 'a clipboard on a nail',
    'a stack of pallets', 'a warning stripe on the floor', 'a toolbox with the lid open',
    'a cart of spare parts', 'a fan turning slowly', 'a cable coiled on a hook',
    'a scorched rag on the bench', 'a row of labeled bins', 'a fire extinguisher on the wall',
    'a rolling stool pushed aside', 'a bundle of zip ties', 'a dented thermos',
    'a hard hat hanging', 'a metal shelving unit', 'a stack of folded tarps',
    'a grease pencil on a string', 'a kinked hose on the floor'
  ]
};

export const LIGHTS = {
  urban: [
    'flat afternoon daylight on the paving', 'late sun coming down the avenue', 'pale morning light from the east',
    'cool light after rain', 'hard noon sun and short shadows', 'soft grey light before rain',
    'low gold across the stone', 'dull overcast light with no shadow',
    'bright light bouncing off pale walls', 'sunlight broken by passing traffic', 'even light under a deep awning', 'warm light climbing the brick'
  ],
  cozy: [
    'warm lamp light from one side', 'soft daylight through the wide glass', 'low evening light across the table',
    'a single bulb above the counter', 'gentle light through paper shades', 'thin daylight from a high pane',
    'amber light from a corner lamp', 'cool light and one warm bulb',
    'light pooling on the table top', 'a warm band from a shaded lamp', 'soft light from the open door', 'cool daylight and a warm spot'
  ],
  heritage: [
    'low sun through the tall openings', 'grey light from a high pane', 'warm light on old stone',
    'dusk light thickening in the corners', 'pale daylight filtered by stone', 'one shaft of sun across the floor',
    'dim light with a warm edge', 'cool shadow and one warm pool',
    'sunlight in a narrow band', 'grey light filling the whole room', 'light falling steeply from above', 'warm light on the near wall'
  ],
  nature: [
    'low sun breaking through the trees', 'flat light under an overcast sky', 'bright daylight with green bounce',
    'late gold on the grass heads', 'thin morning light and long shadows', 'soft light scattered by leaves',
    'clear light with a cool sky bounce', 'low sun across the open ground',
    'light scattered green through leaves', 'bright light with deep pollen haze', 'low light with a long reach', 'soft light and a cool wind edge'
  ],
  industrial: [
    'cool fluorescent light from above', 'hard light from a bare bulb', 'daylight through a dusty pane',
    'one work lamp on the bench', 'cold light with a green cast', 'low sun through a high pane',
    'dim light and one bright pool', 'flat overhead light with hard edges',
    'cool light from a high bay', 'light striped by roof beams', 'bright light from an open shutter', 'greenish light through safety glass'
  ],
  night: [
    'amber light from the bar shelf', 'cool street light through the glass', 'one warm lamp against the dark',
    'blue hour light with a warm rim', 'neon spill in three colors', 'low light with a hard highlight',
    'warm bulbs and deep shadow', 'dim light and one bright edge',
    'light thrown up from the street', 'a warm pocket inside the dark', 'hard light from a doorway', 'cold light and one amber accent'
  ]
};

export const REFLECTS = {
  urban: [
    'wet paving gives the sky back', 'a shop pane throws a pale square', 'the railing catches a thin line',
    'puddles hold broken light', 'a car roof flashes once', 'the glass door doubles the street',
    'a metal sign throws one glare', 'the painted curb holds a pale sheen', 'a bottle on the step catches light',
    'the awning edge runs bright'
  ],
  cozy: [
    'the cup rim holds a small crescent', 'the polished table gives the lamp back', 'a glass jar catches one bright point',
    'the spoon flashes on the saucer', 'the dark tea mirrors the room', 'a ring on the counter catches light',
    'the glass front holds a soft square', 'a brass hook gleams', 'the sill paints a bright line',
    'a wet spoon shines on cloth'
  ],
  heritage: [
    'the stone floor holds a dull sheen', 'a brass fitting throws one point', 'the polished wood gives the lamp back',
    'still water in the basin catches light', 'the glass vessels hold small highlights', 'the iron ring glints once',
    'a gilt frame carries a dull glow', 'the carved wood holds a shine', 'a silver cup throws one mark',
    'the small pane of a lamp glows'
  ],
  nature: [
    'the water breaks the light apart', 'wet leaves carry small highlights', 'the grass heads edge into light',
    'a puddle mirrors the sky', 'the river holds a long glare', 'dew points sit on the leaves',
    'the wet bark shines dark', 'a stone goes slick with water', 'the far water turns silver',
    'light lands on a single blade'
  ],
  industrial: [
    'the steel bench throws a hard streak', 'the rack face catches a cold line', 'the polished floor holds a smear',
    'a chrome fitting flashes once', 'the drum lid reflects the lamp', 'wet concrete holds a pale sheen',
    'the rail is polished at the grip', 'a gauge glass catches a point', 'the tin wall returns the light',
    'an oil film shines dark'
  ],
  night: [
    'the bar shelf doubles the lamps', 'a glass catches one hot point', 'the wet street holds the signs',
    'the bottle row throws amber lines', 'the window glass doubles the room', 'a rail catches a thin highlight',
    'a lamp glass glows soft', 'the dark table holds a sheen', 'a ring of brass catches light',
    'the wet rail runs bright'
  ]
};

export const TOPS = [
  'a cream cable-knit sweater', 'a crisp white cotton shirt', 'a soft grey hooded sweatshirt', 'a fitted navy turtleneck',
  'a pale linen button shirt', 'a striped long-sleeve top', 'a black sleeveless shell', 'a chunky oatmeal cardigan',
  'a short denim jacket', 'a charcoal wool blazer', 'a pale blue oxford shirt', 'a faded band t-shirt',
  'a ribbed burgundy knit', 'a cropped utility jacket', 'an ivory silk blouse', 'an olive padded vest',
  'a plain white tee', 'a tweed jacket with elbow patches', 'a light trench coat', 'a boxy cropped sweater',
  'a hooded rain shell', 'a stone-grey polo shirt', 'a striped breton shirt', 'a dusty rose wrap top',
  'a navy boat-neck top', 'a quilted gilet in stone'
];

export const BOTTOMS = [
  'dark straight-leg trousers', 'a pleated midi skirt', 'wide-leg linen trousers', 'faded blue jeans',
  'black tailored shorts', 'a long grey skirt', 'cropped cargo pants', 'a corduroy A-line skirt',
  'slim black trousers', 'beige chino shorts', 'a denim overall skirt', 'high-waisted wool trousers',
  'a tiered cotton skirt', 'soft grey joggers', 'a navy pencil skirt', 'cuffed white trousers',
  'a bias-cut satin skirt', 'a short pleated skirt',
  'a wide pleated skirt in stone', 'straight corduroy trousers', 'a wrap skirt in dark denim',
  'loose cropped linen pants', 'a long bias-cut skirt', 'fitted grey trousers'
];

export const SHOES = [
  'worn leather loafers', 'white canvas sneakers', 'black ankle boots', 'strappy flat sandals',
  'brown derby shoes', 'knee-high leather boots', 'simple black pumps', 'beaten running shoes',
  'woven leather flats', 'short rain boots', 'platform loafers', 'suede desert boots',
  'canvas high-tops', 'pointed black flats', 'chunky sole brogues', 'leather mules',
  'ankle-strap sandals', 'leather work boots', 'clean white trainers', 'soft suede loafers',
  'black ballet flats', 'rubber rain clogs'
];

export const EXTRAS = [
  'a thin gold chain at her throat', 'a canvas tote on one shoulder', 'a leather watch with a worn strap',
  'a wool scarf looped once', 'a small silver ring', 'a cross-body bag on a plain strap',
  'a knit beanie pushed back', 'a pair of round glasses', 'a dark red hair ribbon',
  'a long pendant on a cord', 'a denim cap in one hand', 'a folded umbrella under her arm',
  'a slim belt with a brass buckle', 'a bandana tied at her wrist', 'a small brooch on her lapel',
  'a pair of leather gloves in one hand', 'a canvas cap pulled low', 'a thin headband in tortoiseshell',
  'a thin scarf at her neck', 'a small leather pouch', 'a plain silver bracelet',
  'a folded cap in her pocket', 'a lanyard with one key', 'a wide-brim hat in her hand'
];

export const STANCES = [
  'stands with her weight back', 'sits with one ankle crossed', 'walks slowly toward the camera',
  'half turns from the waist', 'kneels on one knee', 'crouches low on her heels',
  'stands square to the lens', 'sits sideways, knees together', 'pauses in the middle of a step',
  'rests her back against the wall', 'steps down onto the lower level', 'leans one hip against the edge',
  'settles low on the edge', 'turns her shoulders away from the lens',
  'sits with her knees drawn in', 'leans forward off balance', 'stands with a hand at her hip',
  'pivots toward the light', 'settles cross-legged on the floor', 'steps sideways into the gap',
  'waits with her shoulders down', 'sits with her back to the wall'
];

export const PROP_ACTIONS = [
  'rests on {prop}', 'closes around {prop}', 'steadies {prop}', 'lifts {prop} into the light',
  'turns {prop} once', 'sets {prop} down', 'carries {prop} against her hip', 'holds {prop} near her chin',
  'traces the rim of {prop}', 'keeps {prop} at her side'
];

export const FREE_ACTIONS = [
  'stays tucked in her pocket', 'hangs loose at her side', 'rests on her hip', 'pushes her hair back',
  'grips the seat edge', 'adjusts the cuff of her sleeve', 'brushes dust from her knee', 'hangs at her fingertips',
  'turns palm up at her waist', 'holds just below her collar', 'points at the floor', 'wraps around her own wrist',
  'curls around the strap of her bag', 'rests against the frame', 'hangs close to her thigh', 'folds across her middle',
  'stays curled at her side', 'brushes the fabric at her hip', 'presses flat to the wall', 'closes over her elbow',
  'settles on the back of her neck', 'hangs from one finger'
];

export const MOUTHS = [
  'stays shut with one corner tucked', 'curves without showing teeth', 'opens on a small breath',
  'presses thin for a moment', 'relaxes into an easy line', 'holds a word half formed',
  'sits slightly parted', 'turns down at one end', 'keeps a still level line',
  'widens just enough to show teeth', 'closes around a held laugh', 'stays soft and unforced',
  'stays closed and easy', 'curves up on one side', 'opens on a slow exhale', 'keeps a small frown',
  'softens at the corners', 'holds still between words', 'presses together lightly', 'lifts in a half smile',
  'rests slightly open', 'tenses once then eases'
];

export const CHINS = [
  'angles toward the light', 'drops a fraction', 'lifts a touch', 'turns over her shoulder',
  'tucks toward her collar', 'stays level with the floor', 'tilts to one side', 'dips toward her hand',
  'follows the line of the rail', 'is held high', 'pulls back a little', 'leans out past her shoulder',
  'sinks toward her chest', 'turns toward the sound', 'juts a little forward', 'settles low',
  'swings away from the light', 'lifts past the frame line', 'drops toward her shoulder', 'points at the far door',
  'stays tucked down', 'eases back a touch'
];

export const GAZES = [
  'rest on the middle distance', 'follow the line of the road', 'hold the lens without flinching',
  'drift toward the window bay', 'stay on her hands', 'lift past the camera', 'settle out of frame',
  'narrow against the light', 'move across the floor', 'rest under lowered lashes',
  'travel along the counter', 'hold steady on the door',
  'drop to her own hands', 'cut sideways to the door', 'rest on the far wall', 'lift to the ceiling',
  'keep to the floor', 'settle on the lens and stay', 'wander past her shoulder', 'fix on something small',
  'slide toward the light', 'hold steady and unreadable'
];

// 카메라 3층: ①거리 ②앵글(방향 포함) ③크롭 위·아래 끝점 + 시점 근거 면.
export const DISTANCES = [
  'Two paces back', 'Three paces off', 'Half a room away', 'An arm length out',
  'Four paces out', 'A short stride away', 'Two steps to her left', 'Three steps back',
  'A few paces away', 'Just beyond arm reach', 'From the far side', 'Six paces off',
  'A pace inside the space', 'From the other end', 'Five paces back', 'A step to her right'
];

export const ANGLES = [
  { dir: 'mid', phrase: 'at eye level' },
  { dir: 'mid', phrase: 'from chest height, held level' },
  { dir: 'low', phrase: 'from knee height, angled up' },
  { dir: 'low', phrase: 'from hip height, looking up' },
  { dir: 'low', phrase: 'from the floor, tilted upward' },
  { dir: 'high', phrase: 'from just above her brow, tilted down' },
  { dir: 'high', phrase: 'from a step above her, angled down' },
  { dir: 'high', phrase: 'from shoulder height, tipped downward' },
  { dir: 'mid', phrase: 'at chin height, squarely on' },
  { dir: 'mid', phrase: 'level with her collarbone' }
];

export const LENSES = [24, 28, 35, 50, 85];

export const CROP_TOP = ['the top of her hair', 'the crown of her head'];
export const CROP_UPPER = ['a point just above her knees', 'mid-thigh, above the knee', 'the middle of her thigh'];
export const CROP_FULL = ['both shoes and a strip of {ground}', 'both boots with {ground} beneath them'];
export const CROP_CLOSE = ['the hollow of her throat', 'the base of her throat'];

export const COLORS = [
  ['slate grey', 'bone white'], ['oatmeal', 'deep brown'], ['ivory', 'dusty rose'], ['charcoal', 'pale blue'],
  ['moss green', 'warm sand'], ['navy', 'soft cream'], ['rust', 'stone grey'], ['olive', 'off white'],
  ['plum', 'ash grey'], ['teal', 'pale wheat'], ['black', 'warm ivory'], ['brick red', 'sand'],
  ['sepia brown', 'pale ochre'], ['cream', 'slate blue'], ['pine green', 'soft grey'], ['clay', 'linen white'],
  ['midnight blue', 'pearl'], ['terracotta', 'bone'], ['olive drab', 'chalk'], ['wine', 'smoke grey'],
  ['steel blue', 'sand'], ['forest green', 'bone white'], ['cocoa', 'pale grey'], ['lilac', 'charcoal']
];

export const ACCENT_POINTS = [
  'her collar', 'one cuff', 'her hair tie', 'the bag strap', 'her shoelaces',
  'a single ribbon', 'her pendant', 'one belt loop', 'one sleeve', 'the scarf end',
  'her wrist', 'the hem', 'one pocket edge', 'the bag clasp', 'her earring',
  'one button', 'the shoe strap', 'her hair clip', 'the collar edge', 'one glove seam',
  'the belt tip'
];
