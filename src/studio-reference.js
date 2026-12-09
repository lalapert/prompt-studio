// 제작실 레퍼런스 데이터 — scripts/generate-studio-reference.mjs 가 생성한다. 직접 고치지 말 것.
// 성민 님 추가 지시(2026-12-09): 화풍별 접두·접미와 애니메 캐릭터 정본 묘사를 제작실에서 바로 복붙.
// 모든 문자열은 카탈로그(src/prompts*.js)에 실제로 들어 있는 문장에서 뽑았고, coverage는 그 화풍
// 카드 중 접두로 시작하고 접미를 포함하는 비율이다. 카드 본문을 새로 쓰지 않는다.

const STUDIO_STYLE_ASSETS = [
  {
    "id": "semireal",
    "style": "반실사 (니지시스 NijiSIS)",
    "model": "Krea 2 Turbo · 다시와.safetensors (또는 순정 Krea 2 Turbo)",
    "lora": "화질미감강화_마스터피스 1.3 ~ 1.5 → 감성색감_멜랑콜리 1.0 → 스트릿팝애니_니지시스 1.0",
    "ratio": "2:3 (832×1248) · 4배 애니샤프",
    "prefix": "NijiSIS, masterpiece, very aesthetic, ",
    "suffix": "Tasteful non-explicit framing, every garment stays fully in place and opaque.",
    "note": "LoRA 트리거 블록입니다. 바로 뒤에 `semi-realistic anime fashion editorial of <장면>` 문장이 이어집니다(세나만 `illustration of Sena`). SERA LoRA는 캐릭터 카드에만 켭니다.",
    "cards": 415,
    "coverage": 0.67
  },
  {
    "id": "semireal-sena",
    "style": "반실사 · 세나 (다크니스 헤더)",
    "model": "Krea 2 + Krea 2 다크니스 (세나 전용)",
    "lora": "다크니스 LoRA 생성 강도 · 마스터피스 1.3",
    "ratio": "2:3 (832×1248)",
    "prefix": "NijiSIS, masterpiece, very aesthetic, semi-realistic anime fashion illustration of Sena, ",
    "suffix": "Tasteful non-explicit framing, every garment stays fully in place and opaque.",
    "note": "세나 카드만 `editorial`이 아니라 `illustration of Sena`로 시작합니다. 같은 반실사 메뉴 안에서 헤더가 다른 유일한 모델입니다.",
    "cards": 65,
    "coverage": 0.88
  },
  {
    "id": "lineart",
    "style": "카라선화",
    "model": "공식터보_NVFP4.safetensors + 애니전용_색감보정VAE",
    "lora": "화질미감강화_마스터피스 1.50 → 감성색감_멜랑콜리 1.00 → 날카로운원색_모치즈키화풍 1.00",
    "ratio": "9:16 (1.0 MP) · 4배 애니샤프",
    "prefix": "masterpiece, very aesthetic, zidiusArt, modern Japanese pop-street anime illustration, bold black ink lineart, bright clean flat graphic cel shading with sharp white highlights, ",
    "suffix": "Tasteful non-explicit framing, every garment stays fully in place and opaque.",
    "note": "아오=코발트 · 시온=시안 · 민티=민트를 배경이나 소품에 씁니다(§7-6). 끝에 `Her proportions are 7.5 heads tall with a natural head size.`가 붙는 성인 카드도 있습니다.",
    "cards": 634,
    "coverage": 0.56
  },
  {
    "id": "prettyline",
    "style": "예쁜선화",
    "model": "공식터보_NVFP4 + qwen3vl_4b + 애니전용_색감보정VAE",
    "lora": "마스터피스 0.9 → 멜랑콜리 0.8 → 모치즈키 0.7",
    "ratio": "2:3 (1.0 MP) · 4배 애니샤프",
    "prefix": "masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color, ",
    "suffix": "tasteful non-explicit framing, every garment stays fully in place and opaque, limited monochrome and {시그니처 색} color palette.",
    "note": "노아=코발트 · 베라=에메랄드 · 키라=크림슨. 검정·흰색·회색 외 포인트 컬러는 한 색만 씁니다(§7-7). {시그니처 색} 자리에 그 한 색을 넣으세요.",
    "cards": 191,
    "coverage": 0.74
  },
  {
    "id": "rofan",
    "style": "로판웹툰체",
    "model": "애니반실사(Krea2)_무검열터보_다시와.safetensors",
    "lora": "irt_5433 style Krea2 v1 EP8 0.8 ~ 1.0 · 마스터피스 0.8 ~ 1.0 · 멜랑콜리 0.0 ~ 0.3",
    "ratio": "2:3 (832×1248) · 1.0 MP · Shift 6.0",
    "prefix": "@irt_5433, irt_5433 style, soft rofan manhwa illustration, delicate cel shading, luminous anime eyes, ",
    "suffix": "tasteful non-explicit framing, every garment stays fully in place and opaque, soft rofan manhwa rendering with warm gradient tones, clean expressive linework.",
    "note": "트리거 `@irt_5433, irt_5433 style`를 반드시 맨 앞에 둡니다. 네거티브는 쓰지 않습니다.",
    "cards": 17,
    "coverage": 1
  },
  {
    "id": "colorline",
    "style": "색연필선화",
    "model": "애니반실사(Krea2) 터보 + Colorful_Line_Art_Krea2.safetensors",
    "lora": "Colorful_Line_Art_Krea2 1.00 · 마스터피스 0.80 ~ 1.00 · 멜랑콜리 0.00 ~ 0.30",
    "ratio": "2:3 (832×1248) · 1.0 MP · Clip Skip 2",
    "prefix": "Colorful Line Art, masterpiece, very aesthetic, partially colored, color trace, clean white paper background. ",
    "suffix": "tasteful non-explicit framing, every garment stays fully in place and opaque, loose colored pencil contour lines with visible paper grain and soft graphite shading.",
    "note": "트리거 워드 `Colorful Line Art`가 맨 앞입니다. 다인=슬레이트블루 · 하윤=코랄 포인트.",
    "cards": 35,
    "coverage": 1
  },
  {
    "id": "anime",
    "style": "카라 애니메 (Krea 2 Anime-tuned = 카라2-애니메)",
    "model": "카라2-애니메.safetensors (krea2_anime_tuned_turbo_fp8_scaled) · qwen_image_vae",
    "lora": "마스터피스 0.5 + 멜랑콜리 0.3 (선명한 캐릭터 컷은 마스터피스 0.5 단독) · 8 steps · CFG 1.0",
    "ratio": "2:3 (832×1248) · ModelSamplingFlux shift 1.15",
    "prefix": "masterpiece, best quality, very aesthetic, 1girl, solo, ",
    "suffix": "top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration. … Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    "note": "접두 뒤에 `<캐릭터 태그>, <작품 태그>,`를 붙이고, 그다음 규격 블록(접미 앞부분) → 장면 문장 → 테일 순서입니다. 카드 끝에는 `-tag` 제외 태그가 붙지 않습니다(자연어 문법).",
    "cards": 695,
    "coverage": 1
  },
  {
    "id": "anime-anima",
    "style": "애니 일러스트 (Anima · Hoseki, 구형 태그 문법)",
    "model": "Anima(Hoseki - LustrousMix) 계열 · 보조 옵션",
    "lora": "기존 카드 세팅 그대로 (Krea 2 전환 전 문법)",
    "ratio": "2:3 (832×1248)",
    "prefix": "masterpiece, best quality, very aesthetic, 1girl, solo, ",
    "suffix": "Tasteful non-explicit framing, every garment stays fully in place and opaque.",
    "note": "단부루 태그 문법이라 Krea 2(카라 애니메)에서는 색이 뭉칠 수 있습니다. 일부 카드는 끝에 `-3d, -photorealistic, -extra fingers, -bad hands, -watermark, -text, -signature` 제외 태그가 붙습니다.",
    "cards": 462,
    "coverage": 0.57
  },
  {
    "id": "insta",
    "style": "한국인 실사 (인스타)",
    "model": "krea2_turbo_1.0 · RawGirl [Krea2] v3.0",
    "lora": "RawGirl 0.70 · Real Skin | Pores 0.50 ~ 0.70 · Casual Smartphone Realism 0.70 ~ 1.00",
    "ratio": "2:3 (832×1248) · prompt_enhance: false",
    "prefix": "Realistic candid smartphone photograph, natural Instagram daily snapshot of a Korean woman in her early 20s with clear cool-tone pale skin, ",
    "suffix": "tasteful non-explicit framing, every garment stays fully in place and opaque, shot hand-held on a phone camera at natural depth of field with honest grain, real skin texture and the light that is already there.",
    "note": "가짜 보케·스튜디오 조명·뷰티 리터치를 넣지 않고 렌즈·플래시·피부 질감을 자연어로 적습니다. `{머리}` 자리에 머리 모양을 넣으세요.",
    "cards": 40,
    "coverage": 1
  },
  {
    "id": "korean",
    "style": "한국인 (35mm 직광 플래시 · 서울 스트릿)",
    "model": "순정 Krea 2 Turbo · 다시와.safetensors",
    "lora": "마스터피스 1.3 ~ 1.5 → 멜랑콜리 1.0 → 니지시스 1.0",
    "ratio": "2:3 (832×1248) · 4배 애니샤프",
    "prefix": "NijiSIS, masterpiece, very aesthetic, semi-realistic anime fashion editorial styled like candid 35mm direct-flash night photography in ",
    "suffix": "Tasteful non-explicit framing, every garment stays fully in place and opaque.",
    "note": "성수·한남·홍대 35mm 직광 플래시와 자연광 필름 20컷입니다. SERA LoRA는 끕니다.",
    "cards": 20,
    "coverage": 1
  }
];

