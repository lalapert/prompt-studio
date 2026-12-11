// 「만화 연재」 카탈로그 (v80, 2026-12-09 · v82 가변 하이브리드 필드 ·
// v88 시리즈 기본 화풍만 · v101 무글자 생성 + 코드 말풍선 합성).
//
// 하리 님 지시: 최상단 `배경화면 화보` 옆에 「만화 연재(만화 제작실)」 메뉴를 신설한다.
// 세린 부장(@karina) 전달로 성민 님 확정 기준을 반영했다.
//  - 가변 하이브리드 포맷: 표지 1칸 → 전개는 2·3·4칸 자유 배분 → 클라이맥스는 1장 1칸 풀블리드.
//  - 고유명사(작품·학교·인물·주문 이름)는 어느 카드에도 넣지 않는다. 테스트가 금지어 목록으로 검사한다.
//
// 카드의 `body`는 손으로 쓰지 않는다. `panels`·`caption`·`ui`·`sfx`에서 `buildComicPrompt()`가 파생한다.
// 그래야 카드마다 문장이 흩어지지 않고, 검수(글자수·말풍선·무대사 비율)가 한 곳에서 돈다.
//
// 성민 님 전용 프롬프트 제작실(PROMPT_WRITING_RULES.md §21)과는 완전히 별개다. 이 파일은 카탈로그
// 데이터만 담고, 제작실의 localStorage(`sera_studio_workspace_v1`)을 읽거나 쓰지 않는다.
//
// v82: 한 슬라이드는 1~4칸(`panelCount`)이고 표지·중요·클라이맥스 비트는 1칸(풀블리드) 고정이다.
// v88: 화풍은 시리즈마다 확정된 기본 화풍(`series.style`) 하나만 쓴다. v82의 테스트 화풍 10종은
// 성민 님이 마법학교 기본 화풍을 확정하면서 폐지했다(카탈로그에 화풍 선택기·치환 없음).
// v99(2026-12-11): 무대사 컷은 말풍선을 언급하지 않는다. v97까지 무대사 칸에 넣던
// `no speech bubble in this panel`은 이미지 모델이 부정어를 버리고 `speech bubble` 토큰에 반응해
// 표지·내레이션 컷에 가짜 말풍선과 깨진 글씨를 만들었다. 무대사 칸은 긍정 구도 문장만 쓴다.
//
// v101(2026-12-11, 세린 부장(@karina) 지시 — 하리 님 전달): **이미지에 글자를 한 자도 굽지 않는다.**
//  - v83~v100은 영어 대사를 말풍선에 구웠고, 그 위에 한글 자막을 `compose_ko_subtitle.py`로 얹었다.
//    모델이 만든 말풍선 위치·크기가 매 컷 달라 자막이 겹치거나 잘렸고, 표지 제목·화수까지 그림에
//    섞여 들어가 다시 그려야 했다. 그래서 역할을 완전히 나눈다.
//  - 이미지 생성(Krea 2)은 **사람·배경·표정·효과음만** 그린다. 말풍선·캡션 박스·UI 창 글자·
//    화수·표지 제목·타이포그래피는 프롬프트에서 전부 빠진다. 대신 말풍선이 앉을 상단 여백
//    (upper-left / upper-right breathing room)을 구도로 비워 둔다.
//  - 글자는 `scripts/compose_webtoon_bubbles.py`가 코드로 그린다. 한글 메인이 크고 굵게, 바로 아래
//    영어 번역이 조금 작게. 말풍선 3종(대사 `speech` / 생각 `thought` / 외침 `burst`), 이어지는
//    대사의 연결 말풍선(overlapping bubbles), 캡션 박스, 상단 화수·표지 헤더를 모두 지원한다.
//    모양은 v102(2026-12-11)에서 둥근 사각·구름형·둘레 균등 스파이크로 다시 잡았다 — 프롬프트 데이터는
//    v101과 같고 그리는 방법만 바뀌었다(규칙 §41).
//  - 카드의 영어 원문은 `text`, 한글 번역은 `ko`에 그대로 둔다. 이제 이 값들은 그림에 굽는 문장이
//    아니라 **합성 입력(overlay)** 이다. `comicOverlay(card)`가 그 JSON을 만들고,
//    `scripts/export-comic-overlay.mjs`가 카드별 JSON 파일로 떨어뜨린다.
//  - 새 대본·대사는 그 JSON만 갈아끼우면 바로 적용된다(카드 데이터는 그대로).
//
// 말풍선/글자 토큰은 프롬프트 본문에 0건이어야 한다. `node scripts/audit-comic-bubble.mjs`와
// `tests/comic-bubble.test.mjs`가 70장 전수로 확인한다(v99에서 배운 것: 부정어도 명사 토큰을 부른다).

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
// v101: 말풍선이 그림에 구워지지 않으므로 "말풍선 두 줄에 들어가는 34자" 제한은 폐기했다.
// 대본이 긴 대사·2~3줄 연결 대사를 허용하고, 코드가 글자 폭에 맞춰 말풍선을 키우거나 줄인다.
// 아래 값은 말풍선이 화면을 덮지 않을 만큼의 상한(합성기가 자동으로 접는다).
const COMIC_LIMITS = {
  dialogue: 180,
  dialogueEn: 400,
  caption: 60,
  captionEn: 120,
  ui: 40,
  uiEn: 80,
  sfx: 4,
  sfxEn: 12,
  bubblesPerPanel: 5,
  singleCutMaxLines: 9
};

// v101 무글자 생성 기준. 이미지에는 글자가 없고, 말풍선이 앉을 자리만 구도로 비워 둔다.
// `COMIC_ART_HEADROOM`은 상단 여백(좌·우 코너), `COMIC_ART_CLEAN`은 무대사 칸의 긍정 구도 문장,
// `COMIC_ART_FINISH`는 카드 본문 마지막 문단(그림 마감 + 워터마크 금지)이다.
// 세 문장 모두 말풍선·캡션·레터링·타이포·제목 토큰을 쓰지 않는다(모델이 그 단어에 반응한다).
const COMIC_ART_HEADROOM = "the top twenty-five to thirty percent of the frame left completely clear and empty, every face, hand and prop kept in the lower seventy percent of the frame, a simple quiet background in that upper band, the upper-left and upper-right corners kept uncluttered";
const COMIC_ART_CLEAN = "clean uncluttered composition, every face and hand clearly drawn, wide open empty space kept around the head and shoulders";
const COMIC_ART_FINISH = "pure illustration only, crisp clean linework, every face and hand clearly drawn, no Korean characters, no watermark, no signature";

