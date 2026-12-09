// 「만화 연재」 카탈로그 (v80, 2026-12-09 · v82 테스트 화풍 10종·가변 하이브리드 필드 추가 ·
// v83 영문 레터링 + 한글 자막 여백 구조).
//
// 하리 님 지시: 최상단 `배경화면 화보` 옆에 「만화 연재(만화 제작실)」 메뉴를 신설한다.
// 세린 부장(@karina) 전달로 성민 님 확정 기준을 반영했다.
//  - 가변 하이브리드 포맷: 표지 1칸 → 전개는 2·3·4칸 자유 배분 → 클라이맥스는 1장 1칸 풀블리드.
//  - 말풍선 글자는 **영어**(lettering: "baked")로 굽고, 한글 번역은 말풍선 안 영어 바로 아래
//    흰 여백에 자막으로 합성한다(`work/comic-subtitle/compose_ko_subtitle.py`). v83 개편.
//    이유: 한글을 이미지에 직접 굽으면 글자가 깨졌다(2026-12-09 성민 님 확인).
//  - 카드의 영어 원문은 `text`, 한글 번역은 `ko`에 함께 둔다. 프롬프트 `Text:` 블록에는
//    영어만 들어가고, 화면·복사에서는 두 줄을 쌍으로 본다.
//  - 말풍선 꼬리 가드(`the tail points toward the speaker's mouth`)를 카드 기본값으로 넣는다.
//  - 고유명사(작품·학교·인물·주문 이름)는 어느 카드에도 넣지 않는다. 테스트가 금지어 목록으로 검사한다.
//
// 카드의 `body`는 손으로 쓰지 않는다. `panels`·`caption`·`ui`·`sfx`에서 `buildComicPrompt()`가 파생한다.
// 그래야 카드마다 문장이 흩어지지 않고, 검수(글자수·말풍선·무대사 비율)가 한 곳에서 돈다.
//
// 성민 님 전용 프롬프트 제작실(PROMPT_WRITING_RULES.md §21)과는 완전히 별개다. 이 파일은 카탈로그
// 데이터만 담고, 제작실의 localStorage(`sera_studio_workspace_v1`)를 읽거나 쓰지 않는다.
//
// v82: 한 슬라이드는 1~4칸(`panelCount`)이고 표지·중요·클라이맥스 비트는 1칸(풀블리드) 고정이다.
// 테스트 화풍 10종(`COMIC_STYLE_PRESETS`)은 카드의 시리즈 화풍 한 줄만 바꿔 같은 콘티를 시험한다.
// v83: 말풍선은 `large roomy white oval speech bubbles with wide white padding` + `crisp bold black
// comic sans-serif English lettering`. 영어 대사 아래 자막 한 줄이 들어갈 흰 여백을 비워 둔다.
// 대사·UI·캡션·효과음 모두 영어로 굽고 한글 번역을 `ko`로 붙인다(`comicDialoguePairs`).

// 한 페이지의 컷 배치 문구. 컷 수 = panels.length.
const COMIC_LAYOUTS = {
  1: "2::one single full-bleed vertical panel, no panel borders, the illustration fills the whole canvas::",
  2: "2::one comic page split into two horizontal panels, stacked top to bottom::",
  3: "2::vertical three-panel comic page, three panels stacked vertically, read from top to bottom::",
  4: "2::vertical comic page in four horizontal panels, stacked top to bottom::"
};
// 한 슬라이드의 컷 수는 1~4칸이다(2026-12-09 성민 님 확정 · 세린 부장 전달).
// 표지·중요·클라이맥스 비트는 1칸(풀블리드) 고정이므로 5·6칸 레이아웃은 두지 않는다.

// 템플릿 4종 — 컷 수 상한과 `Text:` 총 줄 수 상한(인스타 4곳 분석 §4-5 표).
const COMIC_TEMPLATES = {
  P1: {
    id: "P1",
    name: "1~2컷 강조형",
    summary: "표지 · 티저 · 감정 한 방. 클로즈업 1칸이나 같은 프레임 2칸.",
    panelBounds: [1, 2],
    maxLines: 2
  },
  P2: {
    id: "P2",
    name: "3컷 기승전",
    summary: "일상 개그 · 짧은 반응. 상황 → 행동 1개 → 반전.",
    panelBounds: [3, 3],
    maxLines: 4
  },
  P3: {
    id: "P3",
    name: "4컷 기승전결",
    summary: "설명이 필요한 개그·판타지. 마지막 칸에서 외침 또는 펀치라인.",
    panelBounds: [4, 4],
    maxLines: 5
  },
  P4: {
    id: "P4",
    name: "다컷 페이지",
    summary: "연재 회차의 다컷 페이지. 3~4칸으로 템포를 몰아친다.",
    panelBounds: [3, 4],
    maxLines: 5
  }
};

// 테스트 화풍 프리셋 10종 — 2026-12-09 세린 부장 전달(성민 님 확정) 태그 원문 그대로.
// `tag`는 한 글자도 고치지 않는다. 카드의 시리즈 화풍(`series.style`) 한 줄을 이 태그로 바꿔
// 같은 콘티를 10가지 화풍으로 시험한다(`buildComicPrompt(card, { style })`).
const COMIC_STYLE_PRESETS = [
  {
    id: "instatoon-mono",
    name: "인스타툰 깔끔 흑백+원포인트",
    tag: "1.6::clean black ink lineart, minimalist instatoon style, crisp white background, flat monochrome with single blush accent::"
  },
  {
    id: "pencil-pastel",
    name: "몽글몽글 손그림 연필/파스텔",
    tag: "1.6::soft hand-drawn pencil lineart, warm paper texture, gentle pastel crayon colouring, cozy instatoon style::"
  },
  {
    id: "watercolor-romance",
    name: "투명 수채화 펜선 로맨스",
    tag: "1.6::delicate brown ink lineart, translucent watercolour wash, soft bleeding edges, airy Korean webtoon romance style::"
  },
  {
    id: "gag-brush",
    name: "명랑 개그 굵은 브러시 펜",
    tag: "1.6::bold expressive brush ink outlines, flat comic colouring, minimal shading, punchy gag webtoon style::"
  },
  {
    id: "retro-cel-90s",
    name: "90년대 레트로 셀 애니",
    tag: "1.6::1990s retro cel anime style, soft film grain, muted vintage palette, classic hand-painted cel shading::"
  },
  {
    id: "korean-romance-webtoon",
    name: "한국 정통 로맨스 웹툰",
    tag: "1.6::polished Korean romance webtoon style, crisp digital lineart, luminous skin shading, soft rim lighting::"
  },
  {
    id: "minimal-4koma",
    name: "미니멀 4컷 에세이툰",
    tag: "1.6::simple rounded lineart, flat pastel fills, clean uncluttered composition, modern 4-koma essay comic style::"
  },
  {
    id: "mono-eye-accent",
    name: "고대비 모노톤+눈동자 강조",
    tag: "1.6::high-contrast monochrome manga ink, halftone screentone shadows, sharp linework, single vivid eye colour accent::"
  },
  {
    id: "gouache-anime",
    name: "구아슈 회화풍 애니",
    tag: "1.6::hand-painted gouache background texture, clean expressive anime character lineart, warm sunlit nostalgic palette::"
  },
  {
    id: "canon-00083-84",
    name: "00083·84 순정 정본 직계",
    tag: "1.6::crisp thin anime lineart, clean soft cel shading, subtle cheek highlight, slightly desaturated everyday background::"
  }
];

