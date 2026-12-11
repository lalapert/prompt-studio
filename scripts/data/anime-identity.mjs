// 카라 애니메 캐릭터 정본 아이덴티티 표 (v91, 2026-12-10).
//
// 성민 님 지적(세린 부전달): 「카라2 애니메 캐릭터 테스트 중 얼굴이나 의상·소품이 간혹
// 이상하게 나오는 현상」. 원인은 ⑴ 카드마다 같던 1문장 DNA에 얼굴형·눈 모양·앞머리·
// 시그니처 소품이 없어 모델이 매 컷 새로 상상한 것 ⑵ 일반 컷 의상이 캐릭터와 무관한
// 전역 옷장(흰 티·트렌치 등)에서 무작위로 조합된 것 ⑶ DNA가 흔들리지 않게 잡아 주는
// 가드 문장이 없던 것 — 이 세 가지다.
//
// 이 파일은 그 셋을 데이터로 고정한다.
//   identity  : 얼굴형 · 눈(색·모양) · 헤어(길이·앞머리·묶음·장식) · 표식 — 카드마다 같은 문장
//   figure    : 체형 한 문장(미성년·학생은 성적 묘사 없이 작은 체구로만 적는다)
//   palette   : 시그니처 3색 — 옷·조명·소품 색이 이 세 색을 벗어나지 않는다
//   fabric    : 그 캐릭터에 어울리는 재질 1~2종
//   signature : 카드마다 함께 두는 대표 소품(색·형태·착용 위치 포함)
//   lock      : 1.2::…:: 가드에 들어가는 핵심 식별 3요소
//   style     : 의상 사전 키(WARDROBE) — 세계관에 맞는 옷만 조합한다
//
// 미성년·학생 명단(MINOR_KEYS)은 옷도 `casual` 사전만 쓰고, figure에 가슴·골반 묘사를
// 넣지 않는다(tests/studio.test.mjs 의 MINOR_CHARACTERS 경계 유지).

/**
 * 세계관별 의상 사전 — 긴 문장 템플릿 대신 짧은 조각(형태 + 그 형태에 맞는 컷 + 색 + 재질)의
 * 조합으로 쓴다. 이유: 같은 캐릭터 안에서 8단어 이상 겹치면 안 되는데, 긴 템플릿은 색만 바꿔도
 * 문장 꼬리가 그대로 겹쳤다. 조각을 3~6단어로 줄이면 조합마다 문장이 달라져 겹침이 사라진다.
 */
export const WARDROBE = {
  fantasy: {
    tops: [
      { form: 'blouse', cuts: ['sleeveless', 'long-sleeved', 'lace-up', 'off-shoulder', 'wrap'] },
      { form: 'tunic', cuts: ['high-collared', 'sleeveless', 'belted', 'wide-sleeved'] },
      { form: 'bodice', cuts: ['lace-up', 'belted', 'sleeveless'] },
      { form: 'robe top', cuts: ['wide-sleeved', 'long-sleeved', 'belted'] },
      { form: 'vest', cuts: ['sleeveless', 'fur-trimmed', 'belted'] },
      { form: 'knit top', cuts: ['long-sleeved', 'sleeveless', 'cropped'] }
    ],
    bottoms: [
      { form: 'trousers', plural: true, cuts: ['wide-leg', 'straight', 'high-waisted', 'belted'] },
      { form: 'skirt', cuts: ['pleated', 'layered', 'split', 'wrap', 'belted'] },
      { form: 'shorts', plural: true, cuts: ['high-waisted', 'loose'] },
      { form: 'riding trousers', plural: true, cuts: ['fitted', 'high-waisted'] }
    ],
    shoes: ['ankle boots', 'knee boots', 'strapped sandals', 'low heels', 'leather shoes', 'calf boots', 'wrapped boots', 'flat slippers'],
    extras: [
      'a thin {colour} ribbon at her throat', 'a wide {colour} sash at her waist',
      'a {colour} pendant on a fine chain', 'a {colour} band around one wrist',
      'a small {colour} pouch on her belt', 'a {colour} scarf at one shoulder',
      'a {colour} brooch at her collar', 'a braided {colour} cord at her wrist'
    ]
  },
  tech: {
    tops: [
      { form: 'jacket', cuts: ['zip-front', 'cropped', 'padded', 'long-sleeved'] },
      { form: 'bodysuit', cuts: ['long-sleeved', 'sleeveless', 'seamed'] },
      { form: 'top', cuts: ['sleeveless', 'cropped', 'seamed', 'long-sleeved'] },
      { form: 'vest', cuts: ['sleeveless', 'padded', 'stand-collared'] },
      { form: 'shirt', cuts: ['utility', 'long-sleeved', 'short-sleeved'] },
      { form: 'turtleneck', cuts: ['fitted', 'long-sleeved', 'sleeveless'] }
    ],
    bottoms: [
      { form: 'trousers', plural: true, cuts: ['slim', 'straight', 'high-waisted', 'cargo'] },
      { form: 'shorts', plural: true, cuts: ['high-waisted', 'cargo', 'strapped'] },
      { form: 'skirt', cuts: ['layered', 'pleated', 'split'] },
      { form: 'leggings', plural: true, cuts: ['fitted', 'seamed'] }
    ],
    shoes: ['combat boots', 'buckled boots', 'tech sneakers', 'thick-sole boots', 'trainers', 'ankle boots', 'trail shoes', 'flat boots'],
    extras: [
      'a narrow {colour} strap across one shoulder', 'a {colour} belt with a square buckle',
      'a small {colour} earpiece at her ear', 'a {colour} band on her upper arm',
      'a thin {colour} cord at her wrist', 'a {colour} hip pouch on a short strap',
      'a {colour} collar at her throat', 'a {colour} patch on her sleeve'
    ]
  },
  modern: {
    tops: [
      { form: 'shirt', cuts: ['long-sleeved', 'short-sleeved', 'open-collared', 'cropped'] },
      { form: 'knit top', cuts: ['long-sleeved', 'sleeveless', 'cropped', 'turtleneck'] },
      { form: 'blazer', cuts: ['double-breasted', 'cropped', 'single-breasted'] },
      { form: 'blouse', cuts: ['sleeveless', 'long-sleeved', 'wrap', 'off-shoulder'] },
      { form: 'cardigan', cuts: ['long-sleeved', 'cropped', 'open'] },
      { form: 'shell top', cuts: ['sleeveless', 'fitted'] }
    ],
    bottoms: [
      { form: 'trousers', plural: true, cuts: ['straight-leg', 'wide-leg', 'high-waisted', 'slim', 'cuffed'] },
      { form: 'skirt', cuts: ['pleated', 'pencil', 'high-waisted', 'wrap', 'cuffed'] },
      { form: 'jeans', plural: true, cuts: ['straight', 'faded', 'wide-leg'] },
      { form: 'shorts', plural: true, cuts: ['high-waisted', 'cuffed'] }
    ],
    shoes: ['leather shoes', 'ankle boots', 'sneakers', 'pumps', 'loafers', 'soft boots', 'flat sandals', 'derby shoes'],
    extras: [
      'a thin {colour} chain at her throat', 'a {colour} scarf at her neck',
      'a small {colour} wristwatch', 'a {colour} bag on one shoulder',
      'a {colour} band in her hair', 'a narrow {colour} belt at her waist',
      'a {colour} ribbon on her collar', 'a {colour} pin on her lapel'
    ]
  },
  casual: {
    tops: [
      { form: 'tee', cuts: ['cropped', 'long-sleeved', 'short-sleeved', 'relaxed'] },
      { form: 'tank top', cuts: ['sleeveless', 'wide-strapped', 'cropped', 'scoop-necked'] },
      { form: 'blouse', cuts: ['sleeveless', 'off-shoulder', 'short-sleeved', 'tied at the waist'] },
      { form: 'shirt', cuts: ['short-sleeved', 'long-sleeved', 'open'] },
      { form: 'hoodie', cuts: ['cropped', 'long-sleeved', 'relaxed'] },
      { form: 'sweater', cuts: ['cropped', 'long-sleeved', 'sleeveless'] },
      { form: 'cardigan', cuts: ['cropped', 'long-sleeved', 'open'] }
    ],
    bottoms: [
      { form: 'shorts', plural: true, cuts: ['high-waisted', 'loose', 'cuffed'] },
      { form: 'skirt', cuts: ['pleated', 'high-waisted', 'layered', 'tennis'] },
      { form: 'jeans', plural: true, cuts: ['faded', 'straight', 'wide-leg', 'cuffed'] },
      { form: 'trousers', plural: true, cuts: ['wide-leg', 'loose', 'high-waisted'] }
    ],
    shoes: ['sneakers', 'canvas shoes', 'ankle boots', 'strapped sandals', 'lace-up shoes', 'running shoes', 'mary janes', 'flat boots'],
    extras: [
      'a thin {colour} choker at her throat', 'a small {colour} backpack on one shoulder',
      'a {colour} ribbon in her hair', 'a {colour} wristband on one arm',
      'a {colour} pendant on a short cord', 'a {colour} cap on her head',
      'a {colour} tote bag on one shoulder', 'a {colour} scrunchie around her wrist'
    ]
  }
};

