// 「만화 연재」 카탈로그 (v80, 2026-12-09 · v82 가변 하이브리드 필드 ·
// v83 영문 레터링 + 한글 자막 여백 구조 · v88 시리즈 기본 화풍만).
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
// v88: 화풍은 시리즈마다 확정된 기본 화풍(`series.style`) 하나만 쓴다. v82의 테스트 화풍 10종은
// 성민 님이 마법학교 기본 화풍을 확정하면서 폐지했다(카탈로그에 화풍 선택기·치환 없음).
// v83: 말풍선은 `large roomy white oval speech bubbles with wide white padding` + `crisp bold black
// comic sans-serif English lettering`. 영어 대사 아래 자막 한 줄이 들어갈 흰 여백을 비워 둔다.
// 대사·UI·캡션·효과음 모두 영어로 굽고 한글 번역을 `ko`로 붙인다(`comicDialoguePairs`).
// v99(2026-12-11): 무대사 컷은 말풍선을 언급하지 않는다. v97까지 무대사 칸에 넣던
// `no speech bubble in this panel`은 이미지 모델이 부정어를 버리고 `speech bubble` 토큰에 반응해
// 표지·내레이션 컷에 가짜 말풍선과 깨진 글씨를 만들었다. 무대사 칸은 긍정 구도 문장만 쓰고,
// 말풍선이 0개인 카드는 시리즈 `bubbleRule`·`COMIC_LETTERING_EN` 대신 전용 문장을 쓴다.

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

// 화풍 선택기는 없다(v88). 시리즈별 기본 화풍 `COMIC_SERIES[].style` 한 줄이 그 시리즈의 유일한
// 화풍이고, 카드 본문(`card.body`)에는 그 문장이 그대로 들어간다. 카드마다 화풍을 바꾸지 않는다.

// 중요 비트 — 1칸(풀블리드) 고정. 표지와 클라이맥스가 여기에 든다(성민 님 확정).
const COMIC_KEY_BEATS = new Set(["cover", "climax"]);