// 중요 비트 — 1칸(풀블리드) 고정. 표지와 클라이맥스가 여기에 든다(성민 님 확정).
const COMIC_KEY_BEATS = new Set(["cover", "climax"]);

// 대사·효과음 상한. 2026-12-09 세린 부장 전달(성민 님 확정)로 컷당 대사 20자 이내.
// v83부터 이미지에 굽는 글자는 영어다. 한글은 번역(`ko`)으로만 두고 길이는 같은 기준을 쓴다.
// 영어는 한 줄 폭이 곧 말풍선 폭이라 34자, UI 24자, 캡션 24자, 효과음 12자까지.
const COMIC_LIMITS = {
  dialogue: 20,
  dialogueEn: 34,
  caption: 20,
  captionEn: 24,
  ui: 20,
  uiEn: 24,
  sfx: 4,
  sfxEn: 12,
  bubblesPerPanel: 1
};

// v83 말풍선 기준 — 성민 님이 가장 잘 나온다고 확정한 문구 그대로.
// 큰 타원 + 넓은 흰 여백 + 또렷한 검정 영문 레터링. 영어 대사 아래에 자막 한 줄이 들어갈
// 빈 흰 줄을 비워 두게 한다(자막은 `compose_ko_subtitle.py`가 합성).
const COMIC_BUBBLE_PAD = "large roomy white oval speech bubbles with wide white padding";
const COMIC_BUBBLE_ROOM = "each bubble kept big enough for two short English lines and one blank subtitle line under them";
const COMIC_LETTERING_EN = "crisp bold black comic sans-serif English lettering inside the speech bubbles and interface windows only, the English line sits in the upper half of its bubble with a blank white gap under it, no Korean characters, no watermark, no signature";

// 고유명사 금지어 — 상표 리스크를 피하고 더 많은 독자에게 열린 이야기로 쓴다.
const COMIC_FORBIDDEN = [
  "해리포터", "호그와트", "퀴디치", "그리핀도르", "슬리데린", "래번클로", "후플푸프",
  "볼드모트", "덤블도어", "헤르미온느", "론 위즐리", "다이애건", "마법사의 돌",
  "harry", "hogwarts", "quidditch", "gryffindor", "slytherin", "ravenclaw",
  "hufflepuff", "voldemort", "dumbledore", "hermione", "weasley", "potter"
];

const COMIC_SERIES = [
  {
    id: "wizotaku",
    title: "마법학교에 떨어진 덕후",
    short: "마법학교 덕후",
    logline: "예측은 다 맞는데, 왜 다들 나를 피하지?",
    genre: "판타지 개그 순애",
    tone: "과잉 설명 덕후 × 무표정 선배",
    palette: "muted grey-green school stone, one warm amber accent, low saturation",
    style: "1.6::clean anime cel shading, bold outlines, slightly desaturated school colours::",
    place: "an old stone magic school with moving staircases and floating candles",
    bubbleRule: `${COMIC_BUBBLE_PAD}, ${COMIC_BUBBLE_ROOM}, for spoken lines only, no black thought bubbles, no jagged bubbles`,
    bubbleConvention: "white",
    lettering: "baked",
    defaultTemplate: "P3",
    cast: [
      {
        id: "otaku",
        role: "덕후",
        dna: "a scrawny teenage boy in a worn oversized school robe over a grey hoodie, cracked round glasses, a wand-shaped keyring clipped to his belt, permanently mussed hair, eyes that light up too much"
      },
      {
        id: "senior",
        role: "무표정 선배",
        dna: "a teenage girl with straight dark hair to the jaw, grey eyes, a thick book held against her chest, no expression at all"
      }
    ],
    anchors: ["cracked round glasses", "wand-shaped keyring", "worn oversized school robe"],
    note: "설정을 줄줄 설명하는 덕후와 표정이 없는 선배의 낙차. 대사 컷과 침묵 컷을 반반으로 나눈다."
  },
  {
    id: "simdate",
    title: "연애 시뮬레이션 창이 뜨는 학교 연애",
    short: "연애 시뮬레이션",
    logline: "고백하면 뜨는 창 — 문제는 그 창이 상대에게도 보인다는 것",
    genre: "학원 개그 순애",
    tone: "당황하는 주인공 × 창에 전혀 놀라지 않는 상대",
    palette: "muted cream, dusty mint interface, soft navy blazer",
    style: "1.6::clean modern webtoon lineart, soft cel shading, gentle pastel tones::",
    place: "a sunlit high school classroom with a wide window and rows of desks",
    bubbleRule: `${COMIC_BUBBLE_PAD}, ${COMIC_BUBBLE_ROOM}, for spoken lines only, no jagged bubbles, the interface window is the only inner voice`,
    bubbleConvention: "white",
    lettering: "baked",
    defaultTemplate: "P2",
    cast: [
      {
        id: "girl",
        role: "주인공",
        dna: "a high school girl with a low ponytail and a ribbon tie, navy blazer, skirt, always holding her phone like a shield, eyes darting to empty air"
      },
      {
        id: "boy",
        role: "상대",
        dna: "a tall classmate with messy hair and rolled-up sleeves, calm, one eyebrow raised, never startled"
      }
    ],
    anchors: ["low ponytail and a ribbon tie", "phone like a shield", "rolled-up sleeves"],
    uiRule: "the interface window always sits at the upper left, a white rectangle with a thin black border, exactly two lines of text inside",
    note: "UI 창이 속마음 역할을 한다. 한 컷에 말풍선과 UI를 같이 두지 않고, 숫자·게이지는 마지막 컷에만."
  },
  {
    id: "villainess",
    title: "악녀 빙의했는데 악역 연기를 못함",
    short: "악녀 빙의",
    logline: "악녀답게 살겠다고 다짐했는데, 빵 하나 때문에 성인(聖人)으로 추앙받는다",
    genre: "중세 로판 개그",
    tone: "악역 연기 실패 × 주변의 성인(聖人) 추앙",
    palette: "deep wine red and black, cold marble grey, one candle-gold accent",
    style: "1.6::delicate rofan manhwa rendering, soft gradient cel shading, luminous eyes, thin elegant lineart::",
    place: "a marble ballroom and a narrow market alley in a medieval fantasy capital",
    bubbleRule: `${COMIC_BUBBLE_PAD}, ${COMIC_BUBBLE_ROOM}, for spoken lines only, no black thought bubbles, no jagged bubbles`,
    bubbleConvention: "white",
    lettering: "baked",
    defaultTemplate: "P3",
    cast: [
      {
        id: "heroine",
        role: "빙의한 악녀",
        dna: "a young noblewoman with silver-blonde ringlets, pale skin, a black high-collared dress with long sleeves, black lace gloves, a black lace fan in her hand, a small silver locket at her throat, soft eyes that ruin every cruel expression"
      },
      {
        id: "duke",
        role: "남주",
        dna: "a dark-haired young duke in a black coat with silver buttons, white gloves, a sword at his hip, cold unreadable face"
      },
      {
        id: "orphan",
        role: "빵 훔친 아이",
        dna: "a small orphan boy in a patched brown tunic, bare feet, soot on one cheek, clutching a loaf of bread"
      },
      {
        id: "ringleader",
        role: "악역 파티 리더",
        dna: "a tall noblewoman in a crimson gown with a towering black feather headdress, a jewelled cane in one hand, a silver mask pushed up on her forehead, a permanent sneer"
      },
      {
        id: "enforcer",
        role: "악역 파티 집행자",
        dna: "a broad-shouldered knight in blackened plate armour with a crimson sash across the chest, steel gauntlets, a closed visor, a greatsword carried low"
      }
    ],
    anchors: ["black lace fan", "black lace gloves", "small silver locket"],
    expressionRule: "표정 붕괴는 1화 2회까지, 2화부터는 회차당 1회",
    note: "무표정 기준선에서 악역 연기를 하려다 한 컷만 미안한 얼굴로 무너지는 표정 낙차가 이 작품의 그림 장치다. 악역 파티 2체(ringleader·enforcer)는 1화 표지 배경에서 먼저 보여 주고 2화 파티에서 본격 등장한다."
  },
  {
    id: "templates",
    title: "템플릿 4종",
    short: "템플릿 P1~P4",
    logline: "내 스토리를 끼워 넣는 P1~P4 빈틀",
    genre: "범용 기본틀",
    tone: "설명·행동·반전·펀치라인 자리만 잡아 둔 빈틀",
    palette: "neutral warm grey, one accent colour of your choice",
    style: "1.6::clean anime cel shading, bold outlines, readable shapes::",
    place: "replace this with your own location",
    bubbleRule: `${COMIC_BUBBLE_PAD}, ${COMIC_BUBBLE_ROOM}, for spoken lines only, no black thought bubbles, no jagged bubbles`,
    bubbleConvention: "white",
    lettering: "baked",
    templateSet: true,
    defaultTemplate: "P3",
    cast: [
      { id: "lead", role: "주인공", dna: "the protagonist, replace this with your own character description: hair, eyes, outfit, one signature item" },
      { id: "partner", role: "상대", dna: "the partner, replace this with your own character description: hair, eyes, outfit, one signature item" }
    ],
    anchors: ["one signature item per character"],
    note: "빈틀은 장소와 인물 묘사만 바꿔 쓰고, 컷 수와 Text 줄 수는 그대로 두는 것이 안전하다."
  }
];

