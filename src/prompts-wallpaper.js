// 화보·배경화면 전용 카탈로그 (포스타입 디지털 굿즈 판매용).
// 100% 오리지널 OC만 사용하고, PROMPT_WRITING_RULES.md · CHECKPOINT_LORA_MATCHING.md 규칙을 따른다.
// - 부정어 금지: nipples / areola / pussy / genitals / vulva / crotch / naked / nude 0건.
// - 9:16 모바일은 상단 시계·위젯 자리를 비우는 generous upper negative space 구도.
// - 16:9 PC·태블릿은 wide cinematic framing + subject on the right third + clean left desktop icon space.
// - 2:3 화보집은 시리즈 세트로 묶고 표정·포즈 디테일을 살린다.
// - 예쁜선화 NOA·VERA·KIRA는 검정·흰색·시그니처 1색(cobalt-blue / emerald-green / crimson-red)만 쓴다.
// - 로판웹툰체는 @irt_5433, irt_5433 style 규격으로 시작한다.
// 전연령 40장: 모바일 9:16 15장 · PC·태블릿 16:9 11장 · 화보집 2:3 14장.
// 성인 세트 12장(성인 토글 ON 전용): 모바일 9:16 4장 · PC·태블릿 16:9 4장 · 화보집 2:3 4장.

const WALLPAPER_PURPOSES = {
  mobile: {
    label: "모바일 배경 9:16",
    short: "모바일 9:16",
    ratio: "9:16 (1080×1920)",
    resolution: "1080×1920",
    note: "잠금화면 상단 시계·위젯 자리를 비운 구도",
    tip: "상단 3분의 1을 비우고 인물을 아래쪽에 두었습니다. 잠금화면 시계·위젯이 인물을 가리지 않습니다."
  },
  desktop: {
    label: "PC·태블릿 배경 16:9",
    short: "PC 16:9",
    ratio: "16:9 (1920×1080)",
    resolution: "1920×1080",
    note: "오른쪽 3분의 1에 인물, 왼쪽은 아이콘 자리",
    tip: "인물을 오른쪽 3분의 1에 두고 왼쪽을 넓게 비웠습니다. 바탕화면 아이콘이 인물을 가리지 않습니다."
  },
  photobook: {
    label: "디지털 화보집 2:3",
    short: "화보집 2:3",
    ratio: "2:3 (1200×1800)",
    resolution: "1200×1800",
    note: "시리즈로 묶어 파는 테마 화보 컷",
    tip: "같은 세트명의 카드를 모아 한 권처럼 구성했습니다. 표정과 손, 옷자락 디테일을 살린 컷입니다."
  }
};

const WALLPAPER_CHARACTERS = {
  semireal: {
    sera: {
      title: "세라 (SERA)",
      summary: "백금발 장발 · 루비 적안 · NijiSIS 반실사",
      dna: "an early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist"
    },
    rin: {
      title: "린 (RIN)",
      summary: "크림슨 레이어드 컷 · 금안 · NijiSIS 반실사",
      dna: "a woman in her mid-20s with layered deep-crimson hair, choppy bangs, sharp golden eyes, silver ear piercings, clear matte skin with no oily sheen, an athletic hourglass figure with a full bust and a defined waist"
    },
    sena: {
      title: "세나 (SENA)",
      summary: "피치핑크 보브 · 청록 눈 · NijiSIS 반실사",
      dna: "Sena, a 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple, a full bust, narrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons"
    }
  },
  prettyline: {
    noa: {
      title: "노아 (NOA)",
      summary: "흑발 롱웨이브 · 코발트블루 선화 · 3색 제한",
      dna: "a cool confident early-20s woman, long glossy jet-black wavy hair with airy wispy bangs, sharp cobalt-blue eyes, thin silver chain earrings, clear porcelain skin, curvy figure with a full bust and narrow waist"
    },
    vera: {
      title: "베라 (VERA)",
      summary: "플래티넘 롱직모 · 에메랄드그린 선화 · 3색 제한",
      dna: "a poised elegant mid-20s woman, long straight pale platinum-blonde hair with airy see-through bangs, vivid emerald-green eyes, emerald drop earrings and a fine silver chain necklace, clear porcelain skin, curvy figure with a full bust and narrow waist"
    },
    kira: {
      title: "키라 (KIRA)",
      summary: "흑발 실버 이너컬러 · 크림슨레드 선화 · 3색 제한",
      dna: "a mature mid-20s alluring woman with tall slender hourglass proportions, voluptuous curvy figure, large bust, slim narrow waist, sleek jet-black layered bob hair with silver-white inner streaks, sharp defined jawline, and hypnotic crimson-red eyes, silver cross choker and ear cuffs"
    }
  },
  lineart: {
    sion: {
      title: "시온 (SION)",
      summary: "실버화이트 단발 · 아이스 시안 · 카라선화",
      dna: "Sion, a calm reserved early-20s woman, mature female, chin-length silver-white layered bob with blunt bangs, hypnotic ice-cyan spiral eyes, black teardrop earrings and a studded black choker, curvy voluptuous figure with large breasts, a large heavy bust, narrow waist, wide hips and soft glamorous hourglass silhouette"
    },
    ao: {
      title: "아오 (AO)",
      summary: "네이비 포니테일 · 코발트블루 · 카라선화",
      dna: "Ao, a confident early-20s fashion model, dark-navy hair in a high ponytail with blunt bangs, hypnotic cobalt-blue spiral eyes, small cobalt-blue ear cuffs and a thin blue choker, curvy voluptuous figure with a large heavy bust, narrow waist and glamorous hourglass silhouette"
    },
    minty: {
      title: "민티 (MINTY)",
      summary: "애쉬민트 트윈 로우번 · 민트그린 · 카라선화",
      dna: "Minty, a playful mischievous early-20s adult woman, mature female, ash-mint hair in twin low buns with loose framing strands, hypnotic mint-green spiral eyes, a tiny star sticker on one cheek and black nails, slender build"
    }
  },
  colorline: {
    dain: {
      title: "다인 (DAIN)",
      summary: "흑발 단발 보브 · 슬레이트 색연필선화",
      dna: "Dain, a gorgeous young Korean woman in her mid-20s, cool-tempered and quietly self-possessed, with delicate refined facial features, symmetrical anime beauty, large expressive dark ash-grey eyes with subtle wing eyeliner, a small mole under one eye, clear luminous skin, sleek glossy jet-black chin-length bob with a soft undercut, clean bare skin, no tattoos, no skin markings, a slim waist, slim hips and long lean legs, no long ponytail, no trailing hair ribbons"
    },
    hayun: {
      title: "하윤 (HAYUN)",
      summary: "밝은 밀색 롱헤어 · 코랄 색연필선화",
      dna: "Hayun, a 22-year-old gentle, soft-spoken woman with long light wheat-blonde hair and airy curtain bangs, warm coral-brown eyes, thin gold hoop earrings, clean bare skin, no tattoos, no skin markings, clear ivory skin, a curvy hourglass figure with a full bust and a narrow waist"
    }
  },
  rofan: {
    eve: {
      title: "이브 (EVE)",
      summary: "버건디 웨이브 · 아몬드형 황금 눈 · 로판웹툰체",
      dna: "Eve, a 27-year-old sultry, self-possessed woman with deep burgundy waves, sharp almond-shaped amber eyes, a black velvet choker, delicate collarbones and a slim graceful figure with a large bust on a slender frame, a slim narrow waist, slim narrow hips and long lean legs"
    },
    noel: {
      title: "노엘 (NOEL)",
      summary: "플래티넘 실버 컬 · 회록 눈 · 로판웹툰체",
      dna: "Noel, a 25-year-old cool, self-contained woman with short platinum-silver curls ending at her jaw, grey-green eyes, a small crescent moon earring and a lithe figure with a full bust and a slim waist, no long ponytail, no trailing hair ribbons"
    }
  }
};

