// v93(2026-12-10) 원작 확장 카드 데이터 — 세린 부장 지시 3번.
//
// 지시: 「블루 아카이브 전투·상황 보강 + 원신·붕괴: 스타레일·체인소맨·승리의 여신: 니케·명조·
// 페이트(FGO)·귀멸의 칼날 등 인기 작품 캐릭터들의 원작 의상·배경·실제 교전/전투·애니 속 상황
// 프롬프트 카드를 추가하라.」
//
// 이 파일은 카드 본문을 담지 않고 **장면 재료**만 담는다. 조립은
// `scripts/generate-anime-v93.mjs`가 하고, 정본 아이덴티티(DNA·가드)는 `anime-identity.mjs`에서
// 그대로 가져온다. 기존 카드는 한 장도 고치지 않는다(추가만 한다).
//
// 규칙
//  - 미성년·학생 캐릭터는 일반 카드만. 성인 컷 0(v93은 성인 카드를 만들지 않는다).
//  - 일반 카드 의상 색은 캐릭터 시그니처 3색 안에서만 쓴다. 소품·배경은 원작 소재.
//  - 카메라는 `거리 · 앵글 · 렌즈 · 위 크롭 · 아래 크롭 · 시점 근거` 3층 문장으로 조립한다.
//    미성년 캐릭터 카드에는 하이앵글을 쓰지 않는다(6.5등신 머리가 커 보이는 원인).
//  - kind: `원작 의상` · `원작 배경` · `전투` · `애니 상황` — 태그로도 그대로 들어간다.