// 카드 공통 필드
//  pageRole: cover | intro | develop | twist | climax | punchline
//  template: P1~P4 (컷 수와 맞아야 한다)
//  fullBleed: 1칸 풀블리드인가 (클라이맥스는 반드시 true)
//  panels[]: { no, shot, angle, action, expression, bubble, sfx:{position,text}, text, ui:{position,lines}, caption:{position,lines} }
const COMIC_EPISODES = [
  // ── 시리즈 1 · 마법학교에 떨어진 덕후 ─────────────────────────────
  {
    id: "CM-WZ-01-00",
    series: "wizotaku",
    ep: 1,
    page: 0,
    title: "표지 — 그리고 계단",
    pageRole: "cover",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1080×1350)",
    scene: "the bottom of a wide stone staircase inside an old magic school at dusk",
    panels: [
      {
        no: 1,
        shot: "full shot",
        angle: "low angle",
        action: "the boy stands small at the bottom of the staircase, robe too big, one hand on his keyring",
        expression: "chin lifted, eyes shining, mouth slightly open",
        caption: { position: "upper left", lines: ["DROPPED INTO A", "MAGIC SCHOOL"], ko: ["마법학교에 떨어진", "설정 덕후"] }
      }
    ],
    description: "표지. 1칸. 제목 2행 + 계단 아래 뒷모습. 대사 0 — 표지는 얼굴보다 장소와 제목이 먼저다.",
    review: "표지 1칸 고정 · 제목 2행 · 대사 0"
  },
  {
    id: "CM-WZ-01-01",
    series: "wizotaku",
    ep: 1,
    page: 1,
    title: "01화 · p1 도입",
    pageRole: "intro",
    template: "P1",
    fullBleed: false,
    lettering: "baked",
    ratio: "4:5 (1080×1350)",
    scene: "a vast stone hall where candles float in mid air and a staircase slides sideways",
    panels: [
      {
        no: 1,
        shot: "wide shot",
        angle: "eye level",
        action: "the boy steps into the hall, head turning to follow the floating candles",
        expression: "mouth open, eyes wide"
      },
      {
        no: 2,
        shot: "close-up",
        angle: "eye level",
        action: "he grips his wand-shaped keyring with both hands",
        expression: "grinning, one tear at the corner of his eye",
        bubble: "upper right",
        text: "It's... really here.",
        ko: "여기… 진짜 있네."
      }
    ],
    description: "상황 제시. 와이드로 장소를 보여 주고 클로즈업 1칸에서 첫 대사. 2칸 중 1칸은 침묵.",
    review: "와이드 → 클로즈업 · 대사 1줄"
  },
  {
    id: "CM-WZ-01-02",
    series: "wizotaku",
    ep: 1,
    page: 2,
    title: "01화 · p2 전개",
    pageRole: "develop",
    template: "P2",
    fullBleed: false,
    lettering: "baked",
    ratio: "4:5 (1080×1350)",
    scene: "the same stone hall, the floating staircase drifting behind them",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "the boy draws a diagram in the air with one finger, talking fast",
        expression: "eyes bright",
        bubble: "upper right",
        text: "By canon, this stair only moves",
        ko: "설정상 이 계단은 3층에서만"
      },
      {
        no: 2,
        shot: "medium shot",
        angle: "eye level",
        action: "the senior stands beside him, book closed against her chest",
        expression: "no expression at all, eyes half-lidded"
      },
      {
        no: 3,
        shot: "close-up",
        angle: "eye level",
        action: "she closes the thick book over his mouth without looking at him",
        expression: "flat, unimpressed",
        sfx: { position: "lower left", text: "thud", ko: "툭" }
      }
    ],
    description: "기승전 3칸. 덕후의 과잉 설명을 선배가 책으로 막는다. 마지막 칸은 대사 대신 효과음.",
    review: "3칸 · 대사 1 + 효과음 1"
  },
  {
    id: "CM-WZ-01-03",
    series: "wizotaku",
    ep: 1,
    page: 3,
    title: "01화 · p3 전개",
    pageRole: "develop",
    template: "P3",
    fullBleed: false,
    lettering: "baked",
    ratio: "4:5 (1080×1350)",
    scene: "a long school corridor with tall windows, students in identical robes",
    panels: [
      {
        no: 1,
        shot: "wide shot",
        angle: "eye level",
        action: "every student steps aside to let them pass, books pulled to their chests",
        expression: "students glancing back over their shoulders"
      },
      {
        no: 2,
        shot: "medium shot",
        angle: "eye level",
        action: "the boy looks around, hands spread",
        expression: "brows knitted",
        bubble: "upper left",
        text: "Why is everyone avoiding me?",
        ko: "왜 다들 피하는 거야?"
      },
      {
        no: 3,
        shot: "medium shot",
        angle: "eye level",
        action: "the senior walks ahead without slowing down",
        expression: "eyes forward, calm"
      },
      {
        no: 4,
        shot: "full shot",
        angle: "eye level",
        action: "the boy runs after her with both arms wide",
        expression: "shouting, mouth wide open",
        bubble: "lower right",
        text: "Wait, senior!",
        ko: "잠깐만요, 선배!"
      }
    ],
    description: "4칸으로 템포를 올린다. 복도 와이드 → 의문 → 침묵 → 외침. 마지막 칸만 큰 말풍선.",
    review: "4칸 · 대사 2 · 무대사 2칸"
  },
  {
    id: "CM-WZ-01-04",
    series: "wizotaku",
    ep: 1,
    page: 4,
    title: "01화 · p4 반전",
    pageRole: "twist",
    template: "P1",
    fullBleed: false,
    lettering: "baked",
    ratio: "4:5 (1080×1350)",
    scene: "the same corridor, the staircase groaning as it slides past a window",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "low angle",
        action: "the boy points up at the staircase as it moves",
        expression: "confident, chin up",
        bubble: "upper right",
        text: "I said it moves on floor three.",
        ko: "3층에서 움직인다니까요."
      },
      {
        no: 2,
        shot: "close-up",
        angle: "eye level",
        action: "the senior looks up, then down at him",
        expression: "eyes slightly wider, lips parted"
      }
    ],
    description: "반전은 정보 1개. 예측이 맞았다는 것을 계단이 움직이는 그림으로 증명하고, 선배의 무표정이 처음 흔들린다.",
    review: "2칸 · 대사 1 · 클로즈업 1"
  },
  {
    id: "CM-WZ-01-05",
    series: "wizotaku",
    ep: 1,
    page: 5,
    title: "01화 · 클라이맥스",
    pageRole: "climax",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1080×1350)",
    scene: "the stone corridor, background blurred away",
    panels: [
      {
        no: 1,
        shot: "extreme close-up",
        angle: "eye level",
        action: "the senior lowers the book below her chin, the corner of her mouth twitching upward",
        expression: "a faint smile she is trying to hide, faint blush on both cheeks, eyes half-lidded",
        bubble: "lower left",
        text: "...You got it right again.",
        ko: "…또 맞혔네.",
        sfx: { position: "lower right", text: "thump", ko: "두근" }
      }
    ],
    description: "클라이맥스 1칸 풀블리드. 여기서만 얼굴을 100%로 잡는다. 표정 3종(미소·볼터짐·반눈)과 한 줄.",
    review: "1칸 풀블리드 · 클로즈업 · 대사 1 + 효과음 1"
  },
  {
    id: "CM-WZ-01-06",
    series: "wizotaku",
    ep: 1,
    page: 6,
    title: "01화 · 펀치라인",
    pageRole: "punchline",
    template: "P1",
    fullBleed: false,
    lettering: "baked",
    ratio: "4:5 (1080×1350)",
    scene: "the corridor outside the classroom, afternoon light",
    panels: [
      {
        no: 1,
        shot: "wide shot",
        angle: "eye level",
        action: "students crowd the boy with notebooks raised, all talking at once",
        expression: "the boy overwhelmed, hands up",
        bubble: "upper right",
        text: "What's your next prediction?",
        ko: "다음 예측은 뭐야?"
      },
      {
        no: 2,
        shot: "medium shot",
        angle: "eye level",
        action: "the senior takes his hood and pulls him out of the crowd",
        expression: "no expression at all, ears red",
        bubble: "lower left",
        text: "I hear that one first.",
        ko: "그 예측은 내가 먼저 듣는다."
      }
    ],
    description: "펀치라인 1줄. 소문이 퍼진 뒤 선배가 먼저 독점한다는 낙차. 다음 화 훅은 '예측 대상이 선배로 바뀐다'.",
    review: "2칸 · 대사 2 · 마지막 줄 1줄"
  },

  // ── 시리즈 2 · 연애 시뮬레이션 창이 뜨는 학교 연애 ────────────────
  {
    id: "CM-SM-01-00",
    series: "simdate",
    ep: 1,
    page: 0,
    title: "표지 — 호감도 +3",
    pageRole: "cover",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1080×1350)",
    scene: "an empty classroom in late afternoon, desks glowing in low sun",
    panels: [
      {
        no: 1,
        shot: "full shot",
        angle: "eye level",
        action: "the girl stands alone between the desks, looking up at something above her head",
        expression: "eyes round, lips pressed together",
        caption: { position: "upper left", lines: ["A DATING SIM", "WINDOW AT SCHOOL"], ko: ["연애 시뮬레이션 창이", "뜨는 학교"] }
      }
    ],
    description: "표지. 1칸. 제목 2행 + 빈 허공을 보는 시선. 이 시선이 이 작품의 시그니처다.",
    review: "표지 1칸 · 제목 2행 · 대사 0"
  },
  {
    id: "CM-SM-01-01",
    series: "simdate",
    ep: 1,
    page: 1,
    title: "01화 · p1 도입",
    pageRole: "intro",
    template: "P1",
    fullBleed: false,
    lettering: "baked",
    ratio: "4:5 (1080×1350)",
    scene: "the same classroom, the boy sitting at a desk by the window",
    panels: [
      {
        no: 1,
        shot: "wide shot",
        angle: "eye level",
        action: "she stands beside his desk, holding a notebook like a shield",
        expression: "eyes flicking up to something above his head",
        ui: { position: "upper left", lines: ["Affection +3", "Choice: talk to him"], ko: ["호감도 +3", "선택지: 말을 건다"] }
      },
      {
        no: 2,
        shot: "close-up",
        angle: "eye level",
        action: "her hand tightens on the notebook edge",
        expression: "cheeks pink, mouth pressed shut"
      }
    ],
    description: "UI 첫 등장. 이 칸은 말풍선 없이 UI만 — UI가 속마음 역할을 한다.",
    review: "2칸 · UI 2행 · 대사 0"
  },
  {
    id: "CM-SM-01-02",
    series: "simdate",
    ep: 1,
    page: 2,
    title: "01화 · p2 전개",
    pageRole: "develop",
    template: "P2",
    fullBleed: false,
    lettering: "baked",
    ratio: "4:5 (1080×1350)",
    scene: "the same classroom, the same window behind him",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "she opens her mouth, then closes it",
        expression: "eyes darting sideways",
        bubble: "upper left",
        text: "Um, hey...",
        ko: "저, 저기…"
      },
      {
        no: 2,
        shot: "medium shot",
        angle: "eye level",
        action: "he leans back in his chair and waits",
        expression: "one eyebrow raised, calm",
        bubble: "upper right",
        text: "I'm listening.",
        ko: "듣고 있어."
      },
      {
        no: 3,
        shot: "close-up",
        angle: "eye level",
        action: "her fingers dig into the notebook cover",
        expression: "lips trembling, eyes shut",
        sfx: { position: "lower left", text: "click", ko: "철컥" }
      }
    ],
    description: "3칸 대화 교환. 질문과 대답을 한 컷씩 나누고, 마지막은 침묵 + 효과음.",
    review: "3칸 · 대사 2 + 효과음 1"
  },
  {
    id: "CM-SM-01-03",
    series: "simdate",
    ep: 1,
    page: 3,
    title: "01화 · p3 전개",
    pageRole: "develop",
    template: "P3",
    fullBleed: false,
    lettering: "baked",
    ratio: "4:5 (1080×1350)",
    scene: "the classroom, classmates at the back desks pretending to study",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "she thrusts the notebook against his chest",
        expression: "eyes shut tight, ears red",
        bubble: "upper right",
        text: "Will you read this?",
        ko: "이거, 봐 줄래."
      },
      {
        no: 2,
        shot: "close-up",
        angle: "high angle",
        action: "he reads the first page, one finger under the line",
        expression: "eyes narrowing slightly"
      },
      {
        no: 3,
        shot: "medium shot",
        angle: "eye level",
        action: "two classmates whisper behind a desk",
        expression: "curious, leaning together",
        bubble: "lower left",
        text: "Is that a confession?",
        ko: "뭐야, 고백인가?"
      },
      {
        no: 4,
        shot: "wide shot",
        angle: "eye level",
        action: "she covers her face with both hands",
        expression: "shoulders up to her ears",
        sfx: { position: "lower right", text: "murmur", ko: "소곤" }
      }
    ],
    description: "4칸. 주고받기 → 읽기 → 소문 → 붕괴. 3·4칸은 무대사로 두어 대사 밀도를 낮춘다.",
    review: "4칸 · 대사 2 + 효과음 1 · 무대사 2칸"
  },
  {
    id: "CM-SM-01-04",
    series: "simdate",
    ep: 1,
    page: 4,
    title: "01화 · p4 반전",
    pageRole: "twist",
    template: "P2",
    fullBleed: false,
    lettering: "baked",
    ratio: "4:5 (1080×1350)",
    scene: "the same classroom, the light turning orange",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "eye level",
        action: "his eyes slide to the empty air above her head",
        expression: "calm, curious",
        bubble: "upper left",
        text: "What do you see there?",
        ko: "거기, 뭐가 보여?"
      },
      {
        no: 2,
        shot: "medium shot",
        angle: "eye level",
        action: "her whole body freezes mid step",
        expression: "face going white",
        sfx: { position: "lower left", text: "flinch", ko: "움찔" }
      },
      {
        no: 3,
        shot: "close-up",
        angle: "eye level",
        action: "her interface window flickers at the upper left, the letters scrambling",
        expression: "her eyes hollow",
        ui: { position: "upper left", lines: ["Sync error", "Save failed"], ko: ["동기화 오류", "세이브 불가"] }
      }
    ],
    description: "반전. 상대가 창을 본다는 사실을 대사 1줄로 열고, 마지막 칸은 깨진 UI만 남긴다.",
    review: "3칸 · 대사 1 + UI 2행 + 효과음 1"
  },
  {
    id: "CM-SM-01-05",
    series: "simdate",
    ep: 1,
    page: 5,
    title: "01화 · 클라이맥스",
    pageRole: "climax",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1080×1350)",
    scene: "the classroom, background blurred to soft cream",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "eye level",
        action: "he points one finger at the air above his own head, looking straight at her",
        expression: "the smallest smile, one eyebrow raised; her face flushed, mouth pressed shut",
        bubble: "lower left",
        text: "I can see that too.",
        ko: "그거, 나한테도 보여."
      }
    ],
    description: "클라이맥스 1칸 풀블리드. 두 얼굴을 한 프레임에 넣고 대사 1줄만. 여기서 UI를 쓰지 않는다.",
    review: "1칸 풀블리드 · 대사 1 · UI 0"
  },
  {
    id: "CM-SM-01-06",
    series: "simdate",
    ep: 1,
    page: 6,
    title: "01화 · 펀치라인",
    pageRole: "punchline",
    template: "P2",
    fullBleed: false,
    lettering: "baked",
    ratio: "4:5 (1080×1350)",
    scene: "the classroom door, the corridor beyond",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "eye level",
        action: "her interface window lights up at the upper left, the number turned negative",
        expression: "her eyes wide with despair",
        ui: { position: "upper left", lines: ["Affection -1", "Save failed"], ko: ["호감도 -1", "저장 실패"] }
      },
      {
        no: 2,
        shot: "medium shot",
        angle: "eye level",
        action: "she grabs his sleeve with both hands",
        expression: "desperate, brows knit"
      },
      {
        no: 3,
        shot: "medium shot",
        angle: "eye level",
        action: "he looks down at his sleeve, then at her",
        expression: "amused, lips pressed thin",
        bubble: "upper right",
        text: "It can't go negative!",
        ko: "마이너스는 안 돼…!"
      }
    ],
    description: "펀치라인은 수치 반전. 마지막 컷에 숫자를 몰고, 대사는 1줄만 남긴다.",
    review: "3칸 · UI 2행 + 대사 1 · 마지막 수치 반전"
  },

  // ── 시리즈 3 · 악녀 빙의했는데 악역 연기를 못함 ────────────────────
  {
    id: "CM-VL-01-00",
    series: "villainess",
    ep: 1,
    page: 0,
    title: "표지 — 이번 생엔 악녀",
    pageRole: "cover",
    template: "P1",
    fullBleed: true,
    cast: ["heroine", "ringleader", "enforcer"],
    lettering: "baked",
    ratio: "4:5 (1080×1350)",
    scene: "the top of a marble staircase in a candlelit ballroom",
    panels: [
      {
        no: 1,
        shot: "full shot",
        angle: "low angle",
        action: "she stands at the top of the staircase, fan open, chin lifted",
        expression: "cool and distant, eyes half-lidded",
        caption: { position: "upper left", lines: ["REBORN AS THE", "VILLAINESS"], ko: ["악녀 빙의했는데", "악역 연기를 못함"] }
      }
    ],
    description: "표지. 1칸. 계단 위 전신 + 제목 2행. 악녀처럼 보이지만 눈은 이미 착하다.",
    review: "표지 1칸 · 제목 2행 · 대사 0"
  },
  {
    id: "CM-VL-01-01",
    series: "villainess",
    ep: 1,
    page: 1,
    title: "01화 · p1 도입",
    pageRole: "intro",
    template: "P1",
    fullBleed: false,
    cast: ["heroine"],
    lettering: "baked",
    ratio: "4:5 (1080×1350)",
    scene: "a tall gilt mirror in a dark dressing room",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "eye level",
        action: "she faces the mirror with one hand pressed to her chest",
        expression: "determined, eyes burning",
        bubble: "lower right",
        text: "This life, I play the villain.",
        ko: "이번 생엔 악녀답게 산다."
      },
      {
        no: 2,
        shot: "full shot",
        angle: "eye level",
        action: "she sweeps down the staircase, the dress trailing behind her",
        expression: "chin up, a small forced smirk",
        sfx: { position: "lower left", text: "swish", ko: "사락" }
      }
    ],
    description: "첫 컷 훅. 선언은 1줄, 다음 컷은 계단을 내려가는 전신으로 받는다. 악역 연기 시작.",
    review: "2칸 · 대사 1 + 효과음 1"
  },
  {
    id: "CM-VL-01-02",
    series: "villainess",
    ep: 1,
    page: 2,
    title: "01화 · p2 전개 — 빵",
    pageRole: "develop",
    template: "P2",
    fullBleed: false,
    cast: ["heroine", "orphan"],
    expressionBreak: true,
    expressionBreakNote: "1화 1번째 붕괴 — 3칸 사과. 2화부터는 회차당 1회",
    lettering: "baked",
    ratio: "4:5 (1080×1350)",
    scene: "a narrow market alley with wooden stalls and hanging cloth",
    panels: [
      {
        no: 1,
        shot: "wide shot",
        angle: "eye level",
        action: "a small orphan boy bolts down the alley with a stolen loaf under one arm",
        expression: "panicked, looking back"
      },
      {
        no: 2,
        shot: "medium shot",
        angle: "eye level",
        action: "she catches his wrist and bends down to his eye level, trying to look cruel",
        expression: "eyebrows forced into a villain arch, lips twitching",
        bubble: "upper right",
        text: "You stole that, right?",
        ko: "네가 훔친 거지?"
      },
      {
        no: 3,
        shot: "close-up",
        angle: "eye level",
        action: "she presses the bread back into his hands and bows her head",
        expression: "eyes soft, genuinely apologetic",
        bubble: "lower left",
        text: "Sorry. Take it, please.",
        ko: "미안해, 이거 가져."
      }
    ],
    description: "핵심 낙차. 악역 대사를 하려다 3컷에서 바로 사과로 무너진다. 3컷이 이 작품의 표정 기준선.",
    review: "3칸 · 대사 2 · 악역→사과 낙차"
  },
  {
    id: "CM-VL-01-03",
    series: "villainess",
    ep: 1,
    page: 3,
    title: "01화 · p3 전개 — 소문",
    pageRole: "develop",
    template: "P3",
    fullBleed: false,
    cast: ["heroine", "orphan"],
    people: 3,
    lettering: "baked",
    ratio: "4:5 (1080×1350)",
    scene: "the market alley, people gathering around the stalls",
    panels: [
      {
        no: 1,
        shot: "wide shot",
        angle: "eye level",
        action: "market people stop and stare with their hands over their mouths",
        expression: "awe, some blinking back tears",
        bubble: "upper right",
        text: "The lady gave him bread...",
        ko: "영애님이 빵을…"
      },
      {
        no: 2,
        shot: "medium shot",
        angle: "eye level",
        action: "the bread seller bows deeply, apron in both hands",
        expression: "teary, deeply moved",
        bubble: "upper left",
        text: "She is a saint.",
        ko: "성인(聖人)이시군요."
      },
      {
        no: 3,
        shot: "close-up",
        angle: "eye level",
        action: "the orphan clutches the loaf and looks up at her",
        expression: "wet eyes, mouth open"
      },
      {
        no: 4,
        shot: "medium shot",
        angle: "eye level",
        action: "she backs away, fan raised to hide her face",
        expression: "bewildered, eyebrows high",
        bubble: "lower right",
        text: "Why is everyone crying?",
        ko: "…왜 다들 우는데."
      }
    ],
    description: "원작 이벤트가 어긋나는 지점. 주변 반응 3칸 뒤에 주인공의 당황 1칸. 4칸 리듬.",
    review: "4칸 · 대사 3 · 무대사 1칸"
  },
  {
    id: "CM-VL-01-04",
    series: "villainess",
    ep: 1,
    page: 4,
    title: "01화 · p4 반전 — 목격자",
    pageRole: "twist",
    template: "P1",
    fullBleed: false,
    cast: ["heroine", "duke"],
    lettering: "baked",
    ratio: "4:5 (1080×1350)",
    scene: "the edge of the market, a black carriage stopped under a stone arch",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "the young duke watches from the carriage window, one glove on the frame",
        expression: "cold, unreadable",
        bubble: "upper right",
        text: "...A saint, then.",
        ko: "…성인(聖人)이라."
      },
      {
        no: 2,
        shot: "close-up",
        angle: "eye level",
        action: "she notices him and snaps her fan open in front of her mouth",
        expression: "forced villain glare, eyes wavering",
        bubble: "lower left",
        text: "Hmph. I am the villainess.",
        ko: "흥, 나는 악녀다."
      }
    ],
    description: "남주 목격. 그가 성인(聖人)이라는 단어를 처음 입에 올리고, 그녀는 그 앞에서만 악녀 연기를 한다.",
    review: "2칸 · 대사 2 · 남주 첫 등장"
  },
  {
    id: "CM-VL-01-05",
    series: "villainess",
    ep: 1,
    page: 5,
    title: "01화 · 클라이맥스",
    pageRole: "climax",
    template: "P1",
    fullBleed: true,
    cast: ["heroine"],
    expressionBreak: true,
    expressionBreakNote: "1화 2번째 붕괴 — 클라이맥스. 2화부터는 회차당 1회",
    lettering: "baked",
    ratio: "4:5 (1080×1350)",
    scene: "the market alley, background blurred into warm brown",
    panels: [
      {
        no: 1,
        shot: "extreme close-up",
        angle: "eye level",
        action: "her villain smirk collapses into a soft guilty smile, the fan trembling at her chin",
        expression: "eyebrows knit upward, eyes glossy, faint blush across both cheeks",
        bubble: "lower left",
        text: "...I'm so sorry.",
        ko: "…죄송합니다."
      }
    ],
    description: "클라이맥스 1칸 풀블리드. 악역 연기가 완전히 무너지는 얼굴 하나. 이 컷이 시리즈의 대표 이미지.",
    review: "1칸 풀블리드 · 표정 낙차 · 대사 1"
  },
  {
    id: "CM-VL-01-06",
    series: "villainess",
    ep: 1,
    page: 6,
    title: "01화 · 펀치라인",
    pageRole: "punchline",
    template: "P1",
    fullBleed: false,
    cast: ["heroine", "orphan", "duke"],
    people: 4,
    lettering: "baked",
    ratio: "4:5 (1080×1350)",
    scene: "the market alley, the carriage door open behind them",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "low angle",
        action: "the orphan hugs her leg while the duke steps down from the carriage",
        expression: "she freezes with both hands in the air",
        bubble: "lower right",
        text: "She's an angel!",
        ko: "천사님이야!"
      },
      {
        no: 2,
        shot: "wide shot",
        angle: "eye level",
        action: "the crowd kneels and the duke offers his gloved hand",
        expression: "she stares at the hand, horrified",
        bubble: "upper left",
        text: "I can't be the villain.",
        ko: "악녀는… 못 되겠다."
      }
    ],
    description: "펀치라인 1줄. 손을 내미는 남주와 무릎 꿇은 군중 사이에서 악녀 포기를 선언한다.",
    review: "2칸 · 대사 2 · 마지막 줄 1줄"
  }
];

