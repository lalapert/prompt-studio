// v94(2026-12-10) 원작 성인 솔로 · 2인 성행위 묘사 카드 데이터.
//
// 성민 님 지시(#49930 「그럼 니가 해봐」)를 세린 부장이 전달한 배치다.
//   「원작 의상·원작 배경을 그대로 입고 있는 성인 캐릭터의 솔로 유혹·분위기 컷과,
//    실제로 상대(1boy, 1girl)가 함께 얽히는 성행위 직전·중·직후 컷을 나눠서 만들어라.
//    태그만 `행위묘사` 달고 본문은 솔로인 카드는 만들지 말 것.」
//
// 이 파일은 카드 본문을 직접 담지 않고 **장면 재료**만 담는다. 조립은
// `scripts/generate-anime-v94.mjs`가 하고, 정본 아이덴티티(DNA·가드)는 `anime-identity.mjs`에서
// 그대로 가져온다. 기존 카드(v73·v75·v92·v93)는 한 장도 고치지 않는다(추가만 한다).
//
// 규칙
//  - 성인 확정 캐릭터만. 미성년·학생 명단(`MINOR_KEYS`) 캐릭터는 한 장도 넣지 않는다.
//    그래서 블루 아카이브의 리오·유우카처럼 학생인 캐릭터는 이 배치에서 뺐다.
//  - 앞가슴 노출은 부정어가 아니라 이너웨어(브라·캐미솔·보디수트·스포츠 브라)로 가린다.
//  - 성기·유륜 어휘 0. `nude`·`naked`·`lingerie`·`bralette` 계열 0. 다리 벌림 어휘 0.
//  - 2인 카드는 본문 첫머리에 `1boy, 1girl`을 쓰고, 상대의 손·허리·무릎·벽·침대·책상과
//    반쯤 벗겨진 옷·맞닿은 몸·체위·표정·호흡을 문장마다 적는다(솔로로 도망가지 않는다).
//  - L6은 뒷모습 컷만. 나머지는 L4·L5.
//
// camera: [DISTANCES 인덱스, 앵글(mid|low|high), LENSES 값, 시점 근거 면]