// 대사·효과음 상한. 2026-12-09 세린 부장 전달(성민 님 확정)로 컷당 대사 20자 이내.
// v83부터 이미지에 굽는 글자는 영어다. 한글은 번역(`ko`)으로만 두고 길이는 같은 기준을 쓴다.
// 영어는 한 줄 폭이 곧 말풍선 폭이라 34자, UI 24자, 캡션 24자, 효과음 12자까지.
// v97: 긴 대사는 한 말풍선 2줄 또는 2말풍선으로 나눈다(컷당 말풍선 2개까지, 세린 확정 ①).
//      1슬라이드 1컷 포맷(`format: "single-cut"`)은 P1의 Text 2줄 상한을 3줄까지 연다(2말풍선 컷 1장).
const COMIC_LIMITS = {
  dialogue: 20,
  dialogueEn: 34,
  caption: 20,
  captionEn: 24,
  ui: 20,
  uiEn: 24,
  sfx: 4,
  sfxEn: 12,
  bubblesPerPanel: 2,
  singleCutMaxLines: 3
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
  // ── v97 · 《마법학교 악역 영애라구요?》 1~5화 45장 (2026-12-11 하린 전달 → 세린 확정 ②안) ──
  // 화풍은 `villainess`와 **문자 단위로 같다**. 같은 로판 계열 두 작품을 같은 화풍으로 이어 그리는 것이
  // 세린 확정 사항이라 시리즈 고유 화풍 검사는 장르 중복을 허용한다.
  // 1슬라이드 1컷(`format: "single-cut"`) · 회차 9컷(표지 1 + 본편 7 + 예고 1) · 캡션은 표지·내레이션·예고 허용.
  {
    id: "magicvillainess",
    title: "마법학교 악역 영애라구요?",
    short: "마법학교 악역 영애",
    logline: "죽음 엔딩을 피하려 착하게 살았더니, 괴롭혀야 할 여주인공이 보이지 않는다",
    genre: "로판 빙의 · 마법학교 · 미스터리 서스펜스",
    tone: "진지한 로판 빙의 생존기 + 미스터리·서스펜스, 코미디·개그 없음",
    palette: "quiet low-saturation palette of cold silver and faded violet, deep wine-red trim as the one strong colour, a single warm candle-gold accent, muted suspense atmosphere",
    style: "1.6::delicate rofan manhwa rendering, soft gradient cel shading, luminous eyes, thin elegant lineart::",
    place: "a white royal magic academy floating on a lake, tall arched halls, marble staircases, leaded windows",
    bubbleRule: `${COMIC_BUBBLE_PAD}, ${COMIC_BUBBLE_ROOM}, for spoken lines only, no black thought bubbles, no jagged bubbles, a blank white subtitle strip kept clear along the bottom inside every bubble for a later small Korean subtitle line`,
    bubbleConvention: "white",
    lettering: "baked",
    defaultTemplate: "P1",
    format: "single-cut",
    cutsPerEpisode: 9,
    cast: [
      {
        id: "celiana",
        role: "셀리아나 벨루아 (빙의한 몸)",
        dna: "a seventeen-year-old noble girl with long silver-lavender hair falling past her waist, a slender build, pale skin, violet-grey eyes with a faint silver ring around the iris, a black-and-ivory academy uniform with a high lace collar, a fitted dark bodice over an ivory blouse, a small silver bell-shaped hairpin on the left side of her head, a faint glowing magic mark on the back of her right hand"
      },
      {
        id: "heoni",
        role: "윤헤온 (현실의 독자)",
        dna: "a twenty-year-old university student with long dark-brown hair tied loosely at the nape, tired dark eyes, an oversized grey hoodie and soft shorts, a paperback held open in both hands, a phone face-down on the blanket"
      },
      {
        id: "kaien",
        role: "카이엔 아르덴 (황태자)",
        dna: "a tall nineteen-year-old crown prince with short black hair swept back, sharp crimson eyes, a straight nose, a black academy uniform with a deep crimson cape and gold epaulettes, a silver signet ring on his right hand, a slender sword at his hip, an expression that never warms"
      },
      {
        id: "lucas",
        role: "루카스 아이젠하르트 (북부 공작가 장남)",
        dna: "an eighteen-year-old northern duke's heir with ash-grey hair cropped short, ice-blue eyes, broad shoulders, a dark navy uniform with a high collar and a wolf-head silver clasp on the shoulder, a plain longsword in a worn leather scabbard, frost forming faintly at his fingertips"
      },
      {
        id: "sion",
        role: "시온 베르하임 (마법탑 연구생)",
        dna: "an eighteen-year-old magic tower researcher with messy honey-brown hair, round amber eyes behind thin silver-rimmed glasses, a rumpled grey research coat over the academy uniform, ink stains on his fingers, a stack of notes tucked under one arm, always leaning in too close"
      },
      {
        id: "theo",
        role: "테오 윈터 (기사단장가 차남)",
        dna: "a seventeen-year-old knight family's second son with short sandy-brown hair, warm green eyes, a sturdy build, a brown leather training vest over the academy uniform, a wooden practice sword pushed through his belt, a bread roll in one hand"
      },
      {
        id: "elizabeth",
        role: "엘리자베스 교수 (마나학)",
        dna: "a woman in her forties with steel-grey hair twisted low, thin gold spectacles on a chain, a long dark green professor's robe with silver embroidery at the cuffs, a slender measuring rod in one hand, a chart of magic marks under her arm"
      },
      {
        id: "student",
        role: "루미에르관 평민 학생",
        dna: "a plain-uniformed scholarship student with a brown braid over one shoulder, freckles, a wicker laundry basket on one hip, patched shoes, eyes that slide away from nobles"
      },
      {
        id: "keeper",
        role: "기숙사 관리인",
        dna: "a grey-haired dormitory keeper in her sixties with a heavy key ring on her belt, rolled sleeves, an ink-stained ledger open in front of her, spectacles pushed up into her hair"
      }
    ],
    anchors: ["silver-lavender hair", "violet-grey eyes", "silver bell-shaped hairpin", "faint glowing magic mark on the back of her right hand"],
    note: "1화 1컷(현실 세계)만 윤헤온(heoni)이고, 나머지 44컷은 전부 셀리아나의 몸이다. 셀리아나 DNA는 44컷에서 한 글자도 바꾸지 않으며, 수면 컷 3장(01-02·03-03·04-07)만 나이트가운 DNA로 바꿔 입는다(얼굴·머리·눈·머리핀·오른손등 마크 동일). 캡션은 1슬라이드 1컷 포맷에 맞춰 표지 외 내레이션 6컷·예고 5컷에도 허용한다. 표지마다 표지 색을 달리해 회차를 구분한다."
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
  },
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
  },
  // ── 시리즈 5 · 《마법학교 악역 영애라구요?》 1~5화 45장 (v97, 2026-12-11 하린 전달 → 세린 확정 ②안) ──
  // 1슬라이드 1컷 45장. 회차마다 9컷(표지 1 + 본편 7 + 예고 1), page 0~8.
  // 수면 DNA 카드 3장(01-02·03-03·04-07)은 `dna`로 셀리아나 복장만 바꿔 입는다.
  {
    id: "CM-MV-01-00",
    series: "magicvillainess",
    ep: 1,
    page: 0,
    title: "표지 — 눈을 뜨니 악역 영애",
    pageRole: "cover",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "a tall gilt-framed mirror in a dark noble bedroom before dawn, silver moonlight lying across the floor boards, the canopy bed blurred behind her",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "eye level",
        action: "she stands before the mirror with one hand lifted to her own cheek, her reflection filling the glass, the room dark behind her",
        expression: "shocked, eyes wide, lips parted, no smile at all",
        caption: {
          position: "upper left",
          lines: ["THE VILLAINESS OF", "THE MAGIC SCHOOL? EP 1"],
          ko: ["마법학교 악역 영애라구요?", "제1화"]
        }
      }
    ],
    description: "표지. 1칸. 거울 속 은발 얼굴 + 작품명 2행 + EP 1. 독자는 이 얼굴을 주인공으로 기억한다. 표지 색은 은회색+촛불 금.",
    review: "표지 1칸 · 제목 2행 · 대사 0 · 거울 클로즈업"
  },
  {
    id: "CM-MV-01-01",
    series: "magicvillainess",
    ep: 1,
    page: 1,
    title: "01화 · 1컷 — 밤 2시 13분",
    pageRole: "intro",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["heoni"],
    people: 1,
    scene: "a small student room in the real world late at night, a desk lamp off, only a bedside lamp lighting the bed, clothes over the chair, a phone face-down on the blanket",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "high angle",
        action: "she lies on her stomach across the bed with the paperback held open flat in both hands, the phone face-down on the blanket beside her elbow, one foot lifted behind her",
        expression: "eyes heavy and absorbed, mouth slightly open, close to sleep",
        caption: {
          position: "lower left",
          lines: ["2:13 AM."],
          ko: ["밤 2시 13분."]
        }
      }
    ],
    description: "빙의 전날 밤. 현실의 윤헤온. 시계 캡션은 화면 아래쪽에 둔다 — 이 컷의 시간이 이야기의 시작점이다.",
    review: "1칸 · 캡션 1줄(하단) · 무대사 · DNA 둘 다 손에 든 책과 엎드린 폰으로 정합"
  },
  {
    id: "CM-MV-01-02",
    series: "magicvillainess",
    ep: 1,
    page: 2,
    title: "01화 · 2컷 — 낯선 천장",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "a noble bedroom with a canopy bed and a crystal chandelier at daybreak, grey light through tall leaded windows, a full-length mirror at the foot of the bed",
    panels: [
      {
        no: 1,
        shot: "medium close-up",
        angle: "eye level",
        action: "she sits up hard in the canopy bed, the sheets pooled at her waist, a plain ivory nightgown with long sleeves and a high neckline covering her to the collarbone, her own reflection in the mirror at the foot of the bed showing long silver hair that is not hers",
        expression: "terrified, eyes wide, mouth open in a scream",
        bubble: "upper right",
        text: "Ahh!",
        ko: "꺄아아악!"
      }
    ],
    dna: {
      celiana: "a seventeen-year-old noble girl with long silver-lavender hair falling past her waist, a slender build, pale skin, violet-grey eyes with a faint silver ring around the iris, a plain ivory nightgown with long sleeves, a high neckline and a modest calf-length hem, fully covering her, a small silver bell-shaped hairpin on the left side of her head, a faint glowing magic mark on the back of her right hand"
    },
    description: "첫 전환. 천장이 아니라 거울을 보여 줘야 '다른 몸'이 한 컷에 읽힌다. 비명은 짧게 1줄.",
    review: "1칸 · 대사 1줄 · 거울 반영 필수 · 나이트가운 DNA(수면 컷)"
  },
  {
    id: "CM-MV-01-03",
    series: "magicvillainess",
    ep: 1,
    page: 3,
    title: "01화 · 3컷 — 입학 안내장",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "a carved writing desk beside a tall window in the morning, an embossed enrolment card lying on the blotter, a quill and seal beside it",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "high angle",
        action: "her hand lifts the embossed enrolment card from the desk, the raised seal catching the morning light, her sleeve at the edge of the frame",
        expression: "no face in frame, only her jaw edge and the hand, the jaw held tight",
        bubble: "upper left",
        text: "(The villainess from the novel…\nCeliana Bellua…?)",
        ko: "(소설 속 악역 영애,\n셀리아나 벨루아……?)"
      }
    ],
    description: "상황을 설명하는 컷이지만 설명 독백은 쓰지 않는다. 안내장 소품 + 이름 한 번으로 '소설 속 인물'임을 전달한다.",
    review: "1칸 · 독백 1줄 → 한 말풍선 2줄(32·18자) · 손 클로즈업"
  },
  {
    id: "CM-MV-01-04",
    series: "magicvillainess",
    ep: 1,
    page: 4,
    title: "01화 · 4컷 — 수정구가 금이 간다",
    pageRole: "twist",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "the entrance hall of a white marble academy, rows of uniformed students watching from both sides, the watching students blurred at the edges of the frame, a crystal measuring orb on a stone pedestal",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "her palm pressed flat on the crystal orb, the orb juddering against the pedestal, a hairline crack splitting across the glass and light leaking out of it",
        expression: "teeth clenched, eyes shut, shoulders braced",
        sfx: { position: "lower right", text: "crack", ko: "째액", note: "대본 효과음: 수정구 금 가는 소리 (SFX: crystal cracking)" }
      }
    ],
    description: "첫 위기. 대사 없는 연출 컷 — 소리와 금 간 수정구만. 폭주를 설명하지 않고 그림으로만 보여 준다.",
    review: "1칸 · 무대사 · 효과음 1(째액) · 금이 간 수정구 클로즈"
  },
  {
    id: "CM-MV-01-05",
    series: "magicvillainess",
    ep: 1,
    page: 5,
    title: "01화 · 5컷 — 어둠 속성",
    pageRole: "climax",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "the marble entrance hall, the crowd drawn back, the cracked measuring orb close in front of her",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "eye level",
        action: "her eyes closed, silver-violet light running from her fingertips into the cracked orb, the cracks knitting shut under her hand",
        expression: "calm, lashes lowered, lips relaxed, the first steady breath of the chapter",
        bubble: "upper right",
        text: "Celiana Bellua — Dark affinity!",
        ko: "셀리아나 벨루아, 어둠 속성!"
      }
    ],
    description: "클라이맥스. 폭주를 막은 순간 — 손끝과 수정구, 그리고 판정 대사. 발화자는 화면 밖 측정관이라 말풍선 꼬리는 위쪽 바깥을 향한다.",
    review: "1칸 · 대사 1줄 · 손+수정구 클로즈업"
  },
  {
    id: "CM-MV-01-06",
    series: "magicvillainess",
    ep: 1,
    page: 6,
    title: "01화 · 6컷 — ……너, 누구냐",
    pageRole: "twist",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "kaien"],
    people: 2,
    scene: "the entrance hall after the measurement, students drawing back on both sides, the retreating students blurred behind them, the pedestal and orb behind them",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "low angle",
        action: "he stops a step away and looks straight down at her, one gloved hand loose at his side, her shoulder in the near foreground",
        expression: "cold, unreadable, eyes narrowed to a blade's width",
        bubble: "upper left",
        text: "……Who are you?",
        ko: "……너, 누구냐."
      }
    ],
    description: "긴장축의 시작. 로우앵글로 카이엔을 세우고, 셀리아나의 어깨를 앞에 두어 시선의 방향을 만든다.",
    review: "1칸 · 대사 1줄 · 2인(로우앵글)"
  },
  {
    id: "CM-MV-01-07",
    series: "magicvillainess",
    ep: 1,
    page: 7,
    title: "01화 · 7컷 — 해 질 녘 기숙사",
    pageRole: "punchline",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "the courtyard in front of a stone dormitory at sunset, long shadows across the paving, the lake pale behind the roofs",
    panels: [
      {
        no: 1,
        shot: "full shot",
        angle: "eye level",
        action: "she walks alone toward the dormitory doors with her school bag in one hand, her shadow stretched long ahead of her",
        expression: "not shown, only her back and shoulders, the shoulders squared",
        caption: {
          position: "lower left",
          lines: ["To survive, I have to", "be kind."],
          ko: ["죽지 않으려면,", "착하게 살아야 해."]
        }
      }
    ],
    description: "1화의 다짐. 뒷모습 전신 + 하단 내레이션 2행. 이 문장이 1~5화 전부의 동력이다.",
    review: "1칸 · 내레이션 2행(하단) · 전신 뒷모습"
  },
  {
    id: "CM-MV-01-08",
    series: "magicvillainess",
    ep: 1,
    page: 8,
    title: "다음 화 예고 — EP 2",
    pageRole: "preview",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "a stone training yard at dawn, wooden swords racked along the wall, frost on the ground",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "she stands at the edge of the yard, half turned toward the reader, one hand coming up as if to stop something, a cracked blade lying in the grass in the foreground",
        expression: "sharp, mouth set, eyes on something just out of frame",
        caption: {
          position: "lower left",
          lines: ["EP 2 — THE KIND", "VILLAINESS"],
          ko: ["제2화 — 착한", "악역 영애"]
        }
      }
    ],
    description: "다음 화 예고. 금 간 검을 앞에 두고 손을 드는 실루엣으로 2화의 사건을 미리 보여 준다. 본편 마지막 컷의 해 질 녘에서 아침으로 넘어간다.",
    review: "1칸 · 예고 캡션 2행 · 대사 0"
  },
  {
    id: "CM-MV-02-00",
    series: "magicvillainess",
    ep: 2,
    page: 0,
    title: "표지 — 착한 악역 영애",
    pageRole: "cover",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "lucas"],
    people: 2,
    scene: "a stone training yard in clear morning light, wooden swords racked along the wall, sand scuffed by boots",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "she has thrown one hand up and caught his raised forearm mid-swing, her other arm braced across her body, the blade still above her head",
        expression: "urgent, eyes fixed on the blade, lips pressed tight",
        caption: {
          position: "upper left",
          lines: ["THE VILLAINESS OF", "THE MAGIC SCHOOL? EP 2"],
          ko: ["마법학교 악역 영애라구요?", "제2화"]
        }
      }
    ],
    description: "2화 표지. 손을 뻗어 검을 막는 순간을 정지 화면으로. 표지 색은 아침 모래빛+짙은 남색.",
    review: "표지 1칸 · 제목 2행 · 대사 0 · 2인"
  },
  {
    id: "CM-MV-02-01",
    series: "magicvillainess",
    ep: 2,
    page: 1,
    title: "02화 · 1컷 — 그 검, 부러질 거예요",
    pageRole: "intro",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "lucas"],
    people: 2,
    scene: "the stone training yard, other students frozen mid-drill around them, the other students blurred behind them, a rack of practice swords behind",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "low angle",
        action: "her hand locked around his wrist, his cracked blade still raised above her head, his body twisted toward her",
        expression: "shouting, eyes wide, brows drawn down",
        bubble: "upper right",
        text: "Wait! That sword will break!",
        ko: "잠깐! 그 검, 부러질 거예요!"
      }
    ],
    description: "2화의 첫 사건. 손이 검을 잡는 접점을 화면 중앙에. 로우앵글로 위에서 내려오는 검을 강조한다.",
    review: "1칸 · 대사 1줄 · 손 접점 중앙"
  },
  {
    id: "CM-MV-02-02",
    series: "magicvillainess",
    ep: 2,
    page: 2,
    title: "02화 · 2컷 — 어떻게 알았지",
    pageRole: "twist",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "lucas"],
    people: 2,
    scene: "the training yard, the snapped blade half-buried in the sand at their feet",
    panels: [
      {
        no: 1,
        shot: "medium close-up",
        angle: "eye level",
        action: "he has lowered the hilt and the broken blade stands in the sand between them, his eyes coming up to her face",
        expression: "startled, eyes wide, jaw slack for a breath",
        bubble: "lower right",
        text: "……How did you know?",
        ko: "……어떻게 알았지?"
      }
    ],
    description: "파국 직전에 멈춘 순간. 부러진 검을 아래쪽에 두고 루카스의 얼굴로 시선을 모은다. 무표정한 인물이 처음 흔들리는 컷.",
    review: "1칸 · 대사 1줄 · 부러진 검 하단"
  },
  {
    id: "CM-MV-02-03",
    series: "magicvillainess",
    ep: 2,
    page: 3,
    title: "02화 · 3컷 — 그거 폭발해요",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "sion"],
    people: 2,
    scene: "a cluttered magic tower laboratory in the afternoon, glassware on every bench, a pressurised flask glowing dull red",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "she wraps both hands around his wrist and pulls the glowing flask out of his grip, his notes sliding off the bench",
        expression: "alarmed, teeth pressed together, eyes on the flask",
        bubble: "upper left",
        text: "Sion, that will explode!",
        ko: "시온 씨, 그거 폭발해요!"
      }
    ],
    description: "두 번째 사건. 플라스크의 붉은 빛만 화면에서 채도가 높다. 손이 두 개 겹치는 그림이라 손 모양은 단순하게.",
    review: "1칸 · 대사 1줄 · 2인"
  },
  {
    id: "CM-MV-02-04",
    series: "magicvillainess",
    ep: 2,
    page: 4,
    title: "02화 · 4컷 — 우연이 두 번은 없어",
    pageRole: "twist",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "sion"],
    people: 2,
    scene: "the laboratory, smoke curling out of a dented metal bin in the corner, glass grit on the floor",
    panels: [
      {
        no: 1,
        shot: "medium close-up",
        angle: "eye level",
        action: "he leans over the smoking bin, then turns his head toward her without straightening up, his glasses catching the lamplight",
        expression: "unsettled, eyes sharp behind the lenses, mouth flat",
        bubble: "upper right",
        text: "Coincidence doesn't happen twice.",
        ko: "우연이 두 번은 없어."
      }
    ],
    description: "시온의 집요함이 시작되는 컷. 연기와 유리 가루로 사건의 결과를 보여 주고, 얼굴은 반쯤만 든다.",
    review: "1칸 · 대사 1줄 · 연기 소품"
  },
  {
    id: "CM-MV-02-05",
    series: "magicvillainess",
    ep: 2,
    page: 5,
    title: "02화 · 5컷 — 식당의 시선",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "theo", "kaien"],
    people: 3,
    scene: "a long dining hall at dinner, candlelit tables down both sides, a tall window wall on the left, rain starting on the glass",
    panels: [
      {
        no: 1,
        shot: "wide shot",
        angle: "eye level",
        action: "the sandy-haired boy drops into the seat beside her with a full tray, while across the hall the crown prince stands with a cup in his hand and watches the two of them",
        expression: "the sandy-haired boy cheerful and completely unguarded; the crown prince still and unreadable"
      }
    ],
    description: "대사 없는 연출 컷. 한 화면에 호의(테오)와 경계(카이엔)를 나란히 둔다. 캡션은 대본 표기(무대사)만 남기고 비워 둔다.",
    review: "1칸 · 무대사(대본 표기 유지) · 3인 와이드 · 액션 고유명사 제거"
  },
  {
    id: "CM-MV-02-06",
    series: "magicvillainess",
    ep: 2,
    page: 6,
    title: "02화 · 6컷 — 명단 위의 이름",
    pageRole: "climax",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "a single dormitory room at night, one candle, a long printed enrolment list unrolled across the desk",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "high angle",
        action: "her fingertip stops beside one printed name on the enrolment list, the paper curling at the edge, the candle flame doubled on the wax",
        expression: "no full face, only her cheek and lowered eyes, the brow furrowed",
        bubble: "upper left",
        text: "(The heroine of the original…\nRiana… Why can't I see her?)",
        ko: "(원작 여주인공 리아나……\n왜 안 보이지?)"
      }
    ],
    description: "2화의 미스터리 씨앗. 명단의 이름은 글자로 굽지 않고 손끝 위치로만 가리킨다. 독백 1줄이 이 컷의 전부.",
    review: "1칸 · 독백 1줄 → 한 말풍선 2줄(31·29자) · 명단 클로즈업"
  },
  {
    id: "CM-MV-02-07",
    series: "magicvillainess",
    ep: 2,
    page: 7,
    title: "02화 · 7컷 — 영혼에 씨앗을",
    pageRole: "punchline",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "sion"],
    people: 2,
    scene: "a torchlit stone corridor at night, tall windows showing the black lake, a doorway open behind him",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "he steps out of the doorway and falls into step beside her, notes clutched to his chest, the torch flames bending as he passes",
        expression: "too casual, eyes bright with curiosity, a small unreadable smile",
        bubbles: [
          { position: "upper right", text: "Hey, Celiana.", ko: "셀리아나, 잠깐." },
          { position: "lower right", text: "Forbidden magic… they say\nit plants a seed in a soul.", ko: "금단의 마법 말이야.\n영혼에 씨앗을 심는 마법이 있대." }
        ]
      }
    ],
    description: "2화의 마지막 훅. '혼의 씨앗'이라는 이름은 쓰지 않고 일반론으로만. 복도 어둠과 횃불만, 개그 없음.",
    review: "1칸 · 대사 분할 = 말풍선 2개(위 → 아래) · 2인 야간 복도"
  },
  {
    id: "CM-MV-02-08",
    series: "magicvillainess",
    ep: 2,
    page: 8,
    title: "다음 화 예고 — EP 3",
    pageRole: "preview",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "a narrow corridor in the plain students' dormitory, bare walls, a closed door at the far end with a small brass nameplate",
    panels: [
      {
        no: 1,
        shot: "full shot",
        angle: "eye level",
        action: "she stands before the closed door with one hand lifted to knock, the corridor empty behind her",
        expression: "not shown, only her raised hand and stiff shoulders",
        caption: {
          position: "lower left",
          lines: ["EP 3 — THE HEROINE", "WHO NEVER SHOWS UP"],
          ko: ["제3화 — 보이지 않는", "여주인공"]
        }
      }
    ],
    description: "3화 예고. 문 앞에 선 뒷모습 하나로 '없는 사람'을 예고한다.",
    review: "1칸 · 예고 캡션 2행 · 대사 0"
  },
  {
    id: "CM-MV-03-00",
    series: "magicvillainess",
    ep: 3,
    page: 0,
    title: "표지 — 보이지 않는 여주인공",
    pageRole: "cover",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "a narrow corridor in the plain students' dormitory, bare stone walls, a dark wooden door with a small brass nameplate at shoulder height",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "she stands still in front of the locked door, one hand at her side, the nameplate catching the last light",
        expression: "jaw set, eyes on the nameplate, the mouth a flat line",
        caption: {
          position: "upper left",
          lines: ["THE VILLAINESS OF", "THE MAGIC SCHOOL? EP 3"],
          ko: ["마법학교 악역 영애라구요?", "제3화"]
        }
      }
    ],
    description: "3화 표지. 잠긴 문과 명패. 표지 색은 회청색+녹슨 놋쇠. 3화부터 미스터리가 전면으로 나온다.",
    review: "표지 1칸 · 제목 2행 · 대사 0 · 문과 명패"
  },
  {
    id: "CM-MV-03-01",
    series: "magicvillainess",
    ep: 3,
    page: 1,
    title: "03화 · 1컷 — 대답 없는 노크",
    pageRole: "intro",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "the dark wooden door of the plain dormitory room, dust thick on the frame, the corridor silent behind her",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "eye level",
        action: "her knuckles stop against the dark wood mid-knock, her cuff at the edge of the frame, dust hanging in the light",
        expression: "no face in frame, only the hand and the sleeve",
        sfx: { position: "lower right", text: "knock", ko: "똑똑", note: "대본 효과음: 문 두드리는 소리, 대답 없음 (SFX: knocking, no answer)" }
      }
    ],
    description: "대사 없는 연출 컷. 노크 소리와 침묵만. 문 안쪽이 보이지 않게 각도를 잡아 답답함을 만든다.",
    review: "1칸 · 무대사 · 효과음 1(똑똑) · 손 클로즈업"
  },
  {
    id: "CM-MV-03-02",
    series: "magicvillainess",
    ep: 3,
    page: 2,
    title: "03화 · 2컷 — 그 방은 비어 있어요",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "student"],
    people: 2,
    scene: "the plain dormitory corridor, a wicker laundry basket against the wall, a small window at the far end",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "the plain-uniformed girl shifts her laundry basket to her other hip and nods at the closed door, half a step away from it",
        expression: "awkward, eyes averted, mouth pulled to one side",
        bubble: "upper left",
        text: "That room's been empty\nsince the entrance ceremony.",
        ko: "그 방, 입학식 이후로\n비어 있어요."
      }
    ],
    description: "정보를 주는 컷. 증언자는 시선을 피하고, 셀리아나의 손은 문고리에 남아 있다.",
    review: "1칸 · 대사 1줄 → 한 말풍선 2줄(22·28자) · 2인"
  },
  {
    id: "CM-MV-03-03",
    series: "magicvillainess",
    ep: 3,
    page: 3,
    title: "03화 · 3컷 — 그 몸은, 내 거야",
    pageRole: "twist",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "a dreamlike empty room with black windows and no furniture, mist along the floor, the edges of the frame fading out",
    panels: [
      {
        no: 1,
        shot: "full shot",
        angle: "high angle",
        action: "she stands barefoot in the middle of the empty dream room in a plain ivory nightgown, fully covered to the collarbone, the mist circling her ankles, no door anywhere in the walls",
        expression: "frightened, searching the dark, lips parted",
        bubble: "upper right",
        text: "……That body is mine.",
        ko: "……그 몸은, 내 거야."
      }
    ],
    dna: {
      celiana: "a seventeen-year-old noble girl with long silver-lavender hair falling past her waist, a slender build, pale skin, violet-grey eyes with a faint silver ring around the iris, a plain ivory nightgown with long sleeves, a high neckline and a modest calf-length hem, fully covering her, a small silver bell-shaped hairpin on the left side of her head, a faint glowing magic mark on the back of her right hand"
    },
    description: "꿈 컷. 화자는 화면에 없다 — 말풍선 꼬리는 어둠 속으로 향한다. 방의 경계는 흐리게 지워 꿈임을 표시.",
    review: "1칸 · 대사 1줄 · 화자 미노출 · 나이트가운 DNA(꿈 컷)"
  },
  {
    id: "CM-MV-03-04",
    series: "magicvillainess",
    ep: 3,
    page: 4,
    title: "03화 · 4컷 — 뒤틀린 마크",
    pageRole: "twist",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "a dark dressing room, a tall mirror catching a single candle, the rest of the room out of focus",
    panels: [
      {
        no: 1,
        shot: "extreme close-up",
        angle: "eye level",
        action: "her right hand rests flat against the mirror glass, the dark coiled magic mark on the back of her hand twisting against its own reflection",
        expression: "reflected eyes wide above the hand, breath fogging the glass"
      }
    ],
    description: "3화의 핵심 복선. 마크와 반사면을 한 화면에. 무대사 — 독자가 먼저 알아채야 하는 컷이다.",
    review: "1칸 · 무대사(대본 표기 유지) · 익스트림 클로즈업"
  },
  {
    id: "CM-MV-03-05",
    series: "magicvillainess",
    ep: 3,
    page: 5,
    title: "03화 · 5컷 — 마법 마크는 영혼을 비춘다",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "elizabeth"],
    people: 2,
    scene: "a tiered lecture room with tall windows, a chart of magic marks unrolled over the board, students bent over their notes",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "the professor taps the chart with her measuring rod, her spectacles flashing as she turns her head toward the back rows",
        expression: "matter-of-fact, mouth a thin line, eyes ahead",
        bubble: "upper left",
        text: "A magic mark mirrors\nthe state of the soul.",
        ko: "마법 마크는 영혼의\n상태를 비춥니다."
      }
    ],
    description: "복선의 해설 컷. 교수는 칠판을 보고, 셀리아나는 뒤쪽에서 손을 감춘다. 설명은 대사 1줄로만.",
    review: "1칸 · 대사 1줄 → 한 말풍선 2줄(20·21자) · 2인"
  },
  {
    id: "CM-MV-03-06",
    series: "magicvillainess",
    ep: 3,
    page: 6,
    title: "03화 · 6컷 — 서랍 속 일기장",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "her dormitory room in the late afternoon, a writing desk with the drawer half open, dust turning in a shaft of light",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "high angle",
        action: "her fingers lift a cracked leather diary out of the half-open drawer, dust turning in the light above it",
        expression: "no face in frame, only her hand and the curve of her wrist",
        sfx: { position: "lower right", text: "creak", ko: "끼익", note: "대본 효과음: 서랍 열리는 소리 (SFX: drawer opening)" }
      }
    ],
    description: "발견의 컷. 낡은 가죽 일기장만 클로즈업. 소리는 서랍 하나로 충분하다.",
    review: "1칸 · 무대사 · 효과음 1(끼익) · 손+일기장"
  },
  {
    id: "CM-MV-03-07",
    series: "magicvillainess",
    ep: 3,
    page: 7,
    title: "03화 · 7컷 — 이 세상은 소설이다",
    pageRole: "climax",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "the diary open on the desk under the window light, one line of faded ink across the first page",
    panels: [
      {
        no: 1,
        shot: "extreme close-up",
        angle: "high angle",
        action: "the open diary fills the frame, the first line of faded ink sharp, her thumb holding the page flat at the corner",
        expression: "not shown",
        caption: {
          position: "lower left",
          lines: ["This world is a novel."],
          ko: ["이 세상은 소설이다."]
        }
      }
    ],
    description: "3화의 마지막 한 줄. 일기장 첫 줄만 화면에 남기고 손끝을 모서리에 둔다. 이 문장이 1부 반전의 첫 조각.",
    review: "1칸 · 내레이션 1줄 · 익스트림 클로즈업"
  },
  {
    id: "CM-MV-03-08",
    series: "magicvillainess",
    ep: 3,
    page: 8,
    title: "다음 화 예고 — EP 4",
    pageRole: "preview",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "a long plain dormitory corridor at midday, tall narrow windows throwing bars of light across the floor",
    panels: [
      {
        no: 1,
        shot: "wide shot",
        angle: "eye level",
        action: "she walks down the empty corridor toward the closed door at the far end, the light bars cutting across her path",
        expression: "not shown, small in frame, the walk unhurried and deliberate",
        caption: {
          position: "lower left",
          lines: ["EP 4 — THE EMPTY", "ROOM"],
          ko: ["제4화 — 비어 있는", "방"]
        }
      }
    ],
    description: "4화 예고. 긴 복도와 작은 인물. 빈 방으로 걸어 들어가는 구도를 예고한다.",
    review: "1칸 · 예고 캡션 2행 · 대사 0"
  },
  {
    id: "CM-MV-04-00",
    series: "magicvillainess",
    ep: 4,
    page: 0,
    title: "표지 — 비어 있는 방",
    pageRole: "cover",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "the end of a plain dormitory corridor, one door ajar over a room of covered furniture and dust, grey afternoon light",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "high angle",
        action: "she stands at the threshold with the door half open, one hand on the frame, dust hanging in the air of the room beyond",
        expression: "still, eyes lowered into the room, no expression she can keep",
        caption: {
          position: "upper left",
          lines: ["THE VILLAINESS OF", "THE MAGIC SCHOOL? EP 4"],
          ko: ["마법학교 악역 영애라구요?", "제4화"]
        }
      }
    ],
    description: "4화 표지. 문틈과 먼지. 표지 색은 먼지 낀 회갈색+창백한 금. 3화 표지(잠긴 문)와 구분되게 문이 반쯤 열려 있다.",
    review: "표지 1칸 · 제목 2행 · 대사 0"
  },
  {
    id: "CM-MV-04-01",
    series: "magicvillainess",
    ep: 4,
    page: 1,
    title: "04화 · 1컷 — 잠긴 손잡이",
    pageRole: "intro",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "the door at the end of the plain dormitory corridor, dust thick on the handle, the wallpaper faded at the frame",
    panels: [
      {
        no: 1,
        shot: "medium close-up",
        angle: "low angle",
        action: "her hand closes around the tarnished handle and turns it until the lock stops, her shadow falling across the door",
        expression: "eyes lowered, mouth tight, chin down"
      }
    ],
    description: "대사 없는 컷. 손잡이가 돌아가다 멈추는 것만 보여 준다.",
    review: "1칸 · 무대사(대본 표기 유지) · 손+문"
  },
  {
    id: "CM-MV-04-02",
    series: "magicvillainess",
    ep: 4,
    page: 2,
    title: "04화 · 2컷 — 입학은 했는데",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "keeper"],
    people: 2,
    scene: "the dormitory office, a wide ledger open on the counter, keys hanging in rows on the wall behind",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "the keeper sets a heavy key ring down and opens the ledger with one finger, not looking up",
        expression: "sorry, tired, the mouth working before the words come",
        bubbles: [
          { position: "upper right", text: "She enrolled.", ko: "입학은 했는데," },
          { position: "lower right", text: "She never came to class.", ko: "수업에 나온 적이 없어요." }
        ]
      }
    ],
    description: "증언 컷. 장부와 열쇠로 '관리하는 사람'임을 한눈에. 시선은 장부에 둔다.",
    review: "1칸 · 대사 분할 = 말풍선 2개(위 → 아래) · 2인"
  },
  {
    id: "CM-MV-04-03",
    series: "magicvillainess",
    ep: 4,
    page: 3,
    title: "04화 · 3컷 — 방 안",
    pageRole: "twist",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "the closed dormitory room seen through a curtained window, a made bed and strapped luggage inside, a desk filmed with dust",
    panels: [
      {
        no: 1,
        shot: "wide shot",
        angle: "eye level through glass",
        action: "she leans close to the glass with one hand on the frame, the room visible past the edge of the curtain, her reflection laid over the empty bed",
        expression: "hollow, reflected in the glass, eyes on the made bed"
      }
    ],
    description: "핵심 이미지. 유리에 비친 얼굴과 빈 침대를 겹친다. 짐은 있는데 사람이 없다는 사실을 한 컷으로.",
    review: "1칸 · 무대사(대본 표기 유지) · 유리 반영"
  },
  {
    id: "CM-MV-04-04",
    series: "magicvillainess",
    ep: 4,
    page: 4,
    title: "04화 · 4컷 — 출석 기록",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "a library reading room at dusk, long tables, a stack of attendance ledgers, green lamps lit",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "high angle",
        action: "her finger runs down a column of attendance marks and stops at a row of empty boxes, the ledger page lit by the green lamp",
        expression: "no full face, only her brow and eyes above the page",
        bubble: "upper left",
        text: "(No one has seen her.\nNot once.)",
        ko: "(아무도 본 적이 없어.\n단 한 번도.)"
      }
    ],
    description: "확인의 컷. 빈 출석란과 손끝만. 독백으로 의문을 한 번 더 조인다.",
    review: "1칸 · 독백 한 말풍선 2줄(21·10자) · 장부 클로즈업"
  },
  {
    id: "CM-MV-04-05",
    series: "magicvillainess",
    ep: 4,
    page: 5,
    title: "04화 · 5컷 — 왜 그녀를 찾지",
    pageRole: "twist",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "kaien"],
    people: 2,
    scene: "a corridor junction with a tall arched window, evening light on the stone, a stairwell behind him",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "low angle",
        action: "he steps into her path and plants one hand on the window frame, blocking the way without touching her",
        expression: "narrowed, searching her face, the jaw tight",
        bubble: "upper right",
        text: "Why are you looking for her?",
        ko: "왜 그녀를 찾고 있지?"
      }
    ],
    description: "카이엔의 추궁. 길을 막는 손 하나로 압박을 만들고, 얼굴은 로우앵글로.",
    review: "1칸 · 대사 1줄 · 2인(로우앵글)"
  },
  {
    id: "CM-MV-04-06",
    series: "magicvillainess",
    ep: 4,
    page: 6,
    title: "04화 · 6컷 — ……도와줘",
    pageRole: "climax",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "the dreamlike empty room again, darker now, mist rising past her knees, a faint light at the far wall",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "eye level",
        action: "her face fills the frame inside the dream, a thin thread of white light reflected in her eyes, the mist at the frame edges",
        expression: "eyes wide, listening, lips slightly open, no breath",
        bubble: "upper left",
        text: "……Help me.",
        ko: "……도와줘."
      }
    ],
    description: "4화 클라이맥스. 꿈속 목소리가 처음으로 도움을 청한다. 화자 미노출 — 빛만 눈에 비친다.",
    review: "1칸 · 대사 1줄 · 얼굴 클로즈업"
  },
  {
    id: "CM-MV-04-07",
    series: "magicvillainess",
    ep: 4,
    page: 7,
    title: "04화 · 7컷 — 그녀를 찾아야 해",
    pageRole: "punchline",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "her dormitory room at night, curtains half open on a starless sky, the diary and a candle on the desk",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "she sits bolt upright in bed in a plain ivory nightgown, the sheets twisted around her legs, staring at the window, one hand flat on the mattress",
        expression: "determined, jaw set, eyes clear for the first time in the episode",
        caption: {
          position: "lower left",
          lines: ["I have to find her."],
          ko: ["그녀를 찾아야 해."]
        }
      }
    ],
    dna: {
      celiana: "a seventeen-year-old noble girl with long silver-lavender hair falling past her waist, a slender build, pale skin, violet-grey eyes with a faint silver ring around the iris, a plain ivory nightgown with long sleeves, a high neckline and a modest calf-length hem, fully covering her, a small silver bell-shaped hairpin on the left side of her head, a faint glowing magic mark on the back of her right hand"
    },
    description: "결심의 컷. 꿈에서 깨어난 직후의 눈. 4화는 이 결심에서 끊는다.",
    review: "1칸 · 내레이션 1줄 · 상반신 · 나이트가운 DNA(수면→기상 컷)"
  },
  {
    id: "CM-MV-04-08",
    series: "magicvillainess",
    ep: 4,
    page: 8,
    title: "다음 화 예고 — EP 5",
    pageRole: "preview",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "a lecture room window seat in the late afternoon, dust in the light, the courtyard far below",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "high angle",
        action: "she turns her right hand over in the window light, the back of the hand half in shadow, the mark barely visible",
        expression: "worried, eyes lowered to her own hand",
        caption: {
          position: "lower left",
          lines: ["EP 5 — THE MARK'S", "WARNING"],
          ko: ["제5화 — 마크의", "경고"]
        }
      }
    ],
    description: "5화 예고. 손등 하나로 '마크의 경고'를 예고한다. 4화의 결심에서 5화의 불안으로 넘어간다.",
    review: "1칸 · 예고 캡션 2행 · 대사 0"
  },
  {
    id: "CM-MV-05-00",
    series: "magicvillainess",
    ep: 5,
    page: 0,
    title: "표지 — 마크의 경고",
    pageRole: "cover",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "a dark stone alcove off a lecture corridor, one narrow window, cold blue light on her raised hand",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "eye level",
        action: "she holds her right hand up between her face and the window, turning it slowly, the magic mark fading at the edge of the skin",
        expression: "still, eyes fixed on the mark, the mouth slightly open",
        caption: {
          position: "upper left",
          lines: ["THE VILLAINESS OF", "THE MAGIC SCHOOL? EP 5"],
          ko: ["마법학교 악역 영애라구요?", "제5화"]
        }
      }
    ],
    description: "5화 표지. 손등과 얼굴을 한 프레임에. 표지 색은 차가운 청회색+창백한 금 — 1화 표지의 촛불 금과 대비.",
    review: "표지 1칸 · 제목 2행 · 대사 0"
  },
  {
    id: "CM-MV-05-01",
    series: "magicvillainess",
    ep: 5,
    page: 1,
    title: "05화 · 1컷 — 네 마크가 흐려지고 있어",
    pageRole: "twist",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "elizabeth"],
    people: 2,
    scene: "the tiered lecture room, students bent over their notes, a chart of magic marks on the board behind",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "the professor's hand catches her wrist and turns the back of her hand toward the window light, spectacles sliding down her nose",
        expression: "startled, holding very still, eyes on the professor's face",
        bubble: "upper right",
        text: "Your mark is fading.",
        ko: "네 마크가 흐려지고 있어."
      }
    ],
    description: "5화의 경고. 교수가 손목을 잡는 접점 하나로 긴장을 만든다. 배경 학생은 흐리게.",
    review: "1칸 · 대사 1줄 · 2인"
  },
  {
    id: "CM-MV-05-02",
    series: "magicvillainess",
    ep: 5,
    page: 2,
    title: "05화 · 2컷 — 손을 감춘다",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "the lecture room, rows of students behind her blurred out of focus, the window light cutting across the desks",
    panels: [
      {
        no: 1,
        shot: "medium close-up",
        angle: "eye level",
        action: "she pulls her cuff down over her hand and folds both hands under the desk, the room's eyes on her back",
        expression: "fixed, blank, ears red, eyes straight ahead"
      }
    ],
    description: "대사 없는 컷. 소매를 당기는 손과 붉어진 귀만. 소문이 도는 느낌은 배경 시선으로.",
    review: "1칸 · 무대사(대본 표기 유지) · 상반신"
  },
  {
    id: "CM-MV-05-03",
    series: "magicvillainess",
    ep: 5,
    page: 3,
    title: "05화 · 3컷 — 영혼에 남는 흔적",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "sion"],
    people: 2,
    scene: "the laboratory at night, one lamp, an old ledger with a cracked binding open on the bench",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "high angle",
        action: "he slides the old ledger toward her with one finger under a line of faded script, the lamp light in his glasses",
        expression: "quiet, watching her instead of the page, mouth a flat line",
        bubbles: [
          { position: "upper left", text: "Forbidden magic leaves a trace.", ko: "금단의 마법은 흔적을 남겨." },
          { position: "lower left", text: "On the soul.", ko: "영혼에." }
        ]
      }
    ],
    description: "복선의 심화. 기록을 밀어 주는 손과 시선의 방향이 반대인 것이 이 컷의 긴장.",
    review: "1칸 · 대사 분할 = 말풍선 2개(위 → 아래) · 2인"
  },
  {
    id: "CM-MV-05-04",
    series: "magicvillainess",
    ep: 5,
    page: 4,
    title: "05화 · 4컷 — 거울 속 낯선 방",
    pageRole: "twist",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "a narrow stair landing with a full-length magic mirror in a black iron frame, a cold sconce burning beside it",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "she stands before the mirror, and behind her reflection a dim empty room shows through the glass for the length of one breath",
        expression: "frozen, eyes fixed on the glass, the lips parting without sound"
      }
    ],
    description: "5화의 초자연 컷. 거울 속 방은 흐릿하게 한 겹만 — 설명하지 않는다. 무대사.",
    review: "1칸 · 무대사(대본 표기 유지) · 거울"
  },
  {
    id: "CM-MV-05-05",
    series: "magicvillainess",
    ep: 5,
    page: 5,
    title: "05화 · 5컷 — 누구의 글씨지",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "her dormitory room at night, a candle guttering, the cracked leather diary open on the desk",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "high angle",
        action: "she turns the page of the diary with one finger, the ink dense and slanted, the candle flame bending toward the paper",
        expression: "no full face, only her chin and lowered eyes, the brow drawn",
        bubble: "upper left",
        text: "(Whose handwriting is this?)",
        ko: "(이건 누구의 글씨지?)"
      }
    ],
    description: "의문의 컷. 글씨를 판독하지 않고 손끝과 눈만. 독자는 아직 답을 갖지 못한다.",
    review: "1칸 · 독백 1줄 · 일기장 클로즈업"
  },
  {
    id: "CM-MV-05-06",
    series: "magicvillainess",
    ep: 5,
    page: 6,
    title: "05화 · 6컷 — 이대로 죽지 않겠어",
    pageRole: "climax",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "the open diary under the candle, one line pressed deep into the paper, wax pooled at the rim of the holder",
    panels: [
      {
        no: 1,
        shot: "extreme close-up",
        angle: "high angle",
        action: "one line of hard slanted ink fills the frame, the paper still curled from the pen, her thumb at the edge of the page",
        expression: "not shown",
        caption: {
          position: "lower left",
          lines: ["I won't die like this."],
          ko: ["이대로 죽지 않겠어."]
        }
      }
    ],
    description: "5화 클라이맥스. 일기장 한 줄만. 누가 누구에게 한 말인지 밝히지 않는다 — 반전의 여지.",
    review: "1칸 · 내레이션 1줄 · 익스트림 클로즈업"
  },
  {
    id: "CM-MV-05-07",
    series: "magicvillainess",
    ep: 5,
    page: 7,
    title: "05화 · 7컷 — 이 세계에 뭔가 있어",
    pageRole: "punchline",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "her dormitory room at night, the window glass black, the candle burned low, the diary closed on the desk",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "high angle",
        action: "her trembling hand closes the diary and stays flat on the cover, the candle flame the only light left",
        expression: "not shown, only her hand and wrist, the fingers pressed hard on the leather",
        caption: {
          position: "lower right",
          lines: ["Something is wrong", "with this world."],
          ko: ["이 세계에", "뭔가 있어."]
        }
      }
    ],
    description: "5화의 마지막. 떨리는 손과 꺼져 가는 촛불. 1부 중반의 불안을 여기서 최대로.",
    review: "1칸 · 내레이션 2행 · 손 클로즈업"
  },
  {
    id: "CM-MV-05-08",
    series: "magicvillainess",
    ep: 5,
    page: 8,
    title: "다음 화 예고 — EP 6",
    pageRole: "preview",
    template: "P1",
    fullBleed: true,
    lettering: "baked",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "the lake below the academy at night, black water, the lit windows of the school reflected in it",
    panels: [
      {
        no: 1,
        shot: "full shot",
        angle: "low angle",
        action: "she stands at the lake wall with her back to the reader, the wind pulling at her hair, the school's reflection broken on the water",
        expression: "not shown, only her back and the wind",
        caption: {
          position: "lower left",
          lines: ["EP 6 — COMING", "SOON"],
          ko: ["제6화 —", "곧 공개"]
        }
      }
    ],
    description: "6화 예고. 호수와 등불, 바람. 다음 화가 곧 온다는 것만 남긴다.",
    review: "1칸 · 예고 캡션 2행 · 대사 0"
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

// v99(2026-12-11) 무대사 컷 핫픽스: 이미지 모델은 부정어 `no`를 버리고 명사 토큰(`speech bubble`)에
// 반응한다. v97까지 무대사 칸에 넣던 `no speech bubble in this panel` 때문에 표지·내레이션 컷에
// 가짜 말풍선 3~4개와 깨진 글씨가 생겼다(성민 님 실기 `CM-MV-01-00`·`CM-MV-01-01`).
// 이제 무대사 칸은 말풍선을 아예 언급하지 않고 긍정 표현만 쓴다 — 칸 문장과 카드 본문 모두
// `speech bubble`·`bubble` 토큰 0건이고, `scripts/audit-comic-bubble.mjs`가 전수로 확인한다.
const COMIC_SILENT_PANEL = "clean uncluttered composition, every face and hand clearly drawn, wide open empty space kept around the head and shoulders";

// 말풍선이 하나도 없는 카드(무대사 카드)의 레터링 문장 — 굽는 글자가 있는 자리만 가리키고
// 말풍선은 언급하지 않는다. 굽는 글자가 한 줄도 없으면 선화만 남긴다.
function comicSilentLettering(card) {
  const targets = new Set();
  for (const panel of card.panels) {
    if (panel.caption) targets.add("caption box");
    if (panel.ui) targets.add("interface window");
    if (panel.sfx) targets.add("hand-lettered sound effect");
  }
  const guard = "no Korean characters, no watermark, no signature";
  if (!targets.size) return `clean crisp linework, every face and hand clearly drawn, clear calm background, ${guard}`;
  return `crisp bold black comic sans-serif English lettering inside the ${[...targets].join(" and ")} only, every letter cleanly formed and easy to read, ${guard}`;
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
  // v97: 말풍선은 컷당 1개(`bubble`) 또는 2개(`bubbles`)다. 2개인 컷은 아래쪽 말풍선이 나중 대사다.
  const bubbles = comicPanelBubbles(panel);
  if (bubbles.length) {
    bubbles.forEach((bubble, index) => {
      const lines = String(bubble.text ?? "").split("\n").length;
      const shape = lines > 1 ? ", holding exactly two short English lines, the first line directly above the second" : "";
      const order = bubbles.length === 1 ? ""
        : index === 0 ? ", this is the first of two bubbles and it sits above the second"
        : ", this is the second bubble and it sits below the first one, the later line always lower on the page";
      head.push(`1.6::one large roomy white oval speech bubble at the ${bubble.position}, wide white padding inside, the tail points toward the speaker's mouth${shape}${order}::`);
    });
  } else {
    head.push(`1.4::${COMIC_SILENT_PANEL}::`);
  }
  if (panel.sfx) {
    head.push(`1.4::one small handwritten English sound effect at the ${panel.sfx.position}, away from every face::`);
  }
  return `${head.join(", ")},`;
}

// 한 컷에 붙는 말풍선 목록 — v96까지는 컷당 1개(`bubble`), v97 《마법학교 악역 영애라구요?》는
// 긴 대사를 둘로 나눈 컷 3장(`02-07`·`04-02`·`05-03`)이 `bubbles` 배열을 쓴다.
// 조립·자막 쌍·콘티 복사·미리보기가 모두 이 함수 하나만 본다.
function comicPanelBubbles(panel) {
  if (Array.isArray(panel.bubbles) && panel.bubbles.length) return panel.bubbles;
  return panel.bubble ? [{ position: panel.bubble, text: panel.text ?? "", ko: panel.ko ?? "" }] : [];
}

// 카드의 `Text:` 목록. 순서는 대사 → UI·캡션 → 효과음(연구 §4-5 규칙 11).
// 한 말풍선의 대사가 2줄이면 `Text:`도 줄 단위로 전개한다(v97 — 굽는 글자 1줄 = 1쌍).
function comicTextBlock(card) {
  const dialogue = card.panels.flatMap(panel => comicPanelBubbles(panel)
    .flatMap(bubble => String(bubble.text ?? "").split("\n"))
    .filter(line => line.length > 0));
  const interfaceLines = card.panels.flatMap(panel => panel.ui?.lines ?? []);
  const captionLines = card.panels.flatMap(panel => panel.caption?.lines ?? []);
  const sounds = card.panels.filter(panel => panel.sfx).map(panel => panel.sfx.text);
  return [...dialogue, ...interfaceLines, ...captionLines, ...sounds];
}

// 카드가 이미지에 굽는 글자를 영어/한글 쌍으로 모두 모은다(화면·복사용).
// 프롬프트 `Text:` 블록에는 영어만 들어가고, 한글은 이 쌍으로만 본다.
// 쌍의 단위는 말풍선 1개다 — 자막 합성 파이프라인이 말풍선마다 번역 하나를 넣기 때문이다.
// 2줄 말풍선의 `en`·`ko`는 `\n`을 품은 두 줄이고, `Text:` 줄 수와 맞출 때는 줄 단위로 편다.
function comicDialoguePairs(card) {
  const pairs = [];
  for (const panel of card.panels) {
    for (const bubble of comicPanelBubbles(panel)) {
      if (bubble.text) pairs.push({ panel: panel.no, kind: "대사", en: bubble.text, ko: bubble.ko ?? "" });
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
// 말풍선은 위→아래 순서로 잡히므로 카드 순서를 그대로 따르고, 2말풍선 컷은 두 쌍이 된다.
function comicSubtitlePairs(card) {
  return card.panels.flatMap(panel => comicPanelBubbles(panel)
    .filter(bubble => bubble.text)
    .map(bubble => ({ panel: panel.no, en: bubble.text, ko: bubble.ko ?? "" })));
}

// 조립 함수 — 공통 → DNA → 말풍선 관습 → 패널 → Text. 카드의 `body`는 이 결과만 쓴다.
// 화풍 줄은 시리즈의 기본 화풍(`series.style`) 하나뿐이고, 카드별 치환은 없다(v88).
// 본문은 빈 줄(`\n\n`)로 나눈 6문단이다(v84 문단 규격, 2026-12-10) — ① 페이지·구도 헤더
// ② 캐릭터 DNA·고정 가드 ③ 말풍선·카메라 규칙 ④ 패널별 지시 ⑤ 글자 가드 ⑥ Text.
function buildComicPrompt(card) {
  const series = comicSeriesById(card.series);
  const panels = card.panels;
  const layout = COMIC_LAYOUTS[panels.length];
  if (!series || !layout) return "";

  const people = comicPeople(card);
  const head = [`${people === 1 ? "1person" : `${people}people`}, comic page, ${layout},`];
  if (panels.length > 1) {
    head.push("1.5::thin black panel borders, narrow white gutters between panels, equal panel spacing::,");
  }
  head.push(`${series.style},`, `palette: ${series.palette},`, `setting: ${card.scene},`);

  const cast = comicCast(card).map(member => `1.8::${card.dna?.[member.id] ?? member.dna}::,`);
  cast.push("1.9::every character keeps exactly the same face shape, hair and outfit in every panel, both eyes clearly visible, normal human ears::,");

  // v99: 말풍선이 하나도 없는 카드는 말풍선 규칙 줄 대신 긍정 구도 규칙을 쓴다(부정어 "no black thought
  // bubbles"도 무대사 컷에 가짜 말풍선을 부른다). 문단 수는 그대로 6블록 규격을 지킨다.
  const bubbleTotal = panels.reduce((sum, panel) => sum + comicPanelBubbles(panel).length, 0);
  const rules = bubbleTotal
    ? [`1.7::${series.bubbleRule}::,`]
    : ["1.5::cinematic staging, open calm space kept around every face, the expressions telling the story::,"];
  if (panels.length > 1) {
    rules.push("1.7::the same camera height and distance across all panels, only the bodies, hands and props move::,");
  }

  const lettering = card.lettering === "post"
    ? bubbleTotal
      ? "1.6::no text anywhere in the illustration, speech bubbles left completely empty, no watermark, no signature::,"
      : "1.6::no text anywhere in the illustration, no Korean characters, no watermark, no signature::,"
    : bubbleTotal
      ? `1.6::${COMIC_LETTERING_EN}::,`
      : `1.6::${comicSilentLettering(card)}::,`;

  // v97: 무대사 카드(Text 0줄)는 `Text:` 문단을 아예 두지 않는다. 빈 `Text: ` 줄이 남으면 안 된다.
  const textLines = comicTextBlock(card);
  return [
    head,
    cast,
    rules,
    panels.map(comicPanelPrompt),
    [lettering],
    ...(textLines.length ? [[`Text: ${textLines.join("\n")}`]] : [])
  ].filter(group => group.length).map(group => group.join("\n")).join("\n\n");
}

// 검수용 집계 — 화면 배지와 테스트가 같은 값을 본다.
function comicCardStats(card) {
  const lines = comicTextBlock(card);
  const dialogue = card.panels.flatMap(panel => comicPanelBubbles(panel)
    .flatMap(bubble => String(bubble.text ?? "").split("\n"))
    .filter(line => line.length > 0));
  const bubbles = card.panels.reduce((sum, panel) => sum + comicPanelBubbles(panel).length, 0);
  // 무대사 = 이미지에 굽는 글자가 하나도 없는 컷(대사·UI·캡션·효과음 0).
  const silent = card.panels.filter(panel => !panel.text && !panel.bubbles?.length && !panel.ui && !panel.caption && !panel.sfx).length;
  const series = comicSeriesById(card.series);
  const template = COMIC_TEMPLATES[card.template];
  const maxLines = Math.max(template?.maxLines ?? 0, series?.format === "single-cut" ? COMIC_LIMITS.singleCutMaxLines : 0);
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
    maxLines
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