// 템플릿 기본 프리셋 — 사용자가 자기 스토리를 끼워 넣는 빈틀. P1~P4 각 1장.
const COMIC_PRESETS = [
  {
    id: "CM-TP-01",
    series: "templates",
    ep: 1,
    page: 0,
    title: "템플릿 P1 · 1컷 풀블리드",
    pageRole: "page",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1080×1350)",
    scene: "replace this with your location, one clear place, no other props",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "eye level",
        action: "replace this with one action that fills the frame",
        expression: "replace this with three expression cues: eyes, cheeks, mouth",
        bubble: "lower left",
        text: "Keep one line only.",
        ko: "한 줄만 남겨요."
      }
    ],
    description: "1칸 강조형 기본틀. 표지·티저·감정 정점에 쓴다. 대사는 1줄, 효과음은 넣지 않는다.",
    review: "1칸 풀블리드 · 대사 1"
  },
  {
    id: "CM-TP-02",
    series: "templates",
    ep: 1,
    page: 1,
    title: "템플릿 P2 · 3컷 기승전",
    pageRole: "page",
    template: "P2",
    fullBleed: false,
    lettering: "baked",
    ratio: "4:5 (1080×1350)",
    scene: "replace this with one location that stays the same in all three panels",
    panels: [
      {
        no: 1,
        shot: "wide shot",
        angle: "eye level",
        action: "show who is where before anything happens",
        expression: "neutral, readable",
        bubble: "upper right",
        text: "Show the place first.",
        ko: "상황을 먼저 보여줘요."
      },
      {
        no: 2,
        shot: "medium shot",
        angle: "eye level",
        action: "add exactly one new action, keep the camera the same",
        expression: "one clear reaction",
        bubble: "upper left",
        text: "Add one action.",
        ko: "행동을 하나 더해요."
      },
      {
        no: 3,
        shot: "close-up",
        angle: "eye level",
        action: "the turn: the smallest thing that changes the meaning",
        expression: "the face the reader came for",
        sfx: { position: "lower right", text: "thud", ko: "툭" }
      }
    ],
    description: "3칸 기본틀. 1·2칸은 같은 카메라, 3칸만 가까이. 마지막 칸은 대사 없이 효과음도 좋다.",
    review: "3칸 · 대사 2 + 효과음 1"
  },
  {
    id: "CM-TP-03",
    series: "templates",
    ep: 1,
    page: 2,
    title: "템플릿 P3 · 4컷 기승전결",
    pageRole: "page",
    template: "P3",
    fullBleed: false,
    lettering: "baked",
    ratio: "4:5 (1080×1350)",
    scene: "replace this with one location, four panels in the same light",
    panels: [
      {
        no: 1,
        shot: "wide shot",
        angle: "eye level",
        action: "the ordinary situation, one sentence of context",
        expression: "calm",
        bubble: "upper right",
        text: "Panel one explains.",
        ko: "첫 칸은 설명이에요."
      },
      {
        no: 2,
        shot: "medium shot",
        angle: "eye level",
        action: "the character tries something",
        expression: "focused",
        bubble: "upper left",
        text: "Panel two tries.",
        ko: "두 칸은 시도."
      },
      {
        no: 3,
        shot: "close-up",
        angle: "eye level",
        action: "it goes wrong, show the wrongness in one detail",
        expression: "eyes wide, mouth open",
        sfx: { position: "lower left", text: "whoosh", ko: "화악" }
      },
      {
        no: 4,
        shot: "full shot",
        angle: "eye level",
        action: "the punchline action, everything in the frame reacts",
        expression: "shouting",
        bubble: "lower right",
        text: "Panel four shouts!",
        ko: "네 칸은 외침!"
      }
    ],
    description: "4칸 기본틀. 설명 → 시도 → 실패 → 외침. 마지막 칸만 큰 글씨.",
    review: "4칸 · 대사 3 + 효과음 1"
  },
  {
    id: "CM-TP-04",
    series: "templates",
    ep: 1,
    page: 3,
    title: "템플릿 P4 · 4칸 다컷 페이지",
    pageRole: "page",
    template: "P4",
    fullBleed: false,
    lettering: "baked",
    ratio: "4:5 (1080×1350)",
    scene: "replace this with one location, four panels, the same room and seat",
    panels: [
      {
        no: 1,
        shot: "wide shot",
        angle: "eye level",
        action: "establish the room in one panel",
        expression: "neutral"
      },
      {
        no: 2,
        shot: "medium shot",
        angle: "eye level",
        action: "first small action",
        expression: "mild surprise",
        bubble: "upper right",
        text: "Four panels move fast.",
        ko: "네 칸이면 빨라져요."
      },
      {
        no: 3,
        shot: "close-up",
        angle: "high angle",
        action: "a detail the reader needs",
        expression: "eyes narrowing"
      },
      {
        no: 4,
        shot: "medium shot",
        angle: "eye level",
        action: "the reaction, body turned",
        expression: "flustered, lips parted",
        bubble: "lower left",
        text: "The tempo rises.",
        ko: "템포가 올라가죠.",
        sfx: { position: "lower right", text: "thump", ko: "두근" }
      }
    ],
    description: "다컷 기본틀. 4칸으로 템포를 몰아치고, 대사는 2줄만. 무대사 칸이 2칸이다.",
    review: "4칸 · 대사 2 + 효과음 1 · 무대사 2칸"
  }
];