const WALLPAPER_CATALOG = {
  "semireal": {
    "sera": [
      {
        "id": "WP-SE01",
        "title": "네온 골목 · 카페 처마 아래 · 종이컵을 든 미소 (모바일 9:16)",
        "setName": "세라 네온 나이트 팩",
        "purpose": "mobile",
        "shot": "mobile",
        "ratio": "9:16 (1080×1920)",
        "resolution": "1080×1920",
        "tags": ["모바일", "9:16", "네온", "밤거리", "가죽코트", "세트"],
        "body": "NijiSIS, masterpiece, very aesthetic, semi-realistic anime fashion editorial.\n\nThe camera stands at her eye height a few paces back with a level lens,\n\nand she sits low in the frame so the entire upper third stays as generous upper negative space with a clean night sky above the rooftops.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist,\n\nframed from the top of her hair to mid-thigh as she lingers under the awning of a closed late-night cafe, one shoulder against the glass and her weight on one hip, one hand lifting a paper cup level with her chest while the other hand rests in the pocket of a long black leather coat worn over a fitted white ribbed top, a black pleated skirt and sheer black tights,\n\nher chin dipped and her eyes lifting into the lens with a small sideways smile,\n\nrain-slick pavement and low sign glow behind her.\n\ntasteful non-explicit fashion framing, every garment stays fully in place and opaque, cool wet reflections and soft city bokeh. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-SE02",
        "title": "호텔 창턱 · 무릎 모은 정면 · 커튼 사이 새벽빛 (모바일 9:16)",
        "setName": "세라 네온 나이트 팩",
        "purpose": "mobile",
        "shot": "mobile",
        "ratio": "9:16 (1080×1920)",
        "resolution": "1080×1920",
        "tags": ["모바일", "9:16", "호텔", "창가", "새벽", "세트"],
        "body": "NijiSIS, masterpiece, very aesthetic, semi-realistic anime fashion editorial.\n\nThe camera sits at her eye height across a quiet hotel room and keeps her in the lower two thirds, leaving generous upper negative space with a clean pale wall and ceiling above her.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist,\n\nshe perches on the wide sill of a tall window with her knees held together and angled toward the glass, framed from the crown of her head to just below her knees,\n\nboth hands wrapped around the hem of an oversized white hotel robe worn open over a black satin dress that covers her chest and falls to mid-thigh, the robe belt hanging loose at her sides, her cheek resting against the cold frame and her eyes turned back to the lens,\n\npre-dawn blue-grey light through half-drawn curtains,\n\na folded newspaper set square on the sill beside her hip.\n\ntasteful non-explicit fashion framing, every garment stays fully in place and opaque, soft light through the window and quiet grain. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-SE03",
        "title": "화이트 스튜디오 · 오른쪽 3분의 1 · 무릎 아래 크롭 (PC 16:9)",
        "setName": "세라 화이트 아틀리에 데스크",
        "purpose": "desktop",
        "shot": "wide",
        "ratio": "16:9 (1920×1080)",
        "resolution": "1920×1080",
        "tags": ["PC", "16:9", "스튜디오", "화이트", "데스크", "세트"],
        "body": "NijiSIS, masterpiece, very aesthetic, semi-realistic anime fashion editorial.\n\nWide cinematic framing across a bright white cyclorama studio, with the subject positioned on the right third leaving clean left desktop icon space,\n\nher body framed from the crown of her head to just below her knees.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist,\n\nshe stands with her weight on her back leg and one hand drawing a loose strand behind her ear, the other hand holding a folded contact sheet against her hip,\n\nwearing a tailored black blazer over a white silk camisole, black high-waisted trousers and pointed black heels,\n\na soft seamless shadow stretching across the paper floor to the left,\n\nexactly one apple box and a light stand standing far off at the left edge, one large softbox above her and a white bounce panel low on the right. tasteful non-explicit fashion framing, every garment stays fully in place and opaque, clean even studio daylight. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-SE04",
        "title": "겨울 궁전 대리석 회랑 · 하이앵글 전신 · 흰 모피 코트 (화보집 2:3)",
        "setName": "세라 겨울 궁전 화보집",
        "purpose": "photobook",
        "shot": "full",
        "ratio": "2:3 (1200×1800)",
        "resolution": "1200×1800",
        "tags": ["화보집", "2:3", "궁전", "겨울", "전신", "세트"],
        "body": "NijiSIS, masterpiece, very aesthetic, semi-realistic anime fashion editorial.\n\nThe camera stands on a raised step at the top of a marble staircase, above her eye line and tilted gently down along a long pale gallery of frosted windows, with the polished stone landing and the lower steps spreading out in front of her.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist,\n\nher whole standing figure fits in the frame with clear space above her hair, she waits with one gloved hand on the marble balustrade and her chin turned over her shoulder,\n\nwearing a white fur-trimmed coat over a floor-length black velvet gown, and her black heels are set square on the marble landing with a narrow strip of stone below them, her breath faint in the cold air and the tall windows doubling her shadow on the floor.\n\ntasteful non-explicit fashion framing, every garment stays fully in place and opaque, cold pale daylight with a faint frost haze. Her proportions are 7.5 heads tall with a natural head size."
      }
    ],
    "rin": [
      {
        "id": "WP-RN01",
        "title": "심야 개러지 · 공구 벽 앞 · 렌치를 든 손 (모바일 9:16)",
        "setName": "린 크림슨 개러지 팩",
        "purpose": "mobile",
        "shot": "mobile",
        "ratio": "9:16 (1080×1920)",
        "resolution": "1080×1920",
        "tags": ["모바일", "9:16", "개러지", "공구", "밤", "세트"],
        "body": "NijiSIS, masterpiece, very aesthetic, semi-realistic anime fashion editorial.\n\nThe camera stands at her eye height several paces back with a level lens and frames her low in the picture, leaving generous upper negative space and a clean dark ceiling above the open bay doors.\n\nA woman in her mid-20s with layered deep-crimson hair, choppy bangs, sharp golden eyes, silver ear piercings, clear matte skin with no oily sheen, an athletic hourglass figure with a full bust and a defined waist,\n\nframed from the crown of her head to mid-thigh as she leans one hip against a steel workbench,\n\na chrome wrench held loosely in her right hand and her left thumb hooked in the pocket of charcoal work trousers, wearing an open cropped black moto jacket over a fitted white ribbed tank, a red bandana knotted at her throat and black lace-up boots below the frame,\n\nher head tilted and her eyes on the lens with a flat unimpressed look,\n\ntool cabinets and a wall-mounted rack of wrenches drawn in shallow focus behind her, one hanging work lamp lighting her from the left.\n\ntasteful non-explicit fashion framing, every garment stays fully in place and opaque, cool garage light with warm lamp pools. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-RN02",
        "title": "비 오는 네온 카페 · 창가 부스 · 컵을 감싼 두 손 (모바일 9:16)",
        "setName": "린 네온 카페 팩",
        "purpose": "mobile",
        "shot": "mobile",
        "ratio": "9:16 (1080×1920)",
        "resolution": "1080×1920",
        "tags": ["모바일", "9:16", "카페", "비", "창가", "세트"],
        "body": "NijiSIS, masterpiece, very aesthetic, semi-realistic anime fashion editorial.\n\nThe camera sits across the booth at her eye height, keeping her in the lower half of the frame with generous upper negative space and the clean upper pane of the rain-streaked window above her.\n\nA woman in her mid-20s with layered deep-crimson hair, choppy bangs, sharp golden eyes, silver ear piercings, clear matte skin with no oily sheen, an athletic hourglass figure with a full bust and a defined waist,\n\nframed from the top of her hair to just below her knees,\n\nshe slides one knee up onto the vinyl bench and hugs it with her free arm while both hands wrap a warm ceramic cup,\n\nwearing an oversized charcoal knit sweater that slips off one shoulder over a fitted black camisole, dark denim shorts and ankle socks, her cheek half-buried in the sweater collar and her eyes narrowed at the lens over the cup,\n\ncondensation drawn in her breath on the glass and blurred neon signage running down the street outside.\n\ntasteful non-explicit fashion framing, every garment stays fully in place and opaque, soft rain light on one side and low warm reflected color. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-RN03",
        "title": "젖은 주차 램프 · 스포츠카 보닛 · 오른쪽 3분의 1 (PC 16:9)",
        "setName": "린 나이트 드라이브 데스크",
        "purpose": "desktop",
        "shot": "wide",
        "ratio": "16:9 (1920×1080)",
        "resolution": "1920×1080",
        "tags": ["PC", "16:9", "자동차", "주차장", "밤", "데스크", "세트"],
        "body": "NijiSIS, masterpiece, very aesthetic, semi-realistic anime fashion editorial.\n\nWide cinematic framing across an empty rooftop parking ramp at night, with the subject positioned on the right third leaving clean left desktop icon space,\n\nframed from the crown of her head to her knees.\n\nA woman in her mid-20s with layered deep-crimson hair, choppy bangs, sharp golden eyes, silver ear piercings, clear matte skin with no oily sheen, an athletic hourglass figure with a full bust and a defined waist,\n\nshe sits back on the warm hood of a matte-black coupe with both hands braced behind her on the metal and her legs crossed at the ankle,\n\na bomber jacket worn open over a fitted white tank, black cargo trousers and pointed boots hanging just off the frame line,\n\nher face turned to the lens with a slow confident half-smile and the wind moving her bangs,\n\nthe empty ramp and the low skyline stretching away to the left with a few distant lights, wet asphalt mirroring the ramp lamps.\n\ntasteful non-explicit fashion framing, every garment stays fully in place and opaque, cold sodium light with deep blue shadow. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-RN04",
        "title": "황혼 옥상 · 난간에 기대 전신 · 바람에 흩날리는 머리 (화보집 2:3)",
        "setName": "린 황혼 옥상 화보집",
        "purpose": "photobook",
        "shot": "full",
        "ratio": "2:3 (1200×1800)",
        "resolution": "1200×1800",
        "tags": ["화보집", "2:3", "옥상", "황혼", "전신", "세트"],
        "body": "NijiSIS, masterpiece, very aesthetic, semi-realistic anime fashion editorial.\n\nThe camera looks down from the rooftop stair housing, above her eye line and tilted gently down across a wide concrete roof, with the parapet and the gravel surface running away beneath her.\n\nA woman in her mid-20s with layered deep-crimson hair, choppy bangs, sharp golden eyes, silver ear piercings, clear matte skin with no oily sheen, an athletic hourglass figure with a full bust and a defined waist,\n\nher whole figure fits in the frame as she leans both forearms on the parapet and looks out over the city with her chin lifted, her hair blowing back across one cheek,\n\nwearing a long camel trench coat left open over a black ribbed turtleneck, straight dark trousers and black leather boots set apart on the gravel with the rooftop ledge and a strip of tar below them, a paper cup and a folded jacket resting beside her elbow.\n\ntasteful non-explicit fashion framing, every garment stays fully in place and opaque, warm low sun rimming her shoulders and cooling into dusk. Her proportions are 7.5 heads tall with a natural head size."
      }
    ],
    "sena": [
      {
        "id": "WP-SN01",
        "title": "레몬 테라스 · 크림 새틴 드레스 원피스 · 유리잔을 든 옆모습 (모바일 9:16)",
        "setName": "세나 레몬 선셋 팩",
        "purpose": "mobile",
        "shot": "mobile",
        "ratio": "9:16 (1080×1920)",
        "resolution": "1080×1920",
        "tags": ["모바일", "9:16", "테라스", "레몬", "노을", "세트"],
        "body": "NijiSIS, masterpiece, very aesthetic, semi-realistic anime fashion illustration.\n\nThe camera rests on the balcony table at her seated eye height and places her low in the frame, leaving generous upper negative space and a clean open sky above the railing. Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons,\n\nframed from the crown of her head to her knees as she sits sideways on a wicker chair with her ankles crossed and one elbow on the rail, a frosted glass of lemonade held at chest height in one hand and a wedge of lemon between two fingers of the other,\n\nwearing a cream ribbed satin dress that ends at mid-thigh with a thin knit cardigan slipping off both shoulders, potted lemon trees and a folded parasol behind her.\n\ntasteful non-explicit fashion framing, every garment stays fully in place and opaque, soft late-afternoon light with warm haze. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-SN02",
        "title": "봄날 온실 · 오른쪽 3분의 1 · 물뿌리개를 든 손 (PC 16:9)",
        "setName": "세나 봄날 온실 데스크",
        "purpose": "desktop",
        "shot": "wide",
        "ratio": "16:9 (1920×1080)",
        "resolution": "1920×1080",
        "tags": ["PC", "16:9", "온실", "봄", "데스크", "세트"],
        "body": "NijiSIS, masterpiece, very aesthetic, semi-realistic anime fashion illustration.\n\nWide cinematic framing down the length of a small glass greenhouse, with the subject positioned on the right third leaving clean left desktop icon space,\n\nframed from the crown of her head to just below her knees. Sena,\n\na 24-year-old woman with a short layered peach-pink bob ending at her jaw, softly split bangs and curled ends, turquoise almond eyes, warm peach blush and a small gold sunburst hair clip at her left temple,\n\na full bust,\n\nnarrow waist, glossy pastel lemon-yellow manicured nails and clear matte skin with no plastic gloss, no long ponytail, no trailing hair ribbons,\n\nshe stands between two long benches of seedlings with a copper watering can tipped in one hand and the other lifting a broad leaf aside,\n\nwearing a light canvas apron over a white cotton blouse with the sleeves rolled to the elbow, and her brown ankle boots are set square on the wet brick path below her, a wooden stool and coiled hose to the left and rows of green shoots running into the glass.\n\ntasteful non-explicit fashion framing, every garment stays fully in place and opaque, spring daylight filtering green through the panes. Her proportions are 7.5 heads tall with a natural head size."
      }
    ]
  },
  "prettyline": {
    "noa": [
      {
        "id": "WP-NO01",
        "title": "화이트 아틀리에 · 이젤 옆에 선 정면 · 코발트 팔레트 (모바일 9:16)",
        "setName": "노아 화이트 아틀리에 팩",
        "purpose": "mobile",
        "shot": "mobile",
        "ratio": "9:16 (1080×1920)",
        "resolution": "1080×1920",
        "tags": ["모바일", "9:16", "아틀리에", "이젤", "코발트", "세트"],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\na cool confident early-20s woman, long glossy jet-black wavy hair with airy wispy bangs, sharp cobalt-blue eyes, thin silver chain earrings, clear porcelain skin, curvy figure with a full bust and narrow waist,\n\nthe camera faces her at eye height a few steps back and leaves generous upper negative space, a clean white paper sky hanging above the drawn studio wall,\n\nframed from the top of her hair to mid-thigh,\n\nshe stands beside a wooden easel with one hip cocked and a slim cobalt-blue paintbrush held between two fingers at her waist,\n\nwearing a white painter smock with the sleeves shoved to the elbow over a black turtleneck, black slim trousers and white canvas sneakers, a loose strand of hair tucked behind her ear on the viewer's right and her mouth pulled to one side in a wry little smile,\n\na stack of blank canvases and a jar of cobalt-blue brushes drawn in thin outline behind her, the entire palette kept to black, white, silver and cobalt-blue.\n\ntasteful non-explicit fashion framing, every garment stays fully in place and opaque, flat white daylight, limited monochrome and cobalt-blue color palette. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-NO02",
        "title": "종이 스카이라인 · 오른쪽 3분의 1 · 스케치북을 안은 자세 (PC 16:9)",
        "setName": "노아 코발트 스카이 데스크",
        "purpose": "desktop",
        "shot": "wide",
        "ratio": "16:9 (1920×1080)",
        "resolution": "1920×1080",
        "tags": ["PC", "16:9", "스카이라인", "스케치북", "코발트", "데스크"],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\na cool confident early-20s woman, long glossy jet-black wavy hair with airy wispy bangs, sharp cobalt-blue eyes, thin silver chain earrings, clear porcelain skin, curvy figure with a full bust and narrow waist, wide cinematic framing across a rooftop sketched in thin black ink lines, with the subject positioned on the right third leaving clean left desktop icon space,\n\nframed from the crown of her head to her knees,\n\nshe stands at the parapet with a spiral sketchbook hugged flat against her chest and a cobalt-blue pencil tucked over one ear, her shoulder turned so she looks back at the lens over it, wearing an oversized white shirt with the sleeves rolled and the tails loose over a black tank and black wide-leg trousers, her hair lifting on the drawn wind,\n\nthe paper city skyline stepping down toward the left edge with a single cobalt-blue water tower as the only spot of color.\n\ntasteful non-explicit fashion framing, every garment stays fully in place and opaque, flat white daylight, limited monochrome and cobalt-blue color palette. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-NO03",
        "title": "코발트 유리 온실 · 하이앵글 전신 · 물뿌리개 (화보집 2:3)",
        "setName": "노아 코발트 온실 화보집",
        "purpose": "photobook",
        "shot": "full",
        "ratio": "2:3 (1200×1800)",
        "resolution": "1200×1800",
        "tags": ["화보집", "2:3", "온실", "전신", "코발트", "세트"],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\na cool confident early-20s woman, long glossy jet-black wavy hair with airy wispy bangs, sharp cobalt-blue eyes, thin silver chain earrings, clear porcelain skin, curvy figure with a full bust and narrow waist,\n\nthe camera looks down from a small iron stair inside a line-drawn glasshouse, above her eye line and tilted gently down the rows of pots,\n\nher whole figure fits in a 2:3 frame as she walks the tiled aisle with a long-spouted watering can swinging at her side, her chin turned up toward the glass roof and her eyes catching the lens,\n\nwearing a white knit vest over a black long-sleeve top, a black midi skirt and white lace-up shoes set heel to toe on the drawn tiles with a strip of floor below them,\n\ncobalt-blue glass panes framing the whole roof and a cobalt-blue watering can held at her hip completing the two-color accent.\n\ntasteful non-explicit fashion framing, every garment stays fully in place and opaque, flat white daylight through the panes, limited monochrome and cobalt-blue color palette. Her proportions are 7.5 heads tall with a natural head size."
      }
    ],
    "vera": [
      {
        "id": "WP-VE01",
        "title": "겨울 창가 · 무릎 담요 · 에메랄드 머그 (모바일 9:16)",
        "setName": "베라 윈터 윈도 팩",
        "purpose": "mobile",
        "shot": "mobile",
        "ratio": "9:16 (1080×1920)",
        "resolution": "1080×1920",
        "tags": ["모바일", "9:16", "겨울", "창가", "에메랄드", "세트"],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\na poised elegant mid-20s woman, long straight pale platinum-blonde hair with airy see-through bangs, vivid emerald-green eyes, emerald drop earrings and a fine silver chain necklace, clear porcelain skin, curvy figure with a full bust and narrow waist,\n\nthe camera faces her at eye height on a window seat and leaves generous upper negative space, a clean blank pane of drawn glass above her,\n\nframed from the top of her hair to mid-calf, she sits with her knees drawn to one side under a folded wool blanket and both hands cupped around an emerald-green mug, wearing a white cashmere turtleneck and black straight trousers,\n\nher long hair falling over one shoulder and her eyes lifting from the mug to the lens with a faint patient smile,\n\nblack ink frost branching in the corners of the window and exactly one emerald-green ribbon tied at the curtain.\n\ntasteful non-explicit fashion framing, every garment stays fully in place and opaque, flat white winter daylight, limited monochrome and emerald-green color palette. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-VE02",
        "title": "에메랄드 서재 · 오른쪽 3분의 1 · 책등에 손을 얹은 자세 (PC 16:9)",
        "setName": "베라 에메랄드 서재 데스크",
        "purpose": "desktop",
        "shot": "wide",
        "ratio": "16:9 (1920×1080)",
        "resolution": "1920×1080",
        "tags": ["PC", "16:9", "서재", "책장", "에메랄드", "데스크"],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\na poised elegant mid-20s woman, long straight pale platinum-blonde hair with airy see-through bangs, vivid emerald-green eyes, emerald drop earrings and a fine silver chain necklace, clear porcelain skin, curvy figure with a full bust and narrow waist, wide cinematic framing down a tall library, with the subject positioned on the right third leaving clean left desktop icon space,\n\nframed from the crown of her head to her knees, she stands at the end of a shelf with one finger resting on the spine of a book and her cheek turned toward the lens,\n\nwearing a black turtleneck under a white wool blazer and a black pleated skirt, her hair tucked behind her ear on the viewer's right with the emerald drop earring catching the light,\n\nthe shelves drawn in dense black hatching with one emerald-green book lying flat on a reading stand beside her.\n\ntasteful non-explicit fashion framing, every garment stays fully in place and opaque, flat white daylight from a high window, limited monochrome and emerald-green color palette. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-VE03",
        "title": "에메랄드 정원 · 하이앵글 전신 · 긴 드레스 자락 (화보집 2:3)",
        "setName": "베라 에메랄드 가든 화보집",
        "purpose": "photobook",
        "shot": "full",
        "ratio": "2:3 (1200×1800)",
        "resolution": "1200×1800",
        "tags": ["화보집", "2:3", "정원", "전신", "에메랄드", "세트"],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\na poised elegant mid-20s woman, long straight pale platinum-blonde hair with airy see-through bangs, vivid emerald-green eyes, emerald drop earrings and a fine silver chain necklace, clear porcelain skin, curvy figure with a full bust and narrow waist,\n\nthe camera looks down from a garden step, above her eye line and tilted gently down across a hedge-lined gravel walk,\n\nher whole figure fits in the frame as she turns mid-step with the long skirt of a black dress swinging out at her ankles, one gloved hand lifting the hem and the other holding a pair of white gloves, her chin over her shoulder and her eyes on the lens, her white heeled boots set one ahead of the other on the drawn gravel with a strip of pale ground below them, topiary drawn in tight ink curls on both sides and a single emerald-green butterfly resting on the hedge.\n\ntasteful non-explicit fashion framing, every garment stays fully in place and opaque, flat white daylight, limited monochrome and emerald-green color palette. Her proportions are 7.5 heads tall with a natural head size."
      }
    ],
    "kira": [
      {
        "id": "WP-KI01",
        "title": "크림슨 커튼 · 무대 뒤 대기 · 어깨에 두른 재킷 (모바일 9:16)",
        "setName": "키라 크림슨 커튼 팩",
        "purpose": "mobile",
        "shot": "mobile",
        "ratio": "9:16 (1080×1920)",
        "resolution": "1080×1920",
        "tags": ["모바일", "9:16", "무대", "커튼", "크림슨", "세트"],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\na mature mid-20s alluring woman with tall slender hourglass proportions, voluptuous curvy figure, large bust, slim narrow waist, sleek jet-black layered bob hair with silver-white inner streaks, sharp defined jawline, and hypnotic crimson-red eyes, silver cross choker and ear cuffs,\n\nthe camera faces her at eye height in the wings of a stage and leaves generous upper negative space, a clean black curtain rising out of frame above her,\n\nframed from the top of her hair to mid-thigh, she leans one shoulder against a stage rope with her arms folded and her chin dipped, a black satin blazer hanging off one shoulder over a fitted black high-neck top and black tailored trousers, her bob swinging forward across one eye,\n\nher eyes lifting to the lens with a flat daring look,\n\nthick crimson-red curtains drawn in heavy ink folds behind her and a single crimson-red stage light glowing at the rope knot.\n\ntasteful non-explicit fashion framing, every garment stays fully in place and opaque, flat white work light, limited monochrome and crimson-red color palette. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-KI02",
        "title": "크림슨 스포트라이트 · 무대 중앙 전신 · 장갑을 벗는 손 (화보집 2:3)",
        "setName": "키라 크림슨 스포트라이트 화보집",
        "purpose": "photobook",
        "shot": "full",
        "ratio": "2:3 (1200×1800)",
        "resolution": "1200×1800",
        "tags": ["화보집", "2:3", "무대", "스포트라이트", "전신", "세트"],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\na mature mid-20s alluring woman with tall slender hourglass proportions, voluptuous curvy figure, large bust, slim narrow waist, sleek jet-black layered bob hair with silver-white inner streaks, sharp defined jawline, and hypnotic crimson-red eyes, silver cross choker and ear cuffs,\n\nthe camera looks down from the first balcony row, above her eye line and tilted gently down onto the empty stage,\n\nher whole figure fits in the frame as she stands alone in a white spotlight and peels one long black evening glove from her fingers, her chin lifted toward the balcony and her mouth curved in a private smile,\n\nwearing a fitted black velvet gown with a high neckline and long sleeves, the skirt pooling at her ankles, her black heels set together on the drawn boards with a strip of stage floor and a coiled cable below them,\n\nexactly one crimson-red bloom lying on the boards near the front, everything else drawn in black hatching. tasteful non-explicit fashion framing, every garment stays fully in place and opaque, flat white spotlight, limited monochrome and crimson-red color palette. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-KI03",
        "title": "흑백 커튼콜 · 마지막 인사 · 눈을 감은 미소 (화보집 2:3)",
        "setName": "키라 흑백 커튼콜 화보집",
        "purpose": "photobook",
        "shot": "full",
        "ratio": "2:3 (1200×1800)",
        "resolution": "1200×1800",
        "tags": ["화보집", "2:3", "커튼콜", "흑백", "전신", "세트"],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\na mature mid-20s alluring woman with tall slender hourglass proportions, voluptuous curvy figure, large bust, slim narrow waist, sleek jet-black layered bob hair with silver-white inner streaks, sharp defined jawline, and hypnotic crimson-red eyes, silver cross choker and ear cuffs,\n\nthe camera stands at the back of the stage a step above her, above her eye line and tilted gently down through the parting curtains,\n\nher whole figure fits in the frame as she bends forward in a slow curtain-call bow with both hands crossed at her waist, her eyes closed and her smile small and satisfied,\n\nwearing a simple black long-sleeve gown with a full skirt that sweeps the floor, her white heeled shoes set together on the boards with the hem and a strip of stage floor below them,\n\nthe curtains falling in heavy black ink folds on both sides and exactly one crimson-red bloom pinned at her shoulder as the only color,\n\neverything else drawn in black hatching and white paper.\n\ntasteful non-explicit fashion framing, every garment stays fully in place and opaque, flat white house light, limited monochrome and crimson-red color palette. Her proportions are 7.5 heads tall with a natural head size."
      }
    ]
  },
  "lineart": {
    "sion": [
      {
        "id": "WP-SI01",
        "title": "아이스 랩 · 시험관을 든 정면 · 서리 낀 창 (모바일 9:16)",
        "setName": "시온 아이스 랩 팩",
        "purpose": "mobile",
        "shot": "mobile",
        "ratio": "9:16 (1080×1920)",
        "resolution": "1080×1920",
        "tags": ["모바일", "9:16", "실험실", "시험관", "아이스시안", "세트"],
        "body": "masterpiece, very aesthetic, zidiusArt, modern Japanese pop-street anime illustration, crisp clean black ink lineart with sharp delicate contours and detailed eyelashes, clean flat cel shading with crisp sunlit diagonal shadows and subtle hair tone gradations, vertical 9:16 frame.\n\nThe camera stands two paces back, level with her eyes, with the flat compression of an 85mm; the frame runs from a hand’s width above her hair to her waistline, and the window’s horizontal transom crosses behind her.\n\nSion, a calm reserved early-20s woman, mature female, chin-length silver-white layered bob with blunt bangs, hypnotic ice-cyan spiral eyes, black teardrop earrings and a studded black choker, curvy voluptuous figure with large breasts, a large heavy bust, narrow waist, wide hips and soft glamorous hourglass silhouette\n\nFramed from the top of her hair to mid-thigh. She stands with exactly one glass test tube held up at eye level in one hand and her other hand flat on the bench, wearing a white lab coat over a fitted black turtleneck and black slim trousers, her head tilted a degree and her eyes fixed on the lens with a cool unreadable calm. Her proportions are 7.5 heads tall with a natural head size.\n\nHer lips stay closed; her gaze goes past the frame to the far side of the room, and her head tips a little to one side.\n\nThe camera faces her at eye height across a lab bench and leaves generous upper negative space, a clean frosted window above the bench.\n\nracks and glassware drawn as clean ink shapes with ice-cyan liquid catching the light, the whole palette limited to white, black, gray and ice-cyan, and the glass behind her answers it as a pale doubled edge. Quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear ice-cyan accent on eyes, nails, and the thin edge of her choker, clean sunlit atmosphere.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. -text, -watermark"
      },
      {
        "id": "WP-SI02",
        "title": "프로스트 랩 · 오른쪽 3분의 1 · 서류를 든 자세 (PC 16:9)",
        "setName": "시온 프로스트 랩 데스크",
        "purpose": "desktop",
        "shot": "wide",
        "ratio": "16:9 (1920×1080)",
        "resolution": "1920×1080",
        "tags": ["PC", "16:9", "실험실", "서류", "아이스시안", "데스크"],
        "body": "masterpiece, very aesthetic, zidiusArt, modern Japanese pop-street anime illustration, crisp clean black ink lineart with sharp delicate contours and detailed eyelashes, clean flat cel shading with crisp sunlit diagonal shadows and subtle hair tone gradations, horizontal 16:9 frame.\n\nThe camera stands across the room, level with her eyes, with the flat compression of a 35mm; the frame runs from a hand’s width above her hair to both shoes and the floor around them, and the desk line running across the room crosses behind her.\n\nSion, a calm reserved early-20s woman, mature female, chin-length silver-white layered bob with blunt bangs, hypnotic ice-cyan spiral eyes, black teardrop earrings and a studded black choker, curvy voluptuous figure with large breasts, a large heavy bust, narrow waist, wide hips and soft glamorous hourglass silhouette\n\nWearing a fitted white lab coat left open over a black high-neck top and charcoal wide-leg trousers. Framed from the crown of her head to her knees, she stands at a stainless bench with a clipboard held against her waist in one hand and a pen tapped against the other palm, her head turned over one shoulder to the lens. Her proportions are 7.5 heads tall with a natural head size.\n\nHer lips stay closed; her gaze rests on what her hands are doing, and her chin stays level.\n\nWide cinematic framing down a long laboratory aisle, with the subject positioned on the right third leaving clean left desktop icon space.\n\nthe benches and fume hoods drawn in bold ink perspective with ice-cyan monitor glow stepping away to the left, and the wall behind her takes it as a quiet second tone. Quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear ice-cyan accent on eyes, nails, and the thin edge of her choker, clean sunlit atmosphere.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. -text, -watermark"
      },
      {
        "id": "WP-SI03",
        "title": "아이스 시안 스튜디오 · 하이앵글 전신 · 검은 스툴 (화보집 2:3)",
        "setName": "시온 아이스 시안 스튜디오 화보집",
        "purpose": "photobook",
        "shot": "full",
        "ratio": "2:3 (1200×1800)",
        "resolution": "1200×1800",
        "tags": ["화보집", "2:3", "스튜디오", "전신", "아이스시안", "세트"],
        "body": "masterpiece, very aesthetic, zidiusArt, modern Japanese pop-street anime illustration, crisp clean black ink lineart with sharp delicate contours and detailed eyelashes, clean flat cel shading with crisp sunlit diagonal shadows and subtle hair tone gradations, vertical 2:3 frame.\n\nThe camera stands four paces back, level with her eyes, with the flat compression of a 50mm; the frame runs from the top of her head with a little air above it to both shoes and a strip of floor beneath them, and the seamless backdrop’s soft lower fold crosses behind her.\n\nSion, a calm reserved early-20s woman, mature female, chin-length silver-white layered bob with blunt bangs, hypnotic ice-cyan spiral eyes, black teardrop earrings and a studded black choker, curvy voluptuous figure with large breasts, a large heavy bust, narrow waist, wide hips and soft glamorous hourglass silhouette\n\nWearing a fitted black sleeveless ribbed knit and a white wide-leg trouser with black pointed shoes set apart on the paper floor with a strip of white ground below them. Her whole figure fits in the frame as she stands beside a low black stool with one hand resting on its seat and her hip pushed out, her chin lifted and her eyes on the lens with the smallest lift of one brow. Exactly one ice-cyan gel light standing at the edge of the sweep and throwing a long flat shadow. Her proportions are 7.5 heads tall with a natural head size.\n\nHer lips stay closed; her gaze rests on what her hands are doing, and her head tips a little to one side.\n\nThe camera looks down from a high studio platform, above her eye line and tilted gently down onto a white cyclorama.\n\nOne cool key from her left runs a crisp edge down her arm and across the seamless backdrop’s soft lower fold, and the floor bounces a white pool back under her. Quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear ice-cyan accent on eyes, nails, and the thin edge of her choker, clean dry studio air.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. -text, -watermark"
      }
    ],
    "ao": [
      {
        "id": "WP-AO01",
        "title": "코발트 테라스 · 유리병을 든 정면 · 오후 햇살 (모바일 9:16)",
        "setName": "아오 코발트 테라스 팩",
        "purpose": "mobile",
        "shot": "mobile",
        "ratio": "9:16 (1080×1920)",
        "resolution": "1080×1920",
        "tags": ["모바일", "9:16", "테라스", "코발트", "여름", "세트"],
        "body": "masterpiece, very aesthetic, zidiusArt, modern Japanese pop-street anime illustration, crisp clean black ink lineart with sharp delicate contours and detailed eyelashes, clean flat cel shading with crisp sunlit diagonal shadows and subtle hair tone gradations, vertical 9:16 frame.\n\nWearing a fitted white sleeveless turtleneck tucked into black wide-leg trousers with a thin cobalt-blue belt, a calm confident smile and her eyes straight on the lens; the frame runs from just above the crown of her hair to her waistline.\n\nAo, a confident early-20s fashion model, dark-navy hair in a high ponytail with blunt bangs, hypnotic cobalt-blue spiral eyes, small cobalt-blue ear cuffs and a thin blue choker, curvy voluptuous figure with a large heavy bust, narrow waist and glamorous hourglass silhouette\n\nFramed from the top of her hair to mid-thigh. She stands with one hand on the terrace rail and a chilled cobalt-blue glass bottle held low in the other, her weight on one hip and her ponytail lifting over her shoulder. Her proportions are 7.5 heads tall with a natural head size.\n\nHer mouth keeps a soft, easy curve; her gaze goes past the frame to the far side of the room, and her chin stays level.\n\nThe camera faces her at eye height on a white rooftop terrace and leaves generous upper negative space, a clean white sky above the rail.\n\nthe rail and exactly one potted plant drawn in bold ink with cobalt-blue shadow shapes on the white floor, and the glass behind her answers it as a pale doubled edge. Quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear cobalt-blue accent on eyes, nails, and the small cobalt enamel of her ear cuff, clean sunlit atmosphere.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. -text, -watermark"
      },
      {
        "id": "WP-AO02",
        "title": "코발트 루프탑 · 오른쪽 3분의 1 · 바람에 넘긴 머리 (PC 16:9)",
        "setName": "아오 코발트 루프탑 데스크",
        "purpose": "desktop",
        "shot": "wide",
        "ratio": "16:9 (1920×1080)",
        "resolution": "1920×1080",
        "tags": ["PC", "16:9", "루프탑", "코발트", "데스크", "세트"],
        "body": "masterpiece, very aesthetic, zidiusArt, modern Japanese pop-street anime illustration, crisp clean black ink lineart with sharp delicate contours and detailed eyelashes, clean flat cel shading with crisp sunlit diagonal shadows and subtle hair tone gradations, horizontal 16:9 frame.\n\nThe camera stands across the room, a step behind her shoulder line, level, with the flat compression of a 35mm; the frame runs from just above the crown of her hair to both shoes and the floor around them, and the parapet’s flat top edge crosses behind her.\n\nAo, a confident early-20s fashion model, dark-navy hair in a high ponytail with blunt bangs, hypnotic cobalt-blue spiral eyes, small cobalt-blue ear cuffs and a thin blue choker, curvy voluptuous figure with a large heavy bust, narrow waist and glamorous hourglass silhouette\n\nShe turns from the rail with one hand pushing her ponytail back over her shoulder and a cobalt-blue folder tucked under her other arm, wearing a cropped cobalt-blue denim jacket over a white tank and black cigarette trousers. Framed from the crown of her head to her knees. Her proportions are 7.5 heads tall with a natural head size.\n\nHer lips stay closed; her gaze goes past the frame to the far side of the room, and her chin stays level.\n\nWide cinematic framing across a white rooftop with a water tower drawn at the far left, with the subject positioned on the right third leaving clean left desktop icon space. The sky held as flat white with the tower and rail in bold ink.\n\nOne high sun cuts down past the edge of the roof and drops a hard shape over the parapet’s flat top edge and her arm, and the bright wall beside her throws it back. Quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear cobalt-blue accent on eyes, nails, and the small cobalt enamel of her ear cuff, clean sunlit atmosphere.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. -text, -watermark"
      },
      {
        "id": "WP-AO03",
        "title": "코발트 런웨이 · 하이앵글 전신 · 마지막 스텝 (화보집 2:3)",
        "setName": "아오 코발트 런웨이 화보집",
        "purpose": "photobook",
        "shot": "full",
        "ratio": "2:3 (1200×1800)",
        "resolution": "1200×1800",
        "tags": ["화보집", "2:3", "런웨이", "전신", "코발트", "세트"],
        "body": "masterpiece, very aesthetic, zidiusArt, modern Japanese pop-street anime illustration, crisp clean black ink lineart with sharp delicate contours and detailed eyelashes, clean flat cel shading with crisp sunlit diagonal shadows and subtle hair tone gradations, vertical 2:3 frame.\n\nThe camera stands four paces back, level with her eyes, with the flat compression of a 50mm; the frame runs from just above the crown of her hair to both shoes and a strip of floor beneath them, and the rail’s top bar crosses behind her.\n\nAo, a confident early-20s fashion model, dark-navy hair in a high ponytail with blunt bangs, hypnotic cobalt-blue spiral eyes, small cobalt-blue ear cuffs and a thin blue choker, curvy voluptuous figure with a large heavy bust, narrow waist and glamorous hourglass silhouette\n\nWearing a fitted cobalt-blue satin dress under a white oversized blazer shrugged to her elbows, and her white pointed heels are set one behind the other on the catwalk with a strip of pale floor below them, a row of empty white chairs drawn in bold ink along the left. Her whole figure fits in the frame as she takes her last step with one hand on her hip and the other loose at her side, her chin high and her eyes straight down the lens with a small cool smile. Her proportions are 7.5 heads tall with a natural head size.\n\nHer mouth keeps a soft, easy curve; her gaze rests on what her hands are doing, and her head tips a little to one side.\n\nThe camera looks down from the end of a raised runway, above her eye line and tilted gently down along the white catwalk.\n\nOne bright sun from her right runs a clean edge along her sleeve and the rail’s top bar, and the standing surfaces bounce a wide wash back up. Quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear cobalt-blue accent on eyes, nails, and the small cobalt enamel of her ear cuff, clean sunlit atmosphere.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. -text, -watermark"
      }
    ],
    "minty": [
      {
        "id": "WP-MN01",
        "title": "민트 아케이드 · 동전을 든 손 · 기계 불빛 (모바일 9:16)",
        "setName": "민티 민트 아케이드 팩",
        "purpose": "mobile",
        "shot": "mobile",
        "ratio": "9:16 (1080×1920)",
        "resolution": "1080×1920",
        "tags": ["모바일", "9:16", "오락실", "동전", "민트", "세트"],
        "body": "masterpiece, very aesthetic, zidiusArt, modern Japanese pop-street anime illustration, crisp clean black ink lineart with sharp delicate contours and detailed eyelashes, clean flat cel shading with crisp sunlit diagonal shadows and subtle hair tone gradations, vertical 9:16 frame.\n\nShe stands half-turned at a cabinet with exactly one coin balanced on her thumb and her other hand resting flat on the control panel, her chin tipped down and her eyes flicking up to the lens with a teasing grin; the frame runs from just above the crown of her hair to her waistline.\n\nMinty, a playful mischievous early-20s adult woman, mature female, ash-mint hair in twin low buns with loose framing strands, hypnotic mint-green spiral eyes, a tiny star sticker on one cheek and black nails, slender build\n\nFramed from the top of her head to mid-thigh. Wearing a mint-green zip cardigan left open over a fitted charcoal tee and black straight jeans. The cabinet screens drawn as flat white shapes with mint-green glow spilling onto her shoulder and the floor. Her proportions are 7.5 heads tall with a natural head size.\n\nA grin pulls at one corner of her mouth; her gaze rests on what her hands are doing, and her chin stays level.\n\nThe camera faces her at eye height between two arcade cabinets and leaves generous upper negative space, a clean dark ceiling and a blank marquee above her.\n\nOne coloured sign throws a hard diagonal across the mirror frames and shelf edges and her shoulder, and the dark room holds it as a single bright bar. Quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear seafoam-mint accent on eyes, nails, and the star sticker on her cheek, clean quiet night air.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. -text, -watermark"
      },
      {
        "id": "WP-MN02",
        "title": "민트 스티커 부스 · 네 컷 앞 · 장난스러운 브이 (화보집 2:3)",
        "setName": "민티 민트 스티커 화보집",
        "purpose": "photobook",
        "shot": "full",
        "ratio": "2:3 (1200×1800)",
        "resolution": "1200×1800",
        "tags": ["화보집", "2:3", "스티커", "네컷", "전신", "민트", "세트"],
        "body": "masterpiece, very aesthetic, zidiusArt, modern Japanese pop-street anime illustration, crisp clean black ink lineart with sharp delicate contours and detailed eyelashes, clean flat cel shading with crisp sunlit diagonal shadows and subtle hair tone gradations, vertical 2:3 frame.\n\nThe camera stands four paces back, a step behind her shoulder line, level, with the flat compression of a 50mm; the frame runs from just above the crown of her hair to both shoes and a strip of floor beneath them, and the counter’s front edge crosses behind her.\n\nMinty, a playful mischievous early-20s adult woman, mature female, ash-mint hair in twin low buns with loose framing strands, hypnotic mint-green spiral eyes, a tiny star sticker on one cheek and black nails, slender build\n\nWearing an oversized mint-green hoodie over a black mini skirt and black canvas shoes set toe to toe on the tiled floor with a strip of tile below them. The camera faces the sticker booth from a step back at her eye height with a level lens. Her whole figure fits in the frame as she leans out of the curtain with one hand pulling it aside and the other flashing a small peace sign at her chin, one knee bent and her weight on the other leg. Her proportions are 7.5 heads tall with a natural head size.\n\nHer lips stay closed; her gaze rests on what her hands are doing, and her chin stays level.\n\nThe four-panel screen drawn as flat white squares behind her with one mint-green panel glowing, a strip of photo stickers curling from the machine slot.\n\nOne shaft of afternoon sun reaches the counter’s front edge and her shoulder through a gap in the frame, and the bright surfaces behind her carry it as a second glow. Quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear seafoam-mint accent on eyes, nails, and the star sticker on her cheek, clean sunlit atmosphere.\n\nTasteful non-explicit framing, every garment stays fully in place and opaque. -text, -watermark"
      }
    ]
  },
  "colorline": {
    "dain": [
      {
        "id": "WP-DA01",
        "title": "종이 공방 · 물레 옆에 앉은 정면 · 흙 묻은 손 (모바일 9:16)",
        "setName": "다인 종이 공방 팩",
        "purpose": "mobile",
        "shot": "mobile",
        "ratio": "9:16 (1080×1920)",
        "resolution": "1080×1920",
        "tags": ["모바일", "9:16", "공방", "도예", "슬레이트", "세트"],
        "body": "Colorful Line Art, masterpiece, very aesthetic, partially colored, color trace, clean white paper background.\n\nDain, a gorgeous young Korean woman in her mid-20s, cool-tempered and quietly self-possessed, with delicate refined facial features, symmetrical anime beauty, large expressive dark ash-grey eyes with subtle wing eyeliner, a small mole under one eye, clear luminous skin,\n\nsleek glossy jet-black chin-length bob with a soft undercut, clean bare skin, no tattoos, no skin markings, a slim waist, slim hips and long lean legs, no long ponytail, no trailing hair ribbons,\n\nthe camera faces her at seated eye height across a pottery wheel and leaves generous upper negative space, a clean white paper wall above the shelf,\n\nframed from the top of her head to her knees,\n\nshe sits with her knees together and both hands cupping a half-thrown bowl on the spinning wheel, her cheek turned toward the lens and her eyes lifting with a calm flat look, a canvas apron over a grey work shirt and dark work trousers, clay drying in pale lines on her forearms,\n\nshelves of unfired bowls drawn in loose outline behind her while the wall stays white, slate-blue strokes on the wheel head and the rim of the bowl.\n\ntasteful non-explicit framing, every garment stays fully in place and opaque, loose colored pencil contour lines with visible paper grain and soft graphite shading. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-DA02",
        "title": "화이트 뮤지엄 · 오른쪽 3분의 1 · 작품을 보는 옆모습 (PC 16:9)",
        "setName": "다인 화이트 뮤지엄 데스크",
        "purpose": "desktop",
        "shot": "wide",
        "ratio": "16:9 (1920×1080)",
        "resolution": "1920×1080",
        "tags": ["PC", "16:9", "미술관", "작품", "슬레이트", "데스크"],
        "body": "Colorful Line Art, masterpiece, very aesthetic, partially colored, color trace, clean white paper background.\n\nDain, a gorgeous young Korean woman in her mid-20s, cool-tempered and quietly self-possessed, with delicate refined facial features, symmetrical anime beauty, large expressive dark ash-grey eyes with subtle wing eyeliner, a small mole under one eye, clear luminous skin,\n\nsleek glossy jet-black chin-length bob with a soft undercut, clean bare skin, no tattoos, no skin markings, a slim waist, slim hips and long lean legs, no long ponytail, no trailing hair ribbons,\n\nwide cinematic framing down an empty white gallery, with the subject positioned on the right third leaving clean left desktop icon space,\n\nframed from the crown of her head to her knees, she stands with her hands clasped behind her back and her profile turned to a large abstract canvas on the right wall, her head tilted and her eyes sliding toward the lens,\n\nwearing a black turtleneck under a long grey coat left open and straight black trousers, her bob tucked behind one ear,\n\nthe far wall and floor held as clean white paper with a bench and a single slate-blue line of paint crossing the canvas.\n\ntasteful non-explicit framing, every garment stays fully in place and opaque, white daylight lying flat across the floor, loose colored pencil contour lines with visible paper grain and soft graphite shading. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-DA03",
        "title": "흑백 도예 화보집 · 가마 앞 전신 · 장갑을 벗으며 (화보집 2:3)",
        "setName": "다인 흑백 도예 화보집",
        "purpose": "photobook",
        "shot": "full",
        "ratio": "2:3 (1200×1800)",
        "resolution": "1200×1800",
        "tags": ["화보집", "2:3", "가마", "전신", "흑백", "세트"],
        "body": "Colorful Line Art, masterpiece, very aesthetic, partially colored, color trace, clean white paper background.\n\nDain, a gorgeous young Korean woman in her mid-20s, cool-tempered and quietly self-possessed, with delicate refined facial features, symmetrical anime beauty, large expressive dark ash-grey eyes with subtle wing eyeliner, a small mole under one eye, clear luminous skin,\n\nsleek glossy jet-black chin-length bob with a soft undercut, clean bare skin, no tattoos, no skin markings, a slim waist, slim hips and long lean legs, no long ponytail, no trailing hair ribbons,\n\nthe camera looks down from the kiln platform a step above her, above her eye line and tilted gently down across the swept studio floor,\n\nher whole figure fits in the frame as she peels one heavy work glove from her fingers with her teeth caught in the cuff, her chin down and her eyes lifted to the lens,\n\na charcoal apron over a black long-sleeve work shirt and grey trousers, her black work boots set apart on the drawn concrete with a strip of pale floor below them,\n\nthe brick kiln drawn in dense graphite hatching behind her and a stack of finished bowls on a trolley at her hip, only slate-blue touching the glaze on one bowl.\n\ntasteful non-explicit framing, every garment stays fully in place and opaque, loose colored pencil contour lines with visible paper grain and soft graphite shading. Her proportions are 7.5 heads tall with a natural head size."
      }
    ],
    "hayun": [
      {
        "id": "WP-HA01",
        "title": "코랄 플라워 숍 · 꽃다발을 안은 정면 · 앞치마 (모바일 9:16)",
        "setName": "하윤 코랄 플라워 팩",
        "purpose": "mobile",
        "shot": "mobile",
        "ratio": "9:16 (1080×1920)",
        "resolution": "1080×1920",
        "tags": ["모바일", "9:16", "꽃집", "꽃다발", "코랄", "세트"],
        "body": "Colorful Line Art, masterpiece, very aesthetic, partially colored, color trace, clean white paper background.\n\nHayun, a 22-year-old gentle, soft-spoken woman with long light wheat-blonde hair and airy curtain bangs, warm coral-brown eyes, thin gold hoop earrings, clean bare skin, no tattoos, no skin markings, clear ivory skin, a curvy hourglass figure with a full bust and a narrow waist,\n\nthe camera faces her at eye height behind a narrow flower counter and leaves generous upper negative space, a clean white paper wall above the hanging stems,\n\nframed from the top of her hair to mid-thigh,\n\nshe stands with a wrapped bouquet hugged to her chest and her cheek resting on the paper cone,\n\nwearing a linen apron over a white blouse with the sleeves rolled and the top button open at the collar,\n\nher hair falling forward over the bouquet and her eyes on the lens with a soft closed smile,\n\nbuckets of stems drawn in loose outline along the shelf behind her while the wall stays white, coral-orange touching the ribbon and exactly one bloom.\n\ntasteful non-explicit framing, every garment stays fully in place and opaque, loose colored pencil contour lines with visible paper grain and soft graphite shading. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-HA02",
        "title": "필름 카메라 데스크 · 오른쪽 3분의 1 · 렌즈를 닦는 손 (PC 16:9)",
        "setName": "하윤 필름 카메라 데스크",
        "purpose": "desktop",
        "shot": "wide",
        "ratio": "16:9 (1920×1080)",
        "resolution": "1920×1080",
        "tags": ["PC", "16:9", "카메라", "창가", "코랄", "데스크"],
        "body": "Colorful Line Art, masterpiece, very aesthetic, partially colored, color trace, clean white paper background.\n\nHayun, a 22-year-old gentle, soft-spoken woman with long light wheat-blonde hair and airy curtain bangs, warm coral-brown eyes, thin gold hoop earrings, clean bare skin, no tattoos, no skin markings, clear ivory skin, a curvy hourglass figure with a full bust and a narrow waist, wide cinematic framing across a sunlit desk by a tall window, with the subject positioned on the right third leaving clean left desktop icon space,\n\nframed from the crown of her head to her knees, she sits sideways on a wooden stool with an old film camera in both hands and a lens cloth pinched between two fingers, her head bent over the camera and her eyes flicking up to the lens,\n\nwearing an oversized knit cardigan over a white tee and soft grey trousers, her long hair tucked behind her ear on the viewer's right and falling over the desk,\n\ncontact sheets and a mug set down square on the desk with a coral-orange marker and a single strip of negatives catching the light, the window frame drawn in loose outline while the sill stays white.\n\ntasteful non-explicit framing, every garment stays fully in place and opaque, flat white daylight, loose colored pencil contour lines with visible paper grain and soft graphite shading. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-HA03",
        "title": "코랄 아침 화보집 · 부엌 창가 전신 · 커피를 따르며 (화보집 2:3)",
        "setName": "하윤 코랄 아침 화보집",
        "purpose": "photobook",
        "shot": "full",
        "ratio": "2:3 (1200×1800)",
        "resolution": "1200×1800",
        "tags": ["화보집", "2:3", "부엌", "아침", "전신", "코랄", "세트"],
        "body": "Colorful Line Art, masterpiece, very aesthetic, partially colored, color trace, clean white paper background.\n\nHayun, a 22-year-old gentle, soft-spoken woman with long light wheat-blonde hair and airy curtain bangs, warm coral-brown eyes, thin gold hoop earrings, clean bare skin, no tattoos, no skin markings, clear ivory skin, a curvy hourglass figure with a full bust and a narrow waist,\n\nthe camera looks down from the top of a kitchen step, above her eye line and tilted gently down across a small tiled kitchen,\n\nher whole figure fits in the frame as she stands at the counter pouring coffee from a moka pot into a cup, her head turned toward the window with her eyes sliding back to the lens,\n\nwearing a long white shirt with the sleeves shoved up over soft grey shorts and bare feet with five toes on each foot visible on the drawn tiles with a strip of floor below them, a coral-orange kettle and a bowl of oranges sitting flat on the counter,\n\nthe window and cupboards drawn in loose outline while the wall stays white.\n\ntasteful non-explicit framing, every garment stays fully in place and opaque, loose colored pencil contour lines with visible paper grain and soft graphite shading. Her proportions are 7.5 heads tall with a natural head size."
      }
    ]
  },
  "rofan": {
    "eve": [
      {
        "id": "WP-EV01",
        "title": "달빛 서재 · 촛대를 든 옆모습 · 벨벳 드레스 (모바일 9:16)",
        "setName": "이브 달빛 서재 팩",
        "purpose": "mobile",
        "shot": "mobile",
        "ratio": "9:16 (1080×1920)",
        "resolution": "1080×1920",
        "tags": ["모바일", "9:16", "서재", "달빛", "로판", "세트"],
        "body": "@irt_5433, irt_5433 style, soft rofan manhwa illustration, delicate cel shading, luminous anime eyes, Eve,\n\na 27-year-old sultry, self-possessed woman with deep burgundy waves, sharp almond-shaped amber eyes, a black velvet choker, delicate collarbones and a slim graceful figure with a large bust on a slender frame, a slim narrow waist, slim narrow hips and long lean legs,\n\nthe camera stands at her eye height in a tall library and leaves generous upper negative space, a clean stretch of dark shelf and ceiling above her,\n\nframed from the crown of her head to mid-thigh,\n\nshe turns from a shelf with a gilt candlestick held at shoulder height in one hand and a leather book closed against her hip in the other, her chin over her shoulder and her expression cool and faintly amused, wearing a deep green velvet gown with a fitted bodice and long sleeves and a thin gold chain at her throat,\n\nthe shelf and ladder drawn in soft shadow behind her with the candle flame the only warm point.\n\ntasteful non-explicit framing, every garment stays fully in place and opaque, soft rofan manhwa rendering with warm gradient tones, clean expressive linework. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-EV02",
        "title": "겨울 궁전 창가 · 오른쪽 3분의 1 · 눈을 내려다보는 자세 (PC 16:9)",
        "setName": "이브 겨울 궁전 데스크",
        "purpose": "desktop",
        "shot": "wide",
        "ratio": "16:9 (1920×1080)",
        "resolution": "1920×1080",
        "tags": ["PC", "16:9", "궁전", "겨울", "로판", "데스크"],
        "body": "@irt_5433, irt_5433 style, soft rofan manhwa illustration, delicate cel shading, luminous anime eyes, Eve,\n\na 27-year-old sultry, self-possessed woman with deep burgundy waves, sharp almond-shaped amber eyes, a black velvet choker, delicate collarbones and a slim graceful figure with a large bust on a slender frame, a slim narrow waist, slim narrow hips and long lean legs, wide cinematic framing down a palace gallery of tall windows, with the subject positioned on the right third leaving clean left desktop icon space,\n\nframed from the crown of her head to her knees, she stands with one palm flat on the cold glass and her forehead almost touching it, looking down at the snow on the terrace with a distant expression,\n\nwearing a floor-length dove-grey gown with a fur cape hanging off both shoulders and a thin gold chain at her throat, breath fogging a small patch on the pane,\n\nthe marble floor and a single abandoned glove drawn softly to the left.\n\ntasteful non-explicit framing, every garment stays fully in place and opaque, soft rofan manhwa rendering with warm gradient tones, clean expressive linework. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-EV03",
        "title": "달빛 서재 화보집 · 사다리에 오른 전신 · 책을 내려다보며 (화보집 2:3)",
        "setName": "이브 달빛 서재 화보집",
        "purpose": "photobook",
        "shot": "full",
        "ratio": "2:3 (1200×1800)",
        "resolution": "1200×1800",
        "tags": ["화보집", "2:3", "서재", "사다리", "전신", "로판"],
        "body": "@irt_5433, irt_5433 style, soft rofan manhwa illustration, delicate cel shading, luminous anime eyes, Eve,\n\na 27-year-old sultry, self-possessed woman with deep burgundy waves, sharp almond-shaped amber eyes, a black velvet choker, delicate collarbones and a slim graceful figure with a large bust on a slender frame, a slim narrow waist, slim narrow hips and long lean legs,\n\nthe camera looks up from the floor of the library, below her on the rolling ladder,\n\nwith the spines running up past her shoulder and the ceiling beam crossing above her,\n\nher whole figure fits the tall frame as she pauses on the third rung with an open book in one hand and the other braced on the shelf, her hair sliding over one shoulder and her eyes looking down at the lens with a slow half-smile,\n\nwearing a deep green velvet gown with a fitted bodice and a train falling behind her, and her dark heeled shoes are set on the rungs with her toes turned inward,\n\nthe ladder and shelf drawn in soft deep shadow.\n\ntasteful non-explicit framing, every garment stays fully in place and opaque, soft rofan manhwa rendering with warm gradient tones, clean expressive linework. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-EV04",
        "title": "황혼 발코니 화보집 · 난간에 기대 전신 · 부채를 접으며 (화보집 2:3)",
        "setName": "이브 황혼 발코니 화보집",
        "purpose": "photobook",
        "shot": "full",
        "ratio": "2:3 (1200×1800)",
        "resolution": "1200×1800",
        "tags": ["화보집", "2:3", "발코니", "황혼", "전신", "로판"],
        "body": "@irt_5433, irt_5433 style, soft rofan manhwa illustration, delicate cel shading, luminous anime eyes, Eve,\n\na 27-year-old sultry, self-possessed woman with deep burgundy waves, sharp almond-shaped amber eyes, a black velvet choker, delicate collarbones and a slim graceful figure with a large bust on a slender frame, a slim narrow waist, slim narrow hips and long lean legs,\n\nthe camera stands on the balcony a step above her, above her eye line and tilted gently down along the stone rail,\n\nher whole figure fits in the frame as she leans her forearms on the balustrade with a closed fan in one hand and her chin turned over her shoulder to the lens, a small knowing smile pulling at her mouth,\n\nwearing a burgundy silk gown with a wide skirt and a thin gold chain at her throat, her heels set apart on the stone flags with the hem and a strip of stone below them,\n\nthe garden drawn in soft dusk shadow below the rail and exactly one lit window behind her.\n\ntasteful non-explicit framing, every garment stays fully in place and opaque, soft rofan manhwa rendering with warm gradient tones, clean expressive linework. Her proportions are 7.5 heads tall with a natural head size."
      }
    ],
    "noel": [
      {
        "id": "WP-NL01",
        "title": "서리 정원 · 유리 온실문 앞 · 목도리를 고쳐 매며 (모바일 9:16)",
        "setName": "노엘 서리 정원 팩",
        "purpose": "mobile",
        "shot": "mobile",
        "ratio": "9:16 (1080×1920)",
        "resolution": "1080×1920",
        "tags": ["모바일", "9:16", "정원", "서리", "로판", "세트"],
        "body": "@irt_5433, irt_5433 style, soft rofan manhwa illustration, delicate cel shading, luminous anime eyes, Noel,\n\na 25-year-old cool, self-contained woman with short platinum-silver curls ending at her jaw, grey-green eyes, a small crescent moon earring and a lithe figure with a full bust and a slim waist, no long ponytail, no trailing hair ribbons,\n\nthe camera stands at her eye height on the frosted garden path and leaves generous upper negative space, a clean pale sky above the greenhouse roof,\n\nframed from the crown of her head to mid-thigh,\n\nshe pauses at the glass door with both hands looping a long grey scarf around her neck and her chin dipped into it, her eyes lifting to the lens with a dry little look, wearing a charcoal wool coat with the collar turned up over a cream knit and dark trousers, her short curls tucked behind one ear with the crescent earring catching the light,\n\nbare rose bushes drawn in soft frost along the path and one warm lamp glowing inside the glass behind her.\n\ntasteful non-explicit framing, every garment stays fully in place and opaque, soft rofan manhwa rendering with warm gradient tones, clean expressive linework. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-NL02",
        "title": "골목 서점 · 오른쪽 3분의 1 · 책장 사이에 선 자세 (PC 16:9)",
        "setName": "노엘 골목 서점 데스크",
        "purpose": "desktop",
        "shot": "wide",
        "ratio": "16:9 (1920×1080)",
        "resolution": "1920×1080",
        "tags": ["PC", "16:9", "서점", "골목", "로판", "데스크"],
        "body": "@irt_5433, irt_5433 style, soft rofan manhwa illustration, delicate cel shading, luminous anime eyes, Noel,\n\na 25-year-old cool, self-contained woman with short platinum-silver curls ending at her jaw, grey-green eyes, a small crescent moon earring and a lithe figure with a full bust and a slim waist, no long ponytail, no trailing hair ribbons,\n\nwide cinematic framing down a narrow secondhand bookshop aisle, with the subject positioned on the right third leaving clean left desktop icon space,\n\nframed from the crown of her head to her knees, she stands with one hand resting on a shelf and the other holding a book open against her hip, her head turned over her shoulder and her eyes level on the lens,\n\nwearing a long charcoal wool skirt with a cream sweater tucked in and a thin leather belt,\n\nher short curls bright against the dark shelves, the aisle stepping away to the left with a stack of books on the floor and a small window at the far end.\n\ntasteful non-explicit framing, every garment stays fully in place and opaque, soft rofan manhwa rendering with warm gradient tones, clean expressive linework. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-NL03",
        "title": "한겨울 온실 화보집 · 하이앵글 전신 · 눈을 털며 (화보집 2:3)",
        "setName": "노엘 한겨울 온실 화보집",
        "purpose": "photobook",
        "shot": "full",
        "ratio": "2:3 (1200×1800)",
        "resolution": "1200×1800",
        "tags": ["화보집", "2:3", "온실", "한겨울", "전신", "로판"],
        "body": "@irt_5433, irt_5433 style, soft rofan manhwa illustration, delicate cel shading, luminous anime eyes, Noel,\n\na 25-year-old cool, self-contained woman with short platinum-silver curls ending at her jaw, grey-green eyes, a small crescent moon earring and a lithe figure with a full bust and a slim waist, no long ponytail, no trailing hair ribbons,\n\nthe camera looks down from the upper walkway of a tall glasshouse, above her eye line and tilted gently down between the potted trees,\n\nher whole figure fits in the frame as she stops on the stone path and shakes snow from her grey wool cape with one gloved hand,\n\nher other hand holding a lantern low at her side, her face lifted at an angle with a small private smile,\n\nwearing a dark green walking dress with a high collar and a long coat over it, her black boots set together on the wet flags with a strip of stone below them,\n\nsnow gathered on the glass roof and one potted camellia in bloom beside her.\n\ntasteful non-explicit framing, every garment stays fully in place and opaque, soft rofan manhwa rendering with warm gradient tones, clean expressive linework. Her proportions are 7.5 heads tall with a natural head size."
      }
    ]
  }
};