// ── 유형 A — 원작 의상·원작 배경 기반 성인 솔로 유혹·분위기 컷 ──────────────────
export const SOLO_V94 = [
  {
    char: 'makima', level: 'L4', tag: '유혹구도', kind: '원작 의상', shot: 'upper',
    title: '공안 사무소의 늦은 서류',
    camera: [10, 'mid', 50, 'the desk edge at her waist'],
    outfit: 'a cream dress shirt with the cuffs turned back and the collar open over a black lace bra, a black tie hanging loose from the open collar, black trousers and her black belt unbuckled',
    pose: 'sits on the corner of the desk with one heel hooked into the drawer pull and the tie wound twice around her fingers',
    expression: 'Her mouth rests in a level smile, her chin tips down at the lens, and her gold-ringed eyes stay open and calm.',
    setting: 'A public safety office at midnight with one desk lamp burning over a stack of personnel files, and the corridor door left ajar on a dark hallway.',
    light: 'one low desk lamp and a cold corridor spill', reflect: 'the desk glass keeps a long amber line',
    colors: ['black', 'cream'], accent: 'her loosened tie'
  },
  {
    char: 'makima', level: 'L4', tag: '유혹구도', kind: '원작 배경', shot: 'full', ground: 'the concrete step',
    title: '본부 계단참의 신호',
    camera: [6, 'low', 28, 'the steel handrail at her hip'],
    outfit: 'her black suit jacket hooked over one shoulder, a cream blouse unbuttoned to the sternum over a black satin camisole, a black pencil skirt split at the side',
    pose: 'stands three steps above the landing with her weight on one hip and one hand resting on the rail',
    expression: 'Her mouth stays quiet at one corner, her chin lifts a fraction, and her ringed eyes watch the lens from level lids.',
    setting: 'A concrete stairwell inside public safety headquarters, landing numbers stencilled in paint, one dead fluorescent on the turn, and rain streaking the tall pane.',
    light: 'flat stairwell light from the tall pane', reflect: 'the wet pane throws a pale wash across the steps',
    colors: ['black', 'cream'], accent: 'her silver belt buckle'
  },
  {
    char: 'himeno', level: 'L4', tag: '유혹구도', kind: '원작 의상', shot: 'upper',
    title: '공안 숙소의 마지막 잔',
    camera: [4, 'mid', 50, 'the low table edge at her hip'],
    outfit: 'an olive dress shirt worn open over a black lace bra with the sleeves rolled to the elbow, black shorts and one sock pushed down',
    pose: 'kneels on a floor cushion with a glass of whiskey balanced on her knee and her eyepatch pushed up into her hair',
    expression: 'Her mouth pulls to one side, her chin drops toward the glass, and her one bare eye stays half shut.',
    setting: 'A cramped public safety dormitory with a low table of empty cans, a folded futon against the wall, and city lights behind a blind pulled halfway down.',
    light: 'a single warm paper lamp', reflect: 'the television screen keeps a grey glow',
    colors: ['black', 'olive'], accent: 'her rolled sleeve'
  },
  {
    char: 'himeno', level: 'L5', tag: '유혹구도', kind: '원작 배경', shot: 'upper',
    title: '옥상 급수탑 그늘',
    camera: [1, 'low', 35, 'the parapet at her thigh'],
    outfit: 'a white sleeveless shirt knotted at her ribs, an olive skirt unbuttoned at the waist and sitting low, black stockings with a run at the knee',
    pose: 'sits back against the water tank with one knee up and a cigarette burning down between two fingers, her jacket bunched under her',
    expression: 'Her mouth parts around a slow exhale, her chin tilts up into the shade, and her eye drifts closed to a slit.',
    setting: 'An office rooftop at dusk with the water tank at her back, a cold chimney, and a kilometre of rooftops fading into haze.',
    light: 'a low orange dusk behind the tank', reflect: 'the tank metal holds a dull sheen',
    colors: ['black', 'olive'], accent: 'the ember of her cigarette'
  },
  {
    char: 'yor-forger', level: 'L4', tag: '유혹구도', kind: '원작 의상', shot: 'upper',
    title: '시티홀 야근 서류',
    camera: [12, 'mid', 50, 'the shelf edge at her shoulder'],
    outfit: 'her cream city hall blouse with two buttons open and the sleeves short, a black high-waisted skirt, a thin gold hairband, and a red pen still in her hand',
    pose: 'leans her hip against a filing cabinet with the pen between her teeth and one file shut in her palm',
    expression: 'Her mouth holds the pen lightly, her chin turns toward the door, and her red eyes come back to the lens a beat late.',
    setting: 'A quiet city hall records room after hours with shelves of ring binders to the ceiling, one trolley of files, and the ceiling light humming.',
    light: 'cool ceiling tubes and one warm desk lamp', reflect: 'the laminate shelf edge carries a thin white line',
    colors: ['black', 'cream'], accent: 'her gold hairband'
  },
  {
    char: 'yor-forger', level: 'L5', tag: '유혹구도', kind: '원작 의상', shot: 'upper',
    title: '성 복도의 암살복',
    camera: [7, 'low', 35, 'the stone column at her hip'],
    outfit: 'her black fitted dress with a slit to the thigh, a sheer stocking, the gold hairband over her crown, and a slim dagger strapped at her thigh',
    pose: 'stands with one shoulder against a column and one heel lifted out of its shoe',
    expression: 'Her mouth stays calm and soft, her chin tips toward the corridor, and her red eyes slide to the lens from the side.',
    setting: 'A castle corridor of cold stone with tall narrow windows along one wall, and a long red carpet running toward a shut door.',
    light: 'cold sky through the tall windows', reflect: 'the carpet drinks the light',
    colors: ['black', 'deep red'], accent: 'her hairband'
  },
  {
    char: 'tifa-lockhart', level: 'L4', tag: '유혹구도', kind: '원작 의상', shot: 'upper',
    title: '제7천국 마감 후',
    camera: [10, 'mid', 50, 'the bar counter at her waist'],
    outfit: 'her white crop top with a black suspender strap, a black mini skirt, a white apron untied and hanging open, and her white hair ribbon',
    pose: 'leans over the counter on both forearms with a cloth still in one hand and her chin resting on her wrist',
    expression: 'Her mouth curves at one corner, her chin settles on her forearm, and her crimson eyes stay up on the lens.',
    setting: 'The Seventh Heaven bar after closing with stools stacked on the tables, one lamp over the counter, and the pinball machine dark in the corner.',
    light: 'one warm counter lamp and a green glow from the fridge', reflect: 'the bottle row holds a warm line',
    colors: ['black', 'bone white'], accent: 'her hair ribbon'
  },
  {
    char: 'tifa-lockhart', level: 'L5', tag: '유혹구도', kind: '원작 배경', shot: 'full', ground: 'the wet concrete',
    title: '미드가르 골목 물탱크',
    camera: [4, 'low', 28, 'the water tank ladder at her knee'],
    outfit: 'a bone white tank top soaked dark at the collar, black shorts, her fighting gloves unlaced at both wrists and the white ribbon loose in her hair',
    pose: 'stands under a dripping water tank with one hand on the ladder and the other pushing her wet hair back',
    expression: 'Her mouth opens on a caught breath, her chin comes up under the drip, and her eyes narrow against the water.',
    setting: 'A Midgar back alley choked with pipes, a water tank leaking onto the concrete, and a chain fence carrying the last light.',
    light: 'green shutter light and one strip above', reflect: 'the puddle carries the shutter sign upside down',
    colors: ['black', 'bone white'], accent: 'her wet ribbon'
  },
  {
    char: '2b', level: 'L4', tag: '유혹구도', kind: '원작 의상', shot: 'upper',
    title: '폐허 도시의 숙영',
    camera: [2, 'mid', 35, 'the broken sill at her hip'],
    outfit: 'her black dress with the white feather collar, the front zip pulled down to the ribs over a black bodysuit, her gloves off and folded at her knee',
    pose: 'sits on a broken window ledge with one boot braced on the rubble and her hands loose at her sides',
    expression: 'Her mouth stays still and level, her chin turns slightly toward the noise, and the tilt of her head holds the lens.',
    setting: 'A ruined shopping arcade with daylight through a collapsed roof, a dead fountain full of dust, and machine husks in the dark behind her.',
    light: 'a wide pale shaft from the broken roof', reflect: 'the dust hangs in the shaft',
    colors: ['black', 'bone white'], accent: 'her white feather collar'
  },
  {
    char: 'raiden-shogun', level: 'L4', tag: '유혹구도', kind: '원작 의상', shot: 'upper',
    title: '천수각 회랑의 밤',
    camera: [6, 'mid', 35, 'the veranda post at her shoulder'],
    outfit: 'her violet kimono falling open at the shoulder over a white silk camisole, the obi loosened at her waist, and her hair ornament pinned above one ear',
    pose: 'stands on the veranda with one hand on the post and the other holding her loosened obi against her side',
    expression: 'Her mouth stays even, her chin turns a degree toward the garden, and her amethyst eyes come back to the lens.',
    setting: 'The Tenshukaku veranda at night with paper screens along one side, a stone lantern in the garden, and thunderheads over the islands.',
    light: 'lantern light along the veranda and a violet sky', reflect: 'the varnished boards double the lanterns',
    colors: ['violet', 'deep indigo'], accent: 'her hair ornament'
  },
  {
    char: 'kafka', level: 'L5', tag: '유혹구도', kind: '원작 의상', shot: 'upper',
    title: '우주 정거장 대기실',
    camera: [3, 'mid', 50, 'the bench back at her waist'],
    outfit: 'her black and burgundy station coat hanging open over a violet camisole, the sleeves pushed up, her gloves on the bench beside her',
    pose: 'sits with one leg crossed and her sunglasses in one hand, tapping the rim against her knee',
    expression: 'Her mouth tilts into a lazy line, her chin lifts a little, and her magenta eyes stay on the lens without blinking.',
    setting: 'A station waiting lounge with a curved window onto the docking bay, empty seats in rows, and an announcement board flickering.',
    light: 'cold bay light through the curve and one warm strip above', reflect: 'the window glass carries the ship lights',
    colors: ['burgundy', 'violet'], accent: 'the rim of her sunglasses'
  },
  {
    char: 'black-swan', level: 'L4', tag: '유혹구도', kind: '원작 배경', shot: 'upper',
    title: '기억의 정원',
    camera: [8, 'mid', 85, 'the stone basin edge at her waist'],
    outfit: 'her dark violet gown with gold threads catching at the shoulder, the gold-threaded veil pushed back from her crown, a black lace camisole showing where the neckline parts',
    pose: 'sits on the rim of a dry stone basin with one hand stirring the still water',
    expression: 'Her mouth stays closed and soft, her chin drops toward the water, and her heavy-lidded violet eyes come up to the lens.',
    setting: 'A garden of memory with black marble steps, still black water in a wide basin, and mirrored pillars standing in a ring under a violet sky.',
    light: 'a flat violet sky over the basin', reflect: 'the black water returns the pillars doubled',
    colors: ['violet', 'gold'], accent: 'a gold thread at her temple'
  },
  {
    char: 'jane-doe', level: 'L5', tag: '유혹구도', kind: '원작 의상', shot: 'full', ground: 'the wet asphalt',
    title: '골목 통조림 상자',
    camera: [9, 'low', 35, 'the crate at her knee'],
    outfit: 'her black leather jacket zipped to the chest over a gold camisole and slipped off one shoulder, black shorts and her fingerless gloves',
    pose: 'sits on a stacked crate with her tail curled around one ankle and a can opener balanced in her hand',
    expression: 'Her mouth pulls into a crooked grin, her chin tips up, and her sharp gold eyes hold the lens.',
    setting: 'A back alley behind a noodle shop with crates of cans stacked against the wall, a dripping vent overhead, and a puddle holding neon.',
    light: 'neon spill from the street mouth', reflect: 'the puddle carries the sign in pieces',
    colors: ['ash pink', 'black'], accent: 'her swishing tail'
  },
  {
    char: 'yae-miko', level: 'L4', tag: '유혹구도', kind: '원작 의상', shot: 'upper',
    title: '나루카미 신사 본전',
    camera: [6, 'mid', 50, 'the offering box edge at her hip'],
    outfit: 'her pink and violet shrine robe loosened at the collar over a white silk camisole, the wide sleeves pushed to the elbow, gold fox charms in her hair',
    pose: 'stands beside the offering box with a folded paper charm between two fingers and her fox ears angled toward the lens',
    expression: 'Her mouth curves slowly, her chin tilts down, and her languid violet eyes stay half open on the lens.',
    setting: 'The main hall of Narukami Shrine with a bell rope above the offering box, rows of paper charms in the eaves, and stone foxes in the courtyard dusk.',
    light: 'the last red light on the shrine steps', reflect: 'the lacquered box keeps a warm rim',
    colors: ['pink', 'violet'], accent: 'her gold fox charms'
  },
  {
    char: 'esdeath', level: 'L5', tag: '유혹구도', kind: '원작 의상', shot: 'upper',
    title: '제국 진영의 천막',
    camera: [1, 'low', 35, 'the map table at her waist'],
    outfit: 'her imperial white uniform coat unbuttoned down the front over a navy camisole, the silver epaulettes still at her shoulders, her ice-blue hair loose',
    pose: 'stands over a map table with a riding crop laid flat under one palm',
    expression: 'Her mouth stays thin and pleased, her chin comes up, and her ice-blue eyes hold the lens without warmth.',
    setting: 'A command tent on a frozen plain with a map table pinned with flags, a brazier of coals, and the canvas breathing in the wind.',
    light: 'the brazier throwing orange across the canvas', reflect: 'the map glass catches the coals',
    colors: ['ice blue', 'bone white'], accent: 'her silver epaulettes'
  },
  {
    char: 'kusanagi-motoko', level: 'L4', tag: '유혹구도', kind: '원작 배경', shot: 'upper',
    title: '항만 창고의 수면',
    camera: [10, 'mid', 35, 'the container lip at her shoulder'],
    outfit: 'her indigo tactical jacket hanging open over a black bodysuit, the sleeves cut away, her hair damp and flat to her head',
    pose: 'sits on the edge of a black water tank with both hands braced behind her',
    expression: 'Her mouth stays level, her chin lifts, and her crimson-violet eyes watch the lens with a still lid.',
    setting: 'A harbour warehouse at night with a black water tank, rows of shipping containers, and the city glowing through the high windows.',
    light: 'cool warehouse lamps and the city through the glass', reflect: 'the black water holds a shivering lamp',
    colors: ['indigo', 'black'], accent: 'the cable port at her neck'
  },
  {
    char: 'faye-valentine', level: 'L5', tag: '유혹구도', kind: '원작 의상', shot: 'upper',
    title: '비밥호 선실',
    camera: [13, 'mid', 50, 'the console edge at her hip'],
    outfit: 'her yellow top unzipped and open over a violet camisole, her red jacket off both shoulders and caught at her elbows, the yellow headband across her brow',
    pose: 'sits sideways in the pilot seat with one boot up on the console and an unlit cigarette between her lips',
    expression: 'Her mouth holds a smirk, her chin turns over her shoulder, and her green eyes come to the lens slowly.',
    setting: 'The Bebop cockpit with dead consoles, a cup of instant noodles balanced on a switch bank, and a starfield in the front glass.',
    light: 'green console standby light and cold stars', reflect: 'the glass carries the stars and her reflection',
    colors: ['violet', 'yellow'], accent: 'her headband'
  },
  {
    char: 'katsuragi-misato', level: 'L5', tag: '유혹구도', kind: '원작 의상', shot: 'upper',
    title: '아파트 거실의 맥주',
    camera: [12, 'mid', 35, 'the table edge at her thigh'],
    outfit: 'her khaki summer dress unbuttoned down the front over a purple camisole, the skirt hiked over one knee, her cross pendant hanging loose',
    pose: 'kneels at the low table with a beer can in one hand and her hair pushed back over one shoulder',
    expression: 'Her mouth is open on a laugh that has not come out yet, her chin drops, and her brown eyes come up warm to the lens.',
    setting: 'A cluttered apartment living room with beer cans on the low table, a jacket over the sofa, and the city lights through the balcony glass.',
    light: 'one warm floor lamp and the city outside', reflect: 'the balcony glass keeps a smear of light',
    colors: ['purple', 'khaki'], accent: 'her silver cross pendant'
  }
];