/** fit 후보. 옷 템플릿의 {fit} 자리에 붙는다. */
export const FITS = ['a fitted', 'a loose', 'a softly draped', 'a relaxed', 'a slightly cropped'];

/**
 * 캐릭터 정본. key는 v73 생성기의 캐릭터 key와 같고, en/tag/series는 생성기 값과 같다.
 * identity는 `An anime illustration of <en>, <identity>.` 꼴로 쓰이므로 a/an으로 시작한다.
 */
export const IDENTITY = {
  // ── 원신 ──────────────────────────────────────────────────────────────────
  'raiden-shogun': {
    en: 'Raiden Shogun',
    identity: 'a tall composed woman with a narrow oval face, straight-cut bangs falling over her brow, amethyst eyes with crisp upper lids, long braided violet hair, and a small beauty mark under one eye',
    figure: 'A tall slender frame with a narrow waist',
    palette: ['violet', 'deep indigo', 'pale gold'],
    fabric: 'silk',
    signature: 'the violet hair ornament pinned above one ear',
    lock: 'a narrow oval face, amethyst eyes and one long braided violet braid',
    style: 'fantasy'
  },
  arlecchino: {
    en: 'Arlecchino',
    identity: 'a sharp elegant woman with a narrow angular face, a low ponytail of white hair streaked black over one shoulder, red cross-shaped pupils in black eyes, and a single crimson glove on her right hand',
    figure: 'A lean frame with level shoulders',
    palette: ['black', 'bone white', 'crimson'],
    fabric: 'wool',
    signature: 'the single crimson glove on her right hand',
    lock: 'a narrow angular face, red cross-shaped pupils and a low white ponytail',
    style: 'fantasy'
  },
  furina: {
    en: 'Furina',
    identity: 'a small elegant woman with a narrow face and a sharp chin, white hair streaked blue in a short outward flip, one deep blue eye and one paler blue eye, and a small top hat tilted on her head',
    figure: 'A light compact frame with a straight back',
    palette: ['pale blue', 'bone white', 'silver'],
    fabric: 'silk',
    signature: 'the small top hat tilted on her head',
    lock: 'a sharp chin, one deep blue and one paler blue eye, and a short blue-white flip',
    style: 'fantasy'
  },
  ganyu: {
    en: 'Ganyu',
    identity: 'a calm woman with a soft oval face, long pale blue hair gathered at the nape, straight bangs over level brows, violet-gold eyes, and curved red-black horns rising above her hair',
    figure: 'A slim frame with a gentle slope to the shoulders',
    palette: ['pale blue', 'violet', 'gold'],
    fabric: 'silk',
    signature: 'the gold tassel at her belt',
    lock: 'a soft oval face, violet-gold eyes and curved red-black horns',
    style: 'fantasy'
  },
  navia: {
    en: 'Navia',
    identity: 'a confident woman with a heart-shaped face, long wavy blonde hair swept to one side, bright blue eyes under lifted brows, and a wide feathered hat',
    figure: 'A full hourglass frame with a small waist',
    palette: ['ivory', 'gold', 'charcoal'],
    fabric: 'silk',
    signature: 'the wide feathered hat on her head',
    lock: 'a heart-shaped face, bright blue eyes and a wide feathered hat',
    style: 'fantasy'
  },
  'yae-miko': {
    en: 'Yae Miko',
    identity: 'a poised woman with a narrow oval face, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair',
    figure: 'A tall graceful frame with a narrow waist',
    palette: ['pink', 'violet', 'gold'],
    fabric: 'silk',
    signature: 'the gold fox charms in her hair',
    lock: 'tall fox ears, violet eyes with a languid lid and long pink hair',
    style: 'fantasy'
  },
  mualani: {
    en: 'Mualani',
    identity: 'a sun-tanned woman with a round open face, short white-blue hair cut around her jaw, teal eyes, a flower hair ornament above one ear, and a scatter of freckles across her nose',
    figure: 'A compact athletic frame with strong shoulders',
    palette: ['ivory', 'teal', 'coral'],
    fabric: 'linen',
    signature: 'the flower hair ornament above one ear',
    lock: 'a round open face, teal eyes and short white-blue hair',
    style: 'fantasy'
  },
  dehya: {
    en: 'Dehya',
    identity: 'a strong woman with a broad cheekboned face, dark sun-warmed skin, long pale blonde hair swept back, golden eyes, and gold bands around both wrists',
    figure: 'A tall athletic frame with square shoulders',
    palette: ['gold', 'deep red', 'charcoal'],
    fabric: 'linen',
    signature: 'the gold bands around both wrists',
    lock: 'dark sun-warmed skin, golden eyes and the gold bands at her wrists',
    style: 'fantasy'
  },
  clorinde: {
    en: 'Clorinde',
    identity: 'a cool woman with a narrow face and level jaw, deep navy hair in a short even cut, violet eyes with calm lids, and a silver chain lying across her collar',
    figure: 'A lean upright frame with narrow hips',
    palette: ['navy', 'silver', 'bone white'],
    fabric: 'wool',
    signature: 'the silver chain across her collar',
    lock: 'a narrow level jaw, violet eyes and a short deep navy cut',
    style: 'fantasy'
  },
  // ── 붕괴: 스타레일 ─────────────────────────────────────────────────────────
  kafka: {
    en: 'Kafka',
    identity: 'a poised woman with a long oval face, burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head',
    figure: 'A tall hourglass frame with a narrow waist',
    palette: ['burgundy', 'violet', 'black'],
    fabric: 'silk',
    signature: 'the sunglasses pushed up on her head',
    lock: 'a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up',
    style: 'tech'
  },
  acheron: {
    en: 'Acheron',
    identity: 'a quiet woman with a still oval face, long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar',
    figure: 'A tall lean frame with straight shoulders',
    palette: ['violet', 'black', 'silver'],
    fabric: 'wool',
    signature: 'the red cords braided through her hair',
    lock: 'a still oval face, half-open violet eyes and long dark purple hair with red cords',
    style: 'tech'
  },
  'black-swan': {
    en: 'Black Swan',
    identity: 'a mysterious woman with an oval face and soft jaw, long dark hair under a gold-threaded veil pinned at her crown, violet eyes with heavy lids, and a thin gold thread at one temple',
    figure: 'A tall soft-frame with a narrow waist',
    palette: ['violet', 'black', 'gold'],
    fabric: 'silk',
    signature: 'the gold-threaded veil pinned at her crown',
    lock: 'an oval face, heavy-lidded violet eyes and a gold-threaded veil',
    style: 'tech'
  },
  firefly: {
    en: 'Firefly',
    identity: 'a gentle woman with a round soft face, long silver-grey hair straight to the waist, pink-teal gradient eyes, a black hairband over her crown, and a teal ribbon at her collar',
    figure: 'A small light frame with soft shoulders',
    palette: ['silver', 'teal', 'black'],
    fabric: 'silk',
    signature: 'the black hairband over her crown',
    lock: 'a round soft face, pink-teal gradient eyes and a black hairband',
    style: 'tech'
  },
  robin: {
    en: 'Robin',
    identity: 'a graceful woman with an oval face, long pale lavender hair with a soft side part, grey-violet eyes, small feathered ear wings, and a halo of light floating above her head',
    figure: 'A tall slim frame with a long neck',
    palette: ['lavender', 'bone white', 'gold'],
    fabric: 'silk',
    signature: 'the small feathered ear wings at her temples',
    lock: 'an oval face, grey-violet eyes, feathered ear wings and a halo above her head',
    style: 'tech'
  },
  sparkle: {
    en: 'Sparkle',
    identity: 'a mischievous woman with a round face and sharp chin, dark brown hair in low twintails with a blunt fringe, red eyes with a mocking tilt, and a white fox mask pushed up on her head',
    figure: 'A small light frame with quick shoulders',
    palette: ['crimson', 'black', 'gold'],
    fabric: 'silk',
    signature: 'the white fox mask pushed up on her head',
    lock: 'a round face with a sharp chin, red eyes and dark brown twintails',
    style: 'tech'
  },
  himeko: {
    en: 'Himeko',
    identity: 'an adult woman with a long oval face, long scarlet hair in thick waves past her waist, amber-gold eyes, and a thin gold chain hanging from her glasses',
    figure: 'A mature hourglass frame with a narrow waist',
    palette: ['scarlet', 'black', 'gold'],
    fabric: 'silk',
    signature: 'the thin gold chain from her glasses',
    lock: 'a long oval face, amber-gold eyes and thick scarlet waves',
    style: 'tech'
  },
  jade: {
    en: 'Jade',
    identity: 'a polished woman with an oval face, long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger',
    figure: 'A tall elegant frame with a narrow waist',
    palette: ['emerald', 'gold', 'black'],
    fabric: 'silk',
    signature: 'the jade ring on her finger',
    lock: 'an oval face, violet eyes, a beauty mark beside her lips and a jade ring',
    style: 'tech'
  },
  // ── 젠레스 존 제로 ─────────────────────────────────────────────────────────
  'hoshimi-miyabi': {
    en: 'Hoshimi Miyabi',
    identity: 'a composed woman with a narrow oval face, tall fox ears above her head, long black hair falling straight down her back, crimson eyes with calm lids, and a white fur collar at her throat',
    figure: 'A tall poised frame with a narrow waist',
    palette: ['black', 'bone white', 'ice blue'],
    fabric: 'wool',
    signature: 'the white fur collar at her throat',
    lock: 'a narrow oval face, crimson eyes, tall fox ears and long black hair',
    style: 'tech'
  },
  'jane-doe': {
    en: 'Jane Doe',
    identity: 'a playful woman with a heart-shaped face and a pointed chin, chin-length ash-pink hair ending at her jaw, sharp gold eyes, small dark ears on top of her head, and a slim grey rat tail',
    figure: 'A slim frame with a soft waist',
    palette: ['ash pink', 'black', 'gold'],
    fabric: 'leather',
    signature: 'the black fingerless gloves on both hands',
    lock: 'a pointed chin, sharp gold eyes and chin-length ash-pink hair',
    style: 'tech'
  },
  'burnice-white': {
    en: 'Burnice White',
    identity: 'an energetic woman with a round face, blonde hair in twintails flying out at the sides, red eyes wide with mischief, a black choker at her throat, and pale ash smudges on one cheek',
    figure: 'A compact frame with quick shoulders',
    palette: ['orange', 'black', 'crimson'],
    fabric: 'leather',
    signature: 'the black choker at her throat',
    lock: 'a round face, red eyes and blonde twintails',
    style: 'tech'
  },
  'evelyn-chevalier': {
    en: 'Evelyn Chevalier',
    identity: 'a lethal woman with a narrow face, short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat',
    figure: 'A lean tall frame with square shoulders',
    palette: ['silver', 'black', 'crimson'],
    fabric: 'wool',
    signature: 'the red ribbon at her throat',
    lock: 'a narrow face, red eyes and a short silver cut',
    style: 'tech'
  },
  'astra-yao': {
    en: 'Astra Yao',
    identity: 'a glamorous woman with a soft oval face, long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair',
    figure: 'A tall hourglass frame with a narrow waist',
    palette: ['violet', 'black', 'silver'],
    fabric: 'silk',
    signature: 'the feathered ornaments in her hair',
    lock: 'a soft oval face, violet eyes and feathered ornaments',
    style: 'tech'
  },
  // ── 명조: 워더링 웨이브 ────────────────────────────────────────────────────
  camellya: {
    en: 'Camellya',
    identity: 'a dangerous woman with a narrow face, a narrow jaw and high cheekbones, long wavy white hair tipped crimson, ruby red eyes with a feral tilt, and a single red camellia tucked above one ear',
    figure: 'A tall lean frame with a narrow waist',
    palette: ['bone white', 'crimson', 'black'],
    fabric: 'silk',
    signature: 'the single red camellia above her ear',
    lock: 'a narrow jaw, ruby red eyes and white hair tipped crimson',
    style: 'fantasy'
  },
  yinlin: {
    en: 'Yinlin',
    identity: 'a sharp woman with an oval face, long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists',
    figure: 'A tall slim frame with a narrow waist',
    palette: ['crimson', 'silver', 'black'],
    fabric: 'silk',
    signature: 'the silver rings stacked at her wrists',
    lock: 'an oval face, emerald eyes and long wavy crimson hair',
    style: 'fantasy'
  },
  changli: {
    en: 'Changli',
    identity: 'an elegant woman with a long oval face, long ivory hair tipped crimson with a swept fringe, amber-red eyes, and a phoenix feather pinned in her hair',
    figure: 'A tall graceful frame with a long neck',
    palette: ['ivory', 'crimson', 'gold'],
    fabric: 'silk',
    signature: 'the phoenix feather pinned in her hair',
    lock: 'a long oval face, amber-red eyes and ivory hair tipped crimson',
    style: 'fantasy'
  },
  'the-shorekeeper': {
    en: 'The Shorekeeper',
    identity: 'a serene woman with a still oval face, long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes, and blue butterflies circling her shoulders',
    figure: 'A tall weightless frame with straight shoulders',
    palette: ['ice blue', 'bone white', 'aquamarine'],
    fabric: 'silk',
    signature: 'the blue butterflies circling her shoulders',
    lock: 'a still oval face, aquamarine eyes and pale ice-blue hair',
    style: 'fantasy'
  },
  chisha: {
    en: 'Chisha',
    identity: 'a bold woman with a broad, square face, a broad brow and firm jaw, long dark hair tied high with gold ornaments, gold eyes with a hard tilt, and red cords wrapped around both wrists',
    figure: 'A tall strong frame with square shoulders',
    palette: ['black', 'gold', 'crimson'],
    fabric: 'brocade',
    signature: 'the red cords wrapped around her wrists',
    lock: 'a firm jaw, gold eyes and long dark hair with gold ornaments',
    style: 'fantasy'
  },
  // ── 체인소 맨 · 스파이 패밀리 ──────────────────────────────────────────────
  makima: {
    en: 'Makima',
    identity: 'a composed woman with a narrow oval face, long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat',
    figure: 'A slim frame with a narrow waist',
    palette: ['strawberry red', 'black', 'cream'],
    fabric: 'wool',
    signature: 'the thin black choker at her throat',
    lock: 'a narrow oval face, ringed pale gold eyes and a low strawberry-red braid',
    style: 'modern'
  },
  himeno: {
    en: 'Himeno',
    identity: 'an adult woman with a long tired face, short messy black hair cut at her neck, one eye behind a black eyepatch, a faint scar beneath it, and a cigarette between two fingers',
    figure: 'A lean frame with narrow shoulders',
    palette: ['black', 'olive', 'grey'],
    fabric: 'wool',
    signature: 'the black eyepatch over one eye',
    lock: 'a long tired face, one black eyepatch and short messy black hair',
    style: 'modern'
  },
  'yor-forger': {
    en: 'Yor Forger',
    identity: 'an elegant woman with a soft oval face, long straight black hair with a parted fringe, red eyes with gentle lids, and a gold hairband over her crown',
    figure: 'A tall slim frame with a narrow waist',
    palette: ['black', 'deep red', 'cream'],
    fabric: 'wool',
    signature: 'the gold hairband over her crown',
    lock: 'a soft oval face, red eyes and a gold hairband',
    style: 'modern'
  },
  // ── Fate/Grand Order ───────────────────────────────────────────────────────
  'jeanne-d-arc': {
    en: "Jeanne d'Arc Alter",
    identity: 'a stern woman with a narrow sharp face, short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow',
    figure: 'A tall lean frame with square shoulders',
    palette: ['silver', 'black', 'amber'],
    fabric: 'steel',
    signature: 'the black headpiece across her brow',
    lock: 'a narrow sharp face, golden-amber eyes and a black headpiece',
    style: 'fantasy'
  },
  ishtar: {
    en: 'Ishtar',
    identity: 'a proud woman with an oval face, long twin-tailed black hair tied high, crimson eyes with an imperious tilt, and a golden crown headpiece with jeweled arm bands',
    figure: 'A tall hourglass frame with a narrow waist',
    palette: ['black', 'gold', 'crimson'],
    fabric: 'silk',
    signature: 'the golden crown headpiece in her hair',
    lock: 'an oval face, crimson eyes and long black twin tails',
    style: 'fantasy'
  },
  scathach: {
    en: 'Scathach',
    identity: 'a warrior woman with a long narrow face, long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard',
    figure: 'A tall strong frame with long limbs',
    palette: ['wine red', 'silver', 'black'],
    fabric: 'leather',
    signature: 'the silver chain across her shoulder guard',
    lock: 'a long narrow face, crimson eyes and long wine-red hair',
    style: 'fantasy'
  },
  // ── 에반게리온 · 아카메가 벌한다 ───────────────────────────────────────────
  'katsuragi-misato': {
    en: 'Katsuragi Misato',
    identity: 'an adult woman with a long oval face, long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat',
    figure: 'A mature slim frame with a narrow waist',
    palette: ['purple', 'deep red', 'khaki'],
    fabric: 'cotton',
    signature: 'the silver cross pendant at her throat',
    lock: 'a long oval face, brown eyes and long purple hair',
    style: 'modern'
  },
  esdeath: {
    en: 'Esdeath',
    identity: 'a tall imperious woman with a long narrow face, long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders',
    figure: 'A tall strong frame with long limbs',
    palette: ['ice blue', 'bone white', 'navy'],
    fabric: 'wool',
    signature: 'the silver epaulettes at her shoulders',
    lock: 'a long narrow face, ice-blue eyes and long pale blue hair',
    style: 'military'
  },
  // ── FF7 · 니어 · 코노스바 · 공각기동대 · 카우보이 비밥 ─────────────────────
  'tifa-lockhart': {
    en: 'Tifa Lockhart',
    identity: 'a strong woman with a soft oval face, long straight black hair with a parted fringe, crimson eyes with warm lids, and a white ribbon tied in her hair',
    figure: 'An athletic hourglass frame with a narrow waist',
    palette: ['black', 'bone white', 'crimson'],
    fabric: 'cotton',
    signature: 'the white ribbon tied in her hair',
    lock: 'a soft oval face, crimson eyes and a white ribbon in long black hair',
    style: 'modern'
  },
  aerith: {
    en: 'Aerith Gainsborough',
    identity: 'a warm woman with a round face, long chestnut-brown hair in a braid down her back with a fringe over her brow, emerald eyes, and a pink ribbon at the crown of her braid',
    figure: 'A slim frame with soft shoulders',
    palette: ['pink', 'chestnut', 'deep green'],
    fabric: 'cotton',
    signature: 'the pink ribbon at the crown of her braid',
    lock: 'a round face, emerald eyes and a chestnut braid with a pink ribbon',
    style: 'modern'
  },
  '2b': {
    en: '2B',
    identity: 'a pale android woman with a smooth oval face, short silver hair cut at the jaw with a short fringe, a black blindfold covering her eyes, and white feather trim at her collar',
    figure: 'A tall lean frame with long limbs',
    palette: ['black', 'bone white', 'silver'],
    fabric: 'leather',
    signature: 'the black blindfold across her eyes',
    lock: 'a smooth oval face, a black blindfold and a short silver cut',
    style: 'gothic'
  },
  wiz: {
    en: 'Wiz',
    identity: 'a gentle woman with an oval face, long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar',
    figure: 'A soft tall frame with a narrow waist',
    palette: ['chestnut', 'bone white', 'blue'],
    fabric: 'wool',
    signature: 'the silver brooch at her collar',
    lock: 'an oval face, dark brown eyes and long brown waves over one eye',
    style: 'fantasy'
  },
  'kusanagi-motoko': {
    en: 'Kusanagi Motoko',
    identity: 'a cool woman with a narrow face and flat cheekbones, short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck',
    figure: 'A lean athletic frame with square shoulders',
    palette: ['indigo', 'black', 'violet'],
    fabric: 'leather',
    signature: 'the cable port at the back of her neck',
    lock: 'a narrow face, crimson-violet eyes and a blunt indigo bob',
    style: 'tech'
  },
  'faye-valentine': {
    en: 'Faye Valentine',
    identity: 'a sly woman with a heart-shaped face, short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow',
    figure: 'A tall hourglass frame with a narrow waist',
    palette: ['violet', 'yellow', 'crimson'],
    fabric: 'silk',
    signature: 'the yellow headband across her brow',
    lock: 'a heart-shaped face, green eyes and a yellow headband',
    style: 'modern'
  },
  // ── 명일방주 · 장송의 프리렌 ───────────────────────────────────────────────
  surtr: {
    en: 'Surtr',
    identity: 'a calm woman with a still oval face, long crimson hair with a straight fringe, violet eyes that stay level, small dark curved horns above her hair, and embers drifting from one fingertip',
    figure: 'A tall slim frame with narrow hips',
    palette: ['crimson', 'violet', 'black'],
    fabric: 'wool',
    signature: 'the small dark horns above her hair',
    lock: 'a still oval face, violet eyes and small dark horns',
    style: 'tech'
  },
  texas: {
    en: 'Texas',
    identity: 'a quiet woman with a narrow face, long straight black hair with a soft fringe, golden-amber eyes with a flat lid, wolf ears on top of her head, and a wolf tail behind her',
    figure: 'A slim upright frame with narrow shoulders',
    palette: ['black', 'grey', 'amber'],
    fabric: 'wool',
    signature: 'the wolf ears on top of her head',
    lock: 'a narrow face, golden-amber eyes and grey wolf ears',
    style: 'tech'
  },
  ubel: {
    en: 'Übel',
    identity: 'a confident woman with a soft oval face, dark green hair gathered into a low side ponytail over her left shoulder with long side-swept bangs, green eyes that sit half lidded, and a faint green shimmer along one hand',
    figure: 'A slim frame with a soft waist',
    palette: ['deep green', 'bone white', 'charcoal'],
    fabric: 'wool',
    signature: 'the green ribbon that ties her ponytail',
    lock: 'a soft oval face, half-lidded green eyes and one low dark green side ponytail',
    style: 'fantasy'
  },
  // ── 니케 ──────────────────────────────────────────────────────────────────
  rapi: {
    en: 'Rapi',
    identity: 'a steady woman with a narrow serious face, short dark red hair cut at the jaw with a short fringe, grey eyes with a level lid, and a black tactical harness across her chest',
    figure: 'A lean athletic frame with square shoulders',
    palette: ['dark red', 'black', 'grey'],
    fabric: 'leather',
    signature: 'the black tactical harness across her chest',
    lock: 'a narrow serious face, grey eyes and a short dark red cut',
    style: 'tech'
  },
  modernia: {
    en: 'Modernia',
    identity: 'a gentle woman with a soft oval face, long white hair with a straight fringe, red eyes with a distant lid, a faint red glow at her collar, and white plates along her shoulders',
    figure: 'A slim frame with soft shoulders',
    palette: ['bone white', 'black', 'crimson'],
    fabric: 'silk',
    signature: 'the faint red glow at her collar',
    lock: 'a soft oval face, red eyes and long white hair',
    style: 'tech'
  },

  // ── 미성년·학생 명단 (성인 컷 0, 일상 패션만) ──────────────────────────────
  'shinobu-kocho': {
    en: 'Shinobu Kocho',
    identity: 'a small composed young woman with a round face and pointed chin, black hair fading to purple at the tips gathered at her nape, violet eyes that curve up at the corners, and a butterfly hair ornament at the back of her head',
    figure: 'A small light frame with narrow shoulders',
    palette: ['violet', 'black', 'butterfly purple'],
    fabric: 'silk',
    signature: 'the butterfly hair ornament at the back of her head',
    lock: 'a round face, violet eyes and black hair fading to purple',
    style: 'fantasy'
  },
  'kochou-shinobu': {
    en: 'Kochou Shinobu',
    identity: 'a small composed young woman with a round face, black hair fading to purple at the tips with a soft fringe, violet eyes with a polite curve, and a butterfly hair ornament at the back of her head',
    figure: 'A small light frame with narrow shoulders',
    palette: ['violet', 'black', 'butterfly purple'],
    fabric: 'silk',
    signature: 'the butterfly hair ornament at the back of her head',
    lock: 'a round face, violet eyes and black hair fading to purple',
    style: 'fantasy'
  },
  'kanroji-mitsuri': {
    en: 'Kanroji Mitsuri',
    identity: 'a cheerful young woman with a soft round face, braided pink hair tipped green hanging over both shoulders, bright green eyes with an open curve, and a small mole under one eye',
    figure: 'A light frame with soft shoulders',
    palette: ['pink', 'catmint green', 'black'],
    fabric: 'cotton',
    signature: 'the green-tipped pink braid over her shoulder',
    lock: 'a soft round face, bright green eyes and a pink braid tipped green',
    style: 'fantasy'
  },
  yunyun: {
    en: 'Yunyun',
    identity: 'a young woman with a round face, brown hair in soft twintails tied with pink ribbons, red eyes with a proud tilt, and a pink ribbon above each ear',
    figure: 'A light compact frame',
    palette: ['pink', 'chestnut brown', 'black'],
    fabric: 'wool',
    signature: 'the pink ribbons above her ears',
    lock: 'a round face, red eyes and brown twintails with pink ribbons',
    style: 'fantasy'
  },
  aqua: {
    en: 'Aqua',
    identity: 'a young woman with a round face, long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright open look, and a white loop hair ornament on top of her head',
    figure: 'A light slim frame with narrow shoulders',
    palette: ['blue', 'bone white', 'gold'],
    fabric: 'cotton',
    signature: 'the white loop hair ornament at her crown',
    lock: 'a round face, blue eyes and long blue hair in a half updo',
    style: 'fantasy'
  },
  darkness: {
    en: 'Darkness',
    identity: 'a tall young woman with an oval face, long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown',
    figure: 'A tall straight frame with broad shoulders',
    palette: ['golden blonde', 'black', 'blue'],
    fabric: 'linen',
    signature: 'the black hair ribbon at her crown',
    lock: 'an oval face, blue eyes and a high blonde ponytail',
    style: 'fantasy'
  },
  'ayanami-rei': {
    en: 'Rei Ayanami',
    identity: 'a quiet young woman with a narrow oval face, short pale blue hair cut at the jaw, red eyes with a flat calm lid, and pale skin with almost no colour in her cheeks',
    figure: 'A small light frame with narrow shoulders',
    palette: ['pale blue', 'white', 'black'],
    fabric: 'cotton',
    signature: 'the white interface headset clips at her temples',
    lock: 'a narrow oval face, red eyes and a short pale blue cut',
    style: 'casual'
  },
  'souryuu-asuka-langley': {
    en: 'Asuka Langley Soryu',
    identity: 'a proud young woman with a pointed face and a pointed chin, long orange-red hair with a side part, blue eyes with a sharp proud tilt, and red interface headset clips at her temples',
    figure: 'A compact light frame with straight shoulders',
    palette: ['orange red', 'red', 'white'],
    fabric: 'cotton',
    signature: 'the red interface headset clips at her temples',
    lock: 'a pointed chin, sharp blue eyes and long orange-red hair',
    style: 'casual'
  },
  'violet-evergarden': {
    en: 'Violet Evergarden',
    identity: 'a quiet young woman with an oval face, braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and a red ribbon tied at the end of her braid',
    figure: 'A small slim frame with a long neck',
    palette: ['blonde', 'white', 'red'],
    fabric: 'wool',
    signature: 'the red ribbon tied at the end of her braid',
    lock: 'an oval face, blue eyes and a blonde braid wound at the back',
    style: 'vintage'
  },
  'kurokawa-akane': {
    en: 'Kurokawa Akane',
    identity: 'a poised young woman with a slim oval face, shoulder-length navy blue hair with a soft fringe, blue eyes with star-shaped pupils and a calm lid',
    figure: 'A slim light frame with narrow shoulders',
    palette: ['navy', 'white', 'amber'],
    fabric: 'cotton',
    signature: 'the star-shaped gleam in her pupils',
    lock: 'a slim oval face and blue eyes with star-shaped pupils',
    style: 'casual'
  },
  'hoshino-ai': {
    en: 'Hoshino Ai',
    identity: 'a radiant young woman with a round face, long dark purple hair with a fringe framing her face, magenta-violet eyes with star-shaped pupils, and a thin white hairband',
    figure: 'A light slim frame with narrow shoulders',
    palette: ['violet', 'white', 'rose'],
    fabric: 'cotton',
    signature: 'the star-shaped gleam in her pupils',
    lock: 'a round face and magenta-violet eyes with star-shaped pupils',
    style: 'casual'
  },
  'mikasa-ackerman': {
    en: 'Mikasa Ackerman',
    identity: 'a composed young woman with a narrow oval face, short black hair cut at the jaw with a soft fringe, dark grey eyes with a still lid, and a red scarf wound at her neck',
    figure: 'A compact athletic frame with straight shoulders',
    palette: ['charcoal', 'red', 'white'],
    fabric: 'wool',
    signature: 'the red scarf wound at her neck',
    lock: 'a narrow oval face, dark grey eyes and a short black cut with a red scarf',
    style: 'casual'
  },
  hoshino: {
    en: 'Hoshino',
    // v92(2026-12-10 성민 님 지시): `a small girl`를 지우고 6.5등신 비율을 못 박는다.
    // 내려다보는 하이앵글에서 머리가 커 보이던 컷은 카메라를 눈높이·턱높이로 내렸다.
    identity: 'a petite teenage girl with balanced 6.5-head anime proportions and a round face, long wavy pink hair with a straight fringe, one orange eye and one blue eye, and a pink halo floating above her head',
    figure: 'A petite light frame with balanced six-and-a-half-head proportions',
    palette: ['pink', 'white', 'navy'],
    fabric: 'cotton',
    signature: 'the pink halo above her head',
    lock: 'a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions',
    style: 'casual'
  },
  aris: {
    en: 'Aris',
    identity: 'a bright girl with a round face, long straight navy-blue hair with a blunt fringe, wide blue eyes with a curious shine, and a white headband over her crown',
    figure: 'A light slim frame with narrow shoulders',
    palette: ['white', 'navy', 'sky blue'],
    fabric: 'cotton',
    signature: 'the white headband over her crown',
    lock: 'a round face, wide blue eyes and a white headband',
    style: 'casual'
  },
  'asuma-toki': {
    en: 'Asuma Toki',
    identity: 'a quiet girl with a narrow oval face, pale ash-blonde hair in a long straight cut with a blunt fringe, icy blue eyes with a flat lid, and a cyan geometric halo above her head',
    figure: 'A small slim frame with narrow shoulders',
    palette: ['ash blonde', 'navy', 'cyan'],
    fabric: 'cotton',
    signature: 'the cyan geometric halo above her head',
    lock: 'a narrow oval face, icy blue eyes and a cyan geometric halo',
    style: 'casual'
  },
  'misono-mika': {
    en: 'Misono Mika',
    identity: 'a bright girl with a round face, long pastel pink hair in loose waves with a fringe, golden eyes with a wide open look, a pastel halo above her head, and small white wings at her back',
    figure: 'A small light frame',
    palette: ['pastel pink', 'white', 'gold'],
    fabric: 'cotton',
    signature: 'the pastel halo above her head and the small wings at her back',
    lock: 'a round face, golden eyes, a pastel halo and small white wings',
    style: 'casual'
  },
  'hayase-yuuka': {
    en: 'Hayase Yuuka',
    identity: 'a studious girl with a slim oval face, dark indigo hair in low twintails with a blunt fringe, blue-violet eyes behind a serious look, and a blue geometric halo above her head',
    figure: 'A small slim frame with narrow shoulders',
    palette: ['indigo', 'white', 'blue'],
    fabric: 'cotton',
    signature: 'the blue geometric halo above her head',
    lock: 'a slim oval face, blue-violet eyes and dark indigo twintails',
    style: 'casual'
  },
  shiroko: {
    en: 'Shiroko',
    identity: 'a quiet girl with a narrow oval face, long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head',
    figure: 'A small light frame',
    palette: ['silver white', 'blue', 'navy'],
    fabric: 'cotton',
    signature: 'the soft wolf-ear tufts on top of her head',
    lock: 'a narrow oval face, bright blue eyes and silver-white hair with wolf ears',
    style: 'casual'
  },
  'tsukatsuki-rio': {
    en: 'Tsukatsuki Rio',
    identity: 'a calm girl with an oval face, long straight black hair falling past her shoulders with a soft fringe, red eyes with a still lid, and a red geometric halo above her head',
    figure: 'A slim light frame with narrow shoulders',
    palette: ['black white', 'red', 'navy'],
    fabric: 'cotton',
    signature: 'the red geometric halo above her head',
    lock: 'an oval face, red eyes and long straight black hair',
    style: 'casual'
  },
  asuna: {
    en: 'Asuna',
    identity: 'a cheerful young woman with a round face, long sandy blonde hair with a soft fringe, bright blue eyes with an open curve, and a short summer scarf looped at her neck',
    figure: 'A light slim frame with narrow shoulders',
    palette: ['sandy blonde', 'white', 'sky blue'],
    fabric: 'linen',
    signature: 'the short summer scarf looped at her neck',
    lock: 'a round face, bright blue eyes and long sandy blonde hair',
    style: 'casual'
  },
  'gotoh-hitori': {
    en: 'Gotoh Hitori',
    identity: 'a shy girl with a round face that hides behind her hair, long pastel pink hair with a heavy fringe, aqua eyes that slide away from the lens, and a blue-and-yellow cube hair ornament at one side of her head',
    figure: 'A small light frame with rounded shoulders',
    palette: ['pastel pink', 'white', 'navy'],
    fabric: 'cotton',
    signature: 'the blue-and-yellow cube hair ornament',
    lock: 'a round face, aqua eyes and pastel pink hair with a heavy fringe',
    style: 'casual'
  },
  'nishikigi-chisato': {
    en: 'Nishikigi Chisato',
    identity: 'a bright girl with a round face, short blonde hair cut at the jaw, vivid red eyes with an open smile, and a red ribbon hairclip above one ear',
    figure: 'A small light frame with quick shoulders',
    palette: ['blonde', 'red', 'white'],
    fabric: 'cotton',
    signature: 'the red ribbon hairclip above one ear',
    lock: 'a round face, vivid red eyes and short blonde hair with a red clip',
    style: 'casual'
  },
  maomao: {
    en: 'Maomao',
    identity: 'a sharp young woman with a narrow oval face, dark green hair in half-up twin buns with a straight fringe, jade blue eyes that stay narrow, and a scatter of light freckles across her nose',
    figure: 'A small slim frame',
    palette: ['dark green', 'jade', 'bone white'],
    fabric: 'linen',
    signature: 'the light freckles across her nose',
    lock: 'a narrow oval face, jade blue eyes and half-up twin buns',
    style: 'fantasy'
  },
  'zen-in-maki': {
    en: "Zen'in Maki",
    identity: 'a fierce young woman with a long narrow face, dark green hair tied back in a ponytail, sharp eyes behind thin glasses, and a small scar at one brow',
    figure: 'A compact athletic frame with straight shoulders',
    palette: ['dark green', 'black', 'bone white'],
    fabric: 'cotton',
    signature: 'the thin glasses on her nose',
    lock: 'a long narrow face, sharp eyes behind thin glasses and a dark green ponytail',
    style: 'casual'
  },
  'kugisaki-nobara': {
    en: 'Kugisaki Nobara',
    identity: 'a confident young woman with a round face and pointed chin, short ginger-brown hair cut at the jaw with a side sweep, amber eyes with a bold tilt, and a small nail charm at one wrist',
    figure: 'A small light frame with confident shoulders',
    palette: ['ginger brown', 'black', 'amber'],
    fabric: 'cotton',
    signature: 'the small nail charm at her wrist',
    lock: 'a round face, amber eyes and short ginger-brown hair',
    style: 'casual'
  },
  'niijima-makoto': {
    en: 'Niijima Makoto',
    identity: 'a serious young woman with an oval face, short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear',
    figure: 'A slim upright frame with narrow shoulders',
    palette: ['dark brown', 'black', 'crimson'],
    fabric: 'cotton',
    signature: 'the braided headband across her crown',
    lock: 'an oval face, crimson eyes and short dark brown hair with a braided headband',
    style: 'casual'
  },
  fern: {
    en: 'Fern',
    identity: 'a quiet young woman with a round face, long purple hair falling straight past her waist with a straight fringe, purple eyes that stay level, and a short cape at her shoulders',
    figure: 'A small slim frame with narrow shoulders',
    palette: ['purple', 'bone white', 'black'],
    fabric: 'wool',
    signature: 'the short cape at her shoulders',
    lock: 'a round face, purple eyes and long purple hair with a straight fringe',
    style: 'fantasy'
  },
  frieren: {
    en: 'Frieren',
    identity: 'an elf with a narrow oval face, long white hair in twin tails with a straight fringe, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders',
    figure: 'A small light frame',
    palette: ['white', 'gold', 'deep green'],
    fabric: 'wool',
    signature: 'the white capelet over her shoulders',
    lock: 'a narrow oval face, green eyes, pointed ears and white twin tails',
    style: 'fantasy'
  },
  'artoria-pendragon': {
    en: 'Artoria Pendragon',
    identity: 'a small young woman with a round face, blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar',
    figure: 'A small compact frame with straight shoulders',
    palette: ['blonde', 'navy', 'white'],
    fabric: 'wool',
    signature: 'the short strand standing at her crown',
    lock: 'a round face, emerald green eyes and a blonde braided bun',
    style: 'fantasy'
  },
  'kitagawa-marin': {
    en: 'Kitagawa Marin',
    identity: 'a cheerful girl with a round face, long blonde hair with pink gradient tips and a soft fringe, pink-red eyes with a bright curve, and a thin black choker at her throat',
    figure: 'A light slim frame with narrow shoulders',
    palette: ['blonde', 'pink', 'black'],
    fabric: 'cotton',
    signature: 'the thin black choker at her throat',
    lock: 'a round face, pink-red eyes and blonde hair tipped pink',
    style: 'casual'
  },
  'hu-tao': {
    en: 'Hu Tao',
    identity: 'a playful young woman with a round face, long dark brown hair in twintails with a blunt fringe, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it',
    figure: 'A small light frame',
    palette: ['dark brown', 'crimson', 'black'],
    fabric: 'cotton',
    signature: 'the dark hat with plum blossoms on her head',
    lock: 'a round face, red eyes with flower-shaped pupils and brown twintails',
    style: 'fantasy'
  },
  power: {
    en: 'Power',
    identity: 'a wild young woman with a round face, strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth',
    figure: 'A light lanky frame',
    palette: ['strawberry blonde', 'red', 'black'],
    fabric: 'cotton',
    signature: 'the small red horns above her brow',
    lock: 'a round face, yellow cross-shaped eyes and small red horns',
    style: 'casual'
  },
  reze: {
    en: 'Reze',
    identity: 'a sly young woman with a round face, chin-length dark purple hair with a soft fringe curving at her jaw, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat',
    figure: 'A light slim frame with narrow shoulders',
    palette: ['dark purple', 'butter yellow', 'black'],
    fabric: 'cotton',
    signature: 'the thin black choker with a small pull-pin ring',
    lock: 'a round face, pale green eyes and chin-length dark purple hair',
    style: 'casual'
  },
  'ellen-joe': {
    en: 'Ellen Joe',
    identity: 'a cool girl with a narrow face, short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her',
    figure: 'A small slim frame',
    palette: ['black', 'red', 'white'],
    fabric: 'cotton',
    signature: 'the grey shark tail behind her',
    lock: 'a narrow face, red eyes and short black hair with red inner streaks',
    style: 'casual'
  },
  'zero-two': {
    en: 'Zero Two',
    identity: 'a confident young woman with a round face, long pink hair with a straight fringe, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown',
    figure: 'A light slim frame with straight shoulders',
    palette: ['pink', 'white', 'red'],
    fabric: 'cotton',
    signature: 'the small red horns above her brow',
    lock: 'a round face, teal-green eyes, small red horns and a white headband',
    style: 'casual'
  },
  // ── v96 신규 성인 여캐 6명 (2026-12-11) ────────────────────────────────────
  // 원작 설정을 그대로 옮긴 정본 묘사다. 카드마다 같은 문장으로 고정한다.
  yelan: {
    en: 'Yelan',
    identity: 'a tall composed woman with a narrow oval face, dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders',
    figure: 'A tall slim frame with a narrow waist',
    palette: ['dark blue', 'silver', 'emerald'],
    fabric: 'silk',
    signature: 'the white fur collar draped over her shoulders',
    lock: 'a narrow oval face, slit emerald eyes and a short asymmetric blue bob',
    style: 'fantasy'
  },
  xianyun: {
    en: 'Xianyun',
    identity: 'a tall elegant woman with a narrow face and a composed jaw, black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes behind thin gold-rimmed glasses, and a pale blue sash at her waist',
    figure: 'A tall slender frame with level shoulders',
    palette: ['pale blue', 'black', 'ivory'],
    fabric: 'silk',
    signature: 'the white crane feather pinned in her high bun',
    lock: 'a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun',
    style: 'fantasy'
  },
  'ruan-mei': {
    en: 'Ruan Mei',
    identity: 'a serene woman with a soft oval face, long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders',
    figure: 'A slim frame with a gentle slope to the shoulders',
    palette: ['chestnut brown', 'mint green', 'ivory'],
    fabric: 'silk',
    signature: 'the plum blossom ornament in her half-pinned hair',
    lock: 'a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin',
    style: 'modern'
  },
  jingliu: {
    en: 'Jingliu',
    identity: 'a cold woman with a narrow sharp face, long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp',
    figure: 'A tall lean frame with square shoulders',
    palette: ['white', 'ice blue', 'crimson'],
    fabric: 'silk',
    signature: 'the silver moon clasp on her dark blue sash',
    lock: 'a narrow sharp face, crimson eyes and long white hair',
    style: 'fantasy'
  },
  'tsukishiro-yanagi': {
    en: 'Tsukishiro Yanagi',
    identity: 'a composed woman with an oval face, long pink hair falling straight past her shoulders, pink eyes behind black-framed glasses, and a black ribbon tied at her collar',
    figure: 'A tall full-breasted frame with a narrow waist',
    palette: ['black', 'white', 'pink'],
    fabric: 'wool',
    signature: 'the black-framed glasses on her nose',
    lock: 'an oval face, pink eyes behind black-framed glasses and long pink hair',
    style: 'tech'
  },
  zani: {
    en: 'Zani',
    identity: 'a tall woman with pale skin and an oval face, white hair with a heavy fringe, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and a black leather harness across her chest',
    figure: 'A tall strong frame with long limbs',
    palette: ['white', 'black', 'crimson'],
    fabric: 'leather',
    signature: 'the black leather harness across her chest',
    lock: 'an oval pale face, slitted dark red eyes and black ram-like horns',
    style: 'tech'
  },
  // 소드 아트 온라인의 아스나 — 블루 아카이브 아스나(`asuna`)와 얼굴·복장을 따로 고정한다(v93 분리).
  'asuna-sao': {
    en: 'Asuna',
    identity: 'a graceful young woman with a soft oval face, long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist',
    figure: 'A slim frame with a narrow waist',
    palette: ['chestnut brown', 'white', 'crimson'],
    fabric: 'wool',
    signature: 'the belted white and crimson knight coat',
    lock: 'a soft oval face, hazel eyes and long chestnut hair with one thin braid',
    style: 'fantasy'
  }
};