// ── 성인 배경화면 세트 (성인 토글 ON 전용) ────────────────────────────────
// 화보·배경화면 페이지의 성인 토글을 켜면 이 세트만 보인다. 전연령 40장은 그대로 두고,
// 같은 3규격(9:16·16:9·2:3)과 세트명 구조를 쓰되 L4~L6 수위 규칙(PROMPT_WRITING_RULES 7-1·7-5)을 따른다.
// - 금지어 0건: nipples / areola / pussy / genitals / vulva / crotch / naked / nude / bralette / bustier / bandeau.
// - 모든 카드에 물리적 가림 장치(covering her bust·팔 가로지르기·시트·뒷모습 전용)를 넣는다.
// - 캐릭터별 전용 장면·포즈·소품: 세라=펜트하우스 스위트, 린=모텔 24시, 노아=코발트 아틀리에, 이브=궁정 부두아르.
// - 판매용이라 네거티브 프롬프트는 쓰지 않는다.
// 총 12장: 모바일 9:16 4장 · PC·태블릿 16:9 4장 · 화보집 2:3 4장.

const WALLPAPER_ADULT_CHARACTERS = {
  semireal: {
    sera: WALLPAPER_CHARACTERS.semireal.sera,
    rin: WALLPAPER_CHARACTERS.semireal.rin
  },
  prettyline: {
    noa: WALLPAPER_CHARACTERS.prettyline.noa
  },
  rofan: {
    eve: WALLPAPER_CHARACTERS.rofan.eve
  }
};

