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
    "prefix": "masterpiece, very aesthetic, zidiusArt, modern Japanese pop-street anime illustration, crisp clean black ink lineart with sharp delicate contours and detailed eyelashes, clean flat cel shading with crisp sunlit diagonal shadows and subtle hair tone gradations, vertical 9:16 frame.",
    "suffix": "Tasteful non-explicit framing, every garment stays fully in place and opaque. -text, -watermark",
    "note": "아오=코발트 · 시온=시안 · 민티=민트를 배경이나 소품에 씁니다(§7-6). 2026-12-10 v90에서 민티 00011·00012 확정 톤(`crisp clean black ink lineart … subtle hair tone gradations`)으로 통일했고, 카드 끝에 `-text, -watermark`가 붙습니다.",
    "cards": 634,
    "coverage": 1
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
    "lora": "기본 마스터피스 0.5 + 멜랑콜리 0.3 (선명한 캐릭터 컷은 마스터피스 0.5 단독) · 고대비·분위기 테스트 마스터피스 1.0 + 멜랑콜리 0.5 · 8 steps · CFG 1.0",
    "ratio": "2:3 (832×1248) · ModelSamplingFlux shift 1.15",
    "prefix": "masterpiece, best quality, very aesthetic, 1girl, solo, ",
    "suffix": "top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration. … Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.",
    "note": "접두 뒤에 `<캐릭터 태그>, <작품 태그>,`를 붙이고, 그다음 규격 블록(접미 앞부분) → 장면 문장 → 테일 순서입니다. 카드 끝에는 `-tag` 제외 태그가 붙지 않습니다(자연어 문법). 제목의 `LoRA 1.0`은 신규 LoRA 조합(마스터피스 1.0 + 멜랑콜리 0.5) 고대비·분위기 테스트 카드이고, `LoRA 0.5`는 기본값(0.5+0.3) 카드입니다.",
    "cards": 721,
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
    "cards": 457,
    "coverage": 0.58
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
    "kind": "자연어 묘사",
    "dna": "a cool woman with a narrow face and flat cheekbones, a straight fringe over short dark indigo hair cut in a blunt bob, crimson-violet eyes with a still lid, and a cable port at the back of her neck",
    "cards": 25
  },
  {
    "key": "kanroji-mitsuri",
    "name": "칸로지 미츠리",
    "work": "귀멸의 칼날",
    "kind": "자연어 묘사",
    "dna": "a cheerful young woman with a soft round face, a soft fringe over braided pink hair tipped green hanging over both shoulders, bright green eyes with a cheerful upper lid and a small mole under one eye, and the green-tipped braid falling over one shoulder",
    "cards": 15
  },
  {
    "key": "kochou-shinobu",
    "name": "코쵸우 시노부",
    "work": "귀멸의 칼날",
    "kind": "자연어 묘사",
    "dna": "a small composed young woman with a round face and pointed chin, a soft fringe over black hair fading to purple at the tips and gathered at her nape, violet eyes with curved lids that smile at the corners, and a butterfly hair ornament at the back of her head",
    "cards": 34
  },
  {
    "key": "kitagawa-marin",
    "name": "키타가와 마린",
    "work": "그 비스크 돌은 사랑을 한다",
    "kind": "자연어 묘사",
    "dna": "a cheerful girl with a round face, a soft fringe over long blonde hair with pink gradient tips, pink-red eyes with a bright curve and a warm upper lid, and a thin black choker at her throat",
    "cards": 14
  },
  {
    "key": "2b",
    "name": "2B",
    "work": "니어 오토마타",
    "kind": "자연어 묘사",
    "dna": "a pale android woman with a smooth oval face, a short fringe over short silver hair cut at the jaw, her eyes always hidden behind a black blindfold, and white feather trim at her collar",
    "cards": 38
  },
  {
    "key": "rapi",
    "name": "라피",
    "work": "니케",
    "kind": "자연어 묘사",
    "dna": "a steady woman with a narrow serious face, a short fringe over short dark red hair cut at the jaw, grey eyes with a level lid, and a black tactical harness across her chest",
    "cards": 30
  },
  {
    "key": "modernia",
    "name": "모더니아",
    "work": "니케",
    "kind": "자연어 묘사",
    "dna": "a gentle woman with a soft oval face, a straight fringe over long white hair, red eyes with a distant lid, a faint red glow at her collar, and white armoured plates along her shoulders",
    "cards": 30
  },
  {
    "key": "zero-two",
    "name": "제로투",
    "work": "달링 인 더 프랑키스",
    "kind": "자연어 묘사",
    "dna": "a confident young woman with a round face, a straight fringe over long pink hair, teal-green eyes with a bold lid, small red horns above her brow, and a white headband across her crown",
    "cards": 15
  },
  {
    "key": "nishikigi-chisato",
    "name": "니시키기 치사토",
    "work": "리코리스 리코일",
    "kind": "자연어 묘사",
    "dna": "a bright girl with a round face, a straight fringe over short blonde hair cut at the jaw, vivid red eyes with an open curve and a bright upper lid, and a red ribbon hairclip above one ear",
    "cards": 15
  },
  {
    "key": "surtr",
    "name": "수르트",
    "work": "명일방주",
    "kind": "자연어 묘사",
    "dna": "a calm woman with a still oval face, a straight fringe over long crimson hair, violet eyes that stay level under a calm lid, small dark curved horns above her hair, and embers drifting from one fingertip",
    "cards": 23
  },
  {
    "key": "texas",
    "name": "텍사스",
    "work": "명일방주",
    "kind": "자연어 묘사",
    "dna": "a quiet woman with a narrow face, a soft fringe over long straight black hair, golden-amber eyes with a flat lid, grey wolf ears on top of her head, and a wolf tail behind her",
    "cards": 25
  },
  {
    "key": "the-shorekeeper",
    "name": "쇼어키퍼",
    "work": "명조: 워더링 웨이브",
    "kind": "자연어 묘사",
    "dna": "a serene woman with a still oval face, a centre-parted fringe over long pale ice-blue hair floating a little away from her shoulders, aquamarine eyes with a still lid, and blue butterflies circling her shoulders",
    "cards": 25
  },
  {
    "key": "yinlin",
    "name": "음림",
    "work": "명조: 워더링 웨이브",
    "kind": "자연어 묘사",
    "dna": "a sharp woman with an oval face, a swept fringe over long wavy crimson hair with a soft side part, emerald eyes with thin lids, and silver rings stacked at both wrists",
    "cards": 24
  },
  {
    "key": "changli",
    "name": "장리",
    "work": "명조: 워더링 웨이브",
    "kind": "자연어 묘사",
    "dna": "an elegant woman with a long oval face, a swept fringe over long ivory hair tipped crimson, amber-red eyes with upswept lids and a phoenix-like tilt, and a phoenix feather pinned in her hair",
    "cards": 16
  },
  {
    "key": "zani",
    "name": "젠니",
    "work": "명조: 워더링 웨이브",
    "kind": "자연어 묘사",
    "dna": "a tall woman with pale skin and an oval face, a heavy fringe over long white hair, dark red eyes with slitted pupils, a beauty mark under her right eye, black ram-like horns above her brow, and a black leather harness across her chest",
    "cards": 30
  },
  {
    "key": "chisha",
    "name": "치샤",
    "work": "명조: 워더링 웨이브",
    "kind": "자연어 묘사",
    "dna": "a bold woman with a broad, square face, a broad brow and firm jaw, a straight fringe over long dark hair tied high with gold ornaments, gold eyes with a hard upper lid, and red cords wrapped around both wrists",
    "cards": 30
  },
  {
    "key": "camellya",
    "name": "카멜리아",
    "work": "명조: 워더링 웨이브",
    "kind": "자연어 묘사",
    "dna": "a dangerous woman with a narrow face, a narrow jaw and high cheekbones, a centre-parted fringe over long wavy white hair tipped crimson, ruby red eyes with a feral tilt and dark lashes, and a single red camellia tucked above one ear",
    "cards": 29
  },
  {
    "key": "violet-evergarden",
    "name": "바이올렛",
    "work": "바이올렛 에버가든",
    "kind": "자연어 묘사",
    "dna": "a quiet young woman with an oval face, a centre-parted fringe over braided blonde hair wound at the back of her head with a red ribbon, blue eyes with a still lid, and the red ribbon tied at the end of her braid",
    "cards": 15
  },
  {
    "key": "gotoh-hitori",
    "name": "고토 히토리",
    "work": "봇치 더 록!",
    "kind": "자연어 묘사",
    "dna": "a shy girl with a round face that hides behind her hair, a heavy fringe over long pastel pink hair, aqua eyes that slide away from the lens under a nervous lid, and a blue-and-yellow cube hair ornament at one side of her head",
    "cards": 15
  },
  {
    "key": "jingliu",
    "name": "경류",
    "work": "붕괴: 스타레일",
    "kind": "자연어 묘사",
    "dna": "a cold woman with a narrow sharp face, a centre-parted fringe in long white hair falling past her waist, crimson eyes with a frost-pale lid, a thin scar across her left brow, and a dark blue sash with a silver moon clasp",
    "cards": 30
  },
  {
    "key": "robin",
    "name": "로빈",
    "work": "붕괴: 스타레일",
    "kind": "자연어 묘사",
    "dna": "a graceful woman with an oval face, a swept fringe over long pale lavender hair with a soft side part, grey-violet eyes with a calm lid, small feathered ear wings at her temples, and a halo of light floating above her head",
    "cards": 17
  },
  {
    "key": "firefly",
    "name": "반디",
    "work": "붕괴: 스타레일",
    "kind": "자연어 묘사",
    "dna": "a gentle woman with a round soft face, a straight fringe over long silver-grey hair straight to the waist, pink-teal gradient eyes with a soft upper lid, a black hairband over her crown, and a teal ribbon at her collar",
    "cards": 20
  },
  {
    "key": "black-swan",
    "name": "블랙 스완",
    "work": "붕괴: 스타레일",
    "kind": "자연어 묘사",
    "dna": "a mysterious woman with an oval face and soft jaw, a centre-parted fringe under a gold-threaded veil pinned at her crown, long dark hair, violet eyes with heavy lids, and a thin gold thread at one temple",
    "cards": 24
  },
  {
    "key": "sparkle",
    "name": "스파클",
    "work": "붕괴: 스타레일",
    "kind": "자연어 묘사",
    "dna": "a mischievous woman with a round face and sharp chin, a blunt fringe over dark brown hair in low twintails, red eyes with a mocking upper lid, and a white fox mask pushed up on her head",
    "cards": 20
  },
  {
    "key": "acheron",
    "name": "아케론",
    "work": "붕괴: 스타레일",
    "kind": "자연어 묘사",
    "dna": "a quiet woman with a still oval face, a straight fringe over long dark purple hair with red cords braided through it, violet eyes that stay half open, and a red cord knotted at her collar",
    "cards": 24
  },
  {
    "key": "ruan-mei",
    "name": "완매",
    "work": "붕괴: 스타레일",
    "kind": "자연어 묘사",
    "dna": "a serene woman with a soft oval face, a straight fringe over long chestnut-brown hair half pinned with a plum blossom ornament, mint-green eyes with a calm lid, and a pale green shawl over her shoulders",
    "cards": 30
  },
  {
    "key": "jade",
    "name": "제이드",
    "work": "붕괴: 스타레일",
    "kind": "자연어 묘사",
    "dna": "a polished woman with an oval face, a side-parted fringe over long dark hair in a neat wave, violet eyes with a measuring lid, a beauty mark beside her lips, and a jade ring on one finger",
    "cards": 30
  },
  {
    "key": "kafka",
    "name": "카프카",
    "work": "붕괴: 스타레일",
    "kind": "자연어 묘사",
    "dna": "a poised woman with a long oval face, a side-swept fringe over burgundy-purple hair falling past her shoulders, magenta eyes with a lazy upper lid, and sunglasses pushed up on her head",
    "cards": 26
  },
  {
    "key": "himeko",
    "name": "히메코",
    "work": "붕괴: 스타레일",
    "kind": "자연어 묘사",
    "dna": "an adult woman with a long oval face, a side-swept fringe over long scarlet hair in thick waves past her waist, amber-gold eyes with a warm upper lid, and thin gold-rimmed glasses with a gold chain",
    "cards": 23
  },
  {
    "key": "tsukatsuki-rio",
    "name": "리오",
    "work": "블루 아카이브",
    "kind": "자연어 묘사",
    "dna": "a calm girl with an oval face, a soft fringe over long straight black hair falling past her shoulders, red eyes with a still lid, and a red geometric halo above her head",
    "cards": 14
  },
  {
    "key": "misono-mika",
    "name": "미카",
    "work": "블루 아카이브",
    "kind": "자연어 묘사",
    "dna": "a bright girl with a round face, a fringe over long pastel pink hair in loose waves, golden eyes with a wide open look and a bright upper lid, a pastel halo above her head, and small white wings at her back",
    "cards": 21
  },
  {
    "key": "shiroko",
    "name": "시로코",
    "work": "블루 아카이브",
    "kind": "자연어 묘사",
    "dna": "a quiet girl with a narrow oval face, a straight fringe over long silver-white hair with soft wolf-ear tufts on top of her head, bright blue eyes with a level lid, and a pale blue halo above her head",
    "cards": 29
  },
  {
    "key": "aris",
    "name": "아리스",
    "work": "블루 아카이브",
    "kind": "자연어 묘사",
    "dna": "a bright girl with a round face, a blunt fringe over long straight navy-blue hair, wide blue eyes with a curious shine and a round upper lid, and a white headband over her crown",
    "cards": 20
  },
  {
    "key": "asuna",
    "name": "아스나 (블루 아카이브)",
    "work": "블루 아카이브",
    "kind": "자연어 묘사",
    "dna": "a graceful young woman with a soft oval face, a centre-parted fringe over long chestnut-brown hair with a thin braid over one shoulder, hazel eyes with a warm lid, and a white and crimson knight coat belted at her waist",
    "cards": 29
  },
  {
    "key": "hayase-yuuka",
    "name": "유우카",
    "work": "블루 아카이브",
    "kind": "자연어 묘사",
    "dna": "a studious girl with a slim oval face, a blunt fringe over dark indigo hair in low twintails, blue-violet eyes behind a serious upper lid, and a blue geometric halo above her head",
    "cards": 15
  },
  {
    "key": "asuma-toki",
    "name": "토키",
    "work": "블루 아카이브",
    "kind": "자연어 묘사",
    "dna": "a quiet girl with a narrow oval face, a blunt fringe over pale ash-blonde hair in a long straight cut, icy blue eyes with a flat lid, and a cyan geometric halo above her head",
    "cards": 15
  },
  {
    "key": "hoshino-blue-archive",
    "name": "호시노 (블루 아카이브)",
    "work": "블루 아카이브",
    "kind": "자연어 묘사",
    "dna": "a petite teenage girl with balanced 6.5-head anime proportions and a round face, a straight fringe over long wavy pink hair, one orange eye and one blue eye with a bright lid, and a pink halo floating above her head",
    "cards": 25
  },
  {
    "key": "yor-forger",
    "name": "요르 포저",
    "work": "스파이 패밀리",
    "kind": "자연어 묘사",
    "dna": "an elegant woman with a soft oval face, a parted fringe over long straight black hair, red eyes with a gentle upper lid, and a gold hairband over her crown",
    "cards": 24
  },
  {
    "key": "ayanami-rei",
    "name": "레이 아야나미",
    "work": "신세기 에반게리온",
    "kind": "자연어 묘사",
    "dna": "a quiet young woman with a narrow oval face, a blunt fringe over short pale blue hair cut at the jaw, red eyes with a flat calm lid, white interface headset clips at her temples, and pale skin with almost no colour in her cheeks",
    "cards": 20
  },
  {
    "key": "katsuragi-misato",
    "name": "미사토",
    "work": "신세기 에반게리온",
    "kind": "자연어 묘사",
    "dna": "an adult woman with a long oval face, a soft side-parted fringe over long purple hair falling past her shoulders, brown eyes with a tired warm lid, and a silver cross pendant at her throat",
    "cards": 23
  },
  {
    "key": "souryuu-asuka-langley",
    "name": "아스카",
    "work": "신세기 에반게리온",
    "kind": "자연어 묘사",
    "dna": "a proud young woman with a pointed face and a pointed chin, a swept fringe over long orange-red hair with a side part, blue eyes with a sharp proud upper lid, and red interface headset clips at her temples",
    "cards": 20
  },
  {
    "key": "esdeath",
    "name": "에스데스",
    "work": "아카메가 벌한다",
    "kind": "자연어 묘사",
    "dna": "a tall imperious woman with a long narrow face, a centre-parted fringe in long pale blue hair straight down her back, ice-blue eyes with a cruel lid, and silver epaulettes at her shoulders",
    "cards": 31
  },
  {
    "key": "maomao",
    "name": "마오마오",
    "work": "약사의 혼잣말",
    "kind": "자연어 묘사",
    "dna": "a sharp young woman with a narrow oval face, a straight fringe over dark green hair in half-up twin buns, jade blue eyes that stay narrow under a flat lid, and a scatter of light freckles across her nose",
    "cards": 15
  },
  {
    "key": "ganyu",
    "name": "감우",
    "work": "원신",
    "kind": "자연어 묘사",
    "dna": "a calm woman with a soft oval face, straight bangs over level brows, long pale blue hair gathered at the nape, violet-gold eyes with a gentle upper lid, and curved red-black horns rising above her hair",
    "cards": 19
  },
  {
    "key": "navia",
    "name": "나비아",
    "work": "원신",
    "kind": "자연어 묘사",
    "dna": "a confident woman with a heart-shaped face, a side-swept fringe over long wavy blonde hair swept to one side, bright blue eyes with lifted lids, and a wide feathered hat on her head",
    "cards": 13
  },
  {
    "key": "dehya",
    "name": "데히야",
    "work": "원신",
    "kind": "자연어 묘사",
    "dna": "a strong woman with a broad cheekboned face and dark sun-warmed skin, a centre-parted fringe in long pale blonde hair swept back from her face, golden eyes with a steady lid, and gold bands around both wrists with a gold earring at one ear",
    "cards": 30
  },
  {
    "key": "raiden-shogun",
    "name": "라이덴 쇼군",
    "work": "원신",
    "kind": "자연어 묘사",
    "dna": "a tall composed woman with a narrow oval face, straight-cut bangs over her brow, long violet hair in a single braid past her waist, amethyst eyes with crisp upper lids and a small beauty mark under one eye, and a violet fan-shaped hairpin above one ear",
    "cards": 27
  },
  {
    "key": "mualani",
    "name": "무알라니",
    "work": "원신",
    "kind": "자연어 묘사",
    "dna": "a sun-tanned woman with a round open face, a soft fringe over short white-blue hair cut around her jaw, teal eyes with a bright upper lid and a scatter of freckles across her nose, and a flower hair ornament above one ear",
    "cards": 23
  },
  {
    "key": "arlecchino",
    "name": "아를레키노",
    "work": "원신",
    "kind": "자연어 묘사",
    "dna": "a sharp elegant woman with a narrow angular face, blunt-cut bangs over a level brow, white hair streaked black in a low ponytail over one shoulder, red cross-shaped pupils in black eyes with a cold upper lid, and a single crimson glove on her right hand",
    "cards": 13
  },
  {
    "key": "yelan",
    "name": "야란",
    "work": "원신",
    "kind": "자연어 묘사",
    "dna": "a tall composed woman with a narrow oval face, a swept fringe over dark blue hair in a short asymmetric bob with lighter tips, light emerald eyes with slit pupils, a teardrop earring at one ear, and a white fur collar draped over her shoulders",
    "cards": 30
  },
  {
    "key": "yae-miko",
    "name": "야에 미코",
    "work": "원신",
    "kind": "자연어 묘사",
    "dna": "a poised woman with a narrow oval face, a blunt fringe over her brow, long pink hair straight to the waist, tall fox ears above her head, violet eyes with a languid upper lid, and gold fox charms in her hair",
    "cards": 24
  },
  {
    "key": "clorinde",
    "name": "클로린드",
    "work": "원신",
    "kind": "자연어 묘사",
    "dna": "a cool woman with a narrow face and level jaw, a straight fringe over short deep navy hair in an even cut, violet eyes with calm lids, and a silver chain lying across her collar",
    "cards": 30
  },
  {
    "key": "furina",
    "name": "푸리나",
    "work": "원신",
    "kind": "자연어 묘사",
    "dna": "a small elegant woman with a narrow face and a sharp chin, a side-swept fringe over short white hair streaked blue that flips outward at the jaw, one deep blue eye and one paler blue eye with a proud upper lid, and a small top hat tilted on her head",
    "cards": 24
  },
  {
    "key": "xianyun",
    "name": "한운",
    "work": "원신",
    "kind": "자연어 묘사",
    "dna": "a tall elegant woman with a narrow face and a composed jaw, a centre-parted fringe over black hair with blue inner streaks gathered into a high bun pinned with a white crane feather, crimson eyes with a calm lid behind thin gold-rimmed glasses, and a pale blue sash at her waist",
    "cards": 30
  },
  {
    "key": "hu-tao",
    "name": "호두",
    "work": "원신",
    "kind": "자연어 묘사",
    "dna": "a playful young woman with a round face, a blunt fringe over long dark brown hair in twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms pinned on it",
    "cards": 16
  },
  {
    "key": "darkness",
    "name": "다크니스",
    "work": "이 멋진 세계에 축복을!",
    "kind": "자연어 묘사",
    "dna": "a tall young woman with an oval face, a side-swept fringe over long blonde hair pulled into a high ponytail, blue eyes with a level lid, and a black hair ribbon at her crown",
    "cards": 13
  },
  {
    "key": "aqua",
    "name": "아쿠아",
    "work": "이 멋진 세계에 축복을!",
    "kind": "자연어 묘사",
    "dna": "a young woman with a round face, a straight fringe over long blue hair in a half updo with a loop of hair standing at her crown, blue eyes with a bright upper lid, and a white loop hair ornament on top of her head",
    "cards": 13
  },
  {
    "key": "wiz",
    "name": "위즈",
    "work": "이 멋진 세계에 축복을!",
    "kind": "자연어 묘사",
    "dna": "a gentle woman with an oval face, a soft fringe over long wavy brown hair falling over one eye, dark brown eyes with soft lids, and a silver brooch at her collar",
    "cards": 16
  },
  {
    "key": "yunyun",
    "name": "융융",
    "work": "이 멋진 세계에 축복을!",
    "kind": "자연어 묘사",
    "dna": "a young woman with a round face, a straight fringe over brown hair in soft twintails tied with pink ribbons, red eyes with a proud upper lid, and a pink ribbon above each ear",
    "cards": 16
  },
  {
    "key": "ubel",
    "name": "위벨",
    "work": "장송의 프리렌",
    "kind": "자연어 묘사",
    "dna": "a confident woman with a soft oval face, long side-swept bangs over dark green hair gathered into a low side ponytail over her left shoulder, half-lidded green eyes, and a green ribbon that ties her ponytail",
    "cards": 24
  },
  {
    "key": "fern",
    "name": "페른",
    "work": "장송의 프리렌",
    "kind": "자연어 묘사",
    "dna": "a quiet young woman with a round face, a straight fringe over long purple hair falling straight past her waist, purple eyes that stay level under a calm lid, and a short cape at her shoulders",
    "cards": 15
  },
  {
    "key": "frieren",
    "name": "프리렌",
    "work": "장송의 프리렌",
    "kind": "자연어 묘사",
    "dna": "an elf with a narrow oval face, a straight fringe over long white hair in twin tails, pointed ears, green eyes that stay half closed, and a white capelet over her shoulders",
    "cards": 10
  },
  {
    "key": "burnice-white",
    "name": "버니스",
    "work": "젠레스 존 제로",
    "kind": "자연어 묘사",
    "dna": "an energetic woman with a round face, a straight fringe over blonde hair in twintails flying out at the sides, red eyes with wide upper lids and a mischievous look, a black choker at her throat, and pale ash smudges on one cheek",
    "cards": 24
  },
  {
    "key": "astra-yao",
    "name": "아스트라 야오",
    "work": "젠레스 존 제로",
    "kind": "자연어 묘사",
    "dna": "a glamorous woman with a soft oval face, a side-parted fringe over long dark hair in loose waves, violet eyes with bright lids, and feathered ornaments pinned through her hair",
    "cards": 30
  },
  {
    "key": "evelyn-chevalier",
    "name": "에블린 슈발리에",
    "work": "젠레스 존 제로",
    "kind": "자연어 묘사",
    "dna": "a lethal woman with a narrow face, a blunt fringe over short silver hair cut close at the jaw, red eyes with level lids, and a red ribbon tied at her throat",
    "cards": 20
  },
  {
    "key": "ellen-joe",
    "name": "엘렌 조",
    "work": "젠레스 존 제로",
    "kind": "자연어 묘사",
    "dna": "a cool girl with a narrow face, a blunt fringe over short black hair with red inner streaks cut at the jaw, red eyes with a flat lid, a sharp tooth at one corner of her smile, and a grey shark tail behind her",
    "cards": 9
  },
  {
    "key": "jane-doe",
    "name": "제인 도",
    "work": "젠레스 존 제로",
    "kind": "자연어 묘사",
    "dna": "a playful woman with a heart-shaped face and a pointed chin, a soft fringe over chin-length ash-pink hair ending at her jaw, sharp gold eyes with a sly lid, small dark mouse ears on top of her head, and a slim grey rat tail",
    "cards": 27
  },
  {
    "key": "tsukishiro-yanagi",
    "name": "츠키시로 야나기",
    "work": "젠레스 존 제로",
    "kind": "자연어 묘사",
    "dna": "a composed woman with an oval face, a straight fringe over long pink hair falling straight past her shoulders, pink eyes with a calm lid behind black-framed glasses, and a black ribbon tied at her collar",
    "cards": 30
  },
  {
    "key": "hoshimi-miyabi",
    "name": "호시미 미야비",
    "work": "젠레스 존 제로",
    "kind": "자연어 묘사",
    "dna": "a composed woman with a narrow oval face, a straight fringe over long black hair falling straight down her back, crimson eyes with calm lids, tall fox ears above her head, and a white fur collar at her throat",
    "cards": 37
  },
  {
    "key": "zen-in-maki",
    "name": "젠인 마키",
    "work": "주술회전",
    "kind": "자연어 묘사",
    "dna": "a fierce young woman with a long narrow face, a straight fringe over dark green hair tied back in a ponytail, sharp dark green eyes with a flat lid behind thin glasses, and a small scar at one brow",
    "cards": 15
  },
  {
    "key": "kugisaki-nobara",
    "name": "쿠기사키 노바라",
    "work": "주술회전",
    "kind": "자연어 묘사",
    "dna": "a confident young woman with a round face and pointed chin, a side-swept fringe over short ginger-brown hair cut at the jaw, amber eyes with a bold upper lid, and a small nail charm at one wrist",
    "cards": 15
  },
  {
    "key": "mikasa-ackerman",
    "name": "미카사 아커만",
    "work": "진격의 거인",
    "kind": "자연어 묘사",
    "dna": "a composed young woman with a narrow oval face, a soft fringe over short black hair cut at the jaw, dark grey eyes with a still lid, and a red scarf wound at her neck",
    "cards": 15
  },
  {
    "key": "reze",
    "name": "레제",
    "work": "체인소 맨",
    "kind": "자연어 묘사",
    "dna": "a sly young woman with a round face, a soft fringe curving at her jaw over chin-length dark purple hair, pale green eyes with a teasing lid, and a thin black choker with a small pull-pin ring at her throat",
    "cards": 27
  },
  {
    "key": "makima",
    "name": "마키마",
    "work": "체인소 맨",
    "kind": "자연어 묘사",
    "dna": "a composed woman with a narrow oval face, a straight fringe over long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes with a level lid, and a thin black choker at her throat",
    "cards": 47
  },
  {
    "key": "power",
    "name": "파워",
    "work": "체인소 맨",
    "kind": "자연어 묘사",
    "dna": "a wild young woman with a round face, a ragged fringe over strawberry blonde hair in a messy cut to her shoulders, yellow cross-shaped eyes with a challenge in them, small red horns above her brow, and a sharp tooth showing at one corner of her mouth",
    "cards": 15
  },
  {
    "key": "himeno",
    "name": "히메노",
    "work": "체인소 맨",
    "kind": "자연어 묘사",
    "dna": "an adult woman with a long tired face, a ragged fringe over short messy black hair cut at her neck, one warm brown eye with a tired lid beside a black eyepatch and a faint scar beneath it, and a cigarette between two fingers",
    "cards": 30
  },
  {
    "key": "kurokawa-akane",
    "name": "쿠로카와 아카네",
    "work": "최애의 아이",
    "kind": "자연어 묘사",
    "dna": "a poised young woman with a slim oval face, a soft fringe over shoulder-length navy blue hair, blue eyes with star-shaped pupils and a calm lid, and a single thin hairpin at one temple",
    "cards": 15
  },
  {
    "key": "hoshino-ai",
    "name": "호시노 아이",
    "work": "최애의 아이",
    "kind": "자연어 묘사",
    "dna": "a radiant young woman with a round face, a fringe framing her face over long dark purple hair, magenta-violet eyes with star-shaped pupils and bright lids, and a thin white hairband",
    "cards": 15
  },
  {
    "key": "faye-valentine",
    "name": "페이 발렌타인",
    "work": "카우보이 비밥",
    "kind": "자연어 묘사",
    "dna": "a sly woman with a heart-shaped face, a side-swept fringe over short dark violet hair curling at her jaw, green eyes with a sly lid, and a yellow headband across her brow",
    "cards": 21
  },
  {
    "key": "aerith",
    "name": "에어리스",
    "work": "파이널 판타지 VII",
    "kind": "자연어 묘사",
    "dna": "a warm woman with a round face, a fringe over her brow on long chestnut-brown hair in a braid down her back, emerald eyes with a warm lid, and a pink ribbon at the crown of her braid",
    "cards": 30
  },
  {
    "key": "tifa-lockhart",
    "name": "티파",
    "work": "파이널 판타지 VII",
    "kind": "자연어 묘사",
    "dna": "a strong woman with a soft oval face, a parted fringe over long straight black hair, crimson eyes with warm lids, and a white ribbon tied in her hair",
    "cards": 22
  },
  {
    "key": "niijima-makoto",
    "name": "니지마 마코토",
    "work": "페르소나 5",
    "kind": "자연어 묘사",
    "dna": "a serious young woman with an oval face, a straight fringe over short dark brown hair held by a braided headband across her crown, crimson eyes with a level lid, and a silver earring in one ear",
    "cards": 15
  },
  {
    "key": "scathach",
    "name": "스카사하",
    "work": "Fate/Grand Order",
    "kind": "자연어 묘사",
    "dna": "a warrior woman with a long narrow face, a straight fringe over long wine-red hair tied back with a stray strand at her cheek, crimson eyes with a cold lid, and a silver chain across her shoulder guard",
    "cards": 32
  },
  {
    "key": "artoria-pendragon",
    "name": "아르토리아",
    "work": "Fate/Grand Order",
    "kind": "자연어 묘사",
    "dna": "a small young woman with a round face, a straight fringe over blonde hair in a braided bun with a short strand standing at her crown, emerald green eyes with a clear lid, and a blue ribbon at her collar",
    "cards": 16
  },
  {
    "key": "ishtar",
    "name": "이슈타르",
    "work": "Fate/Grand Order",
    "kind": "자연어 묘사",
    "dna": "a proud woman with an oval face, a straight fringe over long twin-tailed black hair tied high, crimson eyes with an imperious tilt and a sharp upper lid, and a golden crown headpiece with jeweled arm bands",
    "cards": 16
  },
  {
    "key": "jeanne-d-arc-alter",
    "name": "잔느 얼터",
    "work": "Fate/Grand Order",
    "kind": "자연어 묘사",
    "dna": "a stern woman with a narrow sharp face, a blunt fringe over short silver-white hair cut at the jaw, golden-amber eyes with hard lids, and a black headpiece across her brow",
    "cards": 24
  }
];

if (typeof module !== 'undefined') module.exports = { STUDIO_STYLE_ASSETS, STUDIO_CHARACTER_DNA };