function comicSeriesById(id) {
  return COMIC_SERIES.find(series => series.id === id) ?? null;
}

function comicStyleById(id) {
  if (!id) return null;
  return COMIC_STYLE_PRESETS.find(preset => preset.id === id) ?? null;
}

function comicCardById(id) {
  return [...COMIC_EPISODES, ...COMIC_PRESETS].find(card => card.id === id) ?? null;
}

function comicSeriesCards(seriesId) {
  if (seriesId === "templates") return COMIC_PRESETS;
  return COMIC_EPISODES.filter(card => card.series === seriesId);
}

// 카드에 실제로 등장하는 인물 DNA. `cast`가 없으면 시리즈 전원.
function comicCast(card) {
  const series = comicSeriesById(card.series);
  if (!series) return [];
  if (card.series === "templates") return series?.cast ?? [];
  return card.cast ? series.cast.filter(member => card.cast.includes(member.id)) : series.cast;
}

// 인원 수 — 풀블리드 1칸 다인 컷도 정확히 센다.
function comicPeople(card) {
  const count = card.people ?? comicCast(card).length;
  return Math.max(1, Math.min(4, count));
}

function comicPanelPrompt(panel) {
  const head = [`Panel ${panel.no}: ${[panel.shot, panel.angle].filter(Boolean).join(", ")}`, panel.action];
  if (panel.expression) head.push(`1.6::${panel.expression}::`);
  if (panel.caption) {
    head.push(`1.5::a white rectangular caption box at the ${panel.caption.position} with ${panel.caption.lines.length} lines of bold English text::`);
  }
  if (panel.ui) {
    head.push(`1.7::a small square white interface window with a thin black border at the ${panel.ui.position}, exactly ${panel.ui.lines.length} lines of English text inside::`);
  }
  if (panel.bubble) {
    head.push(`1.6::one large roomy white oval speech bubble at the ${panel.bubble}, wide white padding inside, the tail points toward the speaker's mouth::`);
  } else {
    head.push("no speech bubble in this panel");
  }
  if (panel.sfx) {
    head.push(`1.4::one small handwritten English sound effect at the ${panel.sfx.position}, away from every face::`);
  }
  return `${head.join(", ")},`;
}

