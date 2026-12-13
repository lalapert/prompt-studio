// 카라 애니메 캐릭터 정본 아이덴티티 표 (v100, 2026-12-11 시노부 두 벌 통합 → 87명).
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
    work: 'Genshin Impact',
    identity: 'a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear',
    figure: 'A tall slender frame with a narrow waist',
    palette: ['violet', 'deep indigo', 'pale gold'],
    fabric: 'silk',
    signature: 'the violet fan-shaped hairpin above one ear',
    lock: 'straight-cut bangs, amethyst eyes with crisp upper lids and a single long violet braid',
    style: 'fantasy'
  },
  arlecchino: {
    en: 'Arlecchino',
    work: 'Genshin Impact',
    identity: 'a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand',
    figure: 'A lean frame with level shoulders',
    palette: ['black', 'bone white', 'crimson'],
    fabric: 'wool',
    signature: 'the single crimson glove on her right hand',
    lock: 'blunt-cut bangs, red cross-shaped pupils and a low white ponytail streaked black',
    style: 'fantasy'
  },
  furina: {
    en: 'Furina',
    work: 'Genshin Impact',
    identity: 'a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head',
    figure: 'A light compact frame with a straight back',
    palette: ['pale blue', 'bone white', 'silver'],
    fabric: 'silk',
    signature: 'the small top hat tilted on her head',
    lock: 'a sharp chin, one deep blue and one paler blue eye, and a short blue-white outward flip',
    style: 'fantasy'
  },
  ganyu: {
    en: 'Ganyu',
    work: 'Genshin Impact',
    identity: 'a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair',
    figure: 'A slim frame with a gentle slope to the shoulders',
    palette: ['pale blue', 'violet', 'gold'],
    fabric: 'silk',
    signature: 'the gold tassel at her belt',
    lock: 'straight bangs, violet-gold eyes and curved red-black horns',
    style: 'fantasy'
  },
  navia: {
    en: 'Navia',
    work: 'Genshin Impact',
    identity: 'a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head',
    figure: 'A full hourglass frame with a small waist',
    palette: ['ivory', 'gold', 'charcoal'],
    fabric: 'silk',
    signature: 'the wide feathered hat on her head',
    lock: 'a heart-shaped face, bright blue eyes and a wide feathered hat',
    style: 'fantasy'
  },
  'yae-miko': {
    en: 'Yae Miko',
    work: 'Genshin Impact',
    identity: 'a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair',
    figure: 'A tall graceful frame with a narrow waist',
    palette: ['pink', 'violet', 'gold'],
    fabric: 'silk',
    signature: 'the gold fox charms in her hair',
    lock: 'a blunt fringe, tall fox ears, violet eyes with a languid lid and long pink hair',
    style: 'fantasy'
  },
  mualani: {
    en: 'Mualani',
    work: 'Genshin Impact',
    identity: 'a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear',
    figure: 'A compact athletic frame with strong shoulders',
    palette: ['ivory', 'teal', 'coral'],
    fabric: 'linen',
    signature: 'the flower hair ornament above one ear',
    lock: 'a round open face, teal eyes and short white-blue hair with a flower ornament',
    style: 'fantasy'
  },
  dehya: {
    en: 'Dehya',
    work: 'Genshin Impact',
    identity: 'a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear',
    figure: 'A tall athletic frame with square shoulders',
    palette: ['gold', 'deep red', 'charcoal'],
    fabric: 'linen',
    signature: 'the gold bands around both wrists',
    lock: 'dark sun-warmed skin, golden eyes and the gold bands at her wrists',
    style: 'fantasy'
  },
  clorinde: {
    en: 'Clorinde',
    work: 'Genshin Impact',
    identity: 'a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar',
    figure: 'A lean upright frame with narrow hips',
    palette: ['navy', 'silver', 'bone white'],
    fabric: 'wool',
    signature: 'the silver chain across her collar',
    lock: 'a narrow level jaw, violet eyes and a short deep navy cut with a straight fringe',
    style: 'fantasy'
  },
  // ── 붕괴: 스타레일 ─────────────────────────────────────────────────────────
  kafka: {
    en: 'Kafka',
    work: 'Honkai: Star Rail',
    identity: 'a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head',
    figure: 'A tall hourglass frame with a narrow waist',
    palette: ['burgundy', 'violet', 'black'],
    fabric: 'silk',
    signature: 'the sunglasses pushed up on her head',
    lock: 'a long oval face, magenta eyes and burgundy-purple hair with sunglasses pushed up',
    style: 'tech'
  },
  acheron: {
    en: 'Acheron',
    work: 'Honkai: Star Rail',
    identity: 'a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar',
    figure: 'A tall lean frame with straight shoulders',
    palette: ['violet', 'black', 'silver'],
    fabric: 'wool',
    signature: 'the red cords braided through her hair',
    lock: 'a still oval face, half-open violet eyes and long dark purple hair with red cords',
    style: 'tech'
  },
  'black-swan': {
    en: 'Black Swan',
    work: 'Honkai: Star Rail',
    identity: 'a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple',
    figure: 'A tall soft-frame with a narrow waist',
    palette: ['violet', 'black', 'gold'],
    fabric: 'silk',
    signature: 'the gold-threaded veil pinned at her crown',
    lock: 'an oval face, heavy-lidded violet eyes and a gold-threaded veil',
    style: 'tech'
  },
  firefly: {
    en: 'Firefly',
    work: 'Honkai: Star Rail',
    identity: 'a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar',
    figure: 'A small light frame with soft shoulders',
    palette: ['silver', 'teal', 'black'],
    fabric: 'silk',
    signature: 'the black hairband over her crown',
    lock: 'a round soft face, pink-teal gradient eyes and a black hairband',
    style: 'tech'
  },
  robin: {
    en: 'Robin',
    work: 'Honkai: Star Rail',
    identity: 'a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head',
    figure: 'A tall slim frame with a long neck',
    palette: ['lavender', 'bone white', 'gold'],
    fabric: 'silk',
    signature: 'the small feathered ear wings at her temples',
    lock: 'an oval face, grey-violet eyes, feathered ear wings and a halo above her head',
    style: 'tech'
  },
  sparkle: {
    en: 'Sparkle',
    work: 'Honkai: Star Rail',
    identity: 'a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head',
    figure: 'A small light frame with quick shoulders',
    palette: ['crimson', 'black', 'gold'],
    fabric: 'silk',
    signature: 'the white fox mask pushed up on her head',
    lock: 'a round face with a sharp chin, red eyes and dark brown twintails',
    style: 'tech'
  },
  himeko: {
    en: 'Himeko',
    work: 'Honkai: Star Rail',
    identity: 'an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain',
    figure: 'A mature hourglass frame with a narrow waist',
    palette: ['scarlet', 'black', 'gold'],
    fabric: 'silk',
    signature: 'the thin gold chain from her glasses',
    lock: 'a long oval face, amber-gold eyes and thick scarlet waves',
    style: 'tech'
  },
  jade: {
    en: 'Jade',
    work: 'Honkai: Star Rail',
    identity: 'a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger',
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
    work: 'Zenless Zone Zero',
    identity: 'a composed woman with a narrow oval face, a straight fringe over long black hair falling straight down her back, crimson eyes with calm lids, tall fox ears above her head, and a white fur collar at her throat',
    figure: 'A tall poised frame with a narrow waist',
    palette: ['black', 'bone white', 'ice blue'],
    fabric: 'wool',
    signature: 'the white fur collar at her throat',
    lock: 'a narrow oval face, crimson eyes, tall fox ears and long black hair',
    style: 'tech'
  },
  'jane-doe': {
    en: 'Jane Doe',
    work: 'Zenless Zone Zero',
    identity: 'a playful woman with a heart-shaped face and a pointed chin, a soft fringe over chin-length ash-pink hair ending at her jaw, sharp gold eyes with a sly lid, small dark mouse ears on top of her head, and a slim grey rat tail',
    figure: 'A slim frame with a soft waist',
    palette: ['ash pink', 'black', 'gold'],
    fabric: 'leather',
    signature: 'the black fingerless gloves on both hands',
    lock: 'a pointed chin, sharp gold eyes and chin-length ash-pink hair',
    style: 'tech'
  },
  'burnice-white': {
    en: 'Burnice White',
    work: 'Zenless Zone Zero',
    identity: 'an energetic woman with a round face, a straight fringe over blonde hair in twintails flying out at the sides, red eyes with wide upper lids and a mischievous look, a black choker at her throat, and pale ash smudges on one cheek',
    figure: 'A compact frame with quick shoulders',
    palette: ['orange', 'black', 'crimson'],
    fabric: 'leather',
    signature: 'the black choker at her throat',
    lock: 'a round face, red eyes and blonde twintails',
    style: 'tech'
  },
  'evelyn-chevalier': {
    en: 'Evelyn Chevalier',
    work: 'Zenless Zone Zero',
    identity: 'a lethal woman with a narrow face, a blunt fringe over short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat',
    figure: 'A lean tall frame with square shoulders',
    palette: ['silver', 'black', 'crimson'],
    fabric: 'wool',
    signature: 'the red ribbon at her throat',
    lock: 'a narrow face, red eyes and a short silver cut with a blunt fringe',
    style: 'tech'
  },
  'astra-yao': {
    en: 'Astra Yao',
    work: 'Zenless Zone Zero',
    identity: 'a glamorous woman with a soft oval face, a side-parted fringe over long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair',
    figure: 'A tall hourglass frame with a narrow waist',
    palette: ['violet', 'black', 'silver'],
    fabric: 'silk',
    signature: 'the feathered ornaments in her hair',
    lock: 'a soft oval face, violet eyes and feathered ornaments in long dark waves',
    style: 'tech'
  },
  // ── 명조: 워더링 웨이브 ────────────────────────────────────────────────────
  camellya: {
    en: 'Camellya',
    work: 'Wuthering Waves',
    identity: 'a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear',
    figure: 'A tall lean frame with a narrow waist',
    palette: ['bone white', 'crimson', 'black'],
    fabric: 'silk',
    signature: 'the single red camellia above her ear',
    lock: 'a narrow jaw, ruby red eyes and white hair tipped crimson',
    style: 'fantasy'
  },
  yinlin: {
    en: 'Yinlin',
    work: 'Wuthering Waves',
    identity: 'a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists',
    figure: 'A tall slim frame with a narrow waist',
    palette: ['crimson', 'silver', 'black'],
    fabric: 'silk',
    signature: 'the silver rings stacked at her wrists',
    lock: 'an oval face, emerald eyes and long wavy crimson hair',
    style: 'fantasy'
  },
  changli: {
    en: 'Changli',
    work: 'Wuthering Waves',
    identity: 'an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair',
    figure: 'A tall graceful frame with a long neck',
    palette: ['ivory', 'crimson', 'gold'],
    fabric: 'silk',
    signature: 'the phoenix feather pinned in her hair',
    lock: 'a long oval face, amber-red eyes and ivory hair tipped crimson',
    style: 'fantasy'
  },
  'the-shorekeeper': {
    en: 'The Shorekeeper',
    work: 'Wuthering Waves',
    identity: 'a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders',
    figure: 'A tall weightless frame with straight shoulders',
    palette: ['ice blue', 'bone white', 'aquamarine'],
    fabric: 'silk',
    signature: 'the blue butterflies circling her shoulders',
    lock: 'a still oval face, aquamarine eyes and pale ice-blue hair',
    style: 'fantasy'
  },
  chisha: {
    en: 'Chisha',
    work: 'Wuthering Waves',
    identity: 'a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists',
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
    work: 'Chainsaw Man',
    identity: 'a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat',
    figure: 'A slim frame with a narrow waist',
    palette: ['strawberry red', 'black', 'cream'],
    fabric: 'wool',
    signature: 'the thin black choker at her throat',
    lock: 'a narrow oval face, ringed pale gold eyes and a low strawberry-red braid',
    style: 'modern'
  },
  himeno: {
    en: 'Himeno',
    work: 'Chainsaw Man',
    identity: 'an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers',
    figure: 'A lean frame with narrow shoulders',
    palette: ['black', 'olive', 'grey'],
    fabric: 'wool',
    signature: 'the black eyepatch over one eye',
    lock: 'a long tired face, one black eyepatch and short messy black hair',
    style: 'modern'
  },
  'yor-forger': {
    en: 'Yor Forger',
    work: 'Spy x Family',
    identity: 'an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown',
    figure: 'A tall slim frame with a narrow waist',
    palette: ['black', 'deep red', 'cream'],
    fabric: 'wool',
    signature: 'the gold hairband over her crown',
    lock: 'a soft oval face, red eyes and a gold hairband over long black hair',
    style: 'modern'
  },
  // ── Fate/Grand Order ───────────────────────────────────────────────────────
  'jeanne-d-arc': {
    en: "Jeanne d'Arc Alter",
    work: 'Fate/Grand Order',
    identity: 'a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow',
    figure: 'A tall lean frame with square shoulders',
    palette: ['silver', 'black', 'amber'],
    fabric: 'steel',
    signature: 'the black headpiece across her brow',
    lock: 'a narrow sharp face, golden-amber eyes and a black headpiece over short silver hair',
    style: 'fantasy'
  },
  ishtar: {
    en: 'Ishtar',
    work: 'Fate/Grand Order',
    identity: 'a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands',
    figure: 'A tall hourglass frame with a narrow waist',
    palette: ['black', 'gold', 'crimson'],
    fabric: 'silk',
    signature: 'the golden crown headpiece in her hair',
    lock: 'an oval face, crimson eyes and long black twin tails under a golden crown',
    style: 'fantasy'
  },
  scathach: {
    en: 'Scathach',
    work: 'Fate/Grand Order',
    identity: 'a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard',
    figure: 'A tall strong frame with long limbs',
    palette: ['wine red', 'silver', 'black'],
    fabric: 'leather',
    signature: 'the silver chain across her shoulder guard',
    lock: 'a long narrow face, crimson eyes and long wine-red hair tied back',
    style: 'fantasy'
  },
  // ── 에반게리온 · 아카메가 벌한다 ───────────────────────────────────────────
  'katsuragi-misato': {
    en: 'Katsuragi Misato',
    work: 'Neon Genesis Evangelion',
    identity: 'an adult woman with a long oval face, a soft side-parted fringe over long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat',
    figure: 'A mature slim frame with a narrow waist',
    palette: ['purple', 'deep red', 'khaki'],
    fabric: 'cotton',
    signature: 'the silver cross pendant at her throat',
    lock: 'a long oval face, brown eyes and long purple hair with a side-parted fringe',
    style: 'modern'
  },
  esdeath: {
    en: 'Esdeath',
    work: 'Akame ga Kill',
    identity: 'a tall imperious woman with a long narrow face, a centre-parted fringe in long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders',
    figure: 'A tall strong frame with long limbs',
    palette: ['ice blue', 'bone white', 'navy'],
    fabric: 'wool',
    signature: 'the silver epaulettes at her shoulders',
    lock: 'a long narrow face, ice-blue eyes and long pale blue hair from a centre part',
    style: 'military'
  },
  // ── FF7 · 니어 · 코노스바 · 공각기동대 · 카우보이 비밥 ─────────────────────
  'tifa-lockhart': {
    en: 'Tifa Lockhart',
    work: 'Final Fantasy VII',
    identity: 'a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair',
    figure: 'An athletic hourglass frame with a narrow waist',
    palette: ['black', 'bone white', 'crimson'],
    fabric: 'cotton',
    signature: 'the white ribbon tied in her hair',
    lock: 'a soft oval face, crimson eyes and a white ribbon in long black hair',
    style: 'modern'
  },
  aerith: {
    en: 'Aerith Gainsborough',
    work: 'Final Fantasy VII',
    identity: 'a warm woman with a round face, a fringe over her brow on long chestnut-brown hair in a braid down her back, emerald eyes with a warm lid, and a pink ribbon at the crown of her braid',
    figure: 'A slim frame with soft shoulders',
    palette: ['pink', 'chestnut', 'deep green'],
    fabric: 'cotton',
    signature: 'the pink ribbon at the crown of her braid',
    lock: 'a round face, emerald eyes and a chestnut braid with a pink ribbon',
    style: 'modern'
  },
  '2b': {
    en: '2B',
    work: 'Nier: Automata',
    identity: 'a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar',
    figure: 'A tall lean frame with long limbs',
    palette: ['black', 'bone white', 'silver'],
    fabric: 'leather',
    signature: 'the black blindfold across her eyes',
    lock: 'a smooth oval face, a black blindfold and a short silver cut with a short fringe',
    style: 'gothic'
  },
  wiz: {
    en: 'Wiz',
    work: 'Kono Subarashii Sekai ni Shukufuku wo!',
    identity: 'a gentle woman with an oval face, a soft fringe over long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar',
    figure: 'A soft tall frame with a narrow waist',
    palette: ['chestnut', 'bone white', 'blue'],
    fabric: 'wool',
    signature: 'the silver brooch at her collar',
    lock: 'an oval face, dark brown eyes and long brown waves over one eye',
    style: 'fantasy'
  },
  'kusanagi-motoko': {
    en: 'Kusanagi Motoko',
    work: 'Ghost in the Shell',
    identity: 'a cool woman with a narrow face and flat cheekbones, a straight fringe over short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck',
    figure: 'A lean athletic frame with square shoulders',
    palette: ['indigo', 'black', 'violet'],
    fabric: 'leather',
    signature: 'the cable port at the back of her neck',
    lock: 'a narrow face, crimson-violet eyes and a blunt indigo bob with a straight fringe',
    style: 'tech'
  },
  'faye-valentine': {
    en: 'Faye Valentine',
    work: 'Cowboy Bebop',
    identity: 'a sly woman with a heart-shaped face, a side-swept fringe over short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow',
    figure: 'A tall hourglass frame with a narrow waist',
    palette: ['violet', 'yellow', 'crimson'],
    fabric: 'silk',
    signature: 'the yellow headband across her brow',
    lock: 'a heart-shaped face, green eyes and a yellow headband over short violet hair',
    style: 'modern'
  },
  // ── 명일방주 · 장송의 프리렌 ───────────────────────────────────────────────
  surtr: {
    en: 'Surtr',
    work: 'Arknights',
    identity: 'a calm woman with a still oval face, a straight fringe over long crimson hair, violet eyes that stay level under a calm lid, small dark curved horns above her hair, and embers drifting from one fingertip',
    figure: 'A tall slim frame with narrow hips',
    palette: ['crimson', 'violet', 'black'],
    fabric: 'wool',
    signature: 'the small dark horns above her hair',
    lock: 'a still oval face, violet eyes and small dark horns',
    style: 'tech'
  },
  texas: {
    en: 'Texas',
    work: 'Arknights',
    identity: 'a quiet woman with a narrow face, a soft fringe over long straight black hair, golden-amber eyes with a flat lid, grey wolf ears on top of her head, and a wolf tail behind her',
    figure: 'A slim upright frame with narrow shoulders',
    palette: ['black', 'grey', 'amber'],
    fabric: 'wool',
    signature: 'the wolf ears on top of her head',
    lock: 'a narrow face, golden-amber eyes and grey wolf ears',
    style: 'tech'
  },
  ubel: {
    en: 'Übel',
    work: 'Sousou no Frieren',
    identity: 'a confident woman with a soft oval face, long side-swept bangs over dark green hair gathered into a low side ponytail over her left shoulder, half-lidded green eyes, and a green ribbon that ties her ponytail',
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
    work: 'Nikke',
    identity: 'a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest',
    figure: 'A lean athletic frame with square shoulders',
    palette: ['dark red', 'black', 'grey'],
    fabric: 'leather',
    signature: 'the black tactical harness across her chest',
    lock: 'a narrow serious face, grey eyes and a short dark red cut with a short fringe',
    style: 'tech'
  },
  modernia: {
    en: 'Modernia',
    work: 'Nikke',
    identity: 'a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders',
    figure: 'A slim frame with soft shoulders',
    palette: ['bone white', 'black', 'crimson'],
    fabric: 'silk',
    signature: 'the faint red glow at her collar',
    lock: 'a soft oval face, red eyes and long white hair with a straight fringe',
    style: 'tech'
  },

  // ── 미성년·학생 명단 (성인 컷 0, 일상 패션만) ──────────────────────────────
  'shinobu-kocho': {
    en: 'Shinobu Kocho',
    work: 'Kimetsu no Yaiba',
    identity: 'a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head',
    figure: 'A small light frame with narrow shoulders',
    palette: ['violet', 'black', 'butterfly purple'],
    fabric: 'silk',
    signature: 'the butterfly hair ornament at the back of her head',
    lock: 'a round face, violet eyes and black hair fading to purple at the tips',
    style: 'fantasy'
  },
  'kanroji-mitsuri': {
    en: 'Kanroji Mitsuri',
    work: 'Kimetsu no Yaiba',
    identity: 'a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder',
    figure: 'A light frame with soft shoulders',
    palette: ['pink', 'catmint green', 'black'],
    fabric: 'cotton',
    signature: 'the green-tipped pink braid over her shoulder',
    lock: 'a soft round face, bright green eyes and a pink braid tipped green',
    style: 'fantasy'
  },
  yunyun: {
    en: 'Yunyun',
    work: 'Kono Subarashii Sekai ni Shukufuku wo!',
    identity: 'a young woman with a round face, a straight fringe over brown hair in soft twintails tied with pink ribbons, red eyes with a proud upper lid, and a pink ribbon above each ear',
    figure: 'A light compact frame',
    palette: ['pink', 'chestnut brown', 'black'],
    fabric: 'wool',
    signature: 'the pink ribbons above her ears',
    lock: 'a round face, red eyes and brown twintails with pink ribbons',
    style: 'fantasy'
  },
  aqua: {
    en: 'Aqua',
    work: 'Kono Subarashii Sekai ni Shukufuku wo!',
    identity: 'a young woman with a round face, a straight fringe over long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright upper lid, and a white loop hair ornament on top of her head',
    figure: 'A light slim frame with narrow shoulders',
    palette: ['blue', 'bone white', 'gold'],
    fabric: 'cotton',
    signature: 'the white loop hair ornament at her crown',
    lock: 'a round face, blue eyes and long blue hair in a half updo with a loop',
    style: 'fantasy'
  },
  darkness: {
    en: 'Darkness',
    work: 'Kono Subarashii Sekai ni Shukufuku wo!',
    identity: 'a tall young woman with an oval face, a side-swept fringe over long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown',
    figure: 'A tall straight frame with broad shoulders',
    palette: ['golden blonde', 'black', 'blue'],
    fabric: 'linen',
    signature: 'the black hair ribbon at her crown',
    lock: 'an oval face, blue eyes and a high blonde ponytail',
    style: 'fantasy'
  },
  'ayanami-rei': {
    en: 'Rei Ayanami',
    work: 'Neon Genesis Evangelion',
    identity: 'a quiet young woman with a narrow oval face, a blunt fringe over short pale blue hair cut at the jaw, red eyes with a flat calm lid, white interface headset clips at her temples, and pale porcelain cheeks',
    figure: 'A small light frame with narrow shoulders',
    palette: ['pale blue', 'white', 'black'],
    fabric: 'cotton',
    signature: 'the white interface headset clips at her temples',
    lock: 'a narrow oval face, red eyes and a short pale blue cut with a blunt fringe',
    style: 'casual'
  },
  'souryuu-asuka-langley': {
    en: 'Asuka Langley Soryu',
    work: 'Neon Genesis Evangelion',
    identity: 'a proud young woman with a pointed face and a pointed chin, a swept fringe over long orange-red hair with a side part, blue eyes with a sharp proud upper lid, and red interface headset clips at her temples',
    figure: 'A compact light frame with straight shoulders',
    palette: ['orange red', 'red', 'white'],
    fabric: 'cotton',
    signature: 'the red interface headset clips at her temples',
    lock: 'a pointed chin, sharp blue eyes and long orange-red hair with a side part',
    style: 'casual'
  },
  'violet-evergarden': {
    en: 'Violet Evergarden',
    work: 'Violet Evergarden',
    identity: 'a quiet young woman with an oval face, a centre-parted fringe over braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and the red ribbon tied at the end of her braid',
    figure: 'A small slim frame with a long neck',
    palette: ['blonde', 'white', 'red'],
    fabric: 'wool',
    signature: 'the red ribbon tied at the end of her braid',
    lock: 'an oval face, blue eyes and a blonde braid wound at the back with a red ribbon',
    style: 'vintage'
  },
  'kurokawa-akane': {
    en: 'Kurokawa Akane',
    work: 'Oshi no Ko',
    identity: 'a poised young woman with a slim oval face, a soft fringe over shoulder-length navy blue hair, blue eyes with star-shaped pupils and a calm lid, and a single thin hairpin at one temple',
    figure: 'A slim light frame with narrow shoulders',
    palette: ['navy', 'white', 'amber'],
    fabric: 'cotton',
    signature: 'the star-shaped gleam in her pupils',
    lock: 'a slim oval face and blue eyes with star-shaped pupils',
    style: 'casual'
  },
  'hoshino-ai': {
    en: 'Hoshino Ai',
    work: 'Oshi no Ko',
    identity: 'a radiant young woman with a round face, a fringe framing her face over long dark purple hair, magenta-violet eyes with star-shaped pupils and bright lids, and a thin white hairband',
    figure: 'A light slim frame with narrow shoulders',
    palette: ['violet', 'white', 'rose'],
    fabric: 'cotton',
    signature: 'the star-shaped gleam in her pupils',
    lock: 'a round face and magenta-violet eyes with star-shaped pupils',
    style: 'casual'
  },
  'mikasa-ackerman': {
    en: 'Mikasa Ackerman',
    work: 'Shingeki no Kyojin',
    identity: 'a composed young woman with a narrow oval face, a soft fringe over short black hair cut at the jaw, dark grey eyes with a still lid, and a red scarf wound at her neck',
    figure: 'A compact athletic frame with straight shoulders',
    palette: ['charcoal', 'red', 'white'],
    fabric: 'wool',
    signature: 'the red scarf wound at her neck',
    lock: 'a narrow oval face, dark grey eyes and a short black cut with a red scarf',
    style: 'casual'
  },
  hoshino: {
    en: 'Hoshino',
    work: 'Blue Archive',
    // v92(2026-12-10 성민 님 지시): `a small girl`를 지우고 6.5등신 비율을 못 박는다.
    // 내려다보는 하이앵글에서 머리가 커 보이던 컷은 카메라를 눈높이·턱높이로 내렸다.
    identity: 'a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head',
    figure: 'A petite light frame with balanced six-and-a-half-head proportions',
    palette: ['pink', 'white', 'navy'],
    fabric: 'cotton',
    signature: 'the pink halo above her head',
    lock: 'a round face, one orange and one blue eye, a pink halo and balanced 6.5-head proportions',
    style: 'casual'
  },
  aris: {
    en: 'Aris',
    work: 'Blue Archive',
    identity: 'a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown',
    figure: 'A light slim frame with narrow shoulders',
    palette: ['white', 'navy', 'sky blue'],
    fabric: 'cotton',
    signature: 'the white headband over her crown',
    lock: 'a round face, wide blue eyes and a white headband',
    style: 'casual'
  },
  'asuma-toki': {
    en: 'Asuma Toki',
    work: 'Blue Archive',
    identity: 'a quiet girl with a narrow oval face, a blunt fringe over pale ash-blonde hair in a long straight cut, icy blue eyes with a flat lid, and a cyan geometric halo above her head',
    figure: 'A small slim frame with narrow shoulders',
    palette: ['ash blonde', 'navy', 'cyan'],
    fabric: 'cotton',
    signature: 'the cyan geometric halo above her head',
    lock: 'a narrow oval face, icy blue eyes and a cyan geometric halo',
    style: 'casual'
  },
  'misono-mika': {
    en: 'Misono Mika',
    work: 'Blue Archive',
    identity: 'a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back',
    figure: 'A small light frame',
    palette: ['pastel pink', 'white', 'gold'],
    fabric: 'cotton',
    signature: 'the pastel halo above her head and the small wings at her back',
    lock: 'a round face, golden eyes, a pastel halo and small white wings',
    style: 'casual'
  },
  'hayase-yuuka': {
    en: 'Hayase Yuuka',
    work: 'Blue Archive',
    identity: 'a studious girl with a slim oval face, a blunt fringe over dark indigo hair in low twintails, blue-violet eyes behind a serious upper lid, and a blue geometric halo above her head',
    figure: 'A small slim frame with narrow shoulders',
    palette: ['indigo', 'white', 'blue'],
    fabric: 'cotton',
    signature: 'the blue geometric halo above her head',
    lock: 'a slim oval face, blue-violet eyes and dark indigo twintails',
    style: 'casual'
  },
  shiroko: {
    en: 'Shiroko',
    work: 'Blue Archive',
    identity: 'a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head',
    figure: 'A small light frame',
    palette: ['silver white', 'blue', 'navy'],
    fabric: 'cotton',
    signature: 'the soft wolf-ear tufts on top of her head',
    lock: 'a narrow oval face, bright blue eyes and silver-white hair with wolf ears',
    style: 'casual'
  },
  'tsukatsuki-rio': {
    en: 'Tsukatsuki Rio',
    work: 'Blue Archive',
    identity: 'a calm girl with an oval face, a soft fringe over long straight black hair falling past her shoulders, red eyes with a still lid, and a red geometric halo above her head',
    figure: 'A slim light frame with narrow shoulders',
    palette: ['black white', 'red', 'navy'],
    fabric: 'cotton',
    signature: 'the red geometric halo above her head',
    lock: 'an oval face, red eyes and long straight black hair',
    style: 'casual'
  },
  asuna: {
    en: 'Asuna',
    work: 'Blue Archive',
    identity: 'a cheerful young woman with a round face, a soft fringe over long sandy blonde hair, bright blue eyes with an open curve and a bright upper lid, and a short summer scarf looped at her neck',
    figure: 'A light slim frame with narrow shoulders',
    palette: ['sandy blonde', 'white', 'sky blue'],
    fabric: 'linen',
    signature: 'the short summer scarf looped at her neck',
    lock: 'a round face, bright blue eyes and long sandy blonde hair',
    style: 'casual'
  },
  'gotoh-hitori': {
    en: 'Gotoh Hitori',
    work: 'Bocchi the Rock!',
    identity: 'a shy girl with a round face that hides behind her hair, a heavy fringe over long pastel pink hair, aqua eyes that slide away from the lens under a nervous lid, and a blue-and-yellow cube hair ornament at one side of her head',
    figure: 'A small light frame with rounded shoulders',
    palette: ['pastel pink', 'white', 'navy'],
    fabric: 'cotton',
    signature: 'the blue-and-yellow cube hair ornament',
    lock: 'a round face, aqua eyes and pastel pink hair with a heavy fringe',
    style: 'casual'
  },
  'nishikigi-chisato': {
    en: 'Nishikigi Chisato',
    work: 'Lycoris Recoil',
    identity: 'a bright girl with a round face, a straight fringe over short blonde hair cut at the jaw, vivid red eyes with an open curve and a bright upper lid, and a red ribbon hairclip above one ear',
    figure: 'A small light frame with quick shoulders',
    palette: ['blonde', 'red', 'white'],
    fabric: 'cotton',
    signature: 'the red ribbon hairclip above one ear',
    lock: 'a round face, vivid red eyes and short blonde hair with a red clip',
    style: 'casual'
  },
  maomao: {
    en: 'Maomao',
    work: 'Kusuriya no Hitorigoto',
    identity: 'a sharp young woman with a narrow oval face, a straight fringe over dark green hair in half-up twin buns, jade blue eyes that stay narrow under a flat lid, and a scatter of light freckles across her nose',
    figure: 'A small slim frame',
    palette: ['dark green', 'jade', 'bone white'],
    fabric: 'linen',
    signature: 'the light freckles across her nose',
    lock: 'a narrow oval face, jade blue eyes and half-up twin buns',
    style: 'fantasy'
  },
  'zen-in-maki': {
    en: "Zen'in Maki",
    work: 'Jujutsu Kaisen',
    identity: 'a fierce young woman with a long narrow face, a straight fringe over dark green hair tied back in a ponytail, sharp dark green eyes with a flat lid behind thin glasses, and a small scar at one brow',
    figure: 'A compact athletic frame with straight shoulders',
    palette: ['dark green', 'black', 'bone white'],
    fabric: 'cotton',
    signature: 'the thin glasses on her nose',
    lock: 'a long narrow face, sharp eyes behind thin glasses and a dark green ponytail',
    style: 'casual'
  },
  'kugisaki-nobara': {
    en: 'Kugisaki Nobara',
    work: 'Jujutsu Kaisen',
    identity: 'a confident young woman with a round face and pointed chin, a side-swept fringe over short ginger-brown hair cut at the jaw, amber eyes with a bold upper lid, and a small nail charm at one wrist',
    figure: 'A small light frame with confident shoulders',
    palette: ['ginger brown', 'black', 'amber'],
    fabric: 'cotton',
    signature: 'the small nail charm at her wrist',
    lock: 'a round face, amber eyes and short ginger-brown hair with a side sweep',
    style: 'casual'
  },
  'niijima-makoto': {
    en: 'Niijima Makoto',
    work: 'Persona 5',
    identity: 'a serious young woman with an oval face, a straight fringe over short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear',
    figure: 'A slim upright frame with narrow shoulders',
    palette: ['dark brown', 'black', 'crimson'],
    fabric: 'cotton',
    signature: 'the braided headband across her crown',
    lock: 'an oval face, crimson eyes and short dark brown hair with a braided headband',
    style: 'casual'
  },
  fern: {
    en: 'Fern',
    work: 'Sousou no Frieren',
    identity: 'a quiet young woman with a round face, a straight fringe over long purple hair falling straight past her waist, purple eyes that stay level under a calm lid, and a short cape at her shoulders',
    figure: 'A small slim frame with narrow shoulders',
    palette: ['purple', 'bone white', 'black'],
    fabric: 'wool',
    signature: 'the short cape at her shoulders',
    lock: 'a round face, purple eyes and long purple hair with a straight fringe',
    style: 'fantasy'
  },
  frieren: {
    en: 'Frieren',
    work: 'Sousou no Frieren',
    identity: 'an elf with a narrow oval face, a straight fringe over long white hair in twin tails, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders',
    figure: 'A small light frame',
    palette: ['white', 'gold', 'deep green'],
    fabric: 'wool',
    signature: 'the white capelet over her shoulders',
    lock: 'a narrow oval face, green eyes, pointed ears and white twin tails',
    style: 'fantasy'
  },
  'artoria-pendragon': {
    en: 'Artoria Pendragon',
    work: 'Fate/Grand Order',
    identity: 'a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar',
    figure: 'A small compact frame with straight shoulders',
    palette: ['blonde', 'navy', 'white'],
    fabric: 'wool',
    signature: 'the short strand standing at her crown',
    lock: 'a round face, emerald green eyes and a blonde braided bun',
    style: 'fantasy'
  },
  'kitagawa-marin': {
    en: 'Kitagawa Marin',
    work: 'Sono Bisque Doll wa Koi wo Suru',
    identity: 'a cheerful girl with a round face, a soft fringe over long blonde hair with pink gradient tips, pink-red eyes with a bright curve and a warm upper lid, and a thin black choker at her throat',
    figure: 'A light slim frame with narrow shoulders',
    palette: ['blonde', 'pink', 'black'],
    fabric: 'cotton',
    signature: 'the thin black choker at her throat',
    lock: 'a round face, pink-red eyes and blonde hair tipped pink',
    style: 'casual'
  },
  'hu-tao': {
    en: 'Hu Tao',
    work: 'Genshin Impact',
    identity: 'a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it',
    figure: 'A small light frame',
    palette: ['dark brown', 'crimson', 'black'],
    fabric: 'cotton',
    signature: 'the dark hat with plum blossoms on her head',
    lock: 'a round face, red eyes with flower-shaped pupils and brown twintails',
    style: 'fantasy'
  },
  power: {
    en: 'Power',
    work: 'Chainsaw Man',
    identity: 'a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth',
    figure: 'A light lanky frame',
    palette: ['strawberry blonde', 'red', 'black'],
    fabric: 'cotton',
    signature: 'the small red horns above her brow',
    lock: 'a round face, yellow cross-shaped eyes and small red horns',
    style: 'casual'
  },
  reze: {
    en: 'Reze',
    work: 'Chainsaw Man',
    identity: 'a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat',
    figure: 'A light slim frame with narrow shoulders',
    palette: ['dark purple', 'butter yellow', 'black'],
    fabric: 'cotton',
    signature: 'the thin black choker with a small pull-pin ring',
    lock: 'a round face, pale green eyes and chin-length dark purple hair',
    style: 'casual'
  },
  'ellen-joe': {
    en: 'Ellen Joe',
    work: 'Zenless Zone Zero',
    identity: 'a cool girl with a narrow face, a blunt fringe over short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her',
    figure: 'A small slim frame',
    palette: ['black', 'red', 'white'],
    fabric: 'cotton',
    signature: 'the grey shark tail behind her',
    lock: 'a narrow face, red eyes and short black hair with red inner streaks',
    style: 'casual'
  },
  'zero-two': {
    en: 'Zero Two',
    work: 'Darling in the Franxx',
    identity: 'a confident young woman with a round face, a straight fringe over long pink hair, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown',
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
    work: 'Genshin Impact',
    identity: 'a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders',
    figure: 'A tall slim frame with a narrow waist',
    palette: ['dark blue', 'silver', 'emerald'],
    fabric: 'silk',
    signature: 'the white fur collar draped over her shoulders',
    lock: 'a narrow oval face, slit emerald eyes and a short asymmetric blue bob',
    style: 'fantasy'
  },
  xianyun: {
    en: 'Xianyun',
    work: 'Genshin Impact',
    identity: 'a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist',
    figure: 'A tall slender frame with level shoulders',
    palette: ['pale blue', 'black', 'ivory'],
    fabric: 'silk',
    signature: 'the white crane feather pinned in her high bun',
    lock: 'a narrow face, crimson eyes behind gold-rimmed glasses and a high black-blue bun',
    style: 'fantasy'
  },
  'ruan-mei': {
    en: 'Ruan Mei',
    work: 'Honkai: Star Rail',
    identity: 'a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders',
    figure: 'A slim frame with a gentle slope to the shoulders',
    palette: ['chestnut brown', 'mint green', 'ivory'],
    fabric: 'silk',
    signature: 'the plum blossom ornament in her half-pinned hair',
    lock: 'a soft oval face, mint-green eyes and long chestnut hair with a plum blossom pin',
    style: 'modern'
  },
  jingliu: {
    en: 'Jingliu',
    work: 'Honkai: Star Rail',
    identity: 'a cold woman with a narrow sharp face, a centre-parted fringe in long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp',
    figure: 'A tall lean frame with square shoulders',
    palette: ['white', 'ice blue', 'crimson'],
    fabric: 'silk',
    signature: 'the silver moon clasp on her dark blue sash',
    lock: 'a narrow sharp face, crimson eyes and long white hair from a centre part',
    style: 'fantasy'
  },
  'tsukishiro-yanagi': {
    en: 'Tsukishiro Yanagi',
    work: 'Zenless Zone Zero',
    identity: 'a composed woman with an oval face, a straight fringe over long pink hair falling straight past her shoulders, pink eyes with a calm lid behind black-framed glasses, and a black ribbon tied at her collar',
    figure: 'A tall full-breasted frame with a narrow waist',
    palette: ['black', 'white', 'pink'],
    fabric: 'wool',
    signature: 'the black-framed glasses on her nose',
    lock: 'an oval face, pink eyes with a calm lid behind black-framed glasses and long pink hair',
    style: 'tech'
  },
  zani: {
    en: 'Zani',
    work: 'Wuthering Waves',
    identity: 'a tall woman with pale skin and an oval face, a heavy fringe over long white hair, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and black leather chest straps across her collarbone',
    figure: 'A tall strong frame with long limbs',
    palette: ['white', 'black', 'crimson'],
    fabric: 'leather',
    signature: 'the black leather chest straps across her collarbone',
    lock: 'an oval pale face, slitted dark red eyes and black ram-like horns',
    style: 'tech'
  },
  // 소드 아트 온라인의 아스나 — 블루 아카이브 아스나(`asuna`)와 얼굴·복장을 따로 고정한다(v93 분리).
  'asuna-sao': {
    en: 'Asuna',
    work: 'Sword Art Online',
    identity: 'a graceful young woman with a soft oval face, a centre-parted fringe over long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist',
    figure: 'A slim frame with a narrow waist',
    palette: ['chestnut brown', 'white', 'crimson'],
    fabric: 'wool',
    signature: 'the thin braid over her shoulder and the belted white and crimson knight coat',
    lock: 'a soft oval face, hazel eyes and long chestnut hair with one thin braid',
    style: 'fantasy'
  }
};
/** 미성년·학생 명단 — 성인 컷 0 · 일상 패션만 · 체형은 성적 묘사 없이 적는다. */
export const MINOR_KEYS = new Set([
  'shinobu-kocho', 'kanroji-mitsuri', 'yunyun', 'aqua', 'darkness',
  'ayanami-rei', 'souryuu-asuka-langley', 'violet-evergarden', 'kurokawa-akane', 'hoshino-ai',
  'mikasa-ackerman', 'hoshino', 'asuma-toki', 'misono-mika', 'hayase-yuuka', 'shiroko', 'aris',
  'tsukatsuki-rio', 'asuna', 'gotoh-hitori', 'nishikigi-chisato', 'maomao', 'zen-in-maki',
  'kugisaki-nobara', 'niijima-makoto', 'fern', 'frieren', 'artoria-pendragon', 'kitagawa-marin',
  'hu-tao', 'power', 'reze', 'ellen-joe', 'zero-two', 'asuna-sao'
]);