/** 미성년·학생 명단 — 성인 컷 0 · 일상 패션만 · 체형은 성적 묘사 없이 적는다. */
export const MINOR_KEYS = new Set([
  'shinobu-kocho', 'kochou-shinobu', 'kanroji-mitsuri', 'yunyun', 'aqua', 'darkness',
  'ayanami-rei', 'souryuu-asuka-langley', 'violet-evergarden', 'kurokawa-akane', 'hoshino-ai',
  'mikasa-ackerman', 'hoshino', 'asuma-toki', 'misono-mika', 'hayase-yuuka', 'shiroko', 'aris',
  'tsukatsuki-rio', 'asuna', 'gotoh-hitori', 'nishikigi-chisato', 'maomao', 'zen-in-maki',
  'kugisaki-nobara', 'niijima-makoto', 'fern', 'frieren', 'artoria-pendragon', 'kitagawa-marin',
  'hu-tao', 'power', 'reze', 'ellen-joe', 'zero-two'
]);

const cap = text => text.charAt(0).toUpperCase() + text.slice(1);

/** `An anime illustration of <en>, <정본 묘사>.` — 카드 2블록(DNA) 첫 문장. */
export function dnaSentence(entry) {
  return `An anime illustration of ${entry.en}, ${entry.identity}.`;
}