// 카드의 `Text:` 목록. 순서는 대사 → UI·캡션 → 효과음(연구 §4-5 규칙 11).
function comicTextBlock(card) {
  const dialogue = card.panels.filter(panel => panel.text).map(panel => panel.text);
  const interfaceLines = card.panels.flatMap(panel => panel.ui?.lines ?? []);
  const captionLines = card.panels.flatMap(panel => panel.caption?.lines ?? []);
  const sounds = card.panels.filter(panel => panel.sfx).map(panel => panel.sfx.text);
  return [...dialogue, ...interfaceLines, ...captionLines, ...sounds];
}

// 카드가 이미지에 굽는 글자를 영어/한글 쌍으로 모두 모은다(화면·복사용).
// 프롬프트 `Text:` 블록에는 영어만 들어가고, 한글은 이 쌍으로만 본다.
function comicDialoguePairs(card) {
  const pairs = [];
  for (const panel of card.panels) {
    if (panel.text) {
      pairs.push({ panel: panel.no, kind: "대사", en: panel.text, ko: panel.ko ?? "" });
    }
    if (panel.ui) {
      panel.ui.lines.forEach((line, i) => {
        pairs.push({ panel: panel.no, kind: "UI", en: line, ko: panel.ui.ko?.[i] ?? "" });
      });
    }
    if (panel.caption) {
      panel.caption.lines.forEach((line, i) => {
        pairs.push({ panel: panel.no, kind: "캡션", en: line, ko: panel.caption.ko?.[i] ?? "" });
      });
    }
    if (panel.sfx) {
      pairs.push({ panel: panel.no, kind: "효과음", en: panel.sfx.text, ko: panel.sfx.ko ?? "" });
    }
  }
  return pairs;
}