// ── 블루 아카이브 (전투·상황 보강) ─────────────────────────────────────────────
export const GENERAL_V93 = [
  {
    char: 'hoshino', kind: '전투', title: '아비도스 야간 순찰', shot: 'full', ground: 'sand',
    camera: [6, 'low', 35, 'the sandbag wall at her knee'],
    outfit: 'her abydos uniform blazer in navy over a white shirt with the tie loosened, a navy pleated skirt and white sneakers, a pink halo glowing above her hair',
    pose: 'advances along a sand-filled street with a pump shotgun braced at her shoulder, the spare shells rattling in her free hand',
    expression: 'Her mouth presses into a thin line, her chin drops behind the stock, and her eyes sweep the dark rooftops.',
    setting: 'An Abydos street at night with sand drifted against a shuttered shop, one streetlamp still burning, and a broken road sign leaning into the dune. The sky above the rooftops stays empty.',
    light: 'one lamp orange on the sand, the rest falling to blue', reflect: 'the shotgun receiver keeps a hard white edge',
    colors: ['pink', 'navy'], accent: 'her pink halo'
  },
  {
    char: 'hoshino', kind: '애니 상황', title: '빵집 앞 미믹 상자', shot: 'upper',
    camera: [3, 'mid', 50, 'the bakery counter at her hip'],
    outfit: 'her abydos blazer worn open over a white shirt and navy tie, the skirt pressed neat, white sneakers scuffed at the toe, a paper bag of melon buns under one arm',
    pose: 'lifts one lid of a wooden box on the counter and leans in to peer inside, her other hand already reaching for a bun',
    expression: 'Her mouth rounds into a small surprised O, her chin pulls back a little, and her eyes go wide and bright.',
    setting: 'A small Abydos bakery with trays of melon buns behind glass, a hand-written price board, and a wooden box left open on the counter. The ceiling lamp hangs low over the bread.',
    light: 'warm shop light with flour dust in the air', reflect: 'the glass case doubles the rows of buns',
    colors: ['white', 'navy'], accent: 'her loosened tie'
  },
  {
    char: 'shiroko', kind: '전투', title: '옥상 저격 위치', shot: 'full', ground: 'gravel',
    camera: [13, 'low', 85, 'the water tank leg beside her knee'],
    outfit: 'her abydos sailor uniform in white and navy with the blue striped scarf wound twice at her throat, a rifle sling crossing her chest, white loafers planted wide',
    pose: 'kneels behind the rooftop parapet with the sniper rifle resting on a sandbag, one hand steadying the stock and the other easing the bolt forward',
    expression: 'Her mouth stays flat, her chin tucks to the cheek rest, and her eyes hold the far street without blinking.',
    setting: 'A school rooftop at dusk with a water tank on steel legs, a coil of rope by the parapet, and the desert plain rolling away beyond the fence. The sky opens wide above the tank.',
    light: 'low dusk light and the first street lamps below', reflect: 'the scope glass catches one long amber line',
    colors: ['silver white', 'blue'], accent: 'her striped scarf'
  },
  {
    char: 'shiroko', kind: '애니 상황', title: '자전거와 편의점', shot: 'upper',
    camera: [1, 'mid', 35, 'the convenience store counter behind her'],
    outfit: 'her abydos uniform with the scarf loose around her neck, the navy skirt over white shorts, a bicycle key hanging from one finger',
    pose: 'stands in the store doorway with a bottle of milk in one hand and her bicycle propped against the glass behind her',
    expression: 'Her mouth rests in a calm line, her chin tips toward the street, and her eyes follow a car pulling away.',
    setting: 'A convenience store at the edge of Abydos with a lit drinks case, a stack of newspaper bundles, and her bicycle leaning on the pane. The night outside runs flat and dark.',
    light: 'cold store light spilling onto the pavement', reflect: 'the drinks case throws a pale blue panel on the floor',
    colors: ['white', 'navy'], accent: 'her scarf end'
  },
  {
    char: 'aris', kind: '애니 상황', title: '게임기와 복도', shot: 'upper',
    camera: [9, 'mid', 50, 'the locker row at her shoulder'],
    outfit: 'her white sailor top with a navy collar and sky-blue tie, a dark pleated skirt, white sneakers, and a handheld console clutched against her chest',
    pose: 'walks the school corridor mid-game with both thumbs on the buttons and her elbows tucked, one foot lifted to step over a seam',
    expression: 'Her mouth opens on a silent cheer, her chin lifts off her collar, and her eyes stay fixed on the little screen.',
    setting: 'A bright school corridor with blue lockers on one side, a noticeboard of club posters, and afternoon sun lying in squares across the floor. The far end goes soft.',
    light: 'afternoon sun in wide floor squares', reflect: 'the console screen throws a faint blue onto her collar',
    colors: ['white', 'sky blue'], accent: 'her console screen'
  },
  {
    char: 'aris', kind: '전투', title: '빔 캐논 전개', shot: 'full', ground: 'tiles',
    camera: [5, 'low', 28, 'the tiled floor at her boots'],
    outfit: 'her white and navy sailor uniform with the sky-blue tie pulled straight, a heavy rail cannon swung up from the shoulder, white sneakers set in a firing stance',
    pose: 'plants both feet and swings the cannon level, one hand locked on the grip and the other bracing the barrel shroud',
    expression: 'Her mouth pulls tight, her chin sets square, and her eyes narrow down the barrel line.',
    setting: 'A white-tiled school yard at midday with a practice target frame at the far wall, a hose coiled by the drain, and bare walls on both sides. The sky above stays open and clean.',
    light: 'hard overhead sun and short blue shadows', reflect: 'the cannon shroud throws a white glare',
    colors: ['navy', 'sky blue'], accent: 'her tie'
  },
  {
    char: 'misono-mika', kind: '애니 상황', title: '성당 의자에서', shot: 'upper',
    camera: [7, 'mid', 85, 'the pew back at her elbow'],
    outfit: 'her white and pastel-pink uniform with the ribbon at the collar, a pastel halo above her hair, small white wings folded at her back',
    pose: 'sits sideways on a wooden pew with her knees together and her hands folded over a hymn book',
    expression: 'Her mouth curves in a soft closed smile, her chin turns toward the altar, and her eyes rest half closed.',
    setting: 'A small school chapel with rows of wooden pews, a tall stained window at the end, and dust turning in the colored light. The vaulted ceiling stays in shadow.',
    light: 'colored window light falling in long bars', reflect: 'the polished pew top carries a pink band',
    colors: ['pastel pink', 'white'], accent: 'her collar ribbon'
  },
  {
    char: 'misono-mika', kind: '전투', title: '날개 펼친 엄호', shot: 'wide', ground: 'stone',
    camera: [11, 'low', 24, 'the low courtyard wall at her hip'],
    outfit: 'her white uniform with the pastel-pink trim and the ribbon flying loose, both small wings spread wide, a halo bright above her head, white boots braced apart',
    pose: 'hovers a hand above the courtyard stones and throws one arm out to shield a line of students behind her',
    expression: 'Her mouth is open on a shout, her chin is up, and her eyes are wide and fierce.',
    setting: 'A stone school courtyard with a low wall and a broken fountain, paper sheets blowing across the flagstones, and the sky opening wide behind her wings.',
    light: 'bright daylight and a hard rim along her wings', reflect: 'the fountain water throws a white spray',
    colors: ['white', 'pastel pink'], accent: 'her halo'
  },
  {
    char: 'asuna', kind: '애니 상황', title: '카페 파르페 대기', shot: 'upper',
    camera: [2, 'mid', 50, 'the round table at her waist'],
    outfit: 'her C&C white blouse with the sky-blue ribbon and sky-blue skirt, the short summer scarf looped at her neck, a tall parfait glass set before her',
    pose: 'leans both elbows on the table with a long spoon in one hand and her cheek in the other palm',
    expression: 'Her mouth parts in a happy sigh, her chin rests in her hand, and her eyes sparkle at the cream.',
    setting: 'A bright café corner with a round marble table, a striped awning outside the window, and a tray of pastries on the counter. The window frame cuts the top of the wall.',
    light: 'clean window light with a warm bounce', reflect: 'the parfait glass throws colored spots on the table',
    colors: ['white', 'sky blue'], accent: 'her summer scarf'
  },
  {
    char: 'asuna', kind: '전투', title: 'C&C 추격전', shot: 'full', ground: 'asphalt',
    camera: [4, 'low', 35, 'the curb at her shoes'],
    outfit: 'her C&C uniform with the blouse sleeves rolled and the ribbon pulled loose, the sky-blue skirt flying, a service pistol raised in both hands, white sneakers hammering the pavement',
    pose: 'sprints across a street with her shoulders low and the pistol up, one arm pumping hard at her side',
    expression: 'Her mouth is open in a grin, her chin is forward, and her eyes lock on something down the road.',
    setting: 'A city street with a delivery truck pulled half onto the kerb, a toppled crate of oranges, and shop signs flashing on both sides. The sky is a narrow strip above the buildings.',
    light: 'flat daylight and a sign flashing red', reflect: 'the truck chrome throws a hot streak',
    colors: ['navy', 'sky blue'], accent: 'her raised pistol'
  },

  // ── 원신 ─────────────────────────────────────────────────────────────────
  {
    char: 'raiden-shogun', kind: '전투', title: '무상의 일심 발도', shot: 'full', ground: 'stone',
    camera: [10, 'low', 35, 'the shrine stone step at her knee'],
    outfit: 'her violet kimono with the deep indigo sash and pale gold trim, the long braid swinging free, one hand on the sword hilt at her hip',
    pose: 'draws the blade from its sheath in a single straight pull, her body turned and her back foot grinding a line in the dust',
    expression: 'Her mouth is a flat line, her chin lifts, and her eyes hold a violet light without blinking.',
    setting: 'A stone shrine courtyard in Inazuma with a torii gate behind her, purple maple leaves on the wet flagstones, and a lightning scar splitting the far sky. The open air above is vast.',
    light: 'violet lightning light and cold stone bounce', reflect: 'the drawn blade mirrors a white fork of light',
    colors: ['violet', 'deep indigo'], accent: 'her hair ornament'
  },
  {
    char: 'navia', kind: '전투', title: '우산 검 격발', shot: 'upper',
    camera: [0, 'mid', 50, 'the iron table at her hip'],
    outfit: 'her ivory and gold gown with the wide feathered hat, a parasol gun held at shoulder height, gold bracelets stacked at her wrist',
    pose: 'swings the parasol up and braces it against her shoulder while the barrel clicks open',
    expression: 'Her mouth curls at one corner, her chin tilts down the barrel, and her eyes narrow with delight.',
    setting: 'A Fontaine terrace with iron tables and a high stone balustrade, a spray of fountain water beyond it, and shuttered shops along the street. The sky above the roofline is pale.',
    light: 'bright afternoon and fountain mist in the air', reflect: 'the wet balustrade holds a gold line',
    colors: ['ivory', 'gold'], accent: 'her feathered hat'
  },
  {
    char: 'furina', kind: '애니 상황', title: '오페라 무대 인사', shot: 'wide', ground: 'boards',
    camera: [8, 'low', 28, 'the stage boards at her feet'],
    outfit: 'her pale blue tailcoat with the silver trim and white shorts, the small top hat tilted, one gloved hand swept out in a bow',
    pose: 'sweeps a low bow at the front of the stage with one arm flung wide and the other pressed to her chest',
    expression: 'Her mouth is wide in a performer smile, her chin lifts proudly, and her eyes glitter toward the seats.',
    setting: 'A grand opera stage with red velvet curtains drawn back, footlights in a bright row, and rows of empty seats fading into the dark. The painted ceiling is lost above the lights.',
    light: 'warm footlights and cold spill from the wings', reflect: 'the polished stage boards mirror the curtain red',
    colors: ['pale blue', 'silver'], accent: 'her top hat'
  },
  {
    char: 'ganyu', kind: '전투', title: '얼음 연꽃 진형', shot: 'full', ground: 'snow',
    camera: [12, 'low', 50, 'the frozen pool edge beside her boots'],
    outfit: 'her pale blue and violet qipao-style coat with the gold tassel at her belt, her curved horns rising above her hair, a bow of ice drawn in both hands',
    pose: 'stands on a frozen pool with the bow pulled to her cheek and one knee bent, frost spreading in a ring around her feet',
    expression: 'Her mouth stays still, her chin tucks to the string, and her eyes hold the far treeline.',
    setting: 'A mountain pool frozen white with pine branches heavy with snow, a stone lantern at the edge, and the peaks standing clear beyond. The sky is pale and high.',
    light: 'cold blue snow light and one lantern glow', reflect: 'the ice holds a wavering reflection of the lantern',
    colors: ['pale blue', 'violet'], accent: 'her gold tassel'
  },
  {
    char: 'yae-miko', kind: '애니 상황', title: '신사 오미쿠다', shot: 'upper',
    camera: [6, 'mid', 85, 'the offering box rail at her waist'],
    outfit: 'her pink and violet shrine robes with the gold fox charms in her hair, tall fox ears above her head, a folded paper fortune between two fingers',
    pose: 'leans one hip against the offering box and reads the fortune with her head tipped to one side',
    expression: 'Her mouth curves in a knowing smile, her chin tilts, and her eyes slide up over the paper.',
    setting: 'A shrine veranda in Inazuma with a paper lantern, a rack of wooden plaques, and red maple branches hanging over the rail. The shrine roof cuts the top of the frame.',
    light: 'soft dusk and lantern warmth', reflect: 'the lacquered box gives back a red glow',
    colors: ['pink', 'violet'], accent: 'her fox charms'
  },
  {
    char: 'dehya', kind: '전투', title: '사막 대상 호위', shot: 'full', ground: 'sand',
    camera: [15, 'low', 28, 'the dune ridge at her boots'],
    outfit: 'her gold and deep-red desert gear with the wide scarf and strapped leather, gold bands at both wrists, a heavy greatsword planted point-down in the sand',
    pose: 'stands between a caravan cart and the open dune with one hand on the sword grip and the other raised flat to halt the line',
    expression: 'Her mouth is set hard, her chin turns over her shoulder, and her eyes watch the ridge.',
    setting: 'A desert caravan road with a loaded cart, a tethered camel, and wind-combed dunes rising on both sides. The sun hangs white above the ridge.',
    light: 'hard desert noon and a hot sand glare', reflect: 'the sword blade throws a white flash',
    colors: ['gold', 'deep red'], accent: 'her wrist bands'
  },
  {
    char: 'clorinde', kind: '전투', title: '결투장의 정면', shot: 'upper',
    camera: [3, 'mid', 50, 'the duel ring rail at her hip'],
    outfit: 'her navy and silver duelist coat with the bone-white cravat, a slim rapier held low, the silver chain lying across her collar',
    pose: 'stands square in the dueling ring with the rapier at rest and her free hand loose behind her back',
    expression: 'Her mouth stays level, her chin lowers a fraction, and her eyes fix on the opponent line.',
    setting: 'A Fontaine dueling hall with a chalked ring on the floor, a row of tall windows, and spectators blurred behind a rail. The high ceiling is left in shadow.',
    light: 'cool window light from one side', reflect: 'the rapier guard catches a white point',
    colors: ['navy', 'silver'], accent: 'her cravat'
  },
  {
    char: 'arlecchino', kind: '전투', title: '붉은 낫의 일격', shot: 'full', ground: 'cobbles',
    camera: [11, 'low', 35, 'the wet cobbles at her heels'],
    outfit: 'her black and white coat with the crimson lining, the single crimson glove on her right hand, a long crimson scythe swept back for the strike',
    pose: 'pirouettes through the swing with the scythe cutting a low arc, one boot pivoting on the wet stone',
    expression: 'Her mouth stays calm, her chin turns with the swing, and her red cross pupils catch the light.',
    setting: 'A rainy Fontaine alley with wet cobbles, closed shutters above, and a single gas lamp swinging at the corner. The narrow sky is dark between the roofs.',
    light: 'one gas lamp and the cold blue after-rain', reflect: 'the scythe edge draws a red line in the wet stone',
    colors: ['black', 'crimson'], accent: 'her crimson glove'
  },
  {
    char: 'mualani', kind: '애니 상황', title: '파도 타고 해변으로', shot: 'wide', ground: 'sand',
    camera: [14, 'low', 24, 'the surf line at her board'],
    outfit: 'her ivory and teal surf gear with the coral wraps, the flower ornament above one ear, a long board under one arm',
    pose: 'runs up the wet sand with the board tucked and her free arm out for balance, hair still dripping',
    expression: 'Her mouth is open in a laugh, her chin is up, and her eyes squint into the sun.',
    setting: 'A wide tropical beach with a breaking wave behind her, palm shadows on the sand, and a lifeguard tower far down the shore. The sky fills the upper half.',
    light: 'bright sun and flung spray', reflect: 'the wet sand mirrors the sky pink and blue',
    colors: ['ivory', 'teal'], accent: 'her flower ornament'
  },
  {
    char: 'hu-tao', kind: '애니 상황', title: '장의사 의뢰 접수', shot: 'upper',
    camera: [7, 'mid', 35, 'the counter edge at her elbow'],
    outfit: 'her dark brown and crimson coat with the blossom-patterned hat, a ledger open on the counter and a brush in one hand',
    pose: 'leans over the counter to write in the ledger with her hat tipped back and one foot hooked on the stool rail',
    expression: 'Her mouth is a playful smirk, her chin lifts, and her eyes flick up from the page.',
    setting: 'The Wangsheng funeral parlor with a dark wooden counter, paper charms on the wall, and a coffin half veiled by a curtain. The ceiling beams are low and dark.',
    light: 'one red lantern and the open door', reflect: 'the lacquered counter takes a red sheen',
    colors: ['crimson', 'black'], accent: 'her hat'
  },
];