/**
 * 아이덴티티 가드 블록 — 카드마다 같은 문장으로 붙는다.
 *   ① 체형 ② 시그니처 소품 ③ 시그니처 3색 ④ 1.2:: 핵심 식별 3요소:: 가드
 * 넷 다 긍정 묘사다. 부정어(`no …`)는 쓰지 않는다(Krea2는 네거티브를 그린다).
 */
export function guardSentence(entry) {
  return `${cap(entry.figure)}. ${cap(entry.signature)} is her own signature piece on every card. ` +
    `Her palette stays ${entry.palette[0]}, ${entry.palette[1]} and ${entry.palette[2]}. ` +
    `1.2::${entry.lock} stay exactly the same::`;
}

/**
 * 일반 컷 의상 후보 — 세계관 사전 × 색 × 재질.
 *
 * 순서 규칙: 카드마다 컷·형태처럼 **앞쪽에서 갈리는 조각**을 먼저 바꾸고, 색·재질 같은
 * 공통 꼬리는 나중에 바꾼다. 그래야 같은 캐릭터의 두 카드가 8단어 이상 겹치지 않는다.
 * @param colours 그 카드가 쓸 색 배열(시그니처 3색 중 배분).
 */
export function wardrobeCandidates(entry, kind, colours) {
  const kit = WARDROBE[entry.style] ?? WARDROBE.modern;
  const tones = colours?.length ? colours : entry.palette;
  const out = [];
  const push = text => { if (!out.includes(text)) out.push(text); };
  if (kind === 'tops') {
    for (const piece of kit.tops) for (const cut of piece.cuts) for (const tone of tones) {
      const article = /^[aeiou]/i.test(cut) ? 'an' : 'a';
      push(`${article} ${cut} ${piece.form} in ${tone} ${entry.fabric}`);
    }
  } else if (kind === 'bottoms') {
    for (const piece of kit.bottoms) for (const cut of piece.cuts) for (const tone of tones) {
      push(`${piece.plural ? '' : 'a '}${cut} ${piece.form} in ${tone}`);
    }
  } else if (kind === 'shoes') {
    for (const form of kit.shoes) for (const tone of tones) push(`${form} in ${tone}`);
  } else if (kind === 'extras') {
    for (const item of kit.extras) for (const tone of tones) push(item.split('{colour}').join(tone));
  }
  return out;
}