const STUDIO_CHARACTER_DNA = [
  {
    "key": "kusanagi-motoko",
    "name": "쿠사나기 모토코",
    "work": "공각기동대",
    "kind": "태그 묘사",
    "dna": "kusanagi motoko, ghost in the shell, short dark indigo bob hair, crimson-violet eyes, mature female",
    "cards": 26
  },
  {
    "key": "kanroji-mitsuri",
    "name": "칸로지 미츠리",
    "work": "귀멸의 칼날",
    "kind": "자연어 묘사",
    "dna": "a cheerful young woman with braided pink hair tipped green, bright green eyes, and a small mole under one eye",
    "cards": 23
  },
  {
    "key": "kochou-shinobu",
    "name": "코쵸우 시노부",
    "work": "귀멸의 칼날",
    "kind": "자연어 묘사",
    "dna": "a small composed young woman with black hair fading to purple at the tips, a butterfly hair ornament, and violet eyes",
    "cards": 39
  },
  {
    "key": "kitagawa-marin",
    "name": "키타가와 마린",
    "work": "그 비스크 돌은 사랑을 한다",
    "kind": "자연어 묘사",
    "dna": "a cheerful girl with long blonde hair with pink gradient tips, pink-red eyes, and a black choker",
    "cards": 20
  },
  {
    "key": "2b",
    "name": "2B",
    "work": "니어 오토마타",
    "kind": "자연어 묘사",
    "dna": "a quiet android woman with short silver-white hair, a black blindfold over her eyes, and a lithe figure",
    "cards": 29
  },
  {
    "key": "rapi",
    "name": "라피",
    "work": "니케",
    "kind": "자연어 묘사",
    "dna": "a steady woman with short dark red hair and grey eyes",
    "cards": 20
  },
  {
    "key": "modernia",
    "name": "모더니아",
    "work": "니케",
    "kind": "자연어 묘사",
    "dna": "a gentle woman with long white hair, red eyes, and a faint red glow at her collar",
    "cards": 20
  },
  {
    "key": "zero-two",
    "name": "제로투",
    "work": "달링 인 더 프랑키스",
    "kind": "자연어 묘사",
    "dna": "a confident young woman with long pink hair, small red horns, a white headband, and teal-green eyes",
    "cards": 23
  },
  {
    "key": "nishikigi-chisato",
    "name": "니시키기 치사토",
    "work": "리코리스 리코일",
    "kind": "자연어 묘사",
    "dna": "a bright girl with short blonde hair, a red ribbon hairclip, and vivid red eyes",
    "cards": 20
  },
  {
    "key": "surtr",
    "name": "수르트",
    "work": "명일방주",
    "kind": "자연어 묘사",
    "dna": "a calm woman with long crimson hair, small dark curved horns, violet eyes, and embers drifting from her fingertips",
    "cards": 22
  },
  {
    "key": "texas",
    "name": "텍사스",
    "work": "명일방주",
    "kind": "자연어 묘사",
    "dna": "a quiet woman with wolf ears, a wolf tail, long straight black hair, and golden-amber eyes",
    "cards": 20
  },
  {
    "key": "the-shorekeeper",
    "name": "쇼어키퍼",
    "work": "명조: 워더링 웨이브",
    "kind": "자연어 묘사",
    "dna": "a serene woman with long pale ice-blue hair, aquamarine eyes, and blue butterflies circling her shoulders",
    "cards": 20
  },
  {
    "key": "yinlin",
    "name": "음림",
    "work": "명조: 워더링 웨이브",
    "kind": "태그 묘사",
    "dna": "yinlin \\(wuthering waves\\), wuthering waves, long wavy crimson red hair, emerald green eyes, mature female",
    "cards": 26
  },
  {
    "key": "changli",
    "name": "장리",
    "work": "명조: 워더링 웨이브",
    "kind": "태그 묘사",
    "dna": "changli \\(wuthering waves\\), wuthering waves, long ivory-white hair with crimson tips, amber-red eyes, ornate crimson and white silk phoenix dress",
    "cards": 26
  },
  {
    "key": "chisha",
    "name": "치샤",
    "work": "명조: 워더링 웨이브",
    "kind": "자연어 묘사",
    "dna": "a bold woman with long dark hair, gold eyes, and red cords at her wrists",
    "cards": 20
  },
  {
    "key": "camellya",
    "name": "카멜리아",
    "work": "명조: 워더링 웨이브",
    "kind": "자연어 묘사",
    "dna": "a dangerous woman with long wavy white hair tipped crimson, ruby red eyes, and a single red camellia in her hair",
    "cards": 23
  },
  {
    "key": "violet-evergarden",
    "name": "바이올렛",
    "work": "바이올렛 에버가든",
    "kind": "자연어 묘사",
    "dna": "a quiet young woman with braided blonde hair, a red ribbon, and blue eyes",
    "cards": 20
  },
  {
    "key": "gotoh-hitori",
    "name": "고토 히토리",
    "work": "봇치 더 록!",
    "kind": "자연어 묘사",
    "dna": "a shy girl with long pastel pink hair, a blue and yellow cube hair ornament, and aqua eyes",
    "cards": 20
  },
  {
    "key": "robin",
    "name": "로빈",
    "work": "붕괴: 스타레일",
    "kind": "자연어 묘사",
    "dna": "a graceful woman with long pale lavender hair, small feathered ear wings, and a halo of light above her head",
    "cards": 25
  },
  {
    "key": "firefly",
    "name": "반디",
    "work": "붕괴: 스타레일",
    "kind": "태그 묘사",
    "dna": "firefly \\(honkai: star rail\\), honkai: star rail, long silver-grey hair, pink-teal gradient eyes, black hairband, white and teal dress",
    "cards": 20
  },
  {
    "key": "black-swan",
    "name": "블랙 스완",
    "work": "붕괴: 스타레일",
    "kind": "자연어 묘사",
    "dna": "a mysterious woman with long dark hair, violet eyes, and a gold-threaded veil pinned at her crown",
    "cards": 20
  },
  {
    "key": "sparkle",
    "name": "스파클",
    "work": "붕괴: 스타레일",
    "kind": "자연어 묘사",
    "dna": "a mischievous woman with dark brown twintails, red eyes, and a white fox mask pushed up on her head",
    "cards": 24
  },
  {
    "key": "acheron",
    "name": "아케론",
    "work": "붕괴: 스타레일",
    "kind": "자연어 묘사",
    "dna": "a quiet woman with long purple hair, pale violet eyes, a small silver hair ornament, and a tall poised figure",
    "cards": 39
  },
  {
    "key": "jade",
    "name": "제이드",
    "work": "붕괴: 스타레일",
    "kind": "자연어 묘사",
    "dna": "a polished woman with long dark hair, a beauty mark beside her lips, and a jade ring on one finger",
    "cards": 20
  },
  {
    "key": "kafka",
    "name": "카프카",
    "work": "붕괴: 스타레일",
    "kind": "자연어 묘사",
    "dna": "a relaxed woman with wavy purple hair, magenta eyes, a loose black tie, and a tall hourglass figure",
    "cards": 51
  },
  {
    "key": "himeko",
    "name": "히메코",
    "work": "붕괴: 스타레일",
    "kind": "자연어 묘사",
    "dna": "an adult woman with long scarlet hair in thick waves, amber-gold eyes, and a thin gold chain on her glasses",
    "cards": 13
  },
  {
    "key": "tsukatsuki-rio",
    "name": "리오",
    "work": "블루 아카이브",
    "kind": "자연어 묘사",
    "dna": "a calm girl with long straight black hair, red eyes, and a red geometric halo",
    "cards": 20
  },
  {
    "key": "misono-mika",
    "name": "미카",
    "work": "블루 아카이브",
    "kind": "자연어 묘사",
    "dna": "a bright girl with long pastel pink hair, golden eyes, a pastel halo, and small white wings",
    "cards": 20
  },
  {
    "key": "shiroko",
    "name": "시로코",
    "work": "블루 아카이브",
    "kind": "자연어 묘사",
    "dna": "a quiet girl with long silver-white hair, soft wolf-ear tufts, bright blue eyes, and a pale blue halo",
    "cards": 25
  },
  {
    "key": "asuna",
    "name": "아스나",
    "work": "블루 아카이브",
    "kind": "자연어 묘사",
    "dna": "a cheerful young woman with long sandy blonde hair and bright blue eyes",
    "cards": 20
  },
  {
    "key": "hayase-yuuka",
    "name": "유우카",
    "work": "블루 아카이브",
    "kind": "자연어 묘사",
    "dna": "a studious girl with dark indigo twintails, blue-violet eyes, and a blue geometric halo",
    "cards": 20
  },
  {
    "key": "asuma-toki",
    "name": "토키",
    "work": "블루 아카이브",
    "kind": "자연어 묘사",
    "dna": "a quiet girl with pale ash-blonde hair, icy blue eyes, and a cyan geometric halo",
    "cards": 20
  },
  {
    "key": "hoshino-blue-archive",
    "name": "호시노 (블루 아카이브)",
    "work": "블루 아카이브",
    "kind": "자연어 묘사",
    "dna": "a small girl with long wavy pink hair, one orange eye and one blue eye, and a pink halo",
    "cards": 20
  },
  {
    "key": "yor-forger",
    "name": "요르 포저",
    "work": "스파이 패밀리",
    "kind": "자연어 묘사",
    "dna": "an elegant woman with long black hair, red eyes, a black hairband, and a slim curvy figure",
    "cards": 51
  },
  {
    "key": "ayanami-rei",
    "name": "레이 아야나미",
    "work": "신세기 에반게리온",
    "kind": "자연어 묘사",
    "dna": "a quiet young woman with short pale blue hair and red eyes",
    "cards": 20
  },
  {
    "key": "katsuragi-misato",
    "name": "미사토",
    "work": "신세기 에반게리온",
    "kind": "태그 묘사",
    "dna": "katsuragi misato, neon genesis evangelion, long purple hair, brown eyes, silver cross necklace, mature female, adult woman",
    "cards": 49
  },
  {
    "key": "souryuu-asuka-langley",
    "name": "아스카",
    "work": "신세기 에반게리온",
    "kind": "자연어 묘사",
    "dna": "a proud young woman with long orange-red hair, blue eyes, and red interface headset clips",
    "cards": 20
  },
  {
    "key": "esdeath",
    "name": "에스데스",
    "work": "아카메가 벌한다",
    "kind": "자연어 묘사",
    "dna": "a tall imperious woman with long pale blue hair, ice-blue eyes, and silver epaulettes",
    "cards": 20
  },
  {
    "key": "maomao",
    "name": "마오마오",
    "work": "약사의 혼잣말",
    "kind": "자연어 묘사",
    "dna": "a sharp young woman with dark green hair in half-up twin buns, jade blue eyes, and light freckles",
    "cards": 20
  },
  {
    "key": "ganyu",
    "name": "감우",
    "work": "원신",
    "kind": "태그 묘사",
    "dna": "ganyu \\(genshin impact\\), genshin impact, long pale blue hair, curved red-black horns, violet-gold eyes, mature female",
    "cards": 23
  },
  {
    "key": "navia",
    "name": "나비아",
    "work": "원신",
    "kind": "태그 묘사",
    "dna": "navia \\(genshin impact\\), genshin impact, long wavy blonde hair, blue eyes, mature female",
    "cards": 26
  },
  {
    "key": "dehya",
    "name": "데히야",
    "work": "원신",
    "kind": "자연어 묘사",
    "dna": "a strong woman with dark sun-warmed skin, long pale blonde hair, golden eyes, and gold bands on her wrists",
    "cards": 20
  },
  {
    "key": "raiden-shogun",
    "name": "라이덴 쇼군",
    "work": "원신",
    "kind": "자연어 묘사",
    "dna": "a serene woman with long braided purple hair, purple eyes, a violet hairpin, and a graceful figure with a full bust",
    "cards": 48
  },
  {
    "key": "mualani",
    "name": "무알라니",
    "work": "원신",
    "kind": "자연어 묘사",
    "dna": "a sun-tanned woman with short white-blue hair, teal eyes, and a flower hair ornament",
    "cards": 22
  },
  {
    "key": "arlecchino",
    "name": "아를레키노",
    "work": "원신",
    "kind": "태그 묘사",
    "dna": "arlecchino \\(genshin impact\\), genshin impact, white hair with black streaks, low ponytail, black eyes with red x-shaped pupils, mature female",
    "cards": 27
  },
  {
    "key": "yae-miko",
    "name": "야에 미코",
    "work": "원신",
    "kind": "태그 묘사",
    "dna": "yae miko, genshin impact, pink hair, long hair, fox ears, purple eyes, mature female, adult woman, white kimono, red hakama",
    "cards": 17
  },
  {
    "key": "clorinde",
    "name": "클로린드",
    "work": "원신",
    "kind": "자연어 묘사",
    "dna": "a cool woman with deep navy hair in a short cut, violet eyes, and a silver chain across her collar",
    "cards": 20
  },
  {
    "key": "furina",
    "name": "푸리나",
    "work": "원신",
    "kind": "자연어 묘사",
    "dna": "a petite elegant woman with white hair streaked blue, one deep blue eye and one paler blue eye, and a small top hat tilted on her head",
    "cards": 22
  },
  {
    "key": "hu-tao",
    "name": "호두",
    "work": "원신",
    "kind": "자연어 묘사",
    "dna": "a playful young woman with long dark brown twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms",
    "cards": 22
  },
  {
    "key": "fubuki-one-punch-man",
    "name": "후부키",
    "work": "원펀맨",
    "kind": "태그 묘사",
    "dna": "fubuki \\(one punch man\\), one punch man, green hair, short hair, green eyes, mature female, adult woman, black dress, white fur coat",
    "cards": 15
  },
  {
    "key": "darkness",
    "name": "다크니스",
    "work": "이 멋진 세계에 축복을!",
    "kind": "태그 묘사",
    "dna": "darkness \\(konosuba\\), kono subarashii sekai ni shukufuku wo!, long blonde hair, high ponytail, black hair ribbon, blue eyes, voluptuous tall knight woman, mature female",
    "cards": 25
  },
  {
    "key": "aqua",
    "name": "아쿠아",
    "work": "이 멋진 세계에 축복을!",
    "kind": "태그 묘사",
    "dna": "aqua \\(konosuba\\), kono subarashii sekai ni shukufuku wo!, long blue hair, half updo, loop hair ornament, blue eyes, mature female",
    "cards": 25
  },
  {
    "key": "wiz",
    "name": "위즈",
    "work": "이 멋진 세계에 축복을!",
    "kind": "태그 묘사",
    "dna": "wiz \\(konosuba\\), kono subarashii sekai ni shukufuku wo!, long wavy brown hair, hair over one eye, dark brown eyes, voluptuous gentle woman, mature female",
    "cards": 26
  },
  {
    "key": "yunyun",
    "name": "융융",
    "work": "이 멋진 세계에 축복을!",
    "kind": "자연어 묘사",
    "dna": "a young woman with brown twintails, pink hair ribbons, and red eyes",
    "cards": 20
  },
  {
    "key": "ubel",
    "name": "위벨",
    "work": "장송의 프리렌",
    "kind": "자연어 묘사",
    "dna": "a confident woman with dark green hair in a side ponytail, green eyes, and a faint green shimmer along her fingers",
    "cards": 23
  },
  {
    "key": "fern",
    "name": "페른",
    "work": "장송의 프리렌",
    "kind": "자연어 묘사",
    "dna": "a quiet young woman with long purple hair and purple eyes",
    "cards": 20
  },
  {
    "key": "frieren",
    "name": "프리렌",
    "work": "장송의 프리렌",
    "kind": "태그 묘사",
    "dna": "frieren, sousou no frieren, elf, pointy ears, white hair, twin tails, green eyes, white capelet, striped shirt",
    "cards": 20
  },
  {
    "key": "burnice-white",
    "name": "버니스",
    "work": "젠레스 존 제로",
    "kind": "자연어 묘사",
    "dna": "an energetic woman with blonde twintails, red eyes, and a black choker",
    "cards": 23
  },
  {
    "key": "astra-yao",
    "name": "아스트라 야오",
    "work": "젠레스 존 제로",
    "kind": "자연어 묘사",
    "dna": "a glamorous woman with long dark hair, violet eyes, and feathered ornaments in her hair",
    "cards": 20
  },
  {
    "key": "evelyn-chevalier",
    "name": "에블린 슈발리에",
    "work": "젠레스 존 제로",
    "kind": "자연어 묘사",
    "dna": "a lethal woman with short silver hair, red eyes, and a red ribbon at her throat",
    "cards": 20
  },
  {
    "key": "ellen-joe",
    "name": "엘렌 조",
    "work": "젠레스 존 제로",
    "kind": "자연어 묘사",
    "dna": "a cool girl with short black hair with red inner streaks, red eyes, sharp teeth, and a shark tail",
    "cards": 20
  },
  {
    "key": "jane-doe",
    "name": "제인 도",
    "work": "젠레스 존 제로",
    "kind": "자연어 묘사",
    "dna": "a sly woman with ash-grey hair swept back, two dark rat ears, red eyes, and a lean curvy figure",
    "cards": 50
  },
  {
    "key": "hoshimi-miyabi",
    "name": "호시미 미야비",
    "work": "젠레스 존 제로",
    "kind": "자연어 묘사",
    "dna": "a composed woman with tall fox ears, long black hair, red eyes, and a white fur collar",
    "cards": 32
  },
  {
    "key": "zen-in-maki",
    "name": "젠인 마키",
    "work": "주술회전",
    "kind": "자연어 묘사",
    "dna": "a fierce young woman with dark green hair in a ponytail, glasses, and sharp eyes",
    "cards": 20
  },
  {
    "key": "kugisaki-nobara",
    "name": "쿠기사키 노바라",
    "work": "주술회전",
    "kind": "자연어 묘사",
    "dna": "a confident young woman with short ginger-brown hair and amber eyes",
    "cards": 20
  },
  {
    "key": "mikasa-ackerman",
    "name": "미카사 아커만",
    "work": "진격의 거인",
    "kind": "자연어 묘사",
    "dna": "a composed young woman with short black hair, dark grey eyes, and a red scarf at her neck",
    "cards": 20
  },
  {
    "key": "reze",
    "name": "레제",
    "work": "체인소 맨",
    "kind": "자연어 묘사",
    "dna": "a sly young woman with chin-length dark purple hair, pale green eyes, and a thin black choker",
    "cards": 60
  },
  {
    "key": "makima",
    "name": "마키마",
    "work": "체인소 맨",
    "kind": "자연어 묘사",
    "dna": "a composed woman with long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes, and a thin black choker",
    "cards": 64
  },
  {
    "key": "power",
    "name": "파워",
    "work": "체인소 맨",
    "kind": "자연어 묘사",
    "dna": "a wild young woman with strawberry blonde hair, small red horns, sharp teeth, and yellow cross-shaped eyes",
    "cards": 21
  },
  {
    "key": "himeno",
    "name": "히메노",
    "work": "체인소 맨",
    "kind": "자연어 묘사",
    "dna": "an adult woman with short messy black hair cut at her neck, a black eyepatch over one eye, and a faint scar beneath it",
    "cards": 13
  },
  {
    "key": "kurokawa-akane",
    "name": "쿠로카와 아카네",
    "work": "최애의 아이",
    "kind": "자연어 묘사",
    "dna": "a poised young woman with shoulder-length navy blue hair and blue eyes with star-shaped pupils",
    "cards": 20
  },
  {
    "key": "hoshino-ai",
    "name": "호시노 아이",
    "work": "최애의 아이",
    "kind": "자연어 묘사",
    "dna": "a radiant young woman with long dark purple hair, magenta-violet eyes, and star-shaped pupils",
    "cards": 20
  },
  {
    "key": "faye-valentine",
    "name": "페이 발렌타인",
    "work": "카우보이 비밥",
    "kind": "태그 묘사",
    "dna": "faye valentine, cowboy bebop, short dark violet bob hair, green eyes, yellow headband, mature female",
    "cards": 27
  },
  {
    "key": "aerith",
    "name": "에어리스",
    "work": "파이널 판타지 VII",
    "kind": "자연어 묘사",
    "dna": "a warm woman with long chestnut-brown hair in a braid, emerald eyes, and a pink ribbon in her hair",
    "cards": 20
  },
  {
    "key": "tifa-lockhart",
    "name": "티파",
    "work": "파이널 판타지 VII",
    "kind": "태그 묘사",
    "dna": "tifa lockhart, final fantasy vii, long straight black hair, crimson eyes, mature female",
    "cards": 34
  },
  {
    "key": "niijima-makoto",
    "name": "니지마 마코토",
    "work": "페르소나 5",
    "kind": "자연어 묘사",
    "dna": "a serious young woman with short dark brown hair with a braided headband and crimson eyes",
    "cards": 20
  },
  {
    "key": "scathach",
    "name": "스카사하",
    "work": "Fate/Grand Order",
    "kind": "자연어 묘사",
    "dna": "a warrior woman with long wine-red hair, crimson eyes, and a silver chain on her shoulder guard",
    "cards": 20
  },
  {
    "key": "artoria-pendragon",
    "name": "아르토리아",
    "work": "Fate/Grand Order",
    "kind": "자연어 묘사",
    "dna": "a petite young woman with blonde hair in a braided bun, a short ahoge, and emerald green eyes",
    "cards": 20
  },
  {
    "key": "ishtar",
    "name": "이슈타르",
    "work": "Fate/Grand Order",
    "kind": "태그 묘사",
    "dna": "ishtar \\(fate\\), long twin-tailed black hair, crimson red eyes, golden crown headpiece, crimson and gold Mesopotamian outfit, gold jewelry",
    "cards": 26
  },
  {
    "key": "jeanne-d-arc-alter",
    "name": "잔느 얼터",
    "work": "Fate/Grand Order",
    "kind": "태그 묘사",
    "dna": "jeanne d'arc \\(alter\\) \\(fate\\), short silver-white hair, golden-amber eyes, black headpiece",
    "cards": 26
  }
];

if (typeof module !== 'undefined') module.exports = { STUDIO_STYLE_ASSETS, STUDIO_CHARACTER_DNA };