export const GENERAL_V93_B = [
  // ── 붕괴: 스타레일 ───────────────────────────────────────────────────────
  {
    char: 'kafka', kind: '전투', title: '거미줄 포위', shot: 'full', ground: 'concrete',
    camera: [0, 'low', 35, 'the platform edge at her heels'],
    outfit: 'her burgundy and violet coat with the black strap harness, a slim pistol held at her hip, sunglasses pushed up on her head',
    pose: 'stands at the centre of a spreading web of violet threads with one arm out and her pistol hanging loose in the other hand',
    expression: 'Her mouth curves slowly, her chin turns after a sound, and her eyes half close with pleasure.',
    setting: 'An abandoned station platform with violet threads strung between pillars, a stopped train on the far track, and dust in the air. The roof girders are lost in shadow.',
    light: 'cold violet threads glowing in the dark', reflect: 'the train glass gives back a thin magenta line',
    colors: ['burgundy', 'violet'], accent: 'her sunglasses'
  },
  {
    char: 'acheron', kind: '전투', title: '긴 검을 뽑다', shot: 'full', ground: 'ash',
    camera: [5, 'low', 50, 'the ash drift at her boots'],
    outfit: 'her black and violet long coat with the silver seams, thin cords braided through her hair, a long nodachi drawn from a violet sheath',
    pose: 'pulls the nodachi clear in one slow motion with her weight settled back and the blade trailing violet sparks',
    expression: 'Her mouth stays empty of expression, her chin drops a little, and her half-open eyes look past the blade.',
    setting: 'A battlefield of grey ash with broken banners standing in drifts, a storm front low over the plain, and violet lightning walking the horizon. The sky presses down heavy.',
    light: 'violet lightning behind her and grey ash light in front', reflect: 'the blade holds a purple afterglow',
    colors: ['violet', 'black'], accent: 'her red hair cords'
  },
  {
    char: 'firefly', kind: '전투', title: 'SAM 전개', shot: 'wide', ground: 'metal',
    camera: [9, 'low', 24, 'the hangar deck plate at her feet'],
    outfit: 'her silver and teal pilot suit with the black hairband, a teal ribbon at her collar, armour plates unfolding from her back',
    pose: 'stands in the middle of a launch deck as the armour slams into place around her shoulders and one gauntlet locks over her fist',
    expression: 'Her mouth is set with effort, her chin lifts, and her eyes burn teal through the closing visor.',
    setting: 'A ship hangar with launch rails overhead, warning lights along the deck edge, and a cold starfield through the open bay. The ceiling ribs vanish into the dark.',
    light: 'hard warning red and cold starlight', reflect: 'the deck plating throws a red and white glare',
    colors: ['silver', 'teal'], accent: 'her hairband'
  },
  {
    char: 'robin', kind: '애니 상황', title: '무대 위의 노래', shot: 'upper',
    camera: [12, 'mid', 85, 'the microphone stand beside her shoulder'],
    outfit: 'her lavender and white stage dress with the gold thread, small feathered ear wings at her temples, a halo of light floating above her head',
    pose: 'sings into a standing microphone with one hand lifted and her eyes closed, fingers spread in the air',
    expression: 'Her mouth is open on a long note, her chin is raised, and her eyes are shut in peace.',
    setting: 'A concert stage with a single spotlight, a dark curtain behind her, and rows of small lights far out in the audience. The hall ceiling disappears above the beam.',
    light: 'one white spotlight and the warm audience glow', reflect: 'the microphone chrome holds a small star',
    colors: ['lavender', 'bone white'], accent: 'her ear wings'
  },
  {
    char: 'black-swan', kind: '애니 상황', title: '카드 점', shot: 'upper',
    camera: [1, 'mid', 50, 'the velvet table at her hands'],
    outfit: 'her black and violet gown with the gold-threaded veil pinned at her crown, a fan of tarot cards laid face-down in her fingers',
    pose: 'turns one card up on the velvet table with two fingers while the others fan out in her other hand',
    expression: 'Her mouth stays secret, her chin tilts toward the card, and her heavy-lidded eyes lift to the viewer.',
    setting: 'A dim lounge with a round velvet table, a beaded curtain at one side, and candles burning low in a cluster. The ceiling is a dark blur above the candlelight.',
    light: 'low candlelight and gold thread catching it', reflect: 'the table velvet holds a soft red pool',
    colors: ['violet', 'gold'], accent: 'her veil'
  },
  {
    char: 'sparkle', kind: '애니 상황', title: '여우 가면 놀이', shot: 'upper',
    camera: [8, 'mid', 35, 'the festival stall counter at her hip'],
    outfit: 'her crimson and black festival dress with the gold trim, her fox mask pushed up on her head, a paper fan half open in one hand',
    pose: 'leans over a festival stall with the fan hiding the lower half of her face and one finger raised',
    expression: 'Her mouth hides behind the fan, her chin tips down, and her eyes laugh over the paper edge.',
    setting: 'A festival street with paper lanterns strung overhead, goldfish scooping tanks on a stall table, and crowds blurred behind. The lantern line runs out of the top of the frame.',
    light: 'warm lantern light and a cool evening blue', reflect: 'the water in the tanks holds a red lantern dot',
    colors: ['crimson', 'gold'], accent: 'her fox mask'
  },
  {
    char: 'himeko', kind: '애니 상황', title: '열차 안 커피', shot: 'upper',
    camera: [2, 'mid', 85, 'the train window ledge at her elbow'],
    outfit: 'her scarlet and black coat with the gold chain from her glasses, a porcelain cup balanced on its saucer in one hand',
    pose: 'stands by the train window with the cup lifted near her lips and her other arm folded under it',
    expression: 'Her mouth curls faintly, her chin tips toward the glass, and her amber eyes follow the stars.',
    setting: 'The interior of the Astral Express with curved windows, a brass handrail, and a starfield streaming past outside. The luggage racks above fade into warm wood.',
    light: 'warm cabin lamps against cold starlight', reflect: 'the window glass mirrors the lamp row',
    colors: ['scarlet', 'gold'], accent: 'her glasses chain'
  },
  {
    char: 'jade', kind: '애니 상황', title: '계약서와 옥반지', shot: 'upper',
    camera: [6, 'mid', 50, 'the desk corner at her wrist'],
    outfit: 'her emerald and black gown with gold embroidery, a jade ring on one finger, a contract folder open under her hand',
    pose: 'slides a signed contract across the desk with two fingers while the other hand rests on the pen',
    expression: 'Her mouth curves in a measured smile, her chin stays level, and her eyes weigh the reader.',
    setting: 'A luxury office with a dark desk, a tall window of night city lights, and a green banker lamp at the corner. The ceiling is out of the crop above the lamp.',
    light: 'green lamp glow and the city beyond the glass', reflect: 'the desk polish doubles the lamp',
    colors: ['emerald', 'gold'], accent: 'her jade ring'
  },

  // ── 체인소 맨 ────────────────────────────────────────────────────────────
  {
    char: 'makima', kind: '전투', title: '공안 지휘', shot: 'upper',
    camera: [3, 'mid', 50, 'the car roof at her waist'],
    outfit: 'her black public safety suit over a cream shirt with the thin black choker, a single finger lifted and the chain of command in her eyes',
    pose: 'stands beside a squad car with one hand raised and two fingers extended, the other hand in her pocket',
    expression: 'Her mouth is a mild smile, her chin stays still, and her eyes look straight through the viewer.',
    setting: 'A city street cordoned off with tape, a public safety car with its door open, and officers moving at the edge of the frame. The buildings rise flat behind her.',
    light: 'grey overcast light and a red beacon sweep', reflect: 'the car roof carries a red smear',
    colors: ['black', 'cream'], accent: 'her choker'
  },
  {
    char: 'makima', kind: '전투', title: '피의 사슬', shot: 'full', ground: 'pavement',
    camera: [10, 'low', 35, 'the pavement crack at her heels'],
    outfit: 'her black suit with the sleeves pushed up, the cream shirt open at the collar, a thin chain of blood stretched from her raised hand',
    pose: 'stands straight with one arm extended and a chain of blood looping out to strike, her weight perfectly still',
    expression: 'Her mouth barely moves, her chin inclines a touch, and her eyes stay calm and flat.',
    setting: 'A rooftop access lot with a chain-link fence, a water tank behind her, and the city skyline laid out beyond. The sky is pale and empty above the fence.',
    light: 'flat white sky light and a red flare behind', reflect: 'the blood chain glistens along its length',
    colors: ['black', 'strawberry red'], accent: 'her raised hand'
  },
  {
    char: 'himeno', kind: '전투', title: '악마 사냥 현장', shot: 'upper',
    camera: [5, 'mid', 35, 'the alley crate at her hip'],
    outfit: 'her black public safety suit with the olive shirt and the black eyepatch, a cigarette between two fingers and a sword in the other hand',
    pose: 'stands over a fallen devil with the sword point down and the cigarette held at shoulder height',
    expression: 'Her mouth pulls around the cigarette, her chin drops, and her single eye studies the corpse.',
    setting: 'A narrow alley with a dumpster, steam rising from a grate, and a smear of black blood across the brick. The sky is a thin grey strip overhead.',
    light: 'one overhead bulb and steam catching it', reflect: 'the puddle holds a yellow lamp line',
    colors: ['black', 'olive'], accent: 'her eyepatch'
  },
  {
    char: 'himeno', kind: '애니 상황', title: '사무소 옥상 담배', shot: 'upper',
    camera: [13, 'mid', 85, 'the rooftop rail at her elbow'],
    outfit: 'her public safety suit worn open over the olive shirt with the tie hanging loose, the eyepatch in place, a lit cigarette cupped against the wind',
    pose: 'leans back against the rooftop rail with her elbows hooked over it and one knee bent',
    expression: 'Her mouth lets out a slow stream of smoke, her chin lifts to the sky, and her eye drifts half shut.',
    setting: 'A public safety office rooftop with a water tank, a rusted vent, and laundry lines crossing to the next building. The sky holds the top of the frame.',
    light: 'late gold and long shadows across the roof', reflect: 'the tank ribs carry a warm edge',
    colors: ['olive', 'grey'], accent: 'her cigarette ember'
  },
  {
    char: 'power', kind: '전투', title: '피의 망치', shot: 'full', ground: 'rubble',
    camera: [4, 'low', 28, 'the broken concrete at her feet'],
    outfit: 'her red and black devil hunter gear with the shirt torn at one shoulder, small red horns above her brow, blood gathered into a hammer in both hands',
    pose: 'swings a hammer of blood down with both arms and her whole weight behind it',
    expression: 'Her mouth is wide in a yell, her chin thrusts forward, and her cross eyes blaze.',
    setting: 'A collapsed street with broken concrete slabs, a crushed car, and red spray across the wall. The sky is bright and empty above the ruin.',
    light: 'flat overcast and a red wet shine', reflect: 'the car glass throws a dull sheet',
    colors: ['red', 'black'], accent: 'her horns'
  },
  {
    char: 'power', kind: '애니 상황', title: '냐코와 산책', shot: 'upper',
    camera: [11, 'mid', 50, 'the park bench at her knees'],
    outfit: 'her shirt and red vest with the black tie, the horns on full display, a cat cradled against her chest',
    pose: 'sits on a bench with the cat held up under its front legs and her face very close to its nose',
    expression: 'Her mouth is puckered in a kiss, her chin tips up, and her eyes are crossed with concentration.',
    setting: 'A small city park with a bench, a vending machine behind, and pigeons on the path. The trees above run out of the top of the frame.',
    light: 'soft afternoon and leaf shadow', reflect: 'the vending machine glass gives a blue square',
    colors: ['red', 'black'], accent: 'the cat collar'
  },
  {
    char: 'reze', kind: '전투', title: '폭발 직전', shot: 'full', ground: 'tiles',
    camera: [2, 'low', 35, 'the cafe tiles at her shoes'],
    outfit: 'her dark purple and butter-yellow summer dress with the black choker, both hands raised with palms open and a spark at each fingertip',
    pose: 'stands in the middle of a cafe floor with her arms spread and a ring of light building under her feet',
    expression: 'Her mouth is open and laughing, her chin is up, and her eyes are bright with delight.',
    setting: 'A cafe interior with a toppled chair, scattered cups, and a shatter line running across the window. The ceiling lights swing above the tables.',
    light: 'orange blast glow and hard white sparks', reflect: 'the cups and cutlery flash white',
    colors: ['dark purple', 'butter yellow'], accent: 'her pull-pin choker'
  },
  {
    char: 'reze', kind: '애니 상황', title: '비 오는 버스 정류장', shot: 'upper',
    camera: [9, 'mid', 85, 'the bus stop panel at her shoulder'],
    outfit: 'her dark purple dress under a thin cardigan, the black choker at her throat, a wet paper bag held against her chest',
    pose: 'stands under the bus shelter with one hand holding the bag and the other catching rain off the roof edge',
    expression: 'Her mouth curves in a quiet smile, her chin turns toward the street, and her eyes follow the headlights.',
    setting: 'A bus stop beside a wet road with a flickering sign, a puddle reflecting the lamp, and rain combing across the frame. The shelter roof cuts the top of the view.',
    light: 'one street lamp and blue rain light', reflect: 'the puddle doubles the lamp and the sign',
    colors: ['dark purple', 'black'], accent: 'her wet choker'
  },

  // ── 니케 ────────────────────────────────────────────────────────────────
  {
    char: 'rapi', kind: '전투', title: '전술 진형 사격', shot: 'full', ground: 'asphalt',
    camera: [6, 'low', 35, 'the cracked road at her boots'],
    outfit: 'her dark red and black tactical gear with the harness across her chest, a rifle braced on a collapsed wall, grey eyes level down the sight',
    pose: 'kneels behind a concrete barrier with the rifle stock in her shoulder and her free hand steadying the foregrip',
    expression: 'Her mouth is a tight line, her chin rests on the stock, and her eyes never leave the sight.',
    setting: 'A ruined city block with a collapsed overpass, an abandoned car on its side, and smoke standing in the distance. The sky is a pale dirty grey.',
    light: 'flat grey daylight and a distant fire glow', reflect: 'the car panel throws a dull orange',
    colors: ['dark red', 'black'], accent: 'her harness'
  },
  {
    char: 'rapi', kind: '애니 상황', title: '작전 브리핑', shot: 'upper',
    camera: [1, 'mid', 50, 'the map table at her waist'],
    outfit: 'her dark red tactical jacket over the grey turtleneck, the harness unbuckled at one shoulder, a marker held over a paper map',
    pose: 'leans over a map table with the marker touching a marked point and her other hand flat on the paper',
    expression: 'Her mouth stays serious, her chin points at the map, and her eyes check the others in the room.',
    setting: 'A briefing room with a pinned map, a hanging lamp over the table, and folding chairs pushed back. The wall behind is bare concrete.',
    light: 'one lamp straight down on the map', reflect: 'the table laminate gives a hard white spot',
    colors: ['dark red', 'grey'], accent: 'her marker'
  },
  {
    char: 'rapi', kind: '원작 배경', title: '폐허의 도시', shot: 'wide', ground: 'rubble',
    camera: [14, 'low', 24, 'the rubble slope at her boots'],
    outfit: 'her dark red suit with the grey straps and the black hip pouch, a rifle slung across her back, dust on her boots',
    pose: 'walks along a ridge of rubble with one hand trailing the broken wall beside her',
    expression: 'Her mouth stays flat, her chin turns slowly to scan, and her eyes narrow against the dust.',
    setting: 'A wide ruined cityscape with a leaning tower, empty streets below, and a low sun burning through haze. The sky opens wide above the broken skyline.',
    light: 'dusty amber sun and long shadows in the ruins', reflect: 'the fallen glass winks from the rubble',
    colors: ['dark red', 'grey'], accent: 'her slung rifle'
  },
  {
    char: 'modernia', kind: '전투', title: '붉은 코어 각성', shot: 'full', ground: 'metal',
    camera: [8, 'low', 50, 'the catwalk grating at her heels'],
    outfit: 'her white plated suit with the black seams and the crimson glow at her collar, white shoulder plates raised, crimson light gathering in both hands',
    pose: 'stands on a catwalk with her arms down and her palms open as crimson light rises around her boots',
    expression: 'Her mouth is slightly open, her chin lifts, and her red eyes light from inside.',
    setting: 'A Rapture facility catwalk with pipes along the wall, warning strips on the floor, and a dark shaft falling away below. The ceiling crane crosses high above.',
    light: 'red core glow and cold industrial blue', reflect: 'the grating throws red light upward',
    colors: ['bone white', 'crimson'], accent: 'her collar core'
  },
  {
    char: 'modernia', kind: '애니 상황', title: '백화점 유리 앞', shot: 'upper',
    camera: [3, 'mid', 85, 'the shop window frame beside her'],
    outfit: 'her white coat over the black inner suit with the white shoulder plates, a wide brimmed white hat shadowing her eyes, shopping bags at her feet',
    pose: 'stands before a shop window with one hand flat on the glass and her reflection overlapping the display',
    expression: 'Her mouth is soft and uncertain, her chin turns toward her own reflection, and her red eyes are wide.',
    setting: 'A clean shopping street with a bright display window, a mannequin in a white dress behind the glass, and a quiet pavement. The awning above is out of the crop.',
    light: 'clean daylight and shop interior glow', reflect: 'the glass shows her twice over the dress',
    colors: ['bone white', 'black'], accent: 'her white hat'
  },
  {
    char: 'modernia', kind: '원작 배경', title: '눈 내리는 폐허', shot: 'wide', ground: 'snow',
    camera: [12, 'low', 28, 'the snow drift at her boots'],
    outfit: 'her white and crimson suit with the shoulder plates, a long white coat over it, snow settling in her white hair',
    pose: 'stands alone in an empty snowfield with her arms at her sides and her face turned up to the falling snow',
    expression: 'Her mouth parts slightly, her chin lifts, and her red eyes soften.',
    setting: 'A snow-covered ruin with a half-buried bus, a leaning lamppost, and snow falling through the whole frame. The white sky blends into the ground.',
    light: 'flat snow light and a faint rose horizon', reflect: 'the snow holds a hundred small shadows',
    colors: ['bone white', 'crimson'], accent: 'her coat hem'
  },
];