// 자막 합성 파이프라인 입력(`compose_ko_subtitle.py --pairs`)에 그대로 넣는 대사 쌍.
// 말풍선은 위→아래 순서로 잡히므로 카드 순서를 그대로 따른다.
function comicSubtitlePairs(card) {
  return card.panels
    .filter(panel => panel.text)
    .map(panel => ({ panel: panel.no, en: panel.text, ko: panel.ko ?? "" }));
}

// 조립 함수 — 공통 → DNA → 말풍선 관습 → 패널 → Text. 카드의 `body`는 이 결과만 쓴다.
// `options.style`을 주면 시리즈 화풍 한 줄만 그 태그로 바꾼다(테스트 화풍 10종).
function buildComicPrompt(card, options = {}) {
  const series = comicSeriesById(card.series);
  const panels = card.panels;
  const layout = COMIC_LAYOUTS[panels.length];
  if (!series || !layout) return "";

  const lines = [];
  const people = comicPeople(card);
  lines.push(`${people === 1 ? "1person" : `${people}people`}, comic page, ${layout},`);
  if (panels.length > 1) {
    lines.push("1.5::thin black panel borders, narrow white gutters between panels, equal panel spacing::,");
  }
  lines.push(`${options.style ?? series.style},`);
  lines.push(`palette: ${series.palette},`);
  lines.push(`setting: ${card.scene},`);
  for (const member of comicCast(card)) {
    lines.push(`1.8::${member.dna}::,`);
  }
  lines.push("1.9::every character keeps exactly the same face shape, hair and outfit in every panel, both eyes clearly visible, normal human ears::,");
  lines.push(`1.7::${series.bubbleRule}::,`);
  if (panels.length > 1) {
    lines.push("1.7::the same camera height and distance across all panels, only the bodies, hands and props move::,");
  }
  for (const panel of panels) lines.push(comicPanelPrompt(panel));
  lines.push(card.lettering === "post"
    ? "1.6::no text anywhere in the illustration, speech bubbles left completely empty, no watermark, no signature::,"
    : `1.6::${COMIC_LETTERING_EN}::,`);
  lines.push(`Text: ${comicTextBlock(card).join("\n")}`);
  return lines.join("\n");
}