const WALLPAPER_ADULT_CATALOG = {
  "semireal": {
    "sera": [
      {
        "id": "WP-SE-X01",
        "title": "새벽 스위트 · 창가 벨벳 암체어 · 샴페인 쿠프 (모바일 9:16)",
        "category": "성인 배경화면",
        "setName": "세라 미드나이트 스위트 팩",
        "purpose": "mobile",
        "shot": "mobile",
        "ratio": "9:16 (1080×1920)",
        "resolution": "1080×1920",
        "tags": ["성인", "배경화면", "유혹구도", "L4", "모바일", "9:16", "호텔", "새벽", "세트"],
        "body": "NijiSIS, masterpiece, very aesthetic, semi-realistic anime fashion editorial.\n\nThe camera sits at her seated eye height two paces from the armchair and keeps her low in the picture, leaving generous upper negative space with the clean pale cornice and the ceiling above the window frame.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist,\n\nframed from the crown of her head to mid-thigh as she sinks sideways into a deep wine-red velvet armchair with one knee hooked over the padded armrest and her other leg folded beneath her, a half-empty champagne coupe balanced on the arm beside her fingers, her weight on one hip so the black satin pulls across her waist, wearing a black satin bra with fine adjustable straps covering her bust and matching high-cut satin briefs, a long champagne silk robe fallen open off both shoulders and pooling over the chair back,\n\nher chin tipped up and her eyes sliding down to the lens with a slow, appraising half smile,\n\nthe silver cross pendant swinging forward off her collarbone, a small silver tray of rings and earrings on the marble side table at her elbow with one discarded stiletto heel lying beside it,\n\nrain beading on the floor-to-ceiling glass behind her and the pre-dawn skyline cooling from indigo to grey,\n\na folded newspaper slid half off the ottoman,\n\nthe suite carpet still creased from the turndown,\n\nsoft amber wall sconce light from the left and cold window blue along her bare shoulder.\n\nHer proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-SE-X02",
        "title": "펜트하우스 거실 · 시트를 두른 채 소파에 · 촛불 한 자루 (PC 16:9)",
        "category": "성인 배경화면",
        "setName": "세라 미드나이트 스위트 데스크",
        "purpose": "desktop",
        "shot": "wide",
        "ratio": "16:9 (1920×1080)",
        "resolution": "1920×1080",
        "tags": ["성인", "배경화면", "유혹구도", "L5", "PC", "16:9", "호텔", "밤", "데스크"],
        "body": "NijiSIS, masterpiece, very aesthetic, semi-realistic anime fashion editorial.\n\nWide cinematic framing across the shadowed living room of a penthouse suite at night, with the subject positioned on the right third leaving clean left desktop icon space,\n\nher body framed from the crown of her head to her knees.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist,\n\nshe sits sideways on the low linen sofa with both legs folded to one side and both feet tucked below her knees, a thick white hotel sheet wrapped from her armpits to her calves and tucked firmly above her chest and across her lap,\n\none forearm pressed over the front of the sheet at her collarbone while her other hand turns the silver cross pendant between two fingers, her hair falling off the bare shoulder left uncovered, her head turned over that shoulder to the lens with a tired, level look,\n\nexactly one candle guttering on the black marble coffee table with her rings in a shallow dish beside it, a phone lying face down on the folded newspaper, a waiter's tray left on the ottoman with one glass still holding a finger of champagne, the long empty gallery wall and the pale rug carrying the left of the frame, floor-to-ceiling glass at her back holding the scattered city lights, cool blue night glass and one warm candle pool on her forearm. Her proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-SE-X03",
        "title": "커튼 앞 뒷모습 · 시트를 발치에 두고 전신 (화보집 2:3)",
        "category": "성인 배경화면",
        "setName": "세라 미드나이트 스위트 화보집",
        "purpose": "photobook",
        "shot": "full",
        "ratio": "2:3 (1200×1800)",
        "resolution": "1200×1800",
        "tags": ["성인", "배경화면", "유혹구도", "L6", "화보집", "2:3", "호텔", "전신", "세트"],
        "body": "NijiSIS, masterpiece, very aesthetic, semi-realistic anime fashion editorial.\n\nThe camera is set on a raised step behind her, a little above her eye line and tilted gently down along her back.\n\nAn early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair, airy see-through bangs, sharp slender jawline, clear dewy ivory skin with a soft matte finish, luminous ruby-red fox-like eyes, delicate silver cross pendant necklace and thin silver rings, balanced model proportions, voluptuous curvy S-line hourglass figure, large bust, slim narrow waist,\n\nher whole standing figure fits in the tall frame with clear space above her hair as she stands close to a floor-length curtain with her cheek almost against the fabric,\n\nseen strictly from behind with her bare back and bare round buttocks turned fully to the lens while the heavy curtain is drawn right across her front so nothing of her front is visible, one hand holding the curtain edge up at shoulder height,\n\nthe other hand resting at her hip with the silver cross pendant looped around her fingers, the white sheet she dropped lying in a heap around her feet,\n\nher bare feet set apart on the cool marble floor with a strip of veined stone below them, the tall window and the grey pre-dawn light behind the curtain, one long shadow of her legs falling toward the lens, soft light through the window with a faint warm edge from the sconce behind. Her proportions are 7.5 heads tall with a natural head size."
      }
    ],
    "rin": [
      {
        "id": "WP-RN-X01",
        "title": "모텔 24시 · 헤드보드에 기대 · 네온 블라인드 (모바일 9:16)",
        "category": "성인 배경화면",
        "setName": "린 모텔 24시 팩",
        "purpose": "mobile",
        "shot": "mobile",
        "ratio": "9:16 (1080×1920)",
        "resolution": "1080×1920",
        "tags": ["성인", "배경화면", "유혹구도", "L4", "모바일", "9:16", "모텔", "네온", "세트"],
        "body": "NijiSIS, masterpiece, very aesthetic, semi-realistic anime fashion editorial.\n\nThe camera faces her at eye height from the foot of the bed and keeps her low in the picture,\n\nleaving generous upper negative space with the clean bare wall and the shadowed ceiling above the headboard.\n\nA woman in her mid-20s with layered deep-crimson hair, choppy bangs, sharp golden eyes, silver ear piercings, clear matte skin with no oily sheen, an athletic hourglass figure with a full bust and a defined waist,\n\nframed from the crown of her head to mid-thigh as she sits back against the wooden headboard with one knee raised and her other leg stretched out along the mattress,\n\na cold bottle of beer resting on the raised knee with the cap loose on the sheet, wearing a black lace bra covering her bust and low charcoal satin shorts, an unbuttoned ochre work shirt hanging open off both shoulders with the sleeves shoved to the elbows,\n\nher head tipped back against the wood and her eyes on the lens with a flat, challenging smirk,\n\nthe motel room behind her cut into stripes by a red VACANCY neon through the venetian blinds,\n\na black full-face helmet with the visor up on the nightstand beside a key ring,\n\na paper receipt and a chipped ashtray,\n\nher scuffed boots kicked off on the worn carpet,\n\na crooked landscape print above the bed and a wall-mounted air conditioner rattling under the window,\n\nwarm neon stripes across the wall and cold street light along her shoulder.\n\nHer proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-RN-X02",
        "title": "창턱 · 수건을 두른 채 라디에이터에 발을 걸고 (PC 16:9)",
        "category": "성인 배경화면",
        "setName": "린 모텔 24시 데스크",
        "purpose": "desktop",
        "shot": "wide",
        "ratio": "16:9 (1920×1080)",
        "resolution": "1920×1080",
        "tags": ["성인", "배경화면", "유혹구도", "L5", "PC", "16:9", "모텔", "비", "데스크"],
        "body": "NijiSIS, masterpiece, very aesthetic, semi-realistic anime fashion editorial.\n\nWide cinematic framing down the length of a roadside motel room, with the subject positioned on the right third leaving clean left desktop icon space,\n\nframed from the crown of her head to her knees.\n\nA woman in her mid-20s with layered deep-crimson hair, choppy bangs, sharp golden eyes, silver ear piercings, clear matte skin with no oily sheen, an athletic hourglass figure with a full bust and a defined waist,\n\nshe stands at the window with her hip against the sill and one hand pushing a slat of the blind aside to look down at the parking lot, both bare feet flat on the worn carpet below the radiator,\n\na thick grey motel towel wrapped under her arms from her armpits to mid-thigh and tucked above her chest, her other forearm crossed over the top edge of the towel, damp crimson hair pushed back off her forehead,\n\nher reflection a dark shape against the wet glass,\n\nher eyes cutting back to the lens with a tired, unimpressed stare, condensation running down the window past her shoulder and the idling bike under the lot light beyond it,\n\nthe open bathroom door throwing a warm bar of light across the left of the frame,\n\nher leather jacket slung over the back of a cracked vinyl chair,\n\nan ice bucket sweating on the dresser beside a paper cup,\n\na hair elastic and a ring left on the sill by her heel, cold blue night light with one warm bulb over her shoulder.\n\nHer proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-RN-X03",
        "title": "김 서린 욕실 · 뒷모습 전신 · 타일 벽에 손을 짚고 (화보집 2:3)",
        "category": "성인 배경화면",
        "setName": "린 모텔 24시 화보집",
        "purpose": "photobook",
        "shot": "full",
        "ratio": "2:3 (1200×1800)",
        "resolution": "1200×1800",
        "tags": ["성인", "배경화면", "유혹구도", "L6", "화보집", "2:3", "모텔", "욕실", "세트"],
        "body": "NijiSIS, masterpiece, very aesthetic, semi-realistic anime fashion editorial.\n\nThe camera stands in the bathroom doorway behind her, a little above her eye line and tilted gently down along her back.\n\nA woman in her mid-20s with layered deep-crimson hair, choppy bangs, sharp golden eyes, silver ear piercings, clear matte skin with no oily sheen, an athletic hourglass figure with a full bust and a defined waist,\n\nher whole standing figure fits in the frame as she faces the steamed mirror wall of the motel bathroom, seen strictly from behind with her bare back and bare round buttocks turned fully to the lens while the wet tile wall and a hanging towel hide her front, one hand braced flat on the tile and the other pushing her wet hair up from her neck,\n\nwater running down between her shoulder blades,\n\nher bare feet set apart on the small hexagonal floor tiles with a strip of grey grout below them, the mirror grey with steam so nothing of her front is reflected, a chrome towel ring and a toothbrush glass on the shelf to her left, her dropped towel bundled on the floor beside her ankle, the open door behind the lens and the room's neon bleeding a thin red stripe under it, cold wet light with one warm stripe from the doorway. Her proportions are 7.5 heads tall with a natural head size."
      }
    ]
  },
  "prettyline": {
    "noa": [
      {
        "id": "WP-NO-X01",
        "title": "코발트 아틀리에 · 물감 묻은 드롭 천 위 · 붓을 귀에 꽂고 (모바일 9:16)",
        "category": "성인 배경화면",
        "setName": "노아 코발트 아틀리에 팩",
        "purpose": "mobile",
        "shot": "mobile",
        "ratio": "9:16 (1080×1920)",
        "resolution": "1080×1920",
        "tags": ["성인", "배경화면", "유혹구도", "L4", "모바일", "9:16", "아틀리에", "코발트", "세트"],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\na cool confident early-20s woman, long glossy jet-black wavy hair with airy wispy bangs, sharp cobalt-blue eyes, thin silver chain earrings, clear porcelain skin, curvy figure with a full bust and narrow waist,\n\nthe camera faces her at eye height a step from the floor platform and keeps her low in the picture,\n\nleaving generous upper negative space with the clean white paper wall and the top edge of a leaning canvas above her,\n\nframed from the crown of her head to mid-thigh as she kneels back on a paint-flecked white drop sheet with her thighs pressed together and her weight on one hand,\n\nwearing a black bra covering her bust and black high-waist briefs, an oversized white studio shirt open off both shoulders and hanging down her back, a slim cobalt-blue paintbrush tucked behind one ear and a cobalt-blue smear drying across the back of her painting hand,\n\nher chin lifted and her eyes on the lens with a cool, level stare, the drawn studio behind her holding an easel tipped against the wall, a jam jar of cobalt-blue brushes with the bristles fanned,\n\na palette knife and a fan of crumpled sketches across the paper floor,\n\na roll of masking tape standing on end at her knee,\n\nthe whole palette kept to black, white, silver and cobalt-blue, flat white daylight, limited monochrome and cobalt-blue color palette.\n\nHer proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-NO-X02",
        "title": "화이트 아틀리에 파티션 뒤 · 시트를 두르고 (PC 16:9)",
        "category": "성인 배경화면",
        "setName": "노아 코발트 아틀리에 데스크",
        "purpose": "desktop",
        "shot": "wide",
        "ratio": "16:9 (1920×1080)",
        "resolution": "1920×1080",
        "tags": ["성인", "배경화면", "유혹구도", "L5", "PC", "16:9", "아틀리에", "파티션", "데스크"],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\na cool confident early-20s woman, long glossy jet-black wavy hair with airy wispy bangs, sharp cobalt-blue eyes, thin silver chain earrings, clear porcelain skin, curvy figure with a full bust and narrow waist,\n\nwide cinematic framing across the length of a white studio, with the subject positioned on the right third leaving clean left desktop icon space,\n\nframed from the crown of her head to her knees, she steps out from behind a folding paper screen with her shoulder and head past its edge and her hip against the panel, a thick white sheet wrapped from her armpits to her knees and tucked above her chest, one forearm pressed across the front of the sheet, her hair falling over one bent shoulder, her cheek turned to the lens with a small flat smile, the screen drawn in thin black outlines with a paper hinge and a cobalt-blue tack holding one flap, the left of the frame filled with a leaning stack of blank canvases, three cobalt-blue paint tins with one lid off, a wooden stool holding a folded smock and a long strip of cobalt-blue tape running across the paper floor,\n\nflat white daylight, limited monochrome and cobalt-blue color palette.\n\nHer proportions are 7.5 heads tall with a natural head size."
      },
      {
        "id": "WP-NO-X03",
        "title": "코발트 스툴 · 흘러내린 힐 한 짝 · 전신 (화보집 2:3)",
        "category": "성인 배경화면",
        "setName": "노아 코발트 아틀리에 화보집",
        "purpose": "photobook",
        "shot": "full",
        "ratio": "2:3 (1200×1800)",
        "resolution": "1200×1800",
        "tags": ["성인", "배경화면", "유혹구도", "L4", "화보집", "2:3", "아틀리에", "전신", "세트"],
        "body": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color,\n\na cool confident early-20s woman, long glossy jet-black wavy hair with airy wispy bangs, sharp cobalt-blue eyes, thin silver chain earrings, clear porcelain skin, curvy figure with a full bust and narrow waist,\n\nthe camera looks down from a low stepladder, above her eye line and tilted gently down across the white studio floor,\n\nher whole figure fits in the frame as she sits on a low black stool with both legs extending clearly below the seat and her ankles crossed,\n\nwearing a black bra covering her bust and matching black briefs, a sheer white shirt hanging open off her shoulders with the sleeves rolled once,\n\nexactly one cobalt-blue ribbon knotted at her throat with the ends hanging down her front, her hands folded over one knee and her chin turned up to the lens with a narrow smile, one cobalt-blue high heel dangling from her toes and the other set flat on the paper floor with a strip of drawn ground below it, a canvas on an easel turned away behind her, cobalt-blue pencil shavings scattered across the floor, a metal ruler and an eraser pushed against the stool leg, flat white daylight, limited monochrome and cobalt-blue color palette. Her proportions are 7.5 heads tall with a natural head size."
      }
    ]
  },
  "rofan": {
    "eve": [
      {
        "id": "WP-EV-X01",
        "title": "궁정 부두아르 · 화장대 앞 · 뜯은 편지를 무릎에 (모바일 9:16)",
        "category": "성인 배경화면",
        "setName": "이브 버건디 부두아르 팩",
        "purpose": "mobile",
        "shot": "mobile",
        "ratio": "9:16 (1080×1920)",
        "resolution": "1080×1920",
        "tags": ["성인", "배경화면", "유혹구도", "L4", "모바일", "9:16", "부두아르", "로판", "세트"],
        "body": "@irt_5433, irt_5433 style, soft rofan manhwa illustration, delicate cel shading, luminous anime eyes, Eve,\n\na 27-year-old sultry, self-possessed woman with deep burgundy waves, sharp almond-shaped amber eyes, a black velvet choker, delicate collarbones and a slim graceful figure with a large bust on a slender frame, a slim narrow waist, slim narrow hips and long lean legs,\n\nthe camera sits at her seated eye height beside the vanity table and keeps her low in the picture,\n\nleaving generous upper negative space with the clean dark canopy and the top of the brocade drapes above her, framed from the crown of her head to mid-thigh as she sits sideways on the velvet bench with both legs extending clearly below the seat and both feet on the fur rug,\n\none hand lifting a pearl-handled brush to her waves and the other holding an opened letter against her knee,\n\nwearing a deep burgundy silk bra covering her bust and matching silk briefs, a long ivory lace dressing gown fallen open off both shoulders and trailing over the bench,\n\nher head turned over one shoulder to the lens with a slow, knowing smile, three candles burning on the vanity with wax spilled across the wood, a jewel casket standing open beside a hairpin tray,\n\na ribbon-tied bundle of letters sliding off the table edge, a wine glass with a fingerprint on the rim and a tipped stool at the far end,\n\nthe tall arched window behind her showing the dark garden,\n\nwarm lamplight with a cool blue edge from the window,\n\nher proportions read as 7.5 heads tall with a natural head size,\n\nsoft rofan manhwa rendering with warm gradient tones, clean expressive linework."
      },
      {
        "id": "WP-EV-X02",
        "title": "대리석 욕실 · 시트를 두르고 촛대 곁에 (PC 16:9)",
        "category": "성인 배경화면",
        "setName": "이브 버건디 부두아르 데스크",
        "purpose": "desktop",
        "shot": "wide",
        "ratio": "16:9 (1920×1080)",
        "resolution": "1920×1080",
        "tags": ["성인", "배경화면", "유혹구도", "L5", "PC", "16:9", "욕실", "로판", "데스크"],
        "body": "@irt_5433, irt_5433 style, soft rofan manhwa illustration, delicate cel shading, luminous anime eyes, Eve,\n\na 27-year-old sultry, self-possessed woman with deep burgundy waves, sharp almond-shaped amber eyes, a black velvet choker, delicate collarbones and a slim graceful figure with a large bust on a slender frame, a slim narrow waist, slim narrow hips and long lean legs,\n\nwide cinematic framing down a marble bathing chamber, with the subject positioned on the right third leaving clean left desktop icon space,\n\nframed from the crown of her head to her knees, she sits on the rim of the sunken bath with her calves hanging into the water and both feet breaking the surface below her knees,\n\na thick ivory sheet wrapped from her armpits to her hips and tucked above her chest and across her lap,\n\none forearm pressed over the front of the sheet at her collarbone, the other hand trailing two fingers through the water,\n\nsteam curling off the surface behind her and beading on the fluted columns,\n\na five-branch candelabra standing on the left of the frame with folded linen stacked on a carved stool and a copper ewer beside it, her chin lifted and her eyes level on the lens with a faint, patient smile, the velvet choker at her throat,\n\none earring left on the ledge beside her hip,\n\nwarm lamplight on the marble and cold night light through the high arched window,\n\nher proportions read as 7.5 heads tall with a natural head size,\n\nsoft rofan manhwa rendering with warm gradient tones, clean expressive linework."
      },
      {
        "id": "WP-EV-X03",
        "title": "달빛 발코니 · 시트를 가슴 앞으로 당긴 뒷모습 (화보집 2:3)",
        "category": "성인 배경화면",
        "setName": "이브 버건디 부두아르 화보집",
        "purpose": "photobook",
        "shot": "full",
        "ratio": "2:3 (1200×1800)",
        "resolution": "1200×1800",
        "tags": ["성인", "배경화면", "유혹구도", "L6", "화보집", "2:3", "발코니", "달빛", "세트"],
        "body": "@irt_5433, irt_5433 style, soft rofan manhwa illustration, delicate cel shading, luminous anime eyes, Eve,\n\na 27-year-old sultry, self-possessed woman with deep burgundy waves, sharp almond-shaped amber eyes, a black velvet choker, delicate collarbones and a slim graceful figure with a large bust on a slender frame, a slim narrow waist, slim narrow hips and long lean legs,\n\nthe camera stands on the balcony stair above her eye line and tilted gently down along her back,\n\nher whole figure fits in the tall frame as she stands at the stone balustrade facing the dark garden, seen strictly from behind with her bare back and bare round buttocks turned fully to the lens,\n\nan ivory sheet pulled up in front of her chest with both hands so the fabric hangs down her front and out of sight below the rail, one bare shoulder lifted and her head turned a fraction toward the stars,\n\nher bare feet set together on the stone flags with a strip of stone below them, a single lit window behind her throwing a warm rectangle across the balustrade, a tipped-over wine glass and a folded fan on the rail beside her hand, the garden lying in blue-dark shadow below with the hedge maze barely readable, her proportions read as 7.5 heads tall with a natural head size, soft rofan manhwa rendering with warm gradient tones, clean expressive linework."
      }
    ]
  }
};