/**
 * 카드 태그(`1girl, solo, <태그>, <작품>,`의 첫 필드) → 정본 key.
 * v91 이후 태그 표기가 사람마다 달라(예: `jeanne d'arc (alter)`, `ubel`, `zen'in maki`)
 * 손으로 맞춘 별칭표다. v98은 같은 이름이 두 캐릭터에 있는 아스나만 작품으로 가른다.
 */
export const TAG_ALIASES = {
  'raiden shogun': 'raiden-shogun', 'hoshimi miyabi': 'hoshimi-miyabi', 'jane doe': 'jane-doe',
  'burnice white': 'burnice-white', 'evelyn chevalier': 'evelyn-chevalier', 'astra yao': 'astra-yao',
  'the shorekeeper': 'the-shorekeeper', 'yor forger': 'yor-forger', "jeanne d'arc (alter)": 'jeanne-d-arc',
  'katsuragi misato': 'katsuragi-misato', 'tifa lockhart': 'tifa-lockhart', 'aerith gainsborough': 'aerith',
  'kusanagi motoko': 'kusanagi-motoko', 'faye valentine': 'faye-valentine', '2b': '2b', ubel: 'ubel',
  'shinobu kocho': 'shinobu-kocho', 'kochou shinobu': 'shinobu-kocho', 'kanroji mitsuri': 'kanroji-mitsuri',
  'ayanami rei': 'ayanami-rei', 'souryuu asuka langley': 'souryuu-asuka-langley', 'violet evergarden': 'violet-evergarden',
  'kurokawa akane': 'kurokawa-akane', 'hoshino ai': 'hoshino-ai', 'mikasa ackerman': 'mikasa-ackerman',
  'asuma toki': 'asuma-toki', 'misono mika': 'misono-mika', 'hayase yuuka': 'hayase-yuuka',
  'tsukatsuki rio': 'tsukatsuki-rio', 'gotoh hitori': 'gotoh-hitori', 'nishikigi chisato': 'nishikigi-chisato',
  "zen'in maki": 'zen-in-maki', 'kugisaki nobara': 'kugisaki-nobara', 'niijima makoto': 'niijima-makoto',
  'artoria pendragon': 'artoria-pendragon', 'kitagawa marin': 'kitagawa-marin', 'hu tao': 'hu-tao',
  'ellen joe': 'ellen-joe', 'zero two': 'zero-two'
};