// 테스트 화풍 적용 본문 — 카드 본문에서 시리즈 화풍 한 줄만 프리셋 태그로 바꾼 결과.
// 같은 카드·같은 화풍은 한 번만 조립한다(카드 29장 × 화풍 10종).
const COMIC_STYLE_BODIES = new Map();
function comicPromptWithStyle(card, styleId) {
  const preset = comicStyleById(styleId);
  if (!card || !preset) return card?.body ?? "";
  const key = `${card.id}::${preset.id}`;
  if (!COMIC_STYLE_BODIES.has(key)) {
    COMIC_STYLE_BODIES.set(key, buildComicPrompt(card, { style: preset.tag }));
  }
  return COMIC_STYLE_BODIES.get(key);
}

// 검수용 집계 — 화면 배지와 테스트가 같은 값을 본다.
function comicCardStats(card) {
  const lines = comicTextBlock(card);
  const dialogue = card.panels.filter(panel => panel.text).map(panel => panel.text);
  const bubbles = card.panels.filter(panel => panel.bubble).length;
  const silent = card.panels.filter(panel => !panel.text && !panel.ui && !panel.caption).length;
  const template = COMIC_TEMPLATES[card.template];
  const pairs = comicDialoguePairs(card);
  return {
    panels: card.panels.length,
    lines: lines.length,
    maxLine: lines.reduce((max, line) => Math.max(max, [...line].length), 0),
    maxDialogue: dialogue.reduce((max, line) => Math.max(max, [...line].length), 0),
    koMissing: pairs.filter(pair => !pair.ko).length,
    pairs: pairs.length,
    bubbles,
    silent,
    maxLines: template?.maxLines ?? 0
  };
}

// 카드의 `body`는 언제나 조립 함수의 결과다(손편집 감지). 화면·테스트가 같은 값을 본다.
// `panelCount`(1~4) · `isClimax` · `isKeyBeat`는 카드 필드에서 파생해 두 곳이 어긋나지 않게 한다.
for (const card of [...COMIC_EPISODES, ...COMIC_PRESETS]) {
  card.panelCount = card.panels.length;
  card.isClimax = card.pageRole === "climax";
  card.isKeyBeat = COMIC_KEY_BEATS.has(card.pageRole);
  card.body = buildComicPrompt(card);
  card.stats = comicCardStats(card);
}