// ── 유형 B — 실제 2인(1boy, 1girl) 성행위 직전·중·직후 묘사 ─────────────────────
// partner: 상대 남자 묘사(문장 시작은 소문자) · he: 그가 하는 동작 · pose: 그녀의 자세
export const PAIR_V94 = [
  {
    char: 'makima', level: 'L5', tag: '행위묘사', kind: '원작 의상', shot: 'upper',
    title: '책상 위의 서류',
    camera: [10, 'mid', 35, 'the desk edge at her hip'],
    outfit: 'her cream shirt pushed off both shoulders and hanging open at her elbows over a black lace bra, her black skirt shoved up around her waist, one shoe gone',
    partner: 'a broad-shouldered man in dark trousers and a white shirt with the collar torn open, his tie gone',
    he: 'lifts her onto the desk edge and steps close with one hand braced on the files beside her',
    pose: 'leans back on both palms with her braid coming loose over one shoulder and her head tipped against the blind',
    expression: 'Her mouth falls open on a breath, her chin lifts off her collar, and her gold-ringed eyes stay half lidded on the lens.',
    setting: 'A public safety office after midnight with the blinds shut, a desk lamp knocked sideways, and a chair on its side by the door.',
    light: 'one desk lamp throwing a low warm bar', reflect: 'the black window keeps a dull sheen',
    colors: ['black', 'cream'], accent: 'her loose braid'
  },
  {
    char: 'makima', level: 'L5', tag: '행위묘사', kind: '원작 의상', shot: 'upper',
    title: '회의실 문가',
    camera: [3, 'mid', 50, 'the door frame at her shoulder'],
    outfit: 'her black suit jacket gone, her cream blouse unbuttoned and pulled from the waistband over a black satin camisole, her skirt rucked to one hip',
    partner: 'a man in a charcoal waistcoat with his sleeves rolled and his watch catching the light',
    he: 'presses her back to the conference door with his palm flat on the frame above her head',
    pose: 'stands with her spine to the door and both hands drawing his waistcoat straight',
    expression: 'Her mouth stays close to his jaw, her chin turns a fraction to the lens, and her eyes hold it from the corner.',
    setting: 'A dark conference room with the projector still humming, chairs pushed back, and the long table half in shadow.',
    light: 'projector light low on the wall and one ceiling spot', reflect: 'the table carries a white screen glow',
    colors: ['black', 'cream'], accent: 'her gold chain'
  },
  {
    char: 'makima', level: 'L6', tag: '행위묘사', kind: '원작 의상', shot: 'upper',
    title: '아파트 창가',
    camera: [2, 'mid', 50, 'the window ledge at her hip'],
    outfit: 'her blouse open down the back and fallen off her shoulders over a black lace bra, her trousers loose at her hips',
    partner: 'a man in an unbuttoned white shirt standing at her back with his belt open',
    he: 'sets both hands on the window ledge on either side of hers and leans his weight into her',
    pose: 'faces the window glass with her back to the lens, her spine arched, and her forehead resting on his shoulder',
    expression: 'Her eyes are shut, her mouth is open against his collar, and her breath fogs the glass.',
    setting: 'A high-rise apartment at night with floor-to-ceiling glass, one chair turned to the view, and the city standing in rain outside.',
    light: 'the city glow through the wet glass', reflect: 'the pane doubles her shoulder and the lights',
    colors: ['black', 'cream'], accent: 'his belt buckle'
  },
  {
    char: 'himeno', level: 'L5', tag: '행위묘사', kind: '원작 의상', shot: 'upper',
    title: '숙소의 낡은 이불',
    camera: [7, 'mid', 35, 'the futon edge beside her hip'],
    outfit: 'her olive shirt unbuttoned and pushed to her elbows over a black lace bra, her shorts pulled off one ankle',
    partner: 'a man in a grey undershirt with his hair pushed back and a cigarette behind one ear',
    he: 'kneels over her on the futon and drags his thumb along her jaw until her face turns up',
    pose: 'lies back on the folded futon with her eyepatch knocked askew and one knee drawn up against his hip',
    expression: 'Her mouth stays against his thumb, her chin lifts, and her one bare eye finds the lens and stays.',
    setting: 'A dormitory room at two in the morning with a folded futon on the boards, an electric fan turning, and a wall of empty cans by the door.',
    light: 'a streetlamp through the blind', reflect: 'the fan blade splits the light as it turns',
    colors: ['black', 'olive'], accent: 'her askew eyepatch'
  },
  {
    char: 'himeno', level: 'L5', tag: '행위묘사', kind: '원작 배경', shot: 'upper',
    title: '옥상 물탱크 뒤',
    camera: [1, 'low', 28, 'the tank strut at her knee'],
    outfit: 'her white shirt hanging open over a black bra with the sleeves still buttoned at the cuffs, her skirt pushed up and her stockings torn at one knee',
    partner: 'a man in public safety trousers with his shirt open and his dog tag swinging',
    he: 'crowds her against the tank with one forearm on the steel above her head',
    pose: 'leans back into the tank with one heel braced on a pipe and both hands hooked in his open shirt',
    expression: 'Her mouth opens on a short breath, her chin tips up, and her one eye stays on the lens with the eyepatch low.',
    setting: 'A rooftop behind the water tank with the city lights below, a chimney throwing shadow, and laundry snapping on a line.',
    light: 'city glow up the wall of the tank', reflect: 'the tank steel keeps a dull orange edge',
    colors: ['black', 'olive'], accent: 'her torn stocking'
  },
  {
    char: 'himeno', level: 'L4', tag: '행위묘사', kind: '원작 배경', shot: 'upper',
    title: '술집 뒷방',
    camera: [12, 'mid', 35, 'the crate edge at her hip'],
    outfit: 'her black camisole pushed off one shoulder under an olive shirt fallen to her elbows, her skirt around her waist, one boot off',
    partner: 'a man in a bar apron with the straps hanging loose and his sleeves rolled high',
    he: 'sits her on a crate in the back room and braces both hands on the wall behind her',
    pose: 'sits with her head against the plaster and one leg wrapped around his hip',
    expression: 'Her mouth is at his ear, her chin lifts, and her one eye slides to the lens and away.',
    setting: 'A bar back room stacked with crates, a mop against the wall, and a bare bulb swinging from its cord.',
    light: 'one bare bulb and the door crack', reflect: 'the crates carry a thin orange line',
    colors: ['black', 'olive'], accent: 'his apron strap'
  },
  {
    char: 'yor-forger', level: 'L5', tag: '행위묘사', kind: '원작 의상', shot: 'upper',
    title: '서류실 캐비닛',
    camera: [4, 'mid', 50, 'the cabinet top at her hip'],
    outfit: 'her cream blouse unbuttoned and pulled open over a black lace bra, her black skirt pushed up, her stockings on and one heel hanging',
    partner: 'a man in a grey suit with his jacket off and his collar open',
    he: 'lifts her onto the filing cabinet and sets both palms on the shelf above her shoulders',
    pose: 'kneels up on the cabinet with her hands on his shoulders and her hairband loose in her hair',
    expression: 'Her mouth is open and close to his, her chin tilts, and her red eyes find the lens over his shoulder.',
    setting: 'A records room at night with one trolley of files pushed aside, a chair on its side in the aisle, and a dead tube above.',
    light: 'one working tube at the far end', reflect: 'the steel shelf keeps a grey shine',
    colors: ['black', 'cream'], accent: 'her loose hairband'
  },
  {
    char: 'yor-forger', level: 'L5', tag: '행위묘사', kind: '원작 의상', shot: 'upper',
    title: '침실의 검은 드레스',
    camera: [5, 'mid', 35, 'the bed footboard at her hip'],
    outfit: 'her black satin dress gone from one shoulder and pooled at her waist over black lace underwear, her stockings on, her dagger unhooked on the nightstand',
    partner: 'a man in a white dress shirt with the tie still knotted and his cuffs undone',
    he: 'draws her down onto the bed with one hand at the small of her back',
    pose: 'kneels on the mattress with one leg over his and her dress caught between them',
    expression: 'Her mouth stays parted, her chin drops toward his shoulder, and her red eyes come up under her lashes.',
    setting: 'A bedroom with heavy curtains drawn, a dresser lamp turned low, and a folded note left beside a hairbrush.',
    light: 'the low dresser lamp', reflect: 'the mirror keeps a small warm pool',
    colors: ['black', 'deep red'], accent: 'her satin strap'
  },
  {
    char: 'yor-forger', level: 'L5', tag: '행위묘사', kind: '원작 배경', shot: 'full', ground: 'the red carpet',
    title: '성 복도 벽',
    camera: [9, 'low', 35, 'the carpet line under her heel'],
    outfit: 'her black dress pulled to one thigh with the slit wide, a sheer stocking, and the gold hairband still over her crown',
    partner: 'a man in a dark coat with the collar up and his gloves off',
    he: 'pins her to the corridor wall with his knee between hers and his mouth at her throat',
    pose: 'leans back into the stone with one foot lifted off the carpet and both hands in his coat',
    expression: 'Her mouth is open against his shoulder, her chin lifts, and her red eyes turn to the lens without focus.',
    setting: 'A castle corridor after the lamps are out, tall windows pale with night sky, and the red carpet swallowed black at the far end.',
    light: 'cold night sky through the tall windows', reflect: 'the carpet takes the last of it',
    colors: ['black', 'deep red'], accent: 'her hairband'
  },
  {
    char: 'tifa-lockhart', level: 'L5', tag: '행위묘사', kind: '원작 의상', shot: 'upper',
    title: '제7천국 카운터',
    camera: [10, 'mid', 35, 'the bar counter at his hip'],
    outfit: 'her white cropped top pulled low off one shoulder over a black lace bra, her apron gone and her black skirt rucked at one hip, her fighting gloves still laced',
    partner: 'a man in a torn white shirt with his hands bare and his hair in his eyes',
    he: 'boosts her onto the counter and pulls her forward by the hips',
    pose: 'sits on the bar with one heel on the rail and her hands braced behind her among the glasses',
    expression: 'Her mouth is open on his name, her chin lifts, and her crimson eyes roll to the lens and hold.',
    setting: 'The Seventh Heaven with every chair up on the tables, the bar lamp still burning, and the shutters latched for the night.',
    light: 'the one counter lamp', reflect: 'the glassware throws a small warm star',
    colors: ['black', 'bone white'], accent: 'her hair ribbon'
  },
  {
    char: 'tifa-lockhart', level: 'L5', tag: '행위묘사', kind: '원작 의상', shot: 'upper',
    title: '침실의 시트',
    camera: [3, 'mid', 50, 'the headboard rail at her shoulder'],
    outfit: 'her hair ribbon untied on the pillow, a black lace bra still on, the sheet pulled across her hips and one leg free of it',
    partner: 'a man with a scarred forearm and his shirt off, one knee on the mattress',
    he: 'cups her jaw and turns her face up as he leans over her',
    pose: 'lies back on the sheet with one knee raised and her arms thrown above her head',
    expression: 'Her mouth opens under his, her chin stays up, and her eyes stay on the lens with her breath going fast.',
    setting: 'A small bedroom above the bar with a low bed, a stack of invoices on the chair, and neon from the street painting the wall.',
    light: 'street neon through the curtain', reflect: 'the sheet takes the colour of the sign',
    colors: ['black', 'crimson'], accent: 'her loose white ribbon'
  },
  {
    char: 'tifa-lockhart', level: 'L5', tag: '행위묘사', kind: '원작 배경', shot: 'upper',
    title: '골목 벽',
    camera: [6, 'low', 28, 'the brick ledge at her hip'],
    outfit: 'her white tank top pushed at one shoulder over a black sports bra, her shorts open at the button, one glove holding her hair up off her neck',
    partner: 'a man in a leather jacket with the collar bent and dust on his shoulders',
    he: 'fits one hand along her jaw and sets the other flat on the bricks beside her head',
    pose: 'stands with her back to the bricks and one leg bent, her heel against the wall',
    expression: 'Her mouth is at his wrist, her chin turns, and her crimson eyes come to the lens sideways.',
    setting: 'A Midgar side street with pipes overhead, a shutter half down, and the plate sky glowing green above the roofs.',
    light: 'green plate glow over the roofs', reflect: 'the shutter ribs throw stripes across the bricks',
    colors: ['black', 'bone white'], accent: 'her held hair'
  },
  {
    char: '2b', level: 'L5', tag: '행위묘사', kind: '원작 의상', shot: 'upper',
    title: '폐허 건물의 바닥',
    camera: [8, 'mid', 35, 'the fallen beam beside her hip'],
    outfit: 'her black dress unzipped to the waist and fallen off one shoulder over a black bodysuit, her gloves off, one boot beside her',
    partner: 'a man in a black jacket with his sleeves cut and dust in his hair',
    he: 'lowers her onto the floor with one hand behind her head and his mouth at her collarbone',
    pose: 'lies back on her dress with her knee hooked over his hip and her blindfold still across her eyes',
    expression: 'Her mouth is open, her jaw lifts, and the tilt of her blindfold holds the lens.',
    setting: 'A collapsed office block with a shaft of daylight, desks on their sides, and dust drifting in the air above them.',
    light: 'a wide shaft of daylight from the broken roof', reflect: 'dust motes drift through the beam',
    colors: ['black', 'bone white'], accent: 'her white feather collar'
  },
  {
    char: '2b', level: 'L5', tag: '행위묘사', kind: '원작 의상', shot: 'upper',
    title: '캡슐 숙소',
    camera: [2, 'mid', 50, 'the bunk edge at her waist'],
    outfit: 'her blindfold folded on the shelf, her black dress open down the front over a black bodysuit, her white feather collar the last thing still neat',
    partner: 'a man in a grey undershirt with his belt unbuckled and a cut on one knuckle',
    he: 'sits on the bunk and takes her hips as she settles over him',
    pose: 'straddles his lap with her head tipped back and her fingers in his hair',
    expression: 'Her eyes are shut, her mouth is parted, and her throat works as she takes a breath.',
    setting: 'A capsule bunk room with a narrow mattress, a shelf of ration tins, and one panel light turned down to a dim glow.',
    light: 'one dim panel above the bunk', reflect: 'the metal shelf throws the light back',
    colors: ['black', 'silver'], accent: 'her folded blindfold'
  },
  {
    char: 'raiden-shogun', level: 'L5', tag: '행위묘사', kind: '원작 의상', shot: 'upper',
    title: '천수각 침전',
    camera: [7, 'mid', 35, 'the futon edge beside her'],
    outfit: 'her violet kimono open at the front and fallen to her elbows over a white silk camisole, the obi loose on the tatami, her hair ornament set aside',
    partner: 'a man in a dark yukata with the sash untied',
    he: 'draws her down to the futon with his hand at the back of her neck',
    pose: 'kneels on the futon with her braid falling over one shoulder and one hand at his chest',
    expression: 'Her mouth is at his jaw, her chin tilts, and her amethyst eyes turn to the lens without hurry.',
    setting: 'A shrine chamber with tatami mats, paper screens lit from the corridor, and a biwa left on its stand.',
    light: 'the screens lit from the corridor', reflect: 'the lacquer stand keeps a small warm edge',
    colors: ['violet', 'pale gold'], accent: 'her long braid'
  },
  {
    char: 'raiden-shogun', level: 'L5', tag: '행위묘사', kind: '원작 배경', shot: 'upper',
    title: '회랑 기둥',
    camera: [1, 'low', 28, 'the veranda floor at her knee'],
    outfit: 'her kimono pulled from one shoulder and held at her waist by the obi of the day, a white camisole underneath, her hair ornament caught in loose hair',
    partner: 'a man in a dark uniform with the coat open and his sword belt unbuckled',
    he: 'presses her to the veranda post with both hands at her waist',
    pose: 'stands with her back to the post and one leg bent around his',
    expression: 'Her mouth opens, her chin lifts into the garden light, and her eyes come to the lens and stay there.',
    setting: 'The outer veranda at dusk with varnished boards, a wind chime under the eaves, and the garden going blue below.',
    light: 'the last light on the garden and a lamp down the walk', reflect: 'the boards mirror the walk lamp',
    colors: ['violet', 'deep indigo'], accent: 'her hair ornament'
  },
  {
    char: 'kafka', level: 'L5', tag: '행위묘사', kind: '원작 의상', shot: 'upper',
    title: '열차 객실',
    camera: [5, 'mid', 35, 'the seat back at her shoulder'],
    outfit: 'her coat off and her violet camisole pushed off one shoulder, her belt gone, her gloves still on both hands',
    partner: 'a man in a black uniform with the jacket unbuttoned and his glasses pushed up',
    he: 'spreads one hand across her ribs and sets his mouth under her ear',
    pose: 'sits sideways across his lap with one arm around his neck',
    expression: 'Her mouth curls at the corner, her chin turns up, and her magenta eyes find the lens and hold it.',
    setting: 'A sealed carriage of the Astral Express with the lights turned low, a case on the opposite seat, and stars moving past the glass.',
    light: 'a low strip along the ceiling and the stars', reflect: 'the window carries the stars and her shoulder',
    colors: ['burgundy', 'violet'], accent: 'her sunglasses on the case'
  },
  {
    char: 'kafka', level: 'L4', tag: '행위묘사', kind: '원작 배경', shot: 'upper',
    title: '정거장 대기실',
    camera: [10, 'mid', 50, 'the bench back at her waist'],
    outfit: 'her station coat pushed off one shoulder over a violet camisole with the straps loose, her gloves on the bench, her hair falling out of its pin',
    partner: 'a man in a worker jacket with the zip half down and grease on one wrist',
    he: 'sets her on the bench arm and settles one hand at her waist',
    pose: 'sits on the arm of the bench with both knees at his ribs and her head tipped back to the board',
    expression: 'Her mouth is open on a laugh, her chin drops, and her eyes stay on the lens with her lips still moving.',
    setting: 'A docking bay waiting hall with empty rows of seats, a board flickering departures, and a ship moving slowly outside the curve.',
    light: 'cold bay light across the seats', reflect: 'the board throws a green line on the floor',
    colors: ['burgundy', 'black'], accent: 'her hair pin'
  },
  {
    char: 'katsuragi-misato', level: 'L5', tag: '행위묘사', kind: '원작 의상', shot: 'upper',
    title: '아파트 소파',
    camera: [12, 'mid', 35, 'the table edge against her hip'],
    outfit: 'her khaki dress open down the front and off both shoulders over a purple camisole, the cross pendant swung to one side, her hair loose',
    partner: 'a man in a black t-shirt with his belt open and his jacket on the floor',
    he: 'kneels up over her with one hand at the back of her neck',
    pose: 'lies back on the sofa cushions with one knee drawn up and a can knocked over by her hand',
    expression: 'Her mouth is open, her chin pushes back into the cushion, and her brown eyes find the lens upside down.',
    setting: 'A lived-in apartment at night with cans on the coffee table, a jacket kicked under the sofa, and the balcony door open on the city.',
    light: 'one lamp and the city through the open door', reflect: 'the television keeps a grey square on the wall',
    colors: ['purple', 'khaki'], accent: 'her silver cross'
  },
  {
    char: 'katsuragi-misato', level: 'L5', tag: '행위묘사', kind: '원작 의상', shot: 'upper',
    title: '멈춘 엘리베이터',
    camera: [3, 'mid', 28, 'the handrail at her waist'],
    outfit: 'her red jacket open over a purple camisole, her skirt hitched and her stockings laddered at one knee, her badge hanging from one pocket',
    partner: 'a man in a shirt with the tie pulled out through the collar',
    he: 'hits the stop button and backs her into the mirrored corner',
    pose: 'leans into the corner with both hands in his hair and one heel off the floor',
    expression: 'Her mouth is at his throat, her chin turns, and her eyes catch the lens in the mirror behind them.',
    setting: 'A staff elevator stopped between floors with the numbers frozen, one handrail, and mirrors on three sides.',
    light: 'one ceiling panel very close', reflect: 'the mirrors multiply the two of them',
    colors: ['purple', 'deep red'], accent: 'her lanyard'
  },
  {
    char: 'jane-doe', level: 'L5', tag: '행위묘사', kind: '원작 의상', shot: 'upper',
    title: '사무소 소파',
    camera: [7, 'mid', 35, 'the sofa back at her shoulder'],
    outfit: 'her leather jacket open and her gold camisole pushed off one shoulder, her shorts unfastened at the side, her gloves still on',
    partner: 'a man in a loose white shirt with his sleeves pushing up his forearms',
    he: 'takes her by the waist and turns her down onto the sofa cushions',
    pose: 'lies back along the sofa with her tail curled around his wrist',
    expression: 'Her mouth is open on a laugh, her chin tips back over the arm, and her gold eyes stay sharp on the lens.',
    setting: 'A rented office with a filing box of case notes, one desk lamp, and a shutter down over the window.',
    light: 'one desk lamp and the shutter line', reflect: 'the glass door keeps a dull sheen',
    colors: ['ash pink', 'gold'], accent: 'her curling tail'
  },
  {
    char: 'jane-doe', level: 'L4', tag: '행위묘사', kind: '원작 배경', shot: 'upper',
    title: '골목 벽',
    camera: [6, 'low', 28, 'the crate stack at her hip'],
    outfit: 'her jacket off one shoulder over a gold camisole, her shorts loose at the waist and her gloves pushed down to her wrists',
    partner: 'a man in a dark coat with the collar turned and an empty sheath at his belt',
    he: 'crowds her against the brick with one hand flat above her head',
    pose: 'stands with her back to the wall and one knee bent, her tail flicking',
    expression: 'Her mouth curls, her chin lifts, and her sharp eyes hold the lens while her ears angle toward the street.',
    setting: 'A service alley behind a bar with crates stacked to the fire escape, a hose looped on the wall, and a puddle holding the sign light.',
    light: 'the bar sign from the alley mouth', reflect: 'the puddle keeps the letters broken',
    colors: ['ash pink', 'black'], accent: 'her flicking tail'
  },
  {
    char: 'black-swan', level: 'L5', tag: '행위묘사', kind: '원작 배경', shot: 'upper',
    title: '기억의 정원 수반',
    camera: [8, 'mid', 50, 'the basin rim at her hip'],
    outfit: 'her dark violet gown open at the shoulder over a black lace camisole, gold threads loose across her collarbone, the veil gone from her crown',
    partner: 'a man in a black coat with gold stitching and his glove off one hand',
    he: 'steadies her against the basin rim with his bare hand at her waist',
    pose: 'sits on the black marble with her gown gathered and one hand on his shoulder',
    expression: 'Her mouth stays soft and open, her chin tilts up, and her heavy-lidded eyes come to the lens slowly.',
    setting: 'A garden of memory after the light has gone with mirrored pillars standing in a ring, and the black basin holding no reflection.',
    light: 'a violet sky and one dim lantern on the steps', reflect: 'the pillars carry a faint doubled glow',
    colors: ['violet', 'gold'], accent: 'a loose gold thread'
  },
  {
    char: 'black-swan', level: 'L5', tag: '행위묘사', kind: '원작 의상', shot: 'upper',
    title: '호텔의 거울',
    camera: [5, 'mid', 35, 'the bed post at her shoulder'],
    outfit: 'her gown pooled at her waist over a black lace camisole, the gold-threaded veil hanging from one hand, her hair down',
    partner: 'a man in a white shirt with the buttons half open and his tie on the floor',
    he: 'turns her to face the tall mirror and sets his chin at her shoulder',
    pose: 'stands with her back against his chest and both hands over his at her waist',
    expression: 'Her mouth opens without sound, her eyes lift to the mirror, and she looks at the lens through it.',
    setting: 'A hotel suite with a tall standing mirror, a bed turned down, and the curtains shut on a wet street.',
    light: 'one lamp beside the mirror', reflect: 'the mirror keeps the whole room small and gold',
    colors: ['violet', 'black'], accent: 'her veil in her hand'
  },
  {
    char: 'yae-miko', level: 'L4', tag: '행위묘사', kind: '원작 의상', shot: 'upper',
    title: '본전 기둥',
    camera: [6, 'mid', 35, 'the offertory box at her hip'],
    outfit: 'her shrine robe open at the collar over a white camisole, the wide sleeves pushed up, the fox charms loose in her hair',
    partner: 'a man in a dark travelling coat with his gloves tucked in his belt',
    he: 'brings her back against the shrine pillar with his hand spread at her waist',
    pose: 'leans into the pillar with her fox ears flat and one hand at his collar',
    expression: 'Her mouth curves, her chin lifts, and her violet eyes come up under her lashes to the lens.',
    setting: 'The main hall steps after the last visitor with paper charms moving in the eaves, and stone foxes standing in the dark.',
    light: 'one lantern at the hall mouth', reflect: 'the gilded beam holds a thin sheen',
    colors: ['pink', 'violet'], accent: 'her fox charms'
  },
  {
    char: 'esdeath', level: 'L5', tag: '행위묘사', kind: '원작 의상', shot: 'upper',
    title: '천막의 침상',
    camera: [1, 'low', 35, 'the camp cot frame at her hip'],
    outfit: 'her imperial coat off one shoulder and open to the waist over a navy camisole, her gloves off, the silver epaulettes still on',
    partner: 'a man in an officer coat with the collar open and his belt hanging loose',
    he: 'lifts her onto the cot with one knee on the frame',
    pose: 'sits back on the cot with one leg over his and her chin high',
    expression: 'Her mouth is thin and pleased, her chin stays up, and her eyes stay cold on the lens while her breath shows.',
    setting: 'A command tent on the ice with a camp cot, a brazier gone low, and the canvas walls stiff with frost.',
    light: 'the brazier coals low and red', reflect: 'the frost on the canvas catches it',
    colors: ['ice blue', 'navy'], accent: 'her silver epaulettes'
  }
];