export const GENERAL_V93_C = [
  // ── 명조: 워더링 웨이브 ──────────────────────────────────────────────────
  {
    char: 'yinlin', kind: '전투', title: '은실 인형 술', shot: 'full', ground: 'stone',
    camera: [5, 'low', 35, 'the temple flags at her heels'],
    outfit: 'her crimson and black gown with the silver rings stacked at her wrists, thin silver threads running from her fingers to the air',
    pose: 'throws both hands out with silver threads snapping taut toward four points around her',
    expression: 'Her mouth curves in a cold smile, her chin stays level, and her eyes narrow with calculation.',
    setting: 'A stone temple courtyard with broken pillars, red dust in the air, and puppets hanging from threads along the wall. The sky is a hot white above the ruin.',
    light: 'hard dusty sunlight and silver thread glints', reflect: 'the threads catch light like wire',
    colors: ['crimson', 'silver'], accent: 'her wrist rings'
  },
  {
    char: 'changli', kind: '전투', title: '화염 검무', shot: 'full', ground: 'bricks',
    camera: [9, 'low', 50, 'the courtyard bricks at her feet'],
    outfit: 'her ivory and crimson robes with the gold phoenix feather pinned in her hair, a narrow blade wreathed in fire held in one hand',
    pose: 'spins through a burning arc with the blade trailing fire and her sleeve sweeping wide',
    expression: 'Her mouth is calm, her chin turns with the spin, and her eyes hold a steady gold light.',
    setting: 'A walled courtyard at night with a burning brazier, scorch marks across the bricks, and embers drifting up. The wall and sky above are dark.',
    light: 'fire orange from below and cool moonlight from above', reflect: 'the blade throws orange across the bricks',
    colors: ['ivory', 'crimson'], accent: 'her phoenix feather'
  },
  {
    char: 'camellya', kind: '전투', title: '꽃밭의 덩굴', shot: 'wide', ground: 'petals',
    camera: [11, 'low', 24, 'the petal drift at her knees'],
    outfit: 'her bone-white and crimson dress with the single crimson camellia above her ear, thorned vines rising from the ground around her',
    pose: 'stands with one arm raised as vines burst upward in a ring and petals swirl around her',
    expression: 'Her mouth is open in a delighted laugh, her chin tilts back, and her eyes are wide and wild.',
    setting: 'A ruined garden overgrown with red camellias, a broken stone arch behind her, and petals filling the air. The open sky above the arch is pale.',
    light: 'soft overcast with red petals glowing', reflect: 'the wet petals shine across the ground',
    colors: ['bone white', 'crimson'], accent: 'her camellia'
  },
  {
    char: 'the-shorekeeper', kind: '원작 배경', title: '데이터의 바다', shot: 'wide', ground: 'water',
    camera: [13, 'low', 28, 'the shallow water at her ankles'],
    outfit: 'her ice blue and bone-white gown trailing into the water, blue butterflies circling her shoulders, her hair floating as if weightless',
    pose: 'stands ankle-deep on a still mirror of water with one hand raised and a butterfly landing on her finger',
    expression: 'Her mouth is calm and faint, her chin lifts slowly, and her eyes glow pale aquamarine.',
    setting: 'An endless shallow sea that mirrors a starless void, floating stone fragments overhead, and blue butterflies drifting across the water. The horizon melts into white.',
    light: 'cold luminous blue from the water itself', reflect: 'the water mirrors her figure perfectly',
    colors: ['ice blue', 'bone white'], accent: 'her butterflies'
  },
  {
    char: 'chisha', kind: '전투', title: '금기의 붉은 매듭', shot: 'upper',
    camera: [7, 'mid', 50, 'the altar rail at her hip'],
    outfit: 'her black brocade coat with the gold embroidery and crimson lining, crimson cords wrapped around both wrists, a folded talisman burning at her fingertips',
    pose: 'holds a burning talisman between two fingers and flicks it forward, the crimson cords snapping tight around her arms',
    expression: 'Her mouth is thin and certain, her chin is low, and her eyes glow gold.',
    setting: 'A dark shrine hall with a gold altar, hanging talismans, and incense smoke curling through the air. The ceiling beams vanish into smoke above.',
    light: 'altar candles and burning paper', reflect: 'the gold altar carries a wavering flame',
    colors: ['black', 'gold'], accent: 'her red cords'
  },
  {
    char: 'yinlin', kind: '애니 상황', title: '인형극장의 관객', shot: 'upper',
    camera: [0, 'mid', 85, 'the theatre seat back at her shoulder'],
    outfit: 'her crimson gown with the silver rings, a small puppet resting on her knee, one hand lifted to work its strings',
    pose: 'sits alone in a theatre box with the puppet dancing on her fingers and her chin resting on her other hand',
    expression: 'Her mouth is a small pleased curve, her chin tips toward the stage, and her eyes watch her own puppet.',
    setting: 'A red theatre box with velvet seats, a gold rail at the front, and a lit stage far below. The curtain folds above are deep red.',
    light: 'stage light from below and red velvet bounce', reflect: 'the gold rail takes a thin warm line',
    colors: ['crimson', 'silver'], accent: 'her puppet'
  },
  {
    char: 'changli', kind: '애니 상황', title: '등불 시장', shot: 'upper',
    camera: [2, 'mid', 50, 'the stall counter at her wrist'],
    outfit: 'her ivory robes with the crimson sash and the phoenix feather, a paper lantern held up in one hand',
    pose: 'lifts a paper lantern to look at the painting on it with her other hand supporting the base',
    expression: 'Her mouth softens, her chin tips toward the lantern, and her eyes warm.',
    setting: 'A night market street with lanterns strung overhead, steam from food stalls, and crowds in soft blur. The lantern line runs above the frame.',
    light: 'hundreds of warm lanterns and a cool night sky', reflect: 'the lantern paper glows from inside',
    colors: ['ivory', 'crimson'], accent: 'her lantern'
  },
  {
    char: 'camellya', kind: '애니 상황', title: '온실의 가위', shot: 'upper',
    camera: [8, 'mid', 85, 'the potting bench at her elbow'],
    outfit: 'her bone-white dress with the crimson corset line, garden shears in one hand and a cut camellia stem in the other',
    pose: 'sits at a potting bench trimming thorns from a stem with the shears held carefully',
    expression: 'Her mouth hums a small tune, her chin tilts at the flower, and her eyes are half fond.',
    setting: 'A glass greenhouse full of camellias with condensation on the panes and terracotta pots along the bench. The glass roof blurs the light above.',
    light: 'green filtered light through wet glass', reflect: 'the wet panes scatter the light',
    colors: ['bone white', 'crimson'], accent: 'her shears'
  },

  // ── Fate/Grand Order ────────────────────────────────────────────────────
  {
    char: 'artoria-pendragon', kind: '전투', title: '엑스칼리버 전개', shot: 'full', ground: 'grass',
    camera: [4, 'low', 35, 'the torn grass at her boots'],
    outfit: 'her navy and white battle dress under polished armour, her blonde hair bound up with the short strand at her crown, the holy sword raised overhead in both hands',
    pose: 'stands with the sword lifted straight up and both feet planted as golden light gathers along the blade',
    expression: 'Her mouth is set, her chin is up, and her eyes are clear and hard.',
    setting: 'A trampled battlefield of grass with broken spears, a torn banner, and the sky split by a golden beam. The horizon is flat and far.',
    light: 'golden sword light and a cold blue sky', reflect: 'the armour plates catch the gold',
    colors: ['navy', 'white'], accent: 'her sword'
  },
  {
    char: 'artoria-pendragon', kind: '애니 상황', title: '성검 앞의 식사', shot: 'upper',
    camera: [1, 'mid', 50, 'the camp table at her waist'],
    outfit: 'her white blouse with the navy vest and the loose tie, the armour set aside on a stand, a bowl of stew held in both hands',
    pose: 'sits at a camp table with the bowl raised and her cheeks slightly full',
    expression: 'Her mouth pauses mid-bite, her chin lifts, and her eyes widen at being seen.',
    setting: 'A camp tent with a folding table, a bedroll in the corner, and the sword leaning against a stand. The canvas roof slopes low above.',
    light: 'lantern light warm through canvas', reflect: 'the stew surface holds a small flame',
    colors: ['navy', 'white'], accent: 'her bowl'
  },
  {
    char: 'jeanne-d-arc', kind: '전투', title: '흑기의 깃발', shot: 'wide', ground: 'ash',
    camera: [10, 'low', 28, 'the ash plain at her boots'],
    outfit: 'her black and silver armour with the amber lining, the black headpiece across her brow, a tattered black banner raised in one hand',
    pose: 'plants the banner pole and swings it forward, ash scattering from the cloth',
    expression: 'Her mouth is a hard line, her chin lifts, and her amber eyes burn.',
    setting: 'A burnt plain with stakes and ash, a red moon low on the horizon, and black smoke rolling across the ground. The sky is a deep bruised red.',
    light: 'red moon glow and fire light along the ground', reflect: 'the banner cloth throws red highlights',
    colors: ['black', 'amber'], accent: 'her banner'
  },
  {
    char: 'jeanne-d-arc', kind: '원작 배경', title: '불탄 성당', shot: 'upper',
    camera: [6, 'mid', 85, 'the pew end at her hip'],
    outfit: 'her black armour half unbuckled with the silver mail showing, the headpiece pushed back, soot smeared across one cheek',
    pose: 'stands among broken pews with one gauntlet hanging at her side and the banner furled against her shoulder',
    expression: 'Her mouth is tight and quiet, her chin turns to the broken altar, and her eyes hold something unsaid.',
    setting: 'A burnt church with collapsed roof beams, moonlight through the broken window, and ash drifting down. The sky shows through the ruined roof.',
    light: 'cold moonlight through the hole in the roof', reflect: 'the wet stone floor holds a pale moon',
    colors: ['silver', 'black'], accent: 'her furled banner'
  },
  {
    char: 'ishtar', kind: '전투', title: '보석 마안 개방', shot: 'full', ground: 'sand',
    camera: [3, 'low', 35, 'the temple sand at her heels'],
    outfit: 'her black and gold dress with the crimson sash, the golden crown headpiece, a bow of light drawn back and a gem glowing between her brows',
    pose: 'draws the bow of light to full draw with her body turned and one heel lifted',
    expression: 'Her mouth is a confident smirk, her chin aims down the arrow, and her eyes shine gold.',
    setting: 'A desert temple platform with broken columns, sand blowing across the tiles, and a vast sky of stars overhead. The open air runs wide.',
    light: 'gem light gold on her face and starlight behind', reflect: 'the sand mirrors the gold glow',
    colors: ['black', 'gold'], accent: 'her crown'
  },
  {
    char: 'ishtar', kind: '애니 상황', title: '보석점 계산대', shot: 'upper',
    camera: [12, 'mid', 50, 'the shop counter at her hands'],
    outfit: 'her gold and black gown with the crimson sash, a jewelled necklace held up to the light, her crown headpiece slightly askew',
    pose: 'holds a necklace up with both hands and tilts her head to judge the sparkle',
    expression: 'Her mouth is open in delight, her chin lifts, and her eyes shine like the gems.',
    setting: 'A small jewellery shop with velvet trays, a brass scale, and a lamp hanging low over the counter. The shelves behind are crowded with boxes.',
    light: 'one warm lamp on the gems', reflect: 'the gems throw colored dots across her cheek',
    colors: ['gold', 'crimson'], accent: 'her necklace'
  },
  {
    char: 'scathach', kind: '전투', title: '룬 창 강림', shot: 'full', ground: 'stone',
    camera: [8, 'low', 50, 'the stone circle at her heels'],
    outfit: 'her wine red bodysuit under black leather armour, the silver chain across her shoulder guard, a long red spear raised and runes burning in the air',
    pose: 'stands at the centre of a rune circle with the spear point down and her other hand open, red runes orbiting her',
    expression: 'Her mouth is cool and still, her chin lowers, and her red eyes watch without warmth.',
    setting: 'A stone ritual ring on a dark moor with standing stones, cold mist on the ground, and a purple sky overhead. The stones run out of the top of the frame.',
    light: 'rune red glow and cold mist blue', reflect: 'the wet stones carry red runes',
    colors: ['wine red', 'black'], accent: 'her silver chain'
  },
  {
    char: 'scathach', kind: '애니 상황', title: '훈련장의 가르침', shot: 'upper',
    camera: [5, 'mid', 35, 'the training rail at her hip'],
    outfit: 'her wine red suit with the leather training straps, the spear resting across her shoulders and both hands draped over it',
    pose: 'leans on the spear across her shoulders with her weight on one leg and her chin tilted at a student',
    expression: 'Her mouth curves slightly, her chin points at the training dummy, and her eyes are amused.',
    setting: 'A training yard with straw dummies, a rack of wooden spears, and a low stone wall. The sky above the wall is grey and calm.',
    light: 'flat morning light and dust in the yard', reflect: 'the spear tip holds a small white point',
    colors: ['wine red', 'silver'], accent: 'her spear'
  },

  // ── 귀멸의 칼날 ─────────────────────────────────────────────────────────
  {
    char: 'shinobu-kocho', kind: '전투', title: '나비의 춤', shot: 'full', ground: 'tiles',
    camera: [4, 'low', 35, 'the tiled floor at her sandals'],
    outfit: 'her black demon slayer uniform with the haori patterned in butterfly purple, the butterfly hair ornament at the back of her head, a thin nichirin blade held in a reverse grip',
    pose: 'darts forward with the blade low and her haori spread like wings, one foot barely touching the tiles',
    expression: 'Her mouth smiles without warmth, her chin stays level, and her eyes are flat and dark.',
    setting: 'A tiled courtyard at night with a paper lantern, a fallen demon form at the edge, and purple butterfly shapes drifting in the air. The wall behind is dark.',
    light: 'lantern glow and violet shimmer', reflect: 'the tiles hold a thin gold line',
    colors: ['violet', 'butterfly purple'], accent: 'her hair ornament'
  },
  {
    char: 'shinobu-kocho', kind: '애니 상황', title: '약방의 웃는 얼굴', shot: 'upper',
    camera: [2, 'mid', 85, 'the medicine shelf at her shoulder'],
    outfit: 'her demon slayer uniform under the butterfly haori, a row of small bottles set out on the bench and a mortar in her hand',
    pose: 'grinds herbs in a mortar while looking up over her shoulder with a fixed smile',
    expression: 'Her mouth is stretched in a pleasant smile, her chin turns, and her eyes stay cold and unreadable.',
    setting: 'A small pharmacy room with shelves of labelled bottles, a hanging cloth door, and sunlight falling through a high window. The beams above are dark wood.',
    light: 'high window light and herb dust', reflect: 'the glass bottles throw green spots',
    colors: ['violet', 'black'], accent: 'her mortar'
  },
  {
    char: 'shinobu-kocho', kind: '원작 배경', title: '등나무 아래', shot: 'wide', ground: 'petals',
    camera: [11, 'low', 24, 'the wisteria petals at her feet'],
    outfit: 'her butterfly haori over the uniform, sandals and strapped shins, one hand lifted to touch a hanging wisteria cluster',
    pose: 'stands under a wisteria tree with one hand raised to the flowers and her head tipped back',
    expression: 'Her mouth is small and quiet, her chin lifts into the flowers, and her eyes are far away.',
    setting: 'A wisteria grove in full bloom with purple clusters hanging heavy, lantern light between the trunks, and petals on the path. The canopy fills the top of the frame.',
    light: 'dusk violet light through the flowers', reflect: 'the lanterns glow among the petals',
    colors: ['violet', 'butterfly purple'], accent: 'her haori'
  },
  {
    char: 'shinobu-kocho', kind: '전투', title: '독침 일격', shot: 'upper',
    camera: [9, 'low', 50, 'the low branch at her shoulder'],
    outfit: 'her uniform and butterfly haori with the sleeves tied back, the thin blade thrust forward, a spray of purple droplets following it',
    pose: 'lunges with the thin blade extended and her body low, the haori snapping behind her',
    expression: 'Her mouth is still smiling, her chin points down the blade, and her eyes are sharp and cold.',
    setting: 'A forest clearing at night with a broken wooden fence, purple mist at the roots, and a few butterflies in the dark. The trees crowd the edges.',
    light: 'moonlight through leaves and violet mist', reflect: 'the wet blade holds a moon point',
    colors: ['violet', 'black'], accent: 'her blade'
  },
  {
    char: 'kanroji-mitsuri', kind: '전투', title: '연애의 숨결', shot: 'full', ground: 'boards',
    camera: [6, 'low', 28, 'the wooden floor at her heels'],
    outfit: 'her black uniform with the haori and the green-tipped pink braid over her shoulder, a flexible whip-like blade uncoiling in a spiral',
    pose: 'spins on one heel with the whip blade cutting a wide pink arc around her',
    expression: 'Her mouth is set with effort, her chin follows the spin, and her eyes are bright and determined.',
    setting: 'A wooden hall with paper screens on both sides, torn shoji panels, and dust in the air. The beams above are dark and close.',
    light: 'paper screen light and a pink blade glow', reflect: 'the polished floor carries the pink arc',
    colors: ['pink', 'catmint green'], accent: 'her braid'
  },
  {
    char: 'kanroji-mitsuri', kind: '애니 상황', title: '식사 시간', shot: 'upper',
    camera: [0, 'mid', 50, 'the low table at her knees'],
    outfit: 'her black uniform with the haori hung behind her, the braid over one shoulder, chopsticks held over a steaming bowl',
    pose: 'sits on a cushion at a low table with the chopsticks lifted and her cheeks already full',
    expression: 'Her mouth is chewing happily, her chin tips up, and her eyes curve into crescents.',
    setting: 'A simple inn room with a low table of dishes, a tea pot steaming, and a shoji screen open to a garden. The ceiling is plain wood.',
    light: 'warm lamp and open garden light', reflect: 'the soup surface holds a small lamp',
    colors: ['pink', 'white'], accent: 'her chopsticks'
  },
  {
    char: 'kanroji-mitsuri', kind: '원작 의상', title: '하시라 합동 훈련', shot: 'full', ground: 'dirt',
    camera: [13, 'low', 35, 'the packed dirt at her sandals'],
    outfit: 'her demon slayer uniform with the short haori, strapped shins, and the green-tipped pink braid swinging out as she moves, a wooden practice blade in both hands',
    pose: 'sweeps the practice blade through a rising cut with her hips turned and her back foot driving',
    expression: 'Her mouth is open on a breath, her chin lifts with the cut, and her eyes are focused and clear.',
    setting: 'A training ground of packed dirt with wooden posts, a low fence, and a mountain ridge in the distance. The sky is wide and bright above.',
    light: 'clear morning light and dust from her feet', reflect: 'the sweat on the practice blade glints',
    colors: ['pink', 'catmint green'], accent: 'her practice blade'
  },
  {
    char: 'kanroji-mitsuri', kind: '원작 의상', title: '꽃가게 앞', shot: 'upper',
    camera: [7, 'mid', 85, 'the flower bucket at her hip'],
    outfit: 'a pale pink kimono with the catmint-green obi borrowed for an errand, the braid pinned up, a bundle of cut flowers in her arms',
    pose: 'stands at a flower stall hugging a bundle of blossoms with her chin just above the petals',
    expression: 'Her mouth is a soft happy curve, her chin dips to the flowers, and her eyes shine.',
    setting: 'A street flower stall with buckets of blossoms, a striped awning, and a bicycle leaning on the kerb. The awning edge cuts the top of the frame.',
    light: 'soft street light and petal color', reflect: 'the water in the buckets ripples bright',
    colors: ['pink', 'catmint green'], accent: 'her obi'
  },
];