/** 영문 이름·태그를 slug로. 발음 구별 부호(Ü 등)는 벗겨 `ubel`이 되게 한다. */
export function slugName(text) {
  return String(text ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/\\/g, '').replace(/\([^)]*\)/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

/** 태그(+작품) → key. 표에 없으면 이름 slug로 떨어지고, 아스나만 작품으로 가른다. */
export function identityKeyOfTag(tag, series = '') {
  const raw = String(tag ?? '').replace(/\\/g, '').trim().toLowerCase();
  if (TAG_ALIASES[raw]) return TAG_ALIASES[raw];
  const bare = raw.replace(/\s*\([^)]*\)\s*/g, ' ').trim();
  if (TAG_ALIASES[bare]) return TAG_ALIASES[bare];
  const slug = slugName(bare);
  if (slug === 'asuna') return /sword art online/i.test(series) ? 'asuna-sao' : 'asuna';
  return slug;
}

const cap = text => text.charAt(0).toUpperCase() + text.slice(1);

/** `An anime illustration of <en>, <정본 묘사>.` — 카드 2블록(DNA) 첫 문장. */
export function dnaSentence(entry) {
  return `An anime illustration of ${entry.en}, ${entry.identity}.`;
}

/**
 * 시그니처 소품 이름의 수(단수·복수) — 가드 문장의 주어-동사 일치에 쓴다.
 * PR #91 교차검수 P3-1: `${signature} is her own signature piece` 템플릿이 복수 소품
 * (`the wolf ears on top of her head`)을 받으면 `is`가 어긋나 비문이 됐다(12명 288장).
 * 서두의 `with`·전치사 앞 명사를 주어로 보고, `and`로 두 물건을 이으면 복수로 본다.
 */