// 말풍선 3종 — 코드 합성기가 그리는 모양 이름. 데이터의 `type`이 이 값을 덮어쓴다.
const COMIC_BUBBLE_TYPES = ["speech", "thought", "burst"];
// 말풍선 꼬리 방향. 코드가 이 방향으로 꼬리를 그린다(생각 말풍선은 구슬 꼬리).
const COMIC_TAILS = ["down", "down left", "down right", "up", "up left", "up right"];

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
    titleEn: "DROPPED INTO A MAGIC SCHOOL",
    short: "마법학교 덕후",
    logline: "예측은 다 맞는데, 왜 다들 나를 피하지?",
    genre: "판타지 개그 순애",
    tone: "과잉 설명 덕후 × 무표정 선배",
    palette: "muted grey-green school stone, one warm amber accent, low saturation",
    style: "1.6::clean anime cel shading, bold outlines, slightly desaturated school colours::",
    place: "an old stone magic school with moving staircases and floating candles",
    lettering: "post",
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
    titleEn: "A DATING SIM WINDOW AT SCHOOL",
    short: "연애 시뮬레이션",
    logline: "고백하면 뜨는 창 — 문제는 그 창이 상대에게도 보인다는 것",
    genre: "학원 개그 순애",
    tone: "당황하는 주인공 × 창에 전혀 놀라지 않는 상대",
    palette: "muted cream, dusty mint interface, soft navy blazer",
    style: "1.6::clean modern webtoon lineart, soft cel shading, gentle pastel tones::",
    place: "a sunlit high school classroom with a wide window and rows of desks",
    lettering: "post",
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
    titleEn: "I CANNOT ACT LIKE A VILLAINESS",
    short: "악녀 빙의",
    logline: "악녀답게 살겠다고 다짐했는데, 빵 하나 때문에 성인(聖人)으로 추앙받는다",
    genre: "중세 로판 개그",
    tone: "악역 연기 실패 × 주변의 성인(聖人) 추앙",
    palette: "deep wine red and black, cold marble grey, one candle-gold accent",
    style: "1.6::delicate rofan manhwa rendering, soft gradient cel shading, luminous eyes, thin elegant lineart::",
    place: "a marble ballroom and a narrow market alley in a medieval fantasy capital",
    lettering: "post",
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
    titleEn: "THE VILLAINESS OF THE MAGIC SCHOOL?",
    short: "마법학교 악역 영애",
    logline: "죽음 엔딩을 피하려 착하게 살았더니, 괴롭혀야 할 여주인공이 보이지 않는다",
    genre: "로판 빙의 · 마법학교 · 미스터리 서스펜스",
    tone: "진지한 로판 빙의 생존기 + 미스터리·서스펜스, 코미디·개그 없음",
    palette: "quiet low-saturation palette of cold silver and faded violet, deep wine-red trim as the one strong colour, a single warm candle-gold accent, muted suspense atmosphere",
    style: "1.6::delicate rofan manhwa rendering, soft gradient cel shading, luminous eyes, thin elegant lineart::",
    place: "a white royal magic academy floating on a lake, tall arched halls, marble staircases, leaded windows",
    lettering: "post",
    defaultTemplate: "P1",
    format: "single-cut",
    cutsPerEpisode: 9,
    cast: [
      {
        id: "celiana",
        role: "셀리아나 벨루아 (빙의한 몸)",
        dna: "a seventeen-year-old noble girl with long silver hair falling past her waist, a slender build, pale skin, crimson eyes with a faint silver ring around the iris, a black-and-ivory academy uniform with a high lace collar, a fitted dark bodice over an ivory blouse, a small silver bell-shaped hairpin on the left side of her head, a faint glowing magic mark on the back of her right hand"
      },
      {
        id: "mari",
        role: "마리 (전속 하녀)",
        dna: "a maid of twenty-five with brown hair pinned under a white cap, a plain dark dress with a white apron, a ring of keys at her waist, quick worried eyes"
      },
      {
        id: "vivian",
        role: "비비안 로즈필드 (추종자)",
        dna: "a noble girl of seventeen with chestnut hair in tight curls, a pale rose gown with pearl buttons at the wrist, a small jewelled fan, a thin permanent smile"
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
    anchors: ["silver hair", "crimson eyes", "silver bell-shaped hairpin", "faint glowing magic mark on the back of her right hand"],
    note: "1화 1컷(현실 세계)만 윤헤온(heoni)이고, 나머지 44컷은 전부 셀리아나의 몸이다. 셀리아나 DNA는 44컷에서 한 글자도 바꾸지 않으며, 수면 컷 3장(01-02·03-03·04-07)만 나이트가운 DNA로 바꿔 입는다(얼굴·머리·눈·머리핀·오른손등 마크 동일). 캡션은 1슬라이드 1컷 포맷에 맞춰 표지 외 내레이션 6컷·예고 5컷에도 허용한다. 표지마다 표지 색을 달리해 회차를 구분한다."
  },
  {
    id: "templates",
    title: "템플릿 4종",
    titleEn: "TEMPLATES P1-P4",
    short: "템플릿 P1~P4",
    logline: "내 스토리를 끼워 넣는 P1~P4 빈틀",
    genre: "범용 기본틀",
    tone: "설명·행동·반전·펀치라인 자리만 잡아 둔 빈틀",
    palette: "neutral warm grey, one accent colour of your choice",
    style: "1.6::clean anime cel shading, bold outlines, readable shapes::",
    place: "replace this with your own location",
    lettering: "post",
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
    lettering: "post",
    ratio: "4:5 (1080×1350)",
    header: {
      kind: "cover",
      labelKo: "1화",
      labelEn: "EPISODE 1",
      titleKo: "마법학교에 떨어진 덕후",
      titleEn: "DROPPED INTO A MAGIC SCHOOL",
      subtitleKo: "그리고 계단",
      subtitleEn: "And the Staircase",
    },
    scene: "the bottom of a wide stone staircase inside an old magic school at dusk",
    panels: [
      {
        no: 1,
        shot: "full shot",
        angle: "low angle",
        action: "the boy stands small at the bottom of the staircase, robe too big, one hand on his keyring",
        expression: "chin lifted, eyes shining, mouth slightly open",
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
    lettering: "post",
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
    lettering: "post",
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
    lettering: "post",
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
    lettering: "post",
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
    lettering: "post",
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
    lettering: "post",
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
    lettering: "post",
    ratio: "4:5 (1080×1350)",
    header: {
      kind: "cover",
      labelKo: "1화",
      labelEn: "EPISODE 1",
      titleKo: "연애 시뮬레이션 창이 뜨는 학교 연애",
      titleEn: "A DATING SIM WINDOW AT SCHOOL",
      subtitleKo: "호감도 +3",
      subtitleEn: "Affection +3",
    },
    scene: "an empty classroom in late afternoon, desks glowing in low sun",
    panels: [
      {
        no: 1,
        shot: "full shot",
        angle: "eye level",
        action: "the girl stands alone between the desks, looking up at something above her head",
        expression: "eyes round, lips pressed together",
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
    lettering: "post",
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
    lettering: "post",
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
    lettering: "post",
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
    lettering: "post",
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
    lettering: "post",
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
    lettering: "post",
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
        tail: "up right",
        type: "burst",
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
    lettering: "post",
    ratio: "4:5 (1080×1350)",
    header: {
      kind: "cover",
      labelKo: "1화",
      labelEn: "EPISODE 1",
      titleKo: "악녀 빙의했는데 악역 연기를 못함",
      titleEn: "I CANNOT ACT LIKE A VILLAINESS",
      subtitleKo: "이번 생엔 악녀",
      subtitleEn: "This Life, the Villainess",
    },
    scene: "the top of a marble staircase in a candlelit ballroom",
    panels: [
      {
        no: 1,
        shot: "full shot",
        angle: "low angle",
        action: "she stands at the top of the staircase, fan open, chin lifted",
        expression: "cool and distant, eyes half-lidded",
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
    lettering: "post",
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
    lettering: "post",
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
    lettering: "post",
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
    lettering: "post",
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
    lettering: "post",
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
    lettering: "post",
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
        tail: "up left",
        type: "burst",
        text: "She's an angel!",
        ko: "천사님이야!"
      }
    ],
    description: "펀치라인 1줄. 손을 내미는 남주와 무릎 꿇은 군중 사이에서 악녀 포기를 선언한다.",
    review: "2칸 · 대사 2 · 마지막 줄 1줄"
  },
  {
    id: "CM-MV-01-00",
    series: "magicvillainess",
    ep: 1,
    page: 0,
    title: "표지 — 눈을 뜨니 악역 영애",
    pageRole: "cover",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    header: {
      kind: "cover",
      labelKo: "1화",
      labelEn: "EPISODE 1",
      titleKo: "마법학교 악역 영애라구요?",
      titleEn: "THE VILLAINESS OF THE MAGIC SCHOOL?",
      subtitleKo: "눈을 뜨니 악역 영애",
      subtitleEn: "I Wake Up as the Villainess"
    },
    cast: ["celiana"],
    people: 1,
    scene: "a tall gilt-framed mirror in a dark noble bedroom before dawn, silver moonlight lying across the floor boards, the canopy bed blurred behind her",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "eye level",
        action: "she stands before the mirror with one hand lifted to her own cheek, her reflection filling the glass, the room dark behind her",
        expression: "shocked, eyes wide, lips parted, no smile at all"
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
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["heoni"],
    people: 1,
    scene: "a dark modern bedroom at 2:13 a.m., the bed and an open paperback filling the lower half of the frame",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "high angle",
        action: "she lies on her stomach on the blanket, the open novel propped on the pillow, the last page turned, only her hands and the edge of the book in frame",
        expression: "not shown, only her hands and the printed page",
        bubbles: [
          {
            position: "upper right",
            type: "thought",
            text: "Arcana Royal Magic Academy. Six affinities — fire, water, wind, earth, light, darkness. There, the villainess Celiana Bellua bullies the commoner heroine Riana, gets reported by four male leads, and is executed. …Wait. This is the novel I was just reading.",
            ko: "아르카나 왕립 마법학교. 불·물·바람·흙·빛·어둠, 여섯 속성의 마법사들이 모이는 곳. 거기서 악역 영애 셀리아나 벨루아는 평민 여주 리아나를 괴롭히다가, 남주 네 명한테 고발당해서 처형당해. ……아니, 잠깐. 이거, 내가 방금까지 읽던 소설이잖아?"
          },
          {
            position: "upper left",
            type: "thought",
            text: "Ha. I thought getting possessed by a villainess only happened in novels. The entrance ceremony is tomorrow, and in this body my ending is execution or life in prison. …Fine. If I don't want to die, I have to live kindly.",
            ko: "하, 진짜. 악역으로 빙의하는 건 소설에서나 있는 일인 줄 알았지. 내일이면 입학식인데, 이 몸으로 가면 내 결말은 처형 아니면 종신 감옥이야. ……좋아. 죽기 싫으면, 착하게 사는 수밖에."
          }
        ]
      }
    ],
    description: "밤 2시 13분. 침대에 엎드려 소설을 읽는 윤헤온. 책 마지막 페이지에 \"셀리아나 벨루아는 처형당했다.\" 구도: 침대와 책이 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 2 · thought"
  },
{
    id: "CM-MV-01-02",
    series: "magicvillainess",
    ep: 1,
    page: 2,
    title: "01화 · 2컷 — 낯선 천장, 샹들리에",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "mari"],
    people: 2,
    scene: "a noble bedroom with a chandelier at dawn, a tall gilt mirror at the foot of the canopy bed",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "she bolts upright in the bed, one hand at her throat, staring at her own reflection in the mirror while the maid rushes in at the bed's edge",
        expression: "shocked, eyes wide, lips parted, the maid's hands half raised",
        bubbles: [
          {
            position: "upper right",
            type: "burst",
            text: "Aaaah! Whose face is this?! Silver hair, red eyes… No way — Celiana Bellua?!",
            ko: "꺄아아악! 이 얼굴, 누구야! 은발에 붉은 눈…… 설마, 셀리아나 벨루아?!"
          },
          {
            position: "upper left",
            type: "speech",
            text: "My lady! Are you all right? Everything's ready for the entrance ceremony — why are you so startled…?",
            ko: "영애님! 괜찮으세요? 입학식 준비는 다 됐는데, 왜 그렇게 놀라세요……?",
            tail: "down"
          },
          {
            position: "upper right",
            type: "thought",
            text: "Mari. Celiana's personal maid. In the original, she helped Celiana's dirty work. But those eyes… she looks genuinely worried. …First rule: don't get caught. Act like nothing happened. Confidently.",
            ko: "마리. 셀리아나의 전속 하녀. 원작에서는 셀리아나의 악행을 도왔던 사람. 근데 지금 이 눈빛, 진짜 걱정하는 눈빛인데? ……일단, 들키면 안 돼. 아무것도 모르는 척, 당당하게."
          }
        ]
      }
    ],
    description: "낯선 천장, 샹들리에. 눈을 뜬 윤헤온이 거울 속 은발의 얼굴을 본다. 옆에서 하녀 마리가 놀란 표정. 구도: 거울 속 얼굴이 중앙 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 3 · burst·speech·thought"
  },
{
    id: "CM-MV-01-03",
    series: "magicvillainess",
    ep: 1,
    page: 3,
    title: "01화 · 3컷 — 입학식 당일 아침, 학교 정문 앞",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "student"],
    people: 3,
    scene: "the white stone gate of a magic academy on the first morning of term, a wide staircase behind it",
    panels: [
      {
        no: 1,
        shot: "wide shot",
        angle: "eye level",
        action: "she walks through the gate with her chin level, two students whispering behind their hands at the edge of the frame",
        expression: "calm and composed, the students half turned and murmuring",
        bubbles: [
          {
            position: "upper right",
            type: "speech",
            text: "That's Lady Bellua. They say she tore a commoner scholarship student's dress at last year's ball…",
            ko: "저기, 벨루아 영애야. 작년 연회 때 평민 장학생 드레스를 찢었다던데……",
            tail: "down"
          },
          {
            position: "upper left",
            type: "speech",
            text: "She even broke off her engagement to Lord Lucas of the northern duchy. Got caught bullying the heroine.",
            ko: "북부 공작가 장남 루카스 님이랑 약혼까지 파혼했다며. 여주를 괴롭히다가 걸렸대.",
            tail: "down"
          },
          {
            position: "upper right",
            type: "thought",
            text: "Right. That's the real Celiana Bellua. Blinded by jealousy, she bullied the heroine, and in the end her scheme was exposed at the year-end ball — Crown Prince Kaien reported her, and she was executed. …And now that body is mine? That's not even funny. No — it's not funny at all. I'll really die!",
            ko: "그래, 맞아. 셀리아나 벨루아는 원래 그런 악역이야. 질투심에 눈이 멀어서 여주를 괴롭히고, 결국 연말 무도회에서 모함이 들통나서 황태자 카이엔한테 고발당하고 처형당하는 여자. ……근데 지금 그 몸이 나라고? 웃기지도 않네. 아니, 웃기지 않아. 진짜 죽는다고!"
          }
        ]
      }
    ],
    description: "입학식 당일 아침, 학교 정문 앞. 학생들의 수군거림. 윤헤온이 당당하게 걷는다. 구도: 정문과 학생들이 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 3 · speech·thought"
  },
{
    id: "CM-MV-01-04",
    series: "magicvillainess",
    ep: 1,
    page: 4,
    title: "01화 · 4컷 — 입학식 마나 측정식",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "elizabeth"],
    people: 2,
    scene: "a marble hall with a raised dais and a large crystal orb on a stand",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "the professor gestures at the orb on the dais while she stands at its edge with one hand lifted",
        expression: "the professor matter of fact, the students watching the orb",
        bubbles: [
          {
            position: "upper right",
            type: "speech",
            text: "The magic mark on the back of your hand mirrors your mana. Touch the crystal, and your affinity will show.",
            ko: "손등의 마법 마크가 마나를 비춥니다. 수정구에 손을 대면, 여러분의 속성이 드러날 겁니다.",
            tail: "down",
            connect: true
          },
          {
            position: "upper right",
            type: "speech",
            text: "Fire, water, wind, earth, light, darkness — one of six. If your emotions run wild, your mana will go berserk, so calm your heart.",
            ko: "불·물·바람·흙·빛·어둠, 여섯 속성 중 하나. 감정이 격해지면 마나가 폭주하니, 마음을 가라앉히고.",
            tail: "down",
            connect: true
          },
          {
            position: "upper left",
            type: "thought",
            text: "The mana measurement. The first event of the original's first chapter. Celiana is darkness affinity — top of her class. But the problem is her mana is so strong that one flicker of emotion almost shatters the crystal. …Calm down, Heon. You're the reader who finished the novel. You know how this scene goes.",
            ko: "마나 측정식. 원작 1화의 첫 사건이야. 셀리아나는 어둠 속성, 그것도 수석급. 근데 문제는 마나가 너무 강해서, 감정만 흔들려도 수정구가 깨질 뻔했다는 거. ……침착해, 윤헤온. 넌 소설을 끝까지 읽은 독자야. 이 장면, 어떻게 넘어가는지 알아."
          }
        ]
      }
    ],
    description: "입학식 마나 측정식. 단상 위 수정구. 교수가 측정 방식을 설명한다. 윤헤온이 손을 댄다. 구도: 수정구와 단상이 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 3 · speech·thought"
  },
{
    id: "CM-MV-01-05",
    series: "magicvillainess",
    ep: 1,
    page: 5,
    title: "01화 · 5컷 — 수정구가 격하게 흔들리고 금이 간다",
    pageRole: "twist",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "the same marble hall, the crystal orb shaking violently on its stand with a hairline crack glowing",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "eye level",
        action: "she has her eyes shut and her fingertips just above the orb, strands of pale violet light running from her fingers into the crystal as it settles",
        expression: "brows drawn, jaw tight, absolute concentration",
        bubbles: [
          {
            position: "upper right",
            type: "burst",
            text: "Ah, wait! Don't break, don't break, don't break—",
            ko: "앗, 잠깐만! 깨지면 안 돼, 깨지면 안 돼, 깨지면 안 돼——"
          },
          {
            position: "upper left",
            type: "thought",
            text: "Yes, this is it. Don't suppress the mana — let it flow out gently through my fingertips. If you force a rampage down, it only explodes worse. Like opening a waterway, slowly. …Hold on, crystal. Please hold.",
            ko: "그래, 이거야. 마나를 억누르는 게 아니라, 손끝으로 살살 흘려보내는 거. 폭주는 힘으로 누르면 더 터져. 물길을 트듯이, 천천히. ……됐다. 수정구, 제발 버텨줘."
          },
          {
            position: "upper right",
            type: "speech",
            text: "Celiana Bellua — darkness affinity! And… a top-class amount of mana!",
            ko: "셀리아나 벨루아 — 어둠 속성! 그것도…… 수석급 마나량입니다!",
            tail: "down"
          }
        ]
      }
    ],
    description: "수정구가 격하게 흔들리고 금이 간다. 윤헤온이 눈을 감고 손끝에서 은보라색 빛을 흘려보낸다. 수정구가 안정된다. 구도: 흔들리는 수정구가 중앙 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 3 · burst·speech·thought"
  },
{
    id: "CM-MV-01-06",
    series: "magicvillainess",
    ep: 1,
    page: 6,
    title: "01화 · 6컷 — 카이엔이 윤헤온을 뚫어지게 본다",
    pageRole: "climax",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "kaien"],
    people: 2,
    scene: "a corridor beside the entrance hall, tall windows on one side",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "the crown prince stands face to face with her, his eyes hard; she meets his stare with a small composed smile",
        expression: "his face cold and unreadable, hers calm with one eyebrow barely raised",
        bubbles: [
          {
            position: "upper right",
            type: "speech",
            text: "…Who are you? The Celiana Bellua I know was never that calm.",
            ko: "……너, 누구냐. 셀리아나 벨루아는 원래 저렇게 침착하지 않았어.",
            tail: "down"
          },
          {
            position: "upper left",
            type: "speech",
            text: "Oh my, what an honor — His Highness the Crown Prince, interested in me. A person can change in a single day, even on entrance ceremony day. Aren't you a little different now from this morning, Your Highness?",
            ko: "어머, 황태자 전하께서 제게 관심을 가져주시다니 영광이네요. 사람은 입학식 하루 만에도 달라질 수 있는 법이죠. 전하도, 오늘 아침이랑 지금이랑 조금 다르지 않으세요?",
            tail: "down"
          },
          {
            position: "upper right",
            type: "thought",
            text: "Kaien Arden. In the original, the Crown Prince who ordered Celiana's execution. And now he's standing here, suspecting me. If he finds out, it's over. Smile, Heon. Smile confidently. A villainess is always confident, right?",
            ko: "카이엔 아르덴. 원작에서 셀리아나의 처형을 명령한 황태자. 지금 내 앞에서 의심하고 있어. 들키면 끝이야. 웃어, 윤헤온. 당당하게 웃어. 악역 영애는 원래 당당하잖아."
          }
        ]
      }
    ],
    description: "카이엔이 윤헤온을 뚫어지게 본다. 윤헤온이 능청스럽게 웃으며 받아친다. 구도: 두 사람이 마주 보는 구도, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 3 · speech·thought"
  },
{
    id: "CM-MV-01-07",
    series: "magicvillainess",
    ep: 1,
    page: 7,
    title: "01화 · 7컷 — 해 질 녘 기숙사 앞",
    pageRole: "punchline",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "the dormitory courtyard at dusk, the noble dormitory behind her and the lake beyond",
    panels: [
      {
        no: 1,
        shot: "full shot",
        angle: "eye level",
        action: "she walks away from the camera alone, one hand at her cuff, the dormitory windows lighting up beyond her",
        expression: "not shown, only her back and the set of her shoulders",
        bubbles: [
          {
            position: "upper right",
            type: "thought",
            text: "All right, let's sum it up. My ending has two versions. Execution, or life in prison. There's only one way out. Live the exact opposite of the original. Kindly — and cleverly. Not the Celiana who bullied the heroine, but the Celiana who helps people. …To survive, I have to be kind. That's all.",
            ko: "좋아, 정리하자. 내 결말은 두 가지야. 처형, 아니면 종신 감옥. 그걸 피하는 방법은 하나. 원작이랑 정반대로 사는 거. 착하게, 그리고 똑똑하게. 여주를 괴롭히던 셀리아나 말고, 사람들을 돕는 셀리아나로. ……죽지 않으려면, 착하게 살아야 해. 그거면 돼."
          },
          {
            position: "upper left",
            type: "speech",
            text: "All right, Celiana Bellua. From now on, I'll live your life for you. Let's get along.",
            ko: "자, 셀리아나 벨루아. 이제부터 네 인생, 내가 대신 살아줄게. 잘 부탁해.",
            tail: "down"
          }
        ]
      }
    ],
    description: "해 질 녘 기숙사 앞. 혼자 걷는 윤헤온의 뒷모습. 아스트라관(귀족 기숙사)이 보인다. 구도: 뒷모습과 기숙사가 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 2 · speech·thought"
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
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    header: {
      kind: "preview",
      labelKo: "다음 화",
      labelEn: "NEXT EPISODE",
      titleKo: "제2화 — 착한 악역 영애",
      titleEn: "EP 2 — THE KIND VILLAINESS"
    },
    cast: ["celiana"],
    people: 1,
    scene: "a stone training yard at dawn, wooden swords racked along the wall, frost on the ground",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "she stands at the edge of the yard, half turned toward the reader, one hand coming up as if to stop something, a cracked blade lying in the grass in the foreground",
        expression: "sharp, mouth set, eyes on something just out of frame"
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
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    header: {
      kind: "cover",
      labelKo: "2화",
      labelEn: "EPISODE 2",
      titleKo: "마법학교 악역 영애라구요?",
      titleEn: "THE VILLAINESS OF THE MAGIC SCHOOL?",
      subtitleKo: "착한 악역 영애",
      subtitleEn: "The Kind Villainess"
    },
    cast: ["celiana", "lucas"],
    people: 2,
    scene: "a stone training yard in clear morning light, wooden swords racked along the wall, sand scuffed by boots",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "she has thrown one hand up and caught his raised forearm mid-swing, her other arm braced across her body, the blade still above her head",
        expression: "urgent, eyes fixed on the blade, lips pressed tight"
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
    title: "02화 · 1컷 — 검술 수업",
    pageRole: "intro",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "lucas"],
    people: 2,
    scene: "a swordsmanship training yard with a rack of practice swords along one wall",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "she runs in and catches the swordsman's forearm mid-swing, the cracked blade halted above them, dust rising from the sand",
        expression: "urgent, eyes wide and fixed on the blade",
        bubbles: [
          {
            position: "upper right",
            type: "burst",
            text: "Wait! That sword is going to break! If you swing it now, the shards will fly!",
            ko: "잠깐! 그 검, 부러질 거예요! 지금 휘두르면 파편이 튀어요!"
          },
          {
            position: "upper left",
            type: "thought",
            text: "The first event of the original's second chapter. Lucas's sword is cracked from too much mana poured into it. If he swings it as is, the sword shatters and his hand gets hurt. And the students will blame Celiana again. …No. Not this time. I'll stop it.",
            ko: "원작 2화의 첫 사건. 루카스의 검은 마나가 과하게 주입돼서 금이 가 있어. 그대로 휘두르면 검이 부서지고, 루카스 손이 다쳐. 그리고 그걸 본 학생들이 또 셀리아나 탓을 하지. ……아니, 이번엔 달라. 내가 막을 거야."
          },
          {
            position: "upper right",
            type: "speech",
            text: "…What? My sword is cracked? How did you know that?",
            ko: "……뭐? 내 검에 금이 갔다고? 어떻게 알았지, 넌.",
            tail: "down"
          }
        ]
      }
    ],
    description: "검술 수업. 루카스가 휘두르는 검에 금이 가 있다. 윤헤온이 달려가 그의 팔을 잡는다. 구도: 검과 두 사람이 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 3 · burst·speech·thought"
  },
{
    id: "CM-MV-02-02",
    series: "magicvillainess",
    ep: 2,
    page: 2,
    title: "02화 · 2컷 — 루카스가 검을 내려놓자, 검이 그대로 부러진다",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "lucas"],
    people: 2,
    scene: "the same training yard, the broken blade lying in the sand between them",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "the blade has snapped clean in two at his feet; he stares at her with the hilt still in his hand",
        expression: "his surprise held in check, hers steady and slightly tired",
        bubbles: [
          {
            position: "upper right",
            type: "speech",
            text: "When too much mana is poured into a sword, the crack glows white. Lord— no, Lucas. Swordsmanship needs skill, but it also needs a heart that cherishes the sword.",
            ko: "검에 마나가 과하게 들어가면, 금이 간 자리가 하얗게 빛나요. 전하—— 아니, 루카스 님. 검술은 실력도 중요하지만, 검을 아끼는 마음도 중요하죠.",
            tail: "down"
          },
          {
            position: "upper left",
            type: "thought",
            text: "Lucas Eisenhardt. Eldest son of the northern duchy, Celiana's former fiancé in the original. They broke off the engagement after Celiana bullied the heroine. So this man should hate me. But… why is he looking at me like that? Don't tell me — already?",
            ko: "루카스 아이젠하르트. 북부 공작가 장남, 원작에서 셀리아나의 전 약혼자. 셀리아나가 여주를 괴롭힌 뒤 파혼했지. 그래서 지금 이 남자는 나를 싫어해야 정상이야. 근데…… 왜 이렇게 쳐다보는 거야? 설마, 벌써?"
          },
          {
            position: "upper right",
            type: "speech",
            text: "…Thank you. Thanks to you, my hand is fine. …Celiana.",
            ko: "……고맙다. 네 덕에 손을 다치지 않았어. ……셀리아나.",
            tail: "down"
          }
        ]
      }
    ],
    description: "루카스가 검을 내려놓자, 검이 그대로 부러진다. 놀란 루카스가 윤헤온을 본다. 구도: 부러진 검이 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 3 · speech·thought"
  },
{
    id: "CM-MV-02-03",
    series: "magicvillainess",
    ep: 2,
    page: 3,
    title: "02화 · 3컷 — 오후 연구실",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "sion"],
    people: 2,
    scene: "a cluttered magic tower laboratory with glassware along the benches",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "she grabs the researcher's wrist and lifts an overheated flask out of his hands, heat shimmering above the glass",
        expression: "her face set, his mouth open in mid-sentence",
        bubbles: [
          {
            position: "upper right",
            type: "burst",
            text: "Sion, that's going to explode! Put it down right now!",
            ko: "시온 씨, 그거 폭발해요! 당장 내려놔요!"
          },
          {
            position: "upper left",
            type: "thought",
            text: "The second event of the original's second chapter. Sion's flask, overloaded with mana, overheats and explodes. Half the lab is destroyed, Sion is hospitalized for a month. And that accident is what makes him lead the charge against Celiana. …Not this time. That won't happen. Not on my watch.",
            ko: "원작 2화의 두 번째 사건. 시온이 마나를 너무 많이 넣은 플라스크가 과열돼서 터져. 연구실이 반쯤 날아가고, 시온은 한 달 동안 입원해. 그리고 그 사고를 계기로, 시온은 셀리아나를 고발하는 데 앞장서지. ……이번엔 없어. 그런 일, 없을 거야."
          },
          {
            position: "upper right",
            type: "speech",
            text: "Huh? Huh? It's going to explode? Wait, how did you—",
            ko: "어? 어어? 폭발한다고? 잠깐, 너 어떻게——",
            tail: "down"
          }
        ]
      }
    ],
    description: "오후 연구실. 과열된 플라스크를 든 시온. 윤헤온이 그의 손을 잡고 플라스크를 치운다. 구도: 연구실 책상과 플라스크가 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 3 · burst·speech·thought"
  },
{
    id: "CM-MV-02-04",
    series: "magicvillainess",
    ep: 2,
    page: 4,
    title: "02화 · 4컷 — 빈 통 안에서 플라스크가 터진다",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "sion"],
    people: 2,
    scene: "the laboratory, a metal bin in the foreground, thin smoke rising from it",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "the flask has burst inside the bin, smoke curling up, and the researcher turns from it to stare at her",
        expression: "his eyes wide with curiosity more than fear, her expression carefully blank",
        bubbles: [
          {
            position: "upper right",
            type: "speech",
            text: "Coincidence doesn't happen twice. The sword, and now the flask. How did you know? Don't tell me… are you using foresight magic? Or were you watching me?",
            ko: "우연이 두 번은 없어. 검도, 플라스크도. 너, 대체 어떻게 안 거야? 설마…… 예지 마법이라도 쓰는 거야? 아니면, 나를 지켜보고 있었던 거야?",
            tail: "down"
          },
          {
            position: "upper left",
            type: "speech",
            text: "Watching you? That's too much. I'm just… a lucky person. And Sion, you'd better use mana sparingly in the lab. One explosion is quite enough, don't you think?",
            ko: "지켜보다니요, 너무하시네요. 전 그저…… 운이 좋은 편이에요. 그리고 시온 씨, 연구실에서는 마나를 아껴 쓰는 게 좋을 거예요. 폭발은 한 번으로 족하잖아요?",
            tail: "down"
          },
          {
            position: "upper right",
            type: "thought",
            text: "Sion Berheim. Top researcher of the Magic Tower, and curiosity is his disease. Once he latches on, he digs until the end. I can't get caught. 'I'm just lucky' — I'll hold the line with that. For now.",
            ko: "시온 베르하임. 마법탑 수석 연구생, 호기심이 병이야. 한 번 꽂히면 끝까지 캐물어. 들키면 안 돼. '운이 좋아서' — 이걸로 버텨. 당분간은."
          }
        ]
      }
    ],
    description: "빈 통 안에서 플라스크가 터진다. 놀란 시온이 윤헤온을 본다. 구도: 터지는 플라스크와 두 사람이 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 3 · speech·thought"
  },
{
    id: "CM-MV-02-05",
    series: "magicvillainess",
    ep: 2,
    page: 5,
    title: "02화 · 5컷 — 저녁 식당",
    pageRole: "twist",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "vivian", "theo", "kaien"],
    people: 4,
    scene: "the student dining hall in the evening, long tables under warm lamps",
    panels: [
      {
        no: 1,
        shot: "wide shot",
        angle: "eye level",
        action: "a noble girl leans in with a sharp smile while she answers with a level look; a younger knight's son has just set his tray down beside her, the crown prince watching from the far end",
        expression: "the girl's sneer, her own faint smile, the boy bright and pleased",
        bubbles: [
          {
            position: "upper right",
            type: "speech",
            text: "Oh my, Lady Celiana. Why are you pretending to be so kind these days? Trying to look good to the commoners?",
            ko: "어머, 셀리아나 님. 요즘 왜 이렇게 착한 척을 하세요? 평민들한테 잘 보이려고요?",
            tail: "down"
          },
          {
            position: "upper left",
            type: "speech",
            text: "Pretending? Vivian, I've always been a kind person. I was just hiding it before.",
            ko: "착한 척이요? 비비안 님, 전 원래 착한 사람이에요. 다만, 예전에는 그걸 숨겼을 뿐이죠.",
            tail: "down",
            connect: true
          },
          {
            position: "upper left",
            type: "speech",
            text: "And commoner or noble — what's wrong with being liked? You should smile sometimes too, Vivian. Frowning gives you wrinkles.",
            ko: "그리고 평민이든 귀족이든, 사람한테 잘 보이는 게 뭐가 나빠요? 비비안 님도, 가끔은 웃어보세요. 인상 쓰면 주름져요.",
            tail: "down",
            connect: true
          },
          {
            position: "upper right",
            type: "speech",
            text: "Wow, Lady Celiana. I heard about the swordsmanship class. They said you were amazing! Can I sit next to you?",
            ko: "와, 셀리아나 님. 아까 검술 수업 얘기 들었어요. 멋있었대요! 옆에 앉아도 돼요?",
            tail: "down"
          },
          {
            position: "upper left",
            type: "thought",
            text: "Theo Winter. Second son of the knight commander's family, bright and sharp for a first-year. In the original, he was the first to befriend the heroine. …And Vivian is Celiana's follower. My change must bother her most. I need to be careful.",
            ko: "테오 윈터. 기사단장 가문의 차남, 밝고 눈치 빠른 1학년. 원작에서는 여주를 가장 먼저 친구로 받아들인 애. ……비비안은 셀리아나의 추종자. 내가 달라진 게 제일 거슬리는 사람이겠지. 조심해야 해."
          }
        ]
      }
    ],
    description: "저녁 식당. 비비안이 윤헤온을 빈정거린다. 윤헤온이 사이다처럼 받아치고, 테오가 옆에 앉는다. 멀리서 카이엔이 이 풍경을 본다. 구도: 식당 테이블이 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 5 · speech·thought"
  },
{
    id: "CM-MV-02-06",
    series: "magicvillainess",
    ep: 2,
    page: 6,
    title: "02화 · 6컷 — 밤 기숙사",
    pageRole: "climax",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "a dormitory room at night, one candle and a long enrollment list unrolled on the desk",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "high angle",
        action: "she leans over the list with one finger stopped on a name, the candle flame leaning in the dark",
        expression: "focused, brows drawn, lips pressed",
        bubbles: [
          {
            position: "upper right",
            type: "thought",
            text: "Riana Wales. Commoner scholarship student, light affinity. The heroine of the original. She's definitely on the enrollment list. But… why can't I see her? Not at the entrance ceremony, not in class, not in the dining hall. In the original, she was surrounded by the male leads from day one. Did I change something, so the heroine didn't come? Or… is there another reason?",
            ko: "리아나 웨일즈. 평민 장학생, 빛 속성. 원작의 여주인공. 입학 명단에는 분명히 있어. 그런데…… 왜 안 보이지? 입학식에도, 수업에도, 식당에도 없었어. 원작에서는 입학 첫날부터 남주들한테 둘러싸여 있었는데. 내가 뭘 바꿔서, 여주가 안 온 건가? 아니면…… 다른 이유가 있는 건가?"
          },
          {
            position: "upper left",
            type: "speech",
            text: "The heroine of the original, Riana… why can't I see her? Don't tell me I ruined the original.",
            ko: "원작 여주인공 리아나…… 왜 안 보이지? 설마, 내가 원작을 망친 건가.",
            tail: "down"
          }
        ]
      }
    ],
    description: "밤 기숙사. 윤헤온이 입학 명단을 본다. 명단 속 \"리아나 웨일즈\"라는 이름. 구도: 명단과 촛불이 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 2 · speech·thought"
  },
{
    id: "CM-MV-02-07",
    series: "magicvillainess",
    ep: 2,
    page: 7,
    title: "02화 · 7컷 — 복도",
    pageRole: "punchline",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "sion"],
    people: 2,
    scene: "a stone corridor at night, a doorway open behind him",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "the researcher steps out of a doorway and falls into step beside her, notes clutched to his chest",
        expression: "too casual, eyes bright with curiosity, a small unreadable smile",
        bubbles: [
          {
            position: "upper right",
            type: "speech",
            text: "Celiana, wait. Have you heard of forbidden magic? Magic that touches the soul, they say. Strictly banned even by the Magic Tower. …Are you interested in that sort of thing?",
            ko: "셀리아나, 잠깐. 금단의 마법 얘기, 들어봤어? 영혼을 건드리는 마법이 있대. 마법탑에서도 엄격히 금지된 거. ……너, 그런 거에 관심 있어?",
            tail: "down"
          },
          {
            position: "upper left",
            type: "speech",
            text: "Forbidden magic? I'm not interested in anything that dangerous. And you, Sion — it's barely been a day since you blew up the lab, and already you're on forbidden magic?",
            ko: "금단의 마법요? 전 그런 위험한 건 관심 없어요. 시온 씨야말로, 연구실에서 폭발시킨 지 얼마나 됐다고 벌써 금단의 마법이에요?",
            tail: "down"
          },
          {
            position: "upper right",
            type: "thought",
            text: "Forbidden magic. Magic that touches the soul. …Why bring that up now, of all times? Don't tell me Sion knows something. No, it's just curiosity for now. …Right?",
            ko: "금단의 마법. 영혼을 건드리는 마법. ……왜 하필 지금, 그 얘기를 꺼내는 거야? 설마, 시온이 뭔가를 알고 있는 건가? 아니, 아직은 그냥 호기심이겠지. ……그렇겠지?"
          }
        ]
      }
    ],
    description: "복도. 시온이 윤헤온을 불러세운다. 구도: 복도와 두 사람이 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 3 · speech·thought"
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
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    header: {
      kind: "preview",
      labelKo: "다음 화",
      labelEn: "NEXT EPISODE",
      titleKo: "제3화 — 보이지 않는 여주인공",
      titleEn: "EP 3 — THE HEROINE WHO NEVER SHOWS UP"
    },
    cast: ["celiana"],
    people: 1,
    scene: "a narrow corridor in the plain students' dormitory, bare walls, a closed door at the far end with a small brass nameplate",
    panels: [
      {
        no: 1,
        shot: "full shot",
        angle: "eye level",
        action: "she stands before the closed door with one hand lifted to knock, the corridor empty behind her",
        expression: "not shown, only her raised hand and stiff shoulders"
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
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    header: {
      kind: "cover",
      labelKo: "3화",
      labelEn: "EPISODE 3",
      titleKo: "마법학교 악역 영애라구요?",
      titleEn: "THE VILLAINESS OF THE MAGIC SCHOOL?",
      subtitleKo: "보이지 않는 여주인공",
      subtitleEn: "The Heroine Who Never Shows Up"
    },
    cast: ["celiana"],
    people: 1,
    scene: "a narrow corridor in the plain students' dormitory, bare stone walls, a dark wooden door with a small brass nameplate at shoulder height",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "she stands still in front of the locked door, one hand at her side, the nameplate catching the last light",
        expression: "jaw set, eyes on the nameplate, the mouth a flat line"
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
    title: "03화 · 1컷 — 루미에르관(평민 기숙사) 앞",
    pageRole: "intro",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "the corridor of the commoners' dormitory, a closed door with a name plate at eye level",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "she stands at the door with her knuckles raised against the wood, the name plate beside her hand",
        expression: "careful, uncertain, the mouth set",
        bubbles: [
          {
            position: "upper right",
            type: "speech",
            text: "Riana Wales… this is Riana Wales's room, right? Are you there?",
            ko: "리아나 웨일즈…… 여기, 리아나 웨일즈 방 맞죠? 계세요?",
            tail: "down"
          },
          {
            position: "upper left",
            type: "thought",
            text: "Lumiere Hall. The dorm for commoner scholarship students. In the original, Riana lived here. Light affinity, huge mana, bright and diligent. The heroine all four male leads fell for. …But why no answer? Is no one inside?",
            ko: "루미에르관. 평민 장학생들이 사는 기숙사. 원작에서는 리아나가 여기서 살았어. 빛 속성, 마나가 크고, 밝고 성실한 애. 남주 네 명이 다 마음을 줬던 여주인공. ……근데 왜 대답이 없지? 방 안에 아무도 없는 건가?"
          }
        ],
        sfx: {
          position: "lower right",
          text: "knock",
          ko: "똑똑"
        }
      }
    ],
    description: "루미에르관(평민 기숙사) 앞. 리아나의 방 문이 잠겨 있다. 명패에 \"리아나 웨일즈\". 윤헤온이 문을 두드린다. 구도: 문과 명패가 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 2 · speech·thought"
  },
{
    id: "CM-MV-03-02",
    series: "magicvillainess",
    ep: 3,
    page: 2,
    title: "03화 · 2컷 — 지나가던 평민 학생이 말한다",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "student"],
    people: 2,
    scene: "the same corridor, a scholarship student with a laundry basket on one hip",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "the student answers her from the side, the basket balanced against her apron, and she listens with her hand still on the door",
        expression: "the student matter of fact, her own face going still",
        bubbles: [
          {
            position: "upper right",
            type: "speech",
            text: "That room's been empty since the entrance ceremony. The luggage is there, but no one's ever seen the person. They say she enrolled, but she's never come to class. Strange, isn't it?",
            ko: "그 방, 입학식 이후로 비어 있어요. 짐은 있는데, 사람은 안 보여요. 입학은 했다는데, 수업에 나온 적이 없대요. 이상하죠?",
            tail: "down"
          },
          {
            position: "upper left",
            type: "thought",
            text: "She enrolled, but she's never come to class. The luggage is there, but no one's there. …That never happened in the original. Riana was at school from day one. What went wrong? Did I change the original, so the heroine didn't come? Or… did something happen to the heroine?",
            ko: "입학은 했는데, 수업에 나온 적이 없다. 짐은 있는데, 사람은 없다. ……원작에서는 이런 일 없었어. 리아나는 입학 첫날부터 학교에 있었어. 뭐가 잘못된 거야? 내가 원작을 바꿔서, 여주가 안 온 건가? 아니면…… 여주한테 무슨 일이 생긴 건가?"
          }
        ]
      }
    ],
    description: "지나가던 평민 학생이 말한다. 윤헤온이 굳은 표정으로 듣는다. 구도: 복도와 두 사람이 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 2 · speech·thought"
  },
{
    id: "CM-MV-03-03",
    series: "magicvillainess",
    ep: 3,
    page: 3,
    title: "03화 · 3컷 — 밤 기숙사 방",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "a strange dim room with a curtained bed, seen as if through sleep",
    panels: [
      {
        no: 1,
        shot: "wide shot",
        angle: "eye level",
        action: "a dream image of the room, softened at the edges, a figure just out of frame at the curtain",
        expression: "not shown, only the empty room and the curtain moving",
        bubbles: [
          {
            position: "upper right",
            type: "speech",
            text: "…That body is mine.",
            ko: "……그 몸은, 내 거야.",
            tail: "down"
          },
          {
            position: "upper left",
            type: "thought",
            text: "This voice… whose is it? A strange room, a strange voice. But why does it feel so familiar? …It's a dream. Just a dream. Two weeks since I woke up as a villainess, and now even my dreams are strange.",
            ko: "이 목소리…… 누구야? 낯선 방, 낯선 목소리. 근데 왜 이렇게 익숙하지? ……꿈이야. 그냥 꿈이야. 악역 영애로 빙의한 지 2주 만에, 이제 꿈까지 이상해지네."
          },
          {
            position: "upper right",
            type: "burst",
            text: "Hah!",
            ko: "헉!"
          }
        ]
      }
    ],
    description: "밤 기숙사 방. 잠든 윤헤온의 꿈속 장면: 낯선 방, 낯선 목소리. 구도: 꿈속 낯선 방이 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 3 · burst·speech·thought"
  },
{
    id: "CM-MV-03-04",
    series: "magicvillainess",
    ep: 3,
    page: 4,
    title: "03화 · 4컷 — 거울 앞의 윤헤온",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "a dormitory room before a freestanding mirror, morning light",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "eye level",
        action: "she holds the back of her hand up beside her reflection, the magic mark on her skin catching the light",
        expression: "uneasy, eyes narrowed at her own hand",
        bubbles: [
          {
            position: "upper right",
            type: "thought",
            text: "…The mark looks twisted. The magic mark on the back of my hand. They say a magic mark mirrors a mage's soul. Then what is this…? Is something wrong with my soul? …No, it must be my imagination. The mirror is weird. Yes, it's the mirror's fault.",
            ko: "……마크가, 뒤틀려 보여. 내 손등의 마법 마크. 마법 마크는 마법사의 영혼 상태를 비춘다고 했지. 그럼 이건…… 뭐야? 내 영혼에 이상이 생겼다는 거야? ……아니, 착각일 거야. 거울이 이상한 거야. 그래, 거울 탓이야."
          },
          {
            position: "upper left",
            type: "speech",
            text: "A twisted mark… don't tell me this body doesn't fit me.",
            ko: "마크가 뒤틀리다니…… 설마, 내가 이 몸에 안 맞는 건가.",
            tail: "down"
          }
        ]
      }
    ],
    description: "거울 앞의 윤헤온. 손등의 마법 마크가 뒤틀려 보인다. 구도: 거울과 손등 마크가 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 2 · speech·thought"
  },
{
    id: "CM-MV-03-05",
    series: "magicvillainess",
    ep: 3,
    page: 5,
    title: "03화 · 5컷 — 다음 날 아침, 마나학 수업",
    pageRole: "twist",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "elizabeth"],
    people: 2,
    scene: "a mana studies classroom with slate diagrams of magic marks on the wall",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "the professor points at a diagram of a mark while she listens with her marked hand tucked under her sleeve",
        expression: "the professor grave, her face carefully neutral",
        bubbles: [
          {
            position: "upper right",
            type: "speech",
            text: "A magic mark mirrors the state of the soul. If a mark fades or twists, it means something is wrong with the mana. That is not something to take lightly.",
            ko: "마법 마크는 영혼의 상태를 비춥니다. 마크가 흐려지거나 뒤틀리면, 그건 마나에 이상이 생겼다는 신호예요. 가볍게 넘길 일이 아닙니다.",
            tail: "down"
          },
          {
            position: "upper left",
            type: "thought",
            text: "…Did you hear that? A twisted mark means something's wrong with the soul. If what I saw in the mirror last night wasn't my imagination… what's going to happen to me? …Calm down. Nothing is certain yet. A fading mark could just be fatigue. Yes, fatigue.",
            ko: "……들었지? 마크가 뒤틀리면, 영혼에 이상이 있다는 거야. 어젯밤 거울에서 본 게 착각이 아니었다면…… 나, 어떻게 되는 거야? ……침착해. 아직 아무것도 확실하지 않아. 마크가 흐려지는 건, 피로 때문일 수도 있잖아. 그래, 피로야."
          }
        ]
      }
    ],
    description: "다음 날 아침, 마나학 수업. 엘리자베스 교수가 마크의 의미를 설명한다. 윤헤온이 손을 감추며 듣는다. 구도: 교실과 교수가 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 2 · speech·thought"
  },
{
    id: "CM-MV-03-06",
    series: "magicvillainess",
    ep: 3,
    page: 6,
    title: "03화 · 6컷 — 오후, 셀리아나의 방 책상",
    pageRole: "climax",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "a noble dormitory room, a desk drawer pulled open in the afternoon light",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "high angle",
        action: "she lifts an old leather diary out of the open drawer, dust on its cover",
        expression: "curious and hesitant, lips slightly parted",
        bubbles: [
          {
            position: "upper right",
            type: "thought",
            text: "Celiana's desk drawer. …What is this diary? It's old. It looks ancient — did Celiana write it? Or… did someone else hide it here? …Should I open it? No, reading someone else's diary so casually… but wait, I'm the owner of this room now. It's fine to open it, right?",
            ko: "셀리아나의 방 책상 서랍. ……뭐야, 이 일기장은? 낡았네. 오래된 것 같은데, 셀리아나가 쓴 거야? 아니면…… 다른 사람이 숨겨둔 거야? ……열어볼까? 아니, 남의 일기를 함부로…… 근데, 이 방 주인이 지금 나잖아. 열어봐도 되겠지?"
          }
        ],
        sfx: {
          position: "lower right",
          text: "creak",
          ko: "끼익"
        }
      }
    ],
    description: "오후, 셀리아나의 방 책상. 윤헤온이 서랍을 연다. 낡은 일기장을 발견한다. 구도: 책상과 서랍이 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 1 · thought"
  },
{
    id: "CM-MV-03-07",
    series: "magicvillainess",
    ep: 3,
    page: 7,
    title: "03화 · 7컷 — 일기장 첫 줄 클로즈업",
    pageRole: "punchline",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "the same desk, the diary open under a candle",
    panels: [
      {
        no: 1,
        shot: "extreme close-up",
        angle: "high angle",
        action: "the open first page of the diary fills the lower frame, her trembling fingers at its edge",
        expression: "not shown, only her hand at the page",
        bubbles: [
          {
            position: "upper right",
            type: "speech",
            text: "This world is a novel.",
            ko: "이 세상은 소설이다.",
            tail: "down"
          },
          {
            position: "upper left",
            type: "thought",
            text: "…This world is a novel? What does that mean? Who wrote this diary? Celiana? Or… someone else? …My heart is racing. This one line feels like the start of some enormous secret.",
            ko: "……이 세상은 소설이다? 무슨 뜻이야, 이게? 누가 쓴 거야, 이 일기장. 셀리아나야? 아니면…… 다른 누군가야? ……가슴이 뛰네. 이 한 줄이, 뭔가 엄청난 비밀의 시작 같은데."
          }
        ]
      }
    ],
    description: "일기장 첫 줄 클로즈업. 윤헤온의 떨리는 손. 구도: 일기장이 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 2 · speech·thought"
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
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    header: {
      kind: "preview",
      labelKo: "다음 화",
      labelEn: "NEXT EPISODE",
      titleKo: "제4화 — 비어 있는 방",
      titleEn: "EP 4 — THE EMPTY ROOM"
    },
    cast: ["celiana"],
    people: 1,
    scene: "a long plain dormitory corridor at midday, tall narrow windows throwing bars of light across the floor",
    panels: [
      {
        no: 1,
        shot: "wide shot",
        angle: "eye level",
        action: "she walks down the empty corridor toward the closed door at the far end, the light bars cutting across her path",
        expression: "not shown, small in frame, the walk unhurried and deliberate"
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
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    header: {
      kind: "cover",
      labelKo: "4화",
      labelEn: "EPISODE 4",
      titleKo: "마법학교 악역 영애라구요?",
      titleEn: "THE VILLAINESS OF THE MAGIC SCHOOL?",
      subtitleKo: "비어 있는 방",
      subtitleEn: "The Empty Room"
    },
    cast: ["celiana"],
    people: 1,
    scene: "the end of a plain dormitory corridor, one door ajar over a room of covered furniture and dust, grey afternoon light",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "high angle",
        action: "she stands at the threshold with the door half open, one hand on the frame, dust hanging in the air of the room beyond",
        expression: "still, eyes lowered into the room, no expression she can keep"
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
    title: "04화 · 1컷 — 루미에르관 복도",
    pageRole: "intro",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "the commoners' dormitory corridor in daylight, the same closed door",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "she stands square in front of the door with one hand on the frame, the name plate beside her shoulder",
        expression: "determined, chin set",
        bubbles: [
          {
            position: "upper right",
            type: "thought",
            text: "Riana's room. In episode 3 I only knocked and left. This time I need to check properly. That room — luggage inside, no person — what's really in there? …A noble lady coming to the commoners' dorm must look strange. Still, I have to go.",
            ko: "리아나의 방. 3화에서 문만 두드리고 돌아갔지. 이번엔 제대로 확인해 봐야 해. 짐은 있는데 사람이 없다던 그 방, 대체 안에 뭐가 있는 거야? ……귀족 영애가 평민 기숙사에 오는 게 이상해 보이겠지. 그래도, 가야 해."
          },
          {
            position: "upper left",
            type: "speech",
            text: "Riana Wales, are you there? I'm Celiana Bellua. Just a moment, can we talk…?",
            ko: "리아나 웨일즈, 계세요? 전 셀리아나 벨루아예요. 잠깐만, 얘기 좀…….",
            tail: "down"
          }
        ]
      }
    ],
    description: "루미에르관 복도. 윤헤온이 리아나의 방 문 앞에 선다. 문은 잠겨 있다. 구도: 문과 복도가 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 2 · speech·thought"
  },
{
    id: "CM-MV-04-02",
    series: "magicvillainess",
    ep: 4,
    page: 2,
    title: "04화 · 2컷 — 기숙사 관리인이 말한다",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "keeper"],
    people: 2,
    scene: "the same corridor, the dormitory keeper with a heavy key ring at her belt",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "the keeper answers her with a ledger under one arm, and she listens with her arms folded tight",
        expression: "the keeper sorry but firm, her own expression hardening",
        bubbles: [
          {
            position: "upper right",
            type: "speech",
            text: "That room? She enrolled, but she's never come to class. Her luggage arrived on entrance ceremony day, but no one's seen her since. They say even her parents can't be reached.",
            ko: "그 방 말입니까? 입학은 했는데, 수업에 나온 적이 없어요. 짐은 입학식 날 들어왔는데, 그 뒤로 아무도 못 봤대요. 부모님한테 연락도 안 된다고 하더라고요.",
            tail: "down"
          },
          {
            position: "upper left",
            type: "thought",
            text: "Even her parents can't be reached? …Then where is Riana right now? In the original, Riana was at school from day one. Bright and diligent, surrounded by the male leads. But now no one's seen her. …This isn't because I changed the original. Something else happened to her.",
            ko: "부모님한테 연락도 안 돼? ……그럼, 리아나는 지금 어디에 있는 거야? 원작에서는 리아나가 입학 첫날부터 학교에 있었어. 밝고 성실하게, 남주들한테 둘러싸여서. 근데 지금은 아무도 못 봤대. ……이건, 내가 원작을 바꾼 탓이 아니야. 뭔가 다른 일이 생긴 거야."
          }
        ]
      }
    ],
    description: "기숙사 관리인이 말한다. 윤헤온이 굳은 표정으로 듣는다. 구도: 관리인과 윤헤온이 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 2 · speech·thought"
  },
{
    id: "CM-MV-04-03",
    series: "magicvillainess",
    ep: 4,
    page: 3,
    title: "04화 · 3컷 — 창문 틈으로 본 리아나의 방 안",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "a glimpse through a narrow window gap into an unused dormitory room",
    panels: [
      {
        no: 1,
        shot: "wide shot",
        angle: "eye level",
        action: "through the gap: a made bed, luggage set down unopened, dust on the desk, no one inside",
        expression: "not shown, only the still interior",
        bubbles: [
          {
            position: "upper right",
            type: "thought",
            text: "…Look. The bed is made, the luggage is set down, dust is piling on the desk. It looks like a room someone was about to live in. No — a room prepared for someone who never came. Riana… where are you? Don't tell me you're sick or something?",
            ko: "……봐. 침대는 정리돼 있고, 짐은 놓여 있고, 책상에는 먼지가 쌓여 있어. 누가 살다 만 방 같아. 아니, 살려고 준비만 하고, 오지 못한 방. 리아나…… 너, 대체 어디 있는 거야? 설마, 아프기라도 한 거야?"
          },
          {
            position: "upper left",
            type: "speech",
            text: "Luggage, but no person… this room is too quiet.",
            ko: "짐은 있는데, 사람은 없다…… 이 방, 너무 조용해.",
            tail: "down"
          }
        ]
      }
    ],
    description: "창문 틈으로 본 리아나의 방 안. 정리된 침대, 놓인 짐, 먼지 쌓인 책상. 구도: 창문 틈 시점이 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 2 · speech·thought"
  },
{
    id: "CM-MV-04-04",
    series: "magicvillainess",
    ep: 4,
    page: 4,
    title: "04화 · 4컷 — 도서관",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "the academy library, tall shelves and a long reading table",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "high angle",
        action: "she bends over an open attendance ledger, one finger on an empty column, a stack of records beside her",
        expression: "focused, the mouth tight",
        bubbles: [
          {
            position: "upper right",
            type: "thought",
            text: "Attendance records. Riana Wales — not a single attendance record since the entrance ceremony. No classes, no practical exams, no dorm meal records. …No one has seen her. Not once. The heroine of the original, never once at school? …This isn't just strange. This is an incident.",
            ko: "출석 기록. 리아나 웨일즈, 입학식 이후 출석 기록이 하나도 없어. 수업도, 실기 평가도, 기숙사 식사 기록도. ……아무도 본 적이 없어. 단 한 번도. 원작의 여주인공이, 학교에 한 번도 안 나왔다고? ……이건, 이상한 정도가 아니야. 이건, 사건이야."
          },
          {
            position: "upper left",
            type: "speech",
            text: "…Right. This isn't just 'not showing up.' Someone is hiding Riana. Or… Riana is in a state where she can't come.",
            ko: "……맞아. 이건 그냥 '안 보이는' 게 아니야. 누군가, 리아나를 숨기고 있는 거야. 아니면…… 리아나가, 올 수 없는 상태인 거야.",
            tail: "down"
          }
        ]
      }
    ],
    description: "도서관. 윤헤온이 출석 기록을 뒤진다. 리아나의 이름 옆, 빈 출석란. 구도: 도서관 책상과 기록부가 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 2 · speech·thought"
  },
{
    id: "CM-MV-04-05",
    series: "magicvillainess",
    ep: 4,
    page: 5,
    title: "04화 · 5컷 — 복도",
    pageRole: "twist",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "kaien"],
    people: 2,
    scene: "a corridor between the library and the hall, tall windows on one side",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "the crown prince steps into her path and she stops, chin up, meeting his eyes",
        expression: "his suspicion plain, hers steady and a little tired",
        bubbles: [
          {
            position: "upper right",
            type: "speech",
            text: "Why are you looking for her? Celiana Bellua, why would you look for a commoner scholarship student? …Don't tell me you're going to bully her again. Like before.",
            ko: "왜 그녀를 찾고 있지? 셀리아나 벨루아, 네가 평민 장학생을 찾는 이유가 뭐야? ……설마, 또 괴롭히려는 거야? 예전처럼.",
            tail: "down"
          },
          {
            position: "upper left",
            type: "speech",
            text: "Bully her, Your Highness? I'm not that kind of person. …Not anymore. Riana Wales enrolled, but she's never come to school.",
            ko: "괴롭히다니요, 전하. 전 그런 사람 아니에요. ……이제는. 리아나 웨일즈는 입학은 했는데, 학교에 나온 적이 없어요.",
            tail: "down",
            connect: true
          },
          {
            position: "upper left",
            type: "speech",
            text: "I'm looking for her because I'm worried. Don't you think that's strange too, Your Highness?",
            ko: "그게 걱정돼서 찾는 거예요. 전하도, 이상하다고 생각 안 하세요?",
            tail: "down",
            connect: true
          },
          {
            position: "upper right",
            type: "thought",
            text: "Kaien Arden. In the original, the man who ordered Celiana's execution. Right now he's standing here, suspecting me. 'Like before'… right, the original Celiana bullied the heroine. So of course Kaien suspects me. But it's unfair. I didn't come to bully her. I came… to save her.",
            ko: "카이엔 아르덴. 원작에서 셀리아나의 처형을 명령한 사람. 지금 내 앞에서, 나를 의심하고 있어. '예전처럼'이라…… 그래, 원작 셀리아나는 여주를 괴롭혔지. 그래서 카이엔이 날 의심하는 건 당연해. 근데, 억울하네. 난 괴롭히러 온 게 아니야. 난…… 구하러 온 거야."
          }
        ]
      }
    ],
    description: "복도. 카이엔이 윤헤온의 앞을 막아선다. 구도: 복도와 두 사람이 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 4 · speech·thought"
  },
{
    id: "CM-MV-04-06",
    series: "magicvillainess",
    ep: 4,
    page: 6,
    title: "04화 · 6컷 — 밤 기숙사 방",
    pageRole: "climax",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "a dream image of a dim unfamiliar room at night",
    panels: [
      {
        no: 1,
        shot: "wide shot",
        angle: "eye level",
        action: "the same strange room as before, the curtain barely stirring, the bed empty in the dark",
        expression: "not shown, only the empty room",
        bubbles: [
          {
            position: "upper right",
            type: "speech",
            text: "…Help me.",
            ko: "……도와줘.",
            tail: "down"
          },
          {
            position: "upper left",
            type: "thought",
            text: "This voice… it's the one from the dream in episode 3. The one that said, 'That body is mine.' But this time it's different. This time… it's asking for help. Who are you? Why are you asking me for help? …Don't tell me — Riana? Is it you, asking me for help?",
            ko: "이 목소리…… 3화 꿈에서 들었던 그 목소리야. '그 몸은, 내 거야'라고 했던 그 목소리. 근데 이번엔 달라. 이번엔…… 도와달라고 해. 누구야, 너는? 왜 나한테 도와달라고 하는 거야? ……설마, 리아나야? 네가, 나한테 도와달라고 하는 거야?"
          },
          {
            position: "upper right",
            type: "burst",
            text: "Hah…!",
            ko: "헉……!"
          }
        ]
      }
    ],
    description: "밤 기숙사 방. 잠든 윤헤온. 꿈속, 낯선 방에서 들리는 목소리. 구도: 꿈속 낯선 방이 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 3 · burst·speech·thought"
  },
{
    id: "CM-MV-04-07",
    series: "magicvillainess",
    ep: 4,
    page: 7,
    title: "04화 · 7컷 — 벌떡 일어난 윤헤온",
    pageRole: "punchline",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "a dormitory room at night, the window open onto a dark sky",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "she sits up on the edge of the bed and looks out at the night sky, one hand on the sill",
        expression: "resolved, eyes steady",
        bubbles: [
          {
            position: "upper right",
            type: "thought",
            text: "…It was a dream. But why does it feel so vivid? Riana Wales. The heroine who enrolled but no one's ever seen. A voice in my dream, asking for help. …Too many coincidences to call it coincidence. This isn't a coincidence. Something happened to Riana.",
            ko: "……꿈이었어. 근데, 왜 이렇게 생생하지? 리아나 웨일즈. 입학은 했는데, 아무도 못 본 여주인공. 꿈속에서 도와달라는 목소리. ……우연이라고 하기엔, 너무 겹쳐. 이건, 우연이 아니야. 리아나한테, 무슨 일이 생긴 거야."
          },
          {
            position: "upper left",
            type: "speech",
            text: "I have to find her. Riana Wales — I have to find her. Because she's the heroine of the original — no, because she's a person. If someone needs help, you go. That's all.",
            ko: "그녀를 찾아야 해. 리아나 웨일즈를, 내가 찾아야 해. 원작의 여주인공이니까, 아니—— 사람이니까. 누군가 도움이 필요하다면, 가야 하는 거잖아.",
            tail: "down"
          }
        ]
      }
    ],
    description: "벌떡 일어난 윤헤온. 창밖 밤하늘을 본다. 결심한 눈빛. 구도: 창가와 윤헤온이 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 2 · speech·thought"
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
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    header: {
      kind: "preview",
      labelKo: "다음 화",
      labelEn: "NEXT EPISODE",
      titleKo: "제5화 — 마크의 경고",
      titleEn: "EP 5 — THE MARK'S WARNING"
    },
    cast: ["celiana"],
    people: 1,
    scene: "a lecture room window seat in the late afternoon, dust in the light, the courtyard far below",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "high angle",
        action: "she turns her right hand over in the window light, the back of the hand half in shadow, the mark barely visible",
        expression: "worried, eyes lowered to her own hand"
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
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    header: {
      kind: "cover",
      labelKo: "5화",
      labelEn: "EPISODE 5",
      titleKo: "마법학교 악역 영애라구요?",
      titleEn: "THE VILLAINESS OF THE MAGIC SCHOOL?",
      subtitleKo: "마크의 경고",
      subtitleEn: "The Mark's Warning"
    },
    cast: ["celiana"],
    people: 1,
    scene: "a dark stone alcove off a lecture corridor, one narrow window, cold blue light on her raised hand",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "eye level",
        action: "she holds her right hand up between her face and the window, turning it slowly, the magic mark fading at the edge of the skin",
        expression: "still, eyes fixed on the mark, the mouth slightly open"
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
    title: "05화 · 1컷 — 마나학 수업",
    pageRole: "intro",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "elizabeth"],
    people: 2,
    scene: "a mana studies classroom, the professor standing beside her desk",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "eye level",
        action: "the professor takes her wrist and turns her hand over to the light, her sleeve pushed back",
        expression: "the professor's face going still, her own mouth tightening",
        bubbles: [
          {
            position: "upper right",
            type: "speech",
            text: "Celiana, show me the back of your hand. …Your mark is fading. I told you a magic mark mirrors the state of the soul. A fading mark means something is wrong with the mana.",
            ko: "셀리아나, 손등을 보여주겠니? ……네 마크가 흐려지고 있어. 마법 마크는 영혼의 상태를 비춘다고 했지. 마크가 흐려진다는 건, 마나에 이상이 생겼다는 뜻이야.",
            tail: "down"
          },
          {
            position: "upper left",
            type: "thought",
            text: "…Did you hear that? My mark is fading. What I saw in the mirror in episode 3 — the twisted mark — wasn't my imagination. A mark mirrors the soul. So does that mean something's wrong with my soul… no, with my mana? …Calm down. No one knows what this means yet. I just need to look into it quietly, by myself.",
            ko: "……들었지? 마크가 흐려지고 있어. 3화에서 거울 속 마크가 뒤틀려 보였던 게, 착각이 아니었어. 마크는 영혼의 상태를 비춘대. 그럼 내 영혼에…… 아니, 내 마나에 이상이 생겼다는 거야? ……침착해. 아직 아무도, 이게 무슨 뜻인지 모르는 거야. 나만, 조용히 알아보면 돼."
          }
        ]
      }
    ],
    description: "마나학 수업. 엘리자베스 교수가 윤헤온의 손등을 보고 멈칫한다. 구도: 교실과 교수가 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 2 · speech·thought"
  },
{
    id: "CM-MV-05-02",
    series: "magicvillainess",
    ep: 5,
    page: 2,
    title: "05화 · 2컷 — 윤헤온이 손을 소매로 감춘다",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "vivian"],
    people: 2,
    scene: "the same classroom, students turning in their seats",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "she pulls her sleeve down over her hand while a noble girl leans over from the next desk with a thin smile",
        expression: "the girl's mocking smile, her own polite blank look",
        bubbles: [
          {
            position: "upper right",
            type: "speech",
            text: "Oh my, Lady Celiana. Your mark is fading — is something wrong? Don't tell me you're exhausted from using too much magic?",
            ko: "어머, 셀리아나 님. 마크가 흐려지다니, 무슨 일 있으세요? 설마, 마법을 너무 써서 지친 거예요?",
            tail: "down"
          },
          {
            position: "upper left",
            type: "speech",
            text: "Thank you for worrying, Vivian. I'm fine. I just… haven't been sleeping well lately. What's the big deal about a fading mark? It can fade when you're tired, can't it?",
            ko: "걱정해 줘서 고마워요, 비비안 님. 전 괜찮아요. 그냥…… 요즘 잠을 좀 못 잤을 뿐이에요. 마크가 흐려지는 게 뭐 대수라고요? 피로하면 흐려질 수도 있는 거죠.",
            tail: "down"
          },
          {
            position: "upper right",
            type: "thought",
            text: "…Vivian. Celiana's follower. The person most bothered by my change. She heard about the mark. Now the rumor will spread through the whole school. 'Lady Bellua's mark is fading.' …It's fine. A rumor is just a rumor. The real problem is that even I don't know why my mark is fading.",
            ko: "……비비안. 셀리아나의 추종자. 내가 달라진 게 제일 거슬리는 사람. 마크 얘기를 저 애가 들었어. 이제 학교 전체에 소문이 퍼지겠지. '벨루아 영애의 마크가 흐려진다'고. ……괜찮아. 소문은 소문일 뿐이야. 진짜 문제는, 내 마크가 왜 흐려지는지, 나도 모른다는 거야."
          }
        ]
      }
    ],
    description: "윤헤온이 손을 소매로 감춘다. 교실의 시선이 느껴진다. 비비안이 빈정거린다. 구도: 교실과 학생들이 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 3 · speech·thought"
  },
{
    id: "CM-MV-05-03",
    series: "magicvillainess",
    ep: 5,
    page: 3,
    title: "05화 · 3컷 — 연구실",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana", "sion"],
    people: 2,
    scene: "the magic tower laboratory, an old record book open on the bench",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "the researcher pushes an old record across the bench toward her, pages browned at the edges",
        expression: "his eyes bright, hers careful",
        bubbles: [
          {
            position: "upper right",
            type: "speech",
            text: "Celiana, look at this record. Forbidden magic leaves a trace. On the soul. It's strictly banned even by the Magic Tower — so why does a record like this still exist? …Are you interested in this sort of thing?",
            ko: "셀리아나, 이 기록 봐봐. 금단의 마법은 흔적을 남긴대. 영혼에. 마법탑에서도 엄격히 금지된 마법인데, 왜 이런 기록이 남아 있는 거지? ……너, 이런 거에 관심 있어?",
            tail: "down"
          },
          {
            position: "upper left",
            type: "speech",
            text: "Forbidden magic leaves a trace? …Then how do you recognize that trace?",
            ko: "금단의 마법은 흔적을 남긴다고요? ……그럼, 그 흔적은 어떻게 알아보는 거예요?",
            tail: "down",
            connect: true
          },
          {
            position: "upper left",
            type: "speech",
            text: "Ah, no. I'm just curious. And you, Sion — why are you reading such a dangerous record?",
            ko: "아, 아니에요. 그냥 궁금해서요. 시온 씨야말로, 이런 위험한 기록을 왜 보고 있는 거예요?",
            tail: "down",
            connect: true
          },
          {
            position: "upper right",
            type: "thought",
            text: "Forbidden magic leaves a trace. On the soul. …Then is my fading mark one of those traces? No, I don't know anything yet. Sion is just a curious researcher. But… why bring up forbidden magic now, of all times? Too many coincidences to call it coincidence.",
            ko: "금단의 마법은 흔적을 남긴대. 영혼에. ……그럼, 내 마크가 흐려지는 것도, 그런 흔적일까? 아니, 아직은 아무것도 몰라. 시온은 그냥 호기심이 많은 연구생일 뿐이야. 근데…… 왜 하필 지금, 금단의 마법 얘기를 꺼내는 거야? 우연이라고 하기엔, 너무 겹쳐."
          }
        ]
      }
    ],
    description: "연구실. 시온이 오래된 기록을 펼쳐 보인다. 구도: 연구실 책상과 오래된 기록이 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 4 · speech·thought"
  },
{
    id: "CM-MV-05-04",
    series: "magicvillainess",
    ep: 5,
    page: 4,
    title: "05화 · 4컷 — 마법 거울 앞의 윤헤온",
    pageRole: "develop",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "a small room with a tall magic mirror on a stand, its surface faintly clouded",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "she stands before the magic mirror with one hand raised to the glass, a dim room faintly visible in the reflection behind her own face",
        expression: "uneasy, eyes searching the glass",
        bubbles: [
          {
            position: "upper right",
            type: "thought",
            text: "A magic mirror. They said it's a communication tool… but why do I see a strange room in the mirror? It's exactly like the room from the dream in episode 3. A strange room, a strange voice. 'That body is mine.' 'Help me.' …Is the mirror showing me something? Or is something wrong inside my head?",
            ko: "마법 거울. 통신용 마법 도구라던데…… 근데 왜, 거울 속에 낯선 방이 보이는 거야? 3화 꿈에서 본 그 방이랑 똑같아. 낯선 방, 낯선 목소리. '그 몸은, 내 거야.' '도와줘.' ……거울이, 뭔가를 보여주고 있는 거야? 아니면, 내 머릿속이 이상해진 거야?"
          },
          {
            position: "upper left",
            type: "speech",
            text: "…Mirror, what are you showing me? Is that Riana's room? Or… is it my dream?",
            ko: "……거울아, 네가 보여주는 게 뭐야? 리아나의 방이야? 아니면…… 내 꿈이야?",
            tail: "down"
          }
        ]
      }
    ],
    description: "마법 거울 앞의 윤헤온. 거울 속에 낯선 방의 잔상이 스친다. 구도: 마법 거울과 윤헤온이 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 2 · speech·thought"
  },
{
    id: "CM-MV-05-05",
    series: "magicvillainess",
    ep: 5,
    page: 5,
    title: "05화 · 5컷 — 밤 기숙사 방",
    pageRole: "twist",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "a dormitory room at night, the diary and a candle on the desk",
    panels: [
      {
        no: 1,
        shot: "close-up",
        angle: "high angle",
        action: "she opens the diary to its next page with both hands, the candle flame leaning toward her",
        expression: "hesitant, brows drawn",
        bubbles: [
          {
            position: "upper right",
            type: "thought",
            text: "The diary. The one I found in Celiana's desk drawer in episode 3. The first line was 'This world is a novel.' …Then what's on the next page? Whose handwriting is this? Celiana's? Or… someone else's? …Should I open it? No, it's scary. But not opening it feels even scarier.",
            ko: "일기장. 3화에서 셀리아나의 방 서랍에서 찾은 그 일기장. 첫 줄은 '이 세상은 소설이다.'였지. ……그럼, 다음 장에는 뭐가 적혀 있을까? 이건 누구의 글씨지? 셀리아나야? 아니면…… 다른 누군가야? ……열어볼까? 아니, 무섭네. 근데, 안 열어보면 더 무서울 것 같아."
          },
          {
            position: "upper left",
            type: "speech",
            text: "Whose handwriting is this? Celiana… did you write this?",
            ko: "이건 누구의 글씨지? 셀리아나…… 네가 쓴 거야?",
            tail: "down"
          }
        ]
      }
    ],
    description: "밤 기숙사 방. 윤헤온이 일기장의 다음 장을 펼친다. 구도: 일기장과 촛불이 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 2 · speech·thought"
  },
{
    id: "CM-MV-05-06",
    series: "magicvillainess",
    ep: 5,
    page: 6,
    title: "05화 · 6컷 — 일기장 한 줄 클로즈업",
    pageRole: "climax",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "the diary page under candlelight, a single line of handwriting",
    panels: [
      {
        no: 1,
        shot: "extreme close-up",
        angle: "high angle",
        action: "the page in close-up, one line of ink in a narrow hand, the candle glow along the paper edge",
        expression: "not shown, only the page and her fingertips",
        bubbles: [
          {
            position: "upper right",
            type: "speech",
            text: "I won't die like this.",
            ko: "이대로 죽지 않겠어.",
            tail: "down"
          },
          {
            position: "upper left",
            type: "thought",
            text: "…'I won't die like this.' Who is saying this, and to whom? If Celiana wrote it… then Celiana didn't want to die? In the original, she was executed. …Then whoever wrote this diary did something to avoid death? What did they do?",
            ko: "……'이대로 죽지 않겠어.' 누가, 누구한테 하는 말이야? 셀리아나가 쓴 거라면…… 셀리아나는, 죽기 싫었던 거야? 원작에서는 처형당했는데. ……그럼, 이 일기장을 쓴 사람은, 죽음을 피하려고 뭔가를 한 거야? 뭘, 한 거야?"
          }
        ]
      }
    ],
    description: "일기장 한 줄 클로즈업. 셀리아나의 필체. 구도: 일기장 한 줄이 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 2 · speech·thought"
  },
{
    id: "CM-MV-05-07",
    series: "magicvillainess",
    ep: 5,
    page: 7,
    title: "05화 · 7컷 — 일기장을 덮는 윤헤온의 떨리는 손",
    pageRole: "punchline",
    template: "P1",
    fullBleed: true,
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    cast: ["celiana"],
    people: 1,
    scene: "the dormitory room at night, darkness pressed against the window",
    panels: [
      {
        no: 1,
        shot: "medium shot",
        angle: "eye level",
        action: "she closes the diary with one hand and looks toward the dark window, her shoulders set",
        expression: "troubled but decided",
        bubbles: [
          {
            position: "upper right",
            type: "thought",
            text: "…Something is wrong. Something is wrong with this world. Riana is nowhere, my mark is fading, and a strange voice in my dreams asks for help. The diary says, 'This world is a novel,' and 'I won't die like this.' …This isn't a coincidence. It's all connected. But how is it connected?",
            ko: "……뭔가 잘못됐어. 이 세계에 뭔가 있어. 리아나는 안 보이고, 내 마크는 흐려지고, 꿈속에서는 낯선 목소리가 도와달라고 해. 일기장에는 '이 세상은 소설이다', '이대로 죽지 않겠어'라고 적혀 있어. ……이건, 우연이 아니야. 전부, 연결돼 있어. 근데, 어떻게 연결되는 거지?"
          },
          {
            position: "upper left",
            type: "speech",
            text: "…All right. Even if it's scary, I have to find out. Riana, the mark, the diary — all of it. To survive in this world, I need to know the truth.",
            ko: "……좋아. 무서워도, 알아봐야 해. 리아나도, 마크도, 일기장도. 내가 이 세계에서 살아남으려면, 진실을 알아야 해.",
            tail: "down"
          }
        ]
      }
    ],
    description: "일기장을 덮는 윤헤온의 떨리는 손. 창밖, 어둠이 깊어진다. 구도: 일기장과 창밖 어둠이 아래쪽, 그림 위쪽에 말풍선 여백.",
    review: "1칸 풀블리드 · 대사 2 · speech·thought"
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
    lettering: "post",
    ratio: "4:5 (1440×1800)",
    header: {
      kind: "preview",
      labelKo: "다음 화",
      labelEn: "NEXT EPISODE",
      titleKo: "제6화 — 곧 공개",
      titleEn: "EP 6 — COMING SOON"
    },
    cast: ["celiana"],
    people: 1,
    scene: "the lake below the academy at night, black water, the lit windows of the school reflected in it",
    panels: [
      {
        no: 1,
        shot: "full shot",
        angle: "low angle",
        action: "she stands at the lake wall with her back to the reader, the wind pulling at her hair, the school's reflection broken on the water",
        expression: "not shown, only her back and the wind"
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
    lettering: "post",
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
    lettering: "post",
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
    lettering: "post",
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
    lettering: "post",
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

// v101(2026-12-11) 무글자 생성: 이미지 모델은 부정어 `no`를 버리고 명사 토큰(`speech bubble`)에
// 반응한다(v99 실기). 그래서 무대사 칸이든 대사 칸이든 프롬프트에는 말풍선·캡션·레터링 토큰을
// 한 개도 쓰지 않는다. 칸 문장은 "그림"과 "비워 둘 자리"만 긍정형으로 말한다.
const COMIC_SILENT_PANEL = COMIC_ART_CLEAN;

// 말풍선 모양 — 데이터의 `type`이 우선이고, 없으면 괄호 독백은 생각 말풍선으로 본다.
function comicBubbleType(bubble) {
  if (COMIC_BUBBLE_TYPES.includes(bubble.type)) return bubble.type;
  const text = String(bubble.text ?? "").trim();
  return /^\([\s\S]*\)$/.test(text) ? "thought" : "speech";
}

// 꼬리 방향 — 화자 쪽으로. `tail`이 있으면 그대로 쓴다. 위쪽 말풍선은 아래로, 아래쪽은 위로.
function comicBubbleTail(bubble) {
  if (COMIC_TAILS.includes(bubble.tail)) return bubble.tail;
  return String(bubble.position ?? "upper left").startsWith("lower") ? "up" : "down";
}

// 연결 말풍선 — 이어지는 두 대사를 겹친 타원 하나로 그린다(첫 개체 start, 마지막 end).
// `connect`가 붙은 이웃끼리만 한 줄기로 묶는다(한 칸에 여러 대사가 있어도 짝이 섞이지 않는다).
function comicBubbleChain(bubble, index, bubbles) {
  if (!bubble.connect) return "none";
  const linkedPrev = Boolean(bubbles?.[index - 1]?.connect);
  const linkedNext = Boolean(bubbles?.[index + 1]?.connect);
  if (!linkedPrev && linkedNext) return "start";
  if (linkedPrev && linkedNext) return "middle";
  if (linkedPrev && !linkedNext) return "end";
  return "none";
}

// 컷당 말풍선 목록. 단일 대사 컷은 `bubble`/`text`/`ko`에서 만들되, 모양(`type`)·꼬리(`tail`)·
// 연결(`connect`)은 컷 필드에 있어도 잃지 않게 옮긴다(v101 — 생각·외침·연결 말풍선).
function comicPanelBubbles(panel) {
  if (Array.isArray(panel.bubbles) && panel.bubbles.length) return panel.bubbles;
  if (!panel.bubble) return [];
  const bubble = { position: panel.bubble, text: panel.text ?? "", ko: panel.ko ?? "" };
  for (const key of ["type", "tail", "connect"]) {
    if (panel[key] !== undefined) bubble[key] = panel[key];
  }
  return [bubble];
}

// 한 칸에서 글자가 앉을 자리(말풍선·캡션·UI)의 방향 목록.
function comicPanelAnchors(panel) {
  const anchors = comicPanelBubbles(panel).map(bubble => bubble.position);
  if (panel.caption) anchors.push(panel.caption.position);
  if (panel.ui) anchors.push(panel.ui.position);
  return anchors.filter(Boolean).map(value => String(value).toLowerCase());
}

// 칸별 여백 힌트 — 글자가 앉을 쪽만 비워 두라고 긍정형으로 말한다(말풍선·캡션 토큰 없음).
function comicHeadroomHint(panel) {
  const anchors = comicPanelAnchors(panel);
  if (!anchors.length) return COMIC_SILENT_PANEL;
  const vertical = new Set(anchors.map(anchor => anchor.split(" ")[0]));
  const sides = new Set(anchors.map(anchor => anchor.split(" ").slice(1).join(" ")).filter(Boolean));
  const side = sides.size === 1 ? [...sides][0] : "";
  if (vertical.has("upper") && vertical.has("lower")) {
    return "clear quiet open space kept along both the top and the bottom of the frame, the faces left clear in the middle band";
  }
  if (vertical.has("upper")) {
    return `the top twenty-five to thirty percent of this panel kept completely clear, the figure set low in the frame, the upper ${side || "edge"} left as simple quiet background`;
  }
  return `clear quiet open space kept along the bottom of the frame, the lower ${side || "edge"} kept simple and uncluttered`;
}

// 칸 문장 — 그림 지시만 남긴다. 글자·말풍선·캡션·UI 창 글자는 한 줄도 들어가지 않는다.
// 효과음은 짧은 영문 한 마디(CRACK 등)만 그림에 남기는 예외다(하리 님 지시).
function comicPanelPrompt(panel) {
  const head = [`Panel ${panel.no}: ${[panel.shot, panel.angle].filter(Boolean).join(", ")}`, panel.action];
  if (panel.expression) head.push(`1.6::${panel.expression}::`);
  head.push(`1.5::${comicHeadroomHint(panel)}::`);
  if (panel.ui) {
    head.push(`1.5::a plain white window with a thin dark border at the upper left of this panel, left completely empty::`);
  }
  if (panel.sfx) {
    head.push(`1.4::one small handwritten English sound effect at the ${panel.sfx.position}, away from every face::`);
  }
  return `${head.join(", ")},`;
}

// 카드의 글자 목록 — 이제 "그림에 굽는 문장"이 아니라 합성기가 그릴 문장이다.
// 순서는 대사 → UI·캡션 → 효과음(연구 §4-5 규칙 11).
function comicTextBlock(card) {
  const dialogue = card.panels.flatMap(panel => comicPanelBubbles(panel)
    .flatMap(bubble => String(bubble.text ?? "").split("\n"))
    .filter(line => line.length > 0));
  const interfaceLines = card.panels.flatMap(panel => panel.ui?.lines ?? []);
  const captionLines = card.panels.flatMap(panel => panel.caption?.lines ?? []);
  const sounds = card.panels.filter(panel => panel.sfx).map(panel => panel.sfx.text);
  return [...dialogue, ...interfaceLines, ...captionLines, ...sounds];
}

// 카드의 한글/영문 쌍(화면·복사·합성 입력용). 쌍의 단위는 말풍선·박스 1개다.
function comicDialoguePairs(card) {
  const pairs = [];
  for (const panel of card.panels) {
    for (const bubble of comicPanelBubbles(panel)) {
      if (bubble.text) pairs.push({ panel: panel.no, kind: "대사", type: comicBubbleType(bubble), en: bubble.text, ko: bubble.ko ?? "" });
    }
    if (panel.ui) {
      panel.ui.lines.forEach((line, i) => {
        pairs.push({ panel: panel.no, kind: "UI", type: "ui", en: line, ko: panel.ui.ko?.[i] ?? "" });
      });
    }
    if (panel.caption) {
      panel.caption.lines.forEach((line, i) => {
        pairs.push({ panel: panel.no, kind: "캡션", type: "caption", en: line, ko: panel.caption.ko?.[i] ?? "" });
      });
    }
    if (panel.sfx) {
      pairs.push({ panel: panel.no, kind: "효과음", type: "sfx", en: panel.sfx.text, ko: panel.sfx.ko ?? "" });
    }
  }
  return pairs;
}

// 자막 합성 입력(`compose_ko_subtitle.py --pairs`)과 같은 모양의 대사 쌍.
// 말풍선은 위→아래 순서이므로 카드 순서를 그대로 따르고, 2말풍선 칸은 두 쌍이 된다.
function comicSubtitlePairs(card) {
  return card.panels.flatMap(panel => comicPanelBubbles(panel)
    .filter(bubble => bubble.text)
    .map(bubble => ({ panel: panel.no, en: bubble.text, ko: bubble.ko ?? "" })));
}

// 카드 상단 헤더 — 화수·표지 제목은 그림에 굽지 않고 이미지 위쪽 띠에 코드가 그린다.
// 표지·예고는 카드의 `header`가 제목을 갖고, 나머지 컷은 시리즈 제목 + 화수만 쓴다.
function comicHeader(card) {
  const series = comicSeriesById(card.series);
  if (!series) return null;
  const explicit = card.header ?? {};
  const ep = explicit.ep ?? card.ep;
  return {
    kind: explicit.kind ?? (card.pageRole === "cover" ? "cover" : card.pageRole === "preview" ? "preview" : "episode"),
    ep,
    labelKo: explicit.labelKo ?? (series.templateSet ? "템플릿" : `${ep}화`),
    labelEn: explicit.labelEn ?? (series.templateSet ? "TEMPLATE" : `EP. ${ep}`),
    titleKo: explicit.titleKo ?? series.title,
    titleEn: explicit.titleEn ?? series.titleEn ?? "",
    subtitleKo: explicit.subtitleKo ?? "",
    subtitleEn: explicit.subtitleEn ?? ""
  };
}

// 한 칸에 그릴 글자 상자 목록 — 종류 · 자리 · 꼬리 · 연결 · 영문 · 한글.
// 이 배열이 그대로 `scripts/compose_webtoon_bubbles.py`의 입력이 된다.
function comicPanelBoxes(panel) {
  const boxes = [];
  const bubbles = comicPanelBubbles(panel);
  bubbles.forEach((bubble, index) => {
    boxes.push({
      kind: comicBubbleType(bubble),
      anchor: bubble.position ?? "upper left",
      tail: comicBubbleTail(bubble),
      chain: comicBubbleChain(bubble, index, bubbles),
      en: bubble.text ?? "",
      ko: bubble.ko ?? ""
    });
  });
  if (panel.caption) {
    boxes.push({
      kind: "caption",
      anchor: panel.caption.position,
      tail: "none",
      chain: "none",
      en: panel.caption.lines.join("\n"),
      ko: (panel.caption.ko ?? []).join("\n")
    });
  }
  if (panel.ui) {
    boxes.push({
      kind: "ui",
      anchor: panel.ui.position,
      tail: "none",
      chain: "none",
      en: panel.ui.lines.join("\n"),
      ko: (panel.ui.ko ?? []).join("\n")
    });
  }
  return boxes;
}

// 합성 입력(overlay) — 카드 1장 = 그림 1장 = JSON 1개.
// 새 대본·대사는 이 JSON의 `boxes`만 갈아끼우면 바로 다시 합성된다.
function comicOverlay(card) {
  const ratio = /(\d+)×(\d+)/.exec(card.ratio ?? "");
  return {
    version: 1,
    id: card.id,
    series: card.series,
    ep: card.ep,
    page: card.page,
    pageRole: card.pageRole,
    image: { width: Number(ratio?.[1] ?? 1080), height: Number(ratio?.[2] ?? 1350) },
    header: comicHeader(card),
    panelCount: card.panels.length,
    boxes: card.panels.flatMap(panel => comicPanelBoxes(panel).map(box => ({ panel: panel.no, ...box })))
  };
}

// 조립 함수 — 공통 → DNA → 구도 → 패널 → 마감. 카드의 `body`는 이 결과만 쓴다.
// 본문은 빈 줄(`\n\n`)로 나눈 문단이다: ① 페이지·구도 헤더 ② 캐릭터 DNA·고정 가드
// ③ 상단 여백 규칙 ④ 패널별 지시 ⑤ 마감 가드. 글자 문단(`Text:`)은 없다(v101).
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

  const rules = [`1.7::${series.artRule ?? COMIC_ART_HEADROOM}::,`];
  if (panels.length > 1) {
    rules.push("1.7::the same camera height and distance across all panels, only the bodies, hands and props move::,");
  }

  return [
    head,
    cast,
    rules,
    panels.map(comicPanelPrompt),
    [`1.6::${COMIC_ART_FINISH}::`]
  ].filter(group => group.length).map(group => group.join("\n")).join("\n\n");
}

// 검수용 집계 — 화면 배지와 테스트가 같은 값을 본다.
function comicCardStats(card) {
  const lines = comicTextBlock(card);
  const dialogue = card.panels.flatMap(panel => comicPanelBubbles(panel)
    .flatMap(bubble => String(bubble.text ?? "").split("\n"))
    .filter(line => line.length > 0));
  const bubbles = card.panels.reduce((sum, panel) => sum + comicPanelBubbles(panel).length, 0);
  const boxes = card.panels.flatMap(comicPanelBoxes);
  const kinds = boxes.reduce((count, box) => ({ ...count, [box.kind]: (count[box.kind] ?? 0) + 1 }), {});
  const chains = boxes.filter(box => box.chain === "start").length;
  // 무대사 = 이 칸에 그릴 글자가 하나도 없는 칸(대사·UI·캡션·효과음 0).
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
    boxes: boxes.length,
    speech: kinds.speech ?? 0,
    thought: kinds.thought ?? 0,
    burst: kinds.burst ?? 0,
    captions: kinds.caption ?? 0,
    interface: kinds.ui ?? 0,
    chains,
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