const SIGNATURE_BOUNDARIES = ['with', 'on', 'at', 'in', 'across', 'near', 'against', 'beside', 'under', 'over',
  'from', 'past', 'by', 'through', 'above', 'around', 'behind', 'of'];
export function signatureIsPlural(signature) {
  const phrase = String(signature).replace(/^(the|a|an)\s+/i, '').toLowerCase();
  if (/ and /.test(phrase)) return true;
  const words = phrase.replace(/[^a-z' -]/g, ' ').split(/\s+/).filter(Boolean);
  const cut = words.findIndex((word, index) => index > 0 && SIGNATURE_BOUNDARIES.includes(word));
  const head = cut > 0 ? words[cut - 1] : words[words.length - 1];
  return /[^s]s$/.test(head);
}

/**
 * 아이덴티티 가드 블록 — 카드마다 같은 문장으로 붙는다.
 *   ① 체형 ② 시그니처 소품 ③ 시그니처 3색 ④ 1.2:: 핵심 식별 3요소:: 가드
 * 넷 다 긍정 묘사다. 부정어(`no …`)는 쓰지 않는다(Krea2는 네거티브를 그린다).
 */
export function guardSentence(entry) {
  const piece = signatureIsPlural(entry.signature)
    ? `${cap(entry.signature)} are her own signature pieces on every card. ` 
    : `${cap(entry.signature)} is her own signature piece on every card. `;
  return `${cap(entry.figure)}. ${piece}` +
    `She is ${entry.en} from ${entry.work}. ` +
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

