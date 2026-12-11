const PRECHECKED_IDS = ["L01", "L02", "L03", "L04", "L05", "L10", "L11", "L12", "M02", "M04", "M05", "M06", "C01", "C03", "C04", "C05", "C06", "C09", "C10", "C13", "C15", "C17", "C20", "C22", "C26", "C27", "C28", "C29", "C32", "C35", "C40", "C47"];
const SERA_DNA_SHORT_REGEX = /an early 20s cool chic adult woman with shoulder-length to collarbone-length straight pale platinum-blonde hair[^,]*,\s*airy(?: see-through)? bangs,\s*sharp(?: slender)? jawline,\s*(?:clear |glistening )?dewy(?: glossy| glowing| luminous| pale| sun-[^,]*)* ivory skin(?: with a soft matte finish)?,\s*(?:luminous |piercing )?ruby-red fox-like eyes/i;

const LINEART_ACTORS = {
  ao: {
    title: "아오 (AO)",
    summary: "네이비 포니테일 · 차분하고 다정한 패션 모델",
    tip: "‘모델 촬영’으로 검색하면 런웨이, 룩북, 뷰티 캠페인과 피팅 컷을 찾을 수 있습니다. AO-NEW61과 AO-NEW62는 같은 피팅 구도에서 니트와 베스트를 비교합니다."
  },
  sion: {
    title: "시온 (SION)",
    summary: "실버화이트 단발 · 무뚝뚝하고 가끔 새어 나오는 표정",
    tip: "SI-NEW51과 SI-NEW61은 같은 비커 구도에서 셔츠·베스트와 몸에 맞는 리브드 니트를 비교합니다. 같은 시드와 설정에서 상의에 따른 실루엣 차이를 볼 수 있습니다."
  },
  minty: { title: "민티 (MINTY)", summary: "애쉬민트 트윈 로우번 · 장난을 먼저 거는 타입" }
};

const SECTIONS = {
  semireal: {
    sera: { title: "SERA (반실사 MAIN OC)", summary: "백금발 · 루비 적안 · 은색 십자가 목걸이" },
    sera_training: {
      title: "SERA 재학습",
      summary: "생성 프롬프트와 학습 캡션 초안",
      tip: "기존 SERA 기준 이미지를 ComfyUI 워크플로에 연결해 생성합니다. 학습 캡션은 최종 이미지의 실제 구도·의상·배경에 맞춰 확인하세요."
    },
    rin: {
      title: "RIN (린)",
      summary: "크림슨 레이어드 컷 · 금안 · 모토 재킷",
      tip: "RIN31은 작업대 하이앵글 전신, RIN32는 측면 로우앵글, RIN33은 스포츠카 하이앵글 전신의 생성 확인 컷입니다. 기존 NijiSIS 세팅에서 비교할 때 이 카드부터 사용하세요."
    },
    sena: {
      title: "SENA (세나)",
      summary: "피치핑크 보브 · 청록 눈 · 금빛 해 모양 핀",
      // 배지·레시피는 세나 성공 컷의 `반실사 (다크니스)` 표기를 그대로 둔다(2026-12-05 사용자 결정).
      // 카드 본문은 v35 이관 3장과 v47 협업 TASK-07 6장 모두 `NijiSIS, masterpiece, very aesthetic, ` 문법이다.
      recipe: {
        label: "반실사 (다크니스)",
        title: "세나 · Krea 2 다크니스",
        items: [
          { k: "베이스 모델", v: "Krea 2" },
          { k: "화풍 LoRA", v: "Krea 2 다크니스 · 생성에 사용한 강도" },
          { k: "스텝 / CFG / 샘플러", v: "세나 성공 컷의 워크플로 설정" },
          { k: "해상도", v: "카드별 2:3 또는 3:2" }
        ],
        tip: "SENA01은 참고 컷의 레몬 소다와 코스터 장면입니다. 카드 본문 전체를 다크니스 워크플로의 Positive에 붙이세요."
      }
    },
    gaon: { title: "가온 (GAON)", summary: "다크 체스넛 웨이브 · 헤이즐 그린 · 차분한 타입" },
    others: { title: "Others (반실사)", summary: "다른 인물 · SERA LoRA OFF" }
  },  korean: {
    others: { title: "Others", summary: "한국인 모델 · 35mm 직광 플래시 & 서울 스트릿 에디토리얼" }
  },
  lineart: {
    ...LINEART_ACTORS,
    noeul: { title: "노을 (NOEUL)", summary: "코퍼 오렌지 울프컷 · 앰버 · 버닝오렌지 포인트 스트릿 댄서" },
    others: { title: "Others (선화)", summary: "원색 팝아트 포인트 · 다른 인물" }
  },
  prettyline: {
    noa: {
      title: "노아 (NOA)",
      summary: "흑발 롱웨이브 · 코발트 블루 · 화이트 3색 선화 모델",
      tip: "노아 전용 화이트 3색 선화 프롬프트입니다. 마스터피스 0.9 / 멜랑콜리 0.8 / 모치즈키 0.7 · 2:3 (1.0 MP) 세팅에 맞춰져 있습니다."
    },
    vera: {
      title: "베라 (VERA)",
      summary: "플래티넘 롱직모 · 에메랄드 그린 · 화이트 3색 선화 모델",
      tip: "베라 전용 화이트 3색 선화 프롬프트입니다. 마스터피스 0.9 / 멜랑콜리 0.8 / 모치즈키 0.7 · 2:3 (1.0 MP) 세팅에 맞춰져 있습니다."
    },
    kira: { title: "키라 (KIRA)", summary: "흑발 롱보브와 실버 이너컬러 · 크림슨 포인트" },
    sein: { title: "세인 (SEIN)", summary: "흑발 롱스트레이트 · 실버 그레이 · 프러시안 블루 포인트" },
    random: { title: "랜덤 캐릭터", summary: "화이트 배경 3색 선화 · 다양한 헤어/포인트 컬러 조합" }
  },
  cinematic: {
    others: { title: "Others", summary: "필요 시 요청용 비워둠 (마스터피스 0.8 / 멜랑콜리 0.7)" }
  },
  anime: {
    others: { title: "Others", summary: "시험용 컷과 캐릭터 미확인 컷" }
  },
  colorline: {
    dain: { title: "다인 (DAIN)", summary: "색연필선화 · 도예 공방 · 일상 화보" },
    hayun: { title: "하윤 (HAYUN)", summary: "색연필선화 · 연한 밀색 롱헤어 · 코랄 포인트 일상 화보" },
    yuha: { title: "유하 (YUHA)", summary: "색연필선화 · 애쉬브라운 포니테일 · 앰버 포인트" },
    mireu: { title: "미르 (MIREU)", summary: "색연필선화 · 블랙 허쉬컷 · 딥틸 포인트" },
    makima: {
      title: "마키마 (MAKIMA)",
      summary: "붉은 브레이드 · 고리 눈 · 일상 5컷",
      tip: "기성 애니·게임 캐릭터는 일반 모드 전용입니다. 성인 카탈로그에는 넣지 않습니다."
    },
    reze: { title: "레제 (REZE)", summary: "보랏빛 묶은 머리 · 초록 눈 · 일상 5컷" },
    shiroko: { title: "시로코 (SHIROKO)", summary: "은발 · 늑대 귀 · 일상 5컷" },
    jane: { title: "제인 도 (JANE DOE)", summary: "애쉬그레이 장발 · 붉은 눈 · 일상 5컷" }
  },
  insta: {
    daily: { title: "한국인 실사(인스타) 일상 40", summary: "한국인 20대 여성 · 아이스 아메리카노·밤거리 플래시·거울 셀카·0.5배 하이앵글·코인세탁방·한복 산책·야구장 · 인스타 업로드용" }
  },
  rofan: {
    eve: {
      title: "이브 (EVE)",
      summary: "버건디 웨이브 · 아몬드형 황금 눈 · 로판웹툰체 일상 9컷",
      tip: "협업 TASK-04 일반 로판 일상 3컷과 TASK-10 6컷, 합계 9컷입니다. `@irt_5433` 헤더·테일과 잠금 문구를 그대로 쓰고, 성인 카드는 성인 모드에서 봅니다."
    },
    noel: {
      title: "노엘 (NOEL)",
      summary: "플래티넘 실버 컬 · 회록 눈 · 로판웹툰체 일상 8컷",
      tip: "협업 TASK-04 일반 로판 일상 2컷과 TASK-10 6컷, 합계 8컷입니다. `@irt_5433` 헤더·테일과 잠금 문구를 그대로 쓰고, 성인 카드는 성인 모드에서 봅니다."
    },
    risa: { title: "리사 (RISA)", summary: "애쉬블론드 크라운 브레이드 · 페일 그린 · 과부 후작부인" },
    arin: { title: "아린 (ARIN)", summary: "오번 사이드 브레이드 · 그레이 · 기사 가문의 딸" }
  },
};

const WORK_STYLES = ["cinematic", "anime"];

// ── 작품 도감(v93, 2026-12-10) ───────────────────────────────────────────────
// 세린 부장 지시: 「80명+ 캐릭터가 평면으로 나열돼 찾기 어렵다. 작품별로 묶고, 작품 안에서
// 캐릭터·상황/원작/전투/성인 태그로 바로 걸러라.」 그래서 카라 애니메 화면 위에 작품 → 캐릭터 →
// 장면 태그 3단 탐색을 둔다. 색인은 `src/work-index.js`가 들고, 여기서는 그리기만 한다.
// 「전체 작품」 보기는 state.section에 이 값을 넣어 쓴다(작품 목록 피커에는 넣지 않는다).
const ALL_WORKS_SECTION = "work:__all__";

function isWorkGallerySection(section = state.section) {
  return section === ALL_WORKS_SECTION;
}

// 작품 도감을 쓰는 화면인가 — 카라 애니메(일반·성인)만. 업로드 3용도·화보·제작실은 제외.
function showsWorkBrowser() {
  return !isWallpaperPage() && !isUploadMenu() && WORK_STYLES.includes(state.style);
}

// 지금 화면에서 보이는 작품(카드가 한 장이라도 있는 작품).
function getVisibleWorks(style = state.style, adult = state.adult) {
  const works = adult ? ADULT_WORK_CATALOG : WORK_CATALOG;
  return works.filter(work => (work[style] ?? []).length > 0);
}

function workTitleOfCard(item) {
  if (isWorkGallerySection()) return item.workTitle ?? "";
  const work = WORKS_BY_ID[state.section] ?? ADULT_WORKS_BY_ID[state.section];
  return work?.title ?? "";
}

// 성인 카탈로그에만 있는 OC(v76). 일반 모드에서는 카드가 없으므로 메뉴에서 숨긴다.
const ADULT_ONLY_SECTIONS = {
  semireal: ["gaon"],
  lineart: ["noeul"],
  prettyline: ["sein"],
  colorline: ["yuha", "mireu"],
  rofan: ["risa", "arin"]
};const NEW_WORK_TARGET = "new-work";

// ── 카라 애니메(v73) 확장 카드 병합 ─────────────────────────────────────────────
// 하리 님 지시(2026-12-09): 카라 애니메 캐릭터 전원 20컷 이상 + 성인(19+) 10컷 이상 + 인물 추가.
// `src/prompts-anime-v73.js`는 생성기(`scripts/generate-anime-v73.mjs`)가 만든 데이터다.
// 작업 목록(WORK_CATALOG·ADULT_WORK_CATALOG)에 합쳐 화풍 화면·X 업로드·성인 모드가 같은 카드를 본다.
function mergeAnimeWorks(target, extraWorks, style = "anime") {
  for (const extra of extraWorks) {
    const work = target.find(item => item.title === extra.title);
    if (work) {
      work[style] ??= [];
      work[style].push(...extra[style]);
    } else {
      target.push({ title: extra.title, [style]: [...extra[style]] });
    }
  }
}
mergeAnimeWorks(WORK_CATALOG, ANIME_V73_WORKS);
mergeAnimeWorks(ADULT_WORK_CATALOG, ANIME_V73_ADULT_WORKS);
// v75(2026-12-09): 원작 성인 캐릭터 9명 성인 컷 108장. v73 생성기와 별도 파일로 두어
// 생성기를 다시 돌려도 이 배치가 지워지지 않는다.
mergeAnimeWorks(WORK_CATALOG, ANIME_V75_WORKS);
mergeAnimeWorks(ADULT_WORK_CATALOG, ANIME_V75_ADULT_WORKS);
// v92(2026-12-10 성민 님 지시): 원작 의상·배경·전투 재현 카드 + 원작 성인 카드를 별도 파일로 둔다.
// v73·v75와 같은 작품·캐릭터 밑에 이어 붙고, 생성기(v92)를 다시 돌려도 기존 배치는 지워지지 않는다.
mergeAnimeWorks(WORK_CATALOG, ANIME_V92_WORKS);
mergeAnimeWorks(ADULT_WORK_CATALOG, ANIME_V92_ADULT_WORKS);
// v93(2026-12-10 세린 부장 지시): 원작 의상·배경·전투·애니 상황 확장 카드. v73·v75·v92와 같은 방식으로
// 작품·캐릭터 밑에 이어 붙이고, 생성기를 다시 돌려도 기존 배치는 지워지지 않는다. 성인 카드는 없다.
mergeAnimeWorks(WORK_CATALOG, ANIME_V93_WORKS);
// v94(2026-12-10 성민 님 지시 #49930): 원작 성인 솔로 분위기 컷 18장 + 실제 2인(1boy, 1girl)
// 성행위 묘사 컷 26장. 전부 성인 카드라 성인 작품 목록에만 붙인다(일반 화면은 그대로).
mergeAnimeWorks(ADULT_WORK_CATALOG, ANIME_V94_ADULT_WORKS);

// v95(2026-12-10 세린 부장 지시 · Min 님 측 v94와 별도 편성): 성인 확정 캐릭터의 원작 의상·배경
// 성인 솔로 컷과 비노골적 2인(1boy, 1girl) 로맨스 컷. 둘 다 성인 카탈로그에만 붙는다(일반 화면 불변).
mergeAnimeWorks(ADULT_WORK_CATALOG, ANIME_V95_ADULT_WORKS);
mergeAnimeWorks(ADULT_WORK_CATALOG, ANIME_V95_ROMANCE_WORKS);

// v96(2026-12-11 세린 부장 지시): 일반 20컷 미만 캐릭터 전수 보강 + 인기 성인 여캐 6명 추가.
// 일반 보강분은 일반 작품 목록에, 신규 인물의 성인 컷은 성인 작품 목록에만 붙인다.
mergeAnimeWorks(WORK_CATALOG, ANIME_V96_WORKS);
mergeAnimeWorks(ADULT_WORK_CATALOG, ANIME_V96_ADULT_WORKS);

// ── 성인 OC(v76) 확장 카드 병합 ─────────────────────────────────────────────
// 하리 님 지시(2026-12-09): 성인 OC 컷 대량 추가. 루나(@kimhwasu7)가 맡는 12명(세라·린·세나·아오·시온·
// 민티·베라·노아·이브·노엘·다인·하윤)과 겹치지 않도록 `src/prompts-oc-v76.js`에 신규 OC 7명 + 키라 12컷을
// 따로 두고, 화풍별 캐릭터 배열 끝에 합친다. 카드 ID는 `V76-<캐릭터><번호>`이다.
function mergeOcAdult(target, extra) {
  for (const [style, group] of Object.entries(extra)) {
    target[style] ??= {};
    for (const [character, cards] of Object.entries(group)) {
      target[style][character] ??= [];
      target[style][character].push(...cards);
    }
  }
}
mergeOcAdult(ADULT_PROMPT_CATALOG, OC_V76_ADULT);

const WORKS_BY_ID = Object.fromEntries(WORK_CATALOG.map(work => [workId(work.title), work]));
const ADULT_WORKS_BY_ID = Object.fromEntries(ADULT_WORK_CATALOG.map(work => [workId(work.title), work]));

const SHOT_LABELS = {
  closeup: "클로즈업",
  upper: "상반신·무릎",
  full: "전신",
  wide: "와이드",
  mobile: "모바일 배경화면"
};

// 카드 category에는 장면 분류와 제작 배치 이름이 섞여 있다. 배치 이름(`정상앵글 추가 (30)`,
// `확장 패션·일상 (15)`, `LoRA 필수 앵커` 등)은 작업용 메모라 화면에서는 장면 분류로 보여 준다.
// 데이터(prompts*.js)는 그대로 두고 표기만 바꿔, 필터 알약과 카드 배지가 같은 이름을 쓴다.
const BATCH_CATEGORY_LABELS = new Map([
  ["정상앵글 추가 (30)", "정상앵글"],
  ["확장 패션·일상 (15)", "패션·일상"],
  ["확장 야경·시네마틱 (15)", "야경·시네마틱"],
  ["성숙·글래머 확장 (30)", "성숙·글래머"],
  ["성숙·글래머 (4)", "성숙·글래머"],
  ["성숙 스트릿·화보 (20)", "성숙 스트릿·화보"],
  ["글래머·드레스/스트릿 (15)", "글래머·드레스"],
  ["글래머·오피스/화보 (15)", "글래머·오피스"],
  ["글래머·성숙 (8)", "글래머·성숙"],
  ["AO 확장 (30)", "AO"],
  ["SION 확장 (30)", "SION"],
  ["MINTY 확장 (30)", "MINTY"],
  ["MINTY 혀 장난 (20)", "MINTY"],
  ["신규 50", "신규"],
  ["새 포즈 10", "새 포즈"],
  ["일상 추가 10", "일상"],
  ["LoRA 필수 앵커", "필수 앵커"],
  ["볼륨·밝기 개선 (3)", "화보"],
  ["배너·바탕화면 (비학습용)", "배너·바탕화면"],
  ["KIRA 선화 (12)", "KIRA 선화"]
]);

function categoryLabel(category) {
  if (!category) return "";
  const mapped = BATCH_CATEGORY_LABELS.get(category);
  if (mapped) return mapped;
  // 남은 수량 괄호(`SION (12)` 등)는 표기에서만 지운다.
  return category.replace(/\s*\(\d+\)$/, "");
}

const STORAGE_KEYS = {
  navigation: "sera_studio_nav_v3",
  wallpaperNavigation: "sera_studio_wallpaper_nav_v1",
  catalogReturn: "sera_studio_catalog_return_v1",
  page: "sera_studio_page_v1",
  models: "sera_studio_models_v1",
  prompts: "sera_studio_custom_prompts_v3",
  checked: "sera_studio_checked_v2",
  adult: "sera_studio_adult_v1",
  adultMix: "sera_studio_adult_mix_v1",
  // 성민 님 전용 프롬프트 제작실(2026-12-09). 이 키 하나에만 저장하고 서버로 보내지 않는다.
  // 카탈로그 직접 추가(`sera_studio_custom_prompts_v3`)와도 섞지 않는다.
  workspace: "sera_studio_workspace_v1",
  // 뮤즈 전용 공간(v101, 2026-12-11). 카탈로그·성민 님 제작실과 겹치지 않는 전용 키 하나뿐이다.
  // 저장소 슬롯 `src/prompts-muse.js`(빈 틀)와는 별개로, 화면에서 저장한 카드만 이 키에 들어간다.
  muse: "sera_studio_muse_v1"
};

const WALLPAPER_PURPOSE_FILTERS = [
  ["all", "전체"],
  ["mobile", "모바일 9:16"],
  ["desktop", "PC·태블릿 16:9"],
  ["photobook", "화보집 2:3"]
];

const STYLE_RECIPES = {
  semireal: {
    label: "반실사 (NijiSIS)",
    title: "Krea 2 반실사 (NijiSIS) 권장 세팅",
    items: [
      { k: "베이스 모델", v: "순정 Krea 2 Turbo 또는 다시와.safetensors" },
      { k: "LoRA 1 (바깥)", v: "화질미감강화_마스터피스 (1.3 ~ 1.5)" },
      { k: "LoRA 2 (안쪽)", v: "감성색감_멜랑콜리 (1.0)" },
      { k: "LoRA 3 (안쪽)", v: "스트릿팝애니_니지시스 (1.0)" },
      { k: "샘플러 / 스텝", v: "Steps 8 · CFG 1.0 · euler / simple" },
      { k: "업스케일", v: "4배 애니샤프 → 0.50" }
    ],
    tip: "RIN, Others, 커스텀 OC는 SERA LoRA를 끈 상태에서 사용합니다. 하이앵글 편향을 막기 위해 자동 프리픽스에서 zidiusArt를 제외했습니다."
  },
  korean: {
    label: "한국인",
    title: "한국인 · Krea 2 35mm 직광 플래시 / 필름 세팅",
    items: [
      { k: "베이스 모델", v: "순정 Krea 2 Turbo 또는 다시와.safetensors" },
      { k: "LoRA 1 (바깥)", v: "화질미감강화_마스터피스 (1.3 ~ 1.5)" },
      { k: "LoRA 2 (안쪽)", v: "감성색감_멜랑콜리 (1.0)" },
      { k: "LoRA 3 (안쪽)", v: "스트릿팝애니_니지시스 (1.0)" },
      { k: "샘플러 / 스텝", v: "Steps 8 · CFG 1.0 · euler / simple" },
      { k: "해상도 / 업스케일", v: "2:3 (832×1248) · 4배 애니샤프" }
    ],
    tip: "SERA LoRA는 반드시 끈 상태에서 사용하세요. 성수·한남·홍대 35mm 직광 플래시와 자연광 필름 20컷이 아이레벨/살짝 로우앵글 기준으로 맞춰져 있습니다."
  },
  lineart: {
    label: "카라선화",
    title: "카라선화 · Krea 2 ComfyUI 세팅",
    items: [
      { k: "UNET / VAE", v: "공식터보_NVFP4 + 애니전용_색감보정VAE" },
      { k: "LoRA 1 (바깥)", v: "화질미감강화_마스터피스 (1.50)" },
      { k: "LoRA 2 (안쪽)", v: "감성색감_멜랑콜리 (1.00)" },
      { k: "LoRA 3 (안쪽)", v: "날카로운원색_모치즈키화풍 (1.00)" },
      { k: "샘플러 / 스텝", v: "Steps 8 · CFG 1.0 · euler / simple" },
      { k: "해상도 / 업스케일", v: "9:16 (1.0 MP) · 4배 애니샤프" }
    ],
    tip: "아오는 코발트, 시온은 시안, 민티는 민트를 배경이나 주요 소품에 씁니다."
  },
  prettyline: {
    label: "예쁜선화",
    title: "예쁜선화 · Krea 2 확정 세팅 (노아·베라·랜덤)",
    items: [
      { k: "UNET / CLIP / VAE", v: "공식터보_NVFP4 + qwen3vl_4b + 애니전용_색감보정VAE" },
      { k: "화질미감강화_마스터피스", v: "0.9" },
      { k: "감성색감_멜랑콜리", v: "0.8" },
      { k: "날카로운원색_모치즈키화풍", v: "0.7" },
      { k: "스텝 / CFG / 샘플러", v: "8 steps · CFG 1.0 · euler / simple" },
      { k: "기본 해상도 / 업스케일", v: "2:3 (1.0 MP) · 4배 애니샤프" }
    ],
    tip: "순백 배경 + 얇은 잉크 선 + 1개 포인트 컬러(화이트 3색) 확정 세팅입니다. zidiusArt·스파이럴 눈 없이 본문 전체를 Positive에 붙이세요."
  },
  cinematic: {
    label: "시네마틱 반실사",
    title: "Krea 2 Turbo · ComfyUI 확정 세팅",
    items: [
      { k: "확산 모델", v: "애니반실사(Krea2)_무검열터보_다시와.safetensors (또는 공식터보_NVFP4)" },
      { k: "CLIP · krea2", v: "qwen3vl_4b_fp8_scaled.safetensors" },
      { k: "VAE", v: "애니(Anima)전용_색감보정VAE.safetensors" },
      { k: "스타일 LoRA · 적용 순서", v: "화질미감강화_마스터피스 0.80 → 감성색감_멜랑콜리 0.70" },
      { k: "스텝 / CFG / 샘플러", v: "8 steps · CFG 1.0 · euler / simple" },
      { k: "기본 해상도 / 업스케일", v: "832×1248 · 4배 애니샤프 (선택)" }
    ],
    tip: "작품 카드는 단일 물리 광원과 동적 구도, 재질별 반사광을 사용합니다. SERA LoRA를 끄고 본문 전체를 Positive에 붙이세요."
  },
  anime: {
    label: "카라 애니메 (Krea 2 Anime-tuned)",
    title: "카라2-애니메 · Krea 2 Anime-tuned (Turbo v1.0) · 9장 테스트 확정 세팅",
    items: [
      { k: "확산 모델 · 단독 Turbo", v: "카라2-애니메.safetensors (= krea2_anime_tuned_turbo_fp8_scaled.safetensors) · 8 steps 권장" },
      { k: "LoRA 1 · 기본", v: "실사(Krea2)전용_화질미감강화_마스터피스 (0.5)" },
      { k: "LoRA 2 · 기본", v: "실사(Krea2)전용_감성색감_멜랑콜리 (0.3)" },
      { k: "대안 · 고대비·분위기 테스트", v: "화질미감강화_마스터피스 (1.0) + 감성색감_멜랑콜리 (0.5)" },
      { k: "대안 · 선명한 컷", v: "마스터피스 0.5 단독 (멜랑콜리 OFF · 캐릭터 중심)" },
      { k: "하이브리드 (선택)", v: "raw 0→2 steps · CFG 2.5 → turbo 2→8 steps · CFG 1.0" },
      { k: "CLIP / VAE", v: "qwen3vl_4b_fp8_scaled.safetensors · qwen_image_vae.safetensors" },
      { k: "ModelSamplingFlux", v: "fixed shift 1.15 (base_shift = max_shift = 1.15)" },
      { k: "스텝 / CFG / 샘플러", v: "8GB VRAM 권장 단독 Turbo · 8 steps · CFG 1.0 · euler / simple" },
      { k: "Anima (가끔)", v: "기존 Anima(호세키) 카드·세팅은 보조 옵션으로 유지" },
      { k: "프롬프트 문법", v: "anime illustration of ... 자연어 문장 + -tag 제외 태그 (capgen 포맷)" }
    ],
    tip: "2026-12-05 9장 테스트로 마스터피스 0.5 + 멜랑콜리 0.3을 기본으로 확정했습니다. 차분한 색·깨끗한 선이 좋고, 더 선명한 캐릭터 컷은 마스터피스 0.5 단독으로 뽑으세요. 2026-12-10에는 신규 LoRA 조합 테스트 옵션으로 마스터피스 1.0 + 멜랑콜리 0.5(합산 1.5)를 추가했습니다 — 대비와 색온도가 강해지고 배경 여백이 무거워지므로 인물 중심 고대비·분위기 컷에만 쓰고, 기본값 0.5+0.3은 그대로 둡니다. 기존 Anima(호세키) 카드는 가끔 쓰는 보조 옵션으로 그대로 남아 있고, 단부루 태그 문법이라 이 모델에서는 색이 뭉칠 수 있습니다. 네거티브는 쓰지 않고 -tag 제외 태그로 뺍니다."
  },
  colorline: {
    label: "색연필선화",
    title: "Krea 2 · flyx3 Colorful Line Art 세팅",
    items: [
      { k: "확산 모델", v: "애니반실사(Krea2)_공식터보_NVFP4.safetensors (또는 무검열터보)" },
      { k: "CLIP / VAE", v: "qwen3vl_4b_fp8_scaled · 애니(Anima)전용_색감보정VAE" },
      { k: "화풍 LoRA", v: "Colorful_Line_Art_Krea2.safetensors (1.00)" },
      { k: "화질미감강화_마스터피스", v: "0.80 ~ 1.00" },
      { k: "감성색감_멜랑콜리", v: "0.00 ~ 0.30 (0.30 권장 · 여백 극대화 시 OFF)" },
      { k: "스텝 / CFG / 샘플러", v: "8 steps · CFG 1.0 · euler / simple · Clip Skip 2" },
      { k: "해상도", v: "2:3 (832×1248) · 1.0 MP" }
    ],
    tip: "트리거 워드 Colorful Line Art를 맨 앞에 두고, partially colored, color trace, clean white paper background로 여백을 살립니다. 네거티브는 쓰지 않습니다. 기성 애니·게임 캐릭터(마키마·레제·시로코·제인 도)는 일반 모드 전용 일상 컷으로만 넣고, 오리지널 하윤·다인만 성인 카탈로그에 둡니다."
  },
  insta: {
    label: "한국인 실사(인스타)",
    title: "실사 무검열터보 리얼포토 · Krea 2 Turbo + RawGirl v3.0",
    items: [
      { k: "베이스 모델", v: "krea2_turbo_1.0.safetensors (realistic photography)" },
      { k: "CLIP / 스텝", v: "qwen3vl_4b_fp8_scaled · 8 steps · CFG 1.0 · euler / simple" },
      { k: "LoRA 1 (메인)", v: "RawGirl [Krea2] v3.0 (0.70)" },
      { k: "LoRA 2 (질감)", v: "Real Skin | Pores (0.50 ~ 0.70 · r3alsk1n)" },
      { k: "LoRA 3 (폰카)", v: "Casual Smartphone Realism (0.70 ~ 1.00 · casualphone_x7)" },
      { k: "해상도 / 옵션", v: "2:3 (832×1248) · prompt_enhance: false" }
    ],
    tip: "가짜 보케·스튜디오 조명·뷰티 리터치를 넣지 않고 렌즈·플래시·피부 질감을 자연어로 적습니다. 거울 셀카는 거울에 비치는 범위를 프레임 안에서 정합니다."
  },
  rofan: {
    label: "로판웹툰체",
    title: "Krea 2 · irt_5433 (로판/웹툰체) 세팅",
    items: [
      { k: "베이스 모델", v: "애니반실사(Krea2)_무검열터보_다시와.safetensors" },
      { k: "트리거", v: "@irt_5433, irt_5433 style" },
      { k: "화풍 LoRA", v: "irt_5433 style Krea2 v1 EP8 (0.8 ~ 1.0 · 단독 0.9 ~ 1.0)" },
      { k: "화질미감강화_마스터피스", v: "0.8 ~ 1.0" },
      { k: "감성색감_멜랑콜리", v: "0.0 ~ 0.3" },
      { k: "Shift / 스텝", v: "Shift 6.0 · 8 steps · CFG 1.0 · euler / simple" },
      { k: "해상도", v: "2:3 (832×1248) · 1.0 MP" }
    ],
    tip: "트리거 @irt_5433, irt_5433 style로 시작하고 soft rofan manhwa illustration, delicate cel shading, luminous anime eyes를 고정합니다. 네거티브는 쓰지 않습니다."
  },
  upload: {
    label: "업로드 카드",
    title: "업로드 카드 · 화풍별 공식 헤더·테일 (제목에 [용도 · 화풍 · LoRA 강도])",
    items: [
      { k: "제목 표기", v: "[용도 · 화풍 · LoRA 강도] 제목 — 예: [포스타입 · 반실사 · LoRA 1.3]" },
      { k: "베이스 · 샘플러", v: "Krea 2 Turbo · 8 steps · CFG 1.0 · euler / simple" },
      { k: "해상도", v: "2:3 (1024×1536) · prompt_enhance: false" },
      { k: "반실사 카드", v: "화질미감강화_마스터피스 1.3 + 감성색감_멜랑콜리 0.8~1.0 (SERA LoRA OFF)" },
      { k: "실사 카드", v: "RawGirl [Krea2] v3.0 0.70 + Real Skin 0.50~0.70" },
      { k: "네거티브", v: "비워 둠 (CFG 1.0에서는 사실상 무효)" }
    ],
    tip: "제목의 LoRA 숫자는 CHECKPOINT_LORA_MATCHING.md §1의 화풍별 첫 LoRA 기본값입니다(반실사 1.3 · 실사 0.7 · 카라선화 1.5 · 예쁜선화 0.9 · 색연필선화 1.0 · 로판웹툰체 0.9 · 카라 애니메 0.5). 카라 애니메는 마스터피스 0.5 + 멜랑콜리 0.3이 기본이고, 선명한 캐릭터 컷은 마스터피스 0.5 단독입니다(1.3/1.0은 반실사 전용). 카드 화풍에 맞춰 전체 LoRA 체인을 이 레시피에서 확인하세요. 포스타입은 25컷 전량 세나(SENA) 고정(유료 12 + 맛보기 1 + 17+ 4 + 성인 8)이고 카드마다 `복사 (세나 생성용)`과 `판매용 복사 (인물 제외)` 두 벌입니다, 크랙은 B안 51컷(1:1 슬롯 36 + 엔딩 6 + 17+ 3 + 성인 6) + C안 57컷(1:1 슬롯 42 + 엔딩 6 + 17+ 3 + 성인 6) = 108컷입니다(엔딩은 1,005×1,490 세로 · 크롭 금지). X 업로드는 일반·성인 카탈로그 전체를 화풍 → 모델·캐릭터별로 모아 보고, 그 위에 X 전용 신작 64컷(전연령 42 · 17+ 12 · 성인 10)을 같은 화풍·캐릭터 밑에 더합니다. 17+·성인 카드는 열자마자 함께 보이고, 상단 성인 포함 스위치로 19+ 카드를 숨길 수 있습니다."
  }
};

const state = {
  style: "semireal",
  section: "sera",
  page: "catalog",
  adult: false,
  // 성인(19+) 카드를 함께 보는 스위치. 화보·업로드 3용도에서는 기본 ON이고,
  // `state.adult`는 '성인 카탈로그' 화면 자체를 뜻한다(두 값은 서로 다른 축이다).
  adultMix: true,
  lastSections: {},
  lastWallpaperSections: {},
  catalogReturn: null,
  filter: "all",
  // X 업로드 화면의 두 축 — 화풍(1단)과 모델·캐릭터(2단). 화면을 열 때마다 초기화한다.
  xStyle: "semireal",
  xChar: "all",
  // 작품 도감(v93) — 카라 애니메에서 고른 캐릭터·장면 태그, 작품 갤러리 접기 여부.
  // 작품(state.section)을 바꾸면 캐릭터·태그를 초기화한다. X 업로드의 작품 묶음 필터는 xWork.
  workChar: "all",
  workKind: "all",
  workGalleryOpen: true,
  lastWorkSection: null,
  xWork: "all",
  search: "",
  lastRandomPromptId: null,
  customModels: [],
  customPrompts: [],
  checked: {},
  // 성민 님 전용 제작실의 화면 상태(검색·필터·수정 중인 카드). 내용은 localStorage에서 읽는다.
  workspace: { items: [], filter: "all", search: "", editingId: null },
  // 뮤즈 전용 공간(v101)의 화면 상태. 카탈로그·제작실과 별개의 화면이며,
  // 화면에서 저장한 카드는 전용 localStorage 키(STORAGE_KEYS.muse)에만 둔다.
  muse: { items: [], filter: "all", search: "", editingId: null },
  // 제작실 레퍼런스(화풍 접두·접미 · 애니메 캐릭터 묘사)의 화면 상태
  // quickStyle·quickChar는 작성 폼 안 「빠른 레퍼런스」에서 고른 화풍·캐릭터다(2026-12-09).
  workspaceRef: { styleFilter: "all", charWork: "all", charSearch: "", quickStyle: "", quickStyleSearch: "", quickChar: "", quickCharSearch: "" },
  // 「만화 연재」 화면 상태 — 고른 시리즈와 접어 둔 회차. 카탈로그·제작실과 분리된 네 번째 화면이다.
  // 화풍은 시리즈 기본 화풍 하나만 쓰므로 화면 상태로 두지 않는다(v88).
  comic: { series: "wizotaku", closedEps: [] },
  // 「포맷 템플릿」 화면 상태(v85) — 고른 그룹과 슬롯 입력값. 본문의 [CHARACTER] 같은
  // 대괄호 자리를 이 값이 바꿔 복사된다. 입력값은 저장하지 않고 화면에만 둔다.
  format: { group: "outfit", values: { CHARACTER: "", OUTFIT: "", STYLE_VECTOR: "", LOCATION: "" } }
};

function isWallpaperPage() {
  return state.page === "wallpaper";
}

// 성민 님 전용 프롬프트 제작실 화면인가. 카탈로그·화보와 별개의 세 번째 화면이다.
function isWorkspacePage() {
  return state.page === "workspace";
}

// 뮤즈 전용 공간(v101) 화면인가. 상단 `🎨 뮤즈 전용` 토글의 상태가 곧 이 화면이다.
// 카탈로그·화보·제작실과 완전히 분리된 독립 화면이다.
function isMusePage() {
  return state.page === "muse";
}

// 「만화 연재(만화 제작실)」 화면인가. 2026-12-09 하리 님 지시로 상단 메뉴에 신설했다.
function isComicPage() {
  return state.page === "comic";
}

// 「포맷 템플릿」 화면인가(v85, 2026-12-10). 카탈로그·제작실·만화와 별개의 화면이다.
function isFormatPage() {
  return state.page === "format";
}

// 화보·배경화면 페이지는 전연령 40장과 성인 세트 12장을 처음부터 함께 보여 준다.
// `성인 포함` 스위치를 끄면 전연령 40장만 남는다(v69, 2026-12-08 하리 님 지시).
const WALLPAPER_MIXED_CATALOG = (() => {
  const merged = {};
  for (const source of [WALLPAPER_CATALOG, WALLPAPER_ADULT_CATALOG]) {
    for (const [style, groups] of Object.entries(source)) {
      merged[style] ??= {};
      for (const [section, list] of Object.entries(groups)) {
        merged[style][section] = [...(merged[style][section] ?? []), ...list];
      }
    }
  }
  return merged;
})();

function getWallpaperCatalog() {
  return state.adultMix ? WALLPAPER_MIXED_CATALOG : WALLPAPER_CATALOG;
}

function getWallpaperCharacters() {
  return WALLPAPER_CHARACTERS;
}

// 업로드 3용도(포스타입·크랙·X)에 있는가 — 여기서는 성인 카드가 늘 기본으로 함께 보인다.
function isUploadMenu() {
  return !isWallpaperPage() && state.style === "upload" && !!UPLOAD_PROMPT_CATALOG[state.section];
}

// ── X 업로드 (2026-12-08 전면 개편) ─────────────────────────────────────────────
// 하리 님 지시: 「왜 크랙, X, 포스타입이 '업로드용'으로 묶여 있냐?」「X 업로드는 배경화면·크랙·
// 포스타입을 제외한 전체 카탈로그를 화풍별 → 모델·캐릭터별로 골라 쓰는 화면이어야 한다.」
// 그래서 X 화면은 세 출처를 한 화풍 아래 모아 보여 준다.
//   ① 일반 카탈로그 `PROMPT_CATALOG[style]`  ② 성인 카탈로그 `ADULT_PROMPT_CATALOG[style]`
//   ③ X 신작 `UPLOAD_PROMPT_CATALOG.x`(카드 category가 화풍 이름)
const X_STYLES = [
  ["semireal", "반실사"],
  ["lineart", "카라선화"],
  ["prettyline", "예쁜선화"],
  ["anime", "카라 애니메"],
  ["colorline", "색연필선화"],
  ["rofan", "로판웹툰체"],
  ["insta", "실사"]
];
const X_STYLE_CATEGORY = Object.fromEntries(X_STYLES.map(([id, label]) => [id, label]));
const X_STYLE_IDS = X_STYLES.map(([id]) => id);

// 캐릭터 키 → 화면에 보이는 이름. 우리 화풍 모델은 카탈로그 섹션 id, 애니·게임 캐릭터는
// 카드 DNA의 캐릭터 태그를 그대로 슬러그로 쓴다(이름을 지어내지 않는다).
const X_CHAR_KOREAN = {
  sera: "세라", rin: "린", sena: "세나", ao: "아오", sion: "시온", minty: "민티", kira: "키라",
  gaon: "가온", noeul: "노을", sein: "세인", yuha: "유하", mireu: "미르", risa: "리사", arin: "아린",
  noa: "노아", vera: "베라", hayun: "하윤", dain: "다인", eve: "이브", noel: "노엘",
  insta: "인스타 실사",
  others: "기타 모델", random: "랜덤 캐릭터", daily: "한국인 실사 일상",
  kafka: "카프카", "raiden-shogun": "라이덴 쇼군", raiden: "라이덴 쇼군", makima: "마키마",
  "yor-forger": "요르 포저", yor: "요르 포저",
  reze: "레제", power: "파워", "2b": "2B", n2b: "2B", "tifa-lockhart": "티파", "jane-doe": "제인 도", jane: "제인 도",
  arlecchino: "아를레키노", arle: "아를레키노", ai: "호시노 아이", furina: "푸리나", navia: "나비아", "hu-tao": "호두", ganyu: "감우",
  mualani: "무알라니", "yae-miko": "야에 미코", "hoshimi-miyabi": "호시미 미야비",
  "ellen-joe": "엘렌 조", "burnice-white": "버니스", "evelyn-chevalier": "에블린 슈발리에",
  acheron: "아케론", "black-swan": "블랙 스완", firefly: "반디", robin: "로빈", sparkle: "스파클",
  himeko: "히메코", "hoshino-ai": "호시노 아이", "kurokawa-akane": "쿠로카와 아카네",
  frieren: "프리렌", fern: "페른", ubel: "위벨", "mikasa-ackerman": "미카사 아커만",
  "artoria-pendragon": "아르토리아", ishtar: "이슈타르", "jeanne-d-arc": "잔느 얼터",
  "jeanne-d-arc-alter": "잔느 얼터", "shinobu-kocho": "시노부", "kanroji-mitsuri": "칸로지 미츠리",
  "kitagawa-marin": "키타가와 마린", "kusanagi-motoko": "쿠사나기 모토코", "faye-valentine": "페이 발렌타인",
  camellya: "카멜리아", changli: "장리", yinlin: "음림", "the-shorekeeper": "쇼어키퍼",
  surtr: "수르트", texas: "텍사스", aqua: "아쿠아", darkness: "다크니스", wiz: "위즈", yunyun: "융융",
  "violet-evergarden": "바이올렛", "gotoh-hitori": "고토 히토리", "nishikigi-chisato": "니시키기 치사토",
  maomao: "마오마오", "kugisaki-nobara": "쿠기사키 노바라", "zen-in-maki": "젠인 마키",
  "niijima-makoto": "니지마 마코토", "asuna-sao": "아스나 (SAO)", "asuna-blue-archive": "아스나 (블루 아카이브)", asuna: "아스나 (블루 아카이브)",
  "zero-two": "제로투", "jeanne-d-arc-alter": "잔느 얼터", "katsuragi-misato": "미사토",
  shiroko: "시로코", "hoshino-blue-archive": "호시노 (블루 아카이브)", "misono-mika": "미카", aris: "아리스",
  "asuma-toki": "토키", "hayase-yuuka": "유우카", "tsukatsuki-rio": "리오",
  "souryuu-asuka-langley": "아스카", "ayanami-rei": "레이 아야나미", "katsuragi-misato": "미사토",
  himeno: "히메노",
  esdeath: "에스데스", "astra-yao": "아스트라 야오", rapi: "라피", modernia: "모더니아",
  scathach: "스카사하", aerith: "에어리스", "aerith-gainsborough": "에어리스", dehya: "데히야",
  clorinde: "클로린드", jade: "제이드", chisha: "치샤",
  yelan: "야란", xianyun: "한운", "ruan-mei": "완매", jingliu: "경류",
  "tsukishiro-yanagi": "츠키시로 야나기", zani: "젠니"
};

// 같은 캐릭터가 카드 문법마다 다른 키로 잡히지 않도록(태그 DNA / K2 자연어 DNA / X 신작 접두)
// 별칭을 하나로 모은다.
const X_CHAR_ALIASES = {
  yor: "yor-forger", jane: "jane-doe", n2b: "2b", ai: "hoshino-ai", hoshino: "hoshino-blue-archive",
  "aerith-gainsborough": "aerith", "jeanne-d-arc": "jeanne-d-arc-alter",
  raiden: "raiden-shogun", arle: "arlecchino", misato: "katsuragi-misato", tifa: "tifa-lockhart",
  jeanne: "jeanne-d-arc-alter",
  // v100: 시노부 두 벌 통합 — 옛 태그(`kochou shinobu`)를 쓰는 레거시 카드도 한 키로 모은다.
  "kochou-shinobu": "shinobu-kocho",
  // 아스나는 작품이 다르다 — 블루 아카이브와 SAO를 한 키로 묶지 않는다(v93).
  asuna: "asuna-blue-archive"
};

function xSlug(text) {
  return String(text).toLowerCase().replace(/\\/g, "").replace(/\([^)]*\)/g, " ")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function xAnimeCharacterKey(card) {
  // v83(2026-12-10): 본문이 문단(`\n\n`)으로 나뉘어 있어도 캐릭터를 읽도록 줄바꿈을 공백으로 편다.
  const body = card.body.replace(/\s*\n+\s*/g, " ");
  const nl = body.match(/^anime illustration of ([^,]+?)(?: from [^,]+)?, /);
  // v95: 2인 로맨스 컷은 `1boy, 1girl, hetero, <태그>,` 헤더를 쓴다.
  const tag = body.match(/1girl, solo, ([^,]+)/) ?? body.match(/1boy, 1girl, hetero, ([^,]+)/);
  const raw = (nl ? nl[1] : tag ? tag[1] : "").split(" from ")[0];
  const key = xSlug(raw);
  // 아스나는 블루 아카이브와 SAO 두 사람이다. 카드 본문의 작품 표기(`asuna \\(sao\\)`,
  // `asuna, blue archive`)로 갈라서, X 화면에서도 한 이름으로 섞이지 않게 한다(v93).
  if (key === "asuna" || key === "asuna-blue-archive" || key === "asuna-sao") {
    if (/\bsao\b|sword art online/i.test(body)) return "asuna-sao";
    return "asuna-blue-archive";
  }
  return X_CHAR_ALIASES[key] ?? (key || "others");
}

// X 화면의 캐릭터 → 작품. 80명+ 캐릭터를 작품 묶음으로 먼저 좁히는 데 쓴다(v93).
// 작품 색인(WORK_INDEX)의 캐릭터 태그를 X 키 규칙(xSlug + 별칭)으로 옮겨 만든다.
let xCharWorkIndex = null;
function getXCharWorkIndex() {
  if (xCharWorkIndex) return xCharWorkIndex;
  const map = new Map();
  for (const work of WORK_INDEX) {
    for (const character of work.characters) {
      if (character.key === "others") continue;
      const slug = xSlug(character.key);
      const key = slug === "asuna" ? "asuna-blue-archive" : (X_CHAR_ALIASES[slug] ?? slug);
      map.set(key, { work: work.title, type: work.type });
    }
  }
  xCharWorkIndex = map;
  return map;
}

function xWorkOfCharacter(key) {
  return getXCharWorkIndex().get(key)?.work ?? "자체 OC·기타";
}

function selectXWork(work) {
  state.xWork = state.xWork === work ? "all" : work;
  if (state.xChar !== "all" && state.xWork !== "all" && xWorkOfCharacter(state.xChar) !== state.xWork) {
    state.xChar = "all";
  }
  renderAll();
}

function renderXWorkRow() {
  const row = document.getElementById("nav-x-work-row");
  const picker = document.getElementById("x-work-picker");
  if (!row || !picker) return;
  const show = isXMenu() && state.xStyle === "anime";
  row.hidden = !show;
  // v96 보완(하린 교차검수 P2-7): `hidden` 속성만으로는 `flex` 클래스의 display 가 이겨
  // 빈 `작품` 줄이 남았다. `hidden` 클래스를 함께 걸고, 보일 때만 `flex`를 준다.
  row.classList.toggle("hidden", !show);
  row.classList.toggle("flex", show);
  if (!show) {
    picker.innerHTML = "";
    return;
  }
  const counts = new Map();
  for (const character of getXCharacterList({ ignoreWork: true })) {
    const work = xWorkOfCharacter(character.id);
    counts.set(work, (counts.get(work) ?? 0) + character.count);
  }
  const works = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "ko"));
  const total = [...counts.values()].reduce((sum, count) => sum + count, 0);
  const chips = [
    `<button type="button" data-x-work="all" aria-pressed="${state.xWork === 'all'}" onclick="selectXWork('all')" class="min-h-9 rounded-xl border px-3 py-1.5 text-left text-xs font-semibold transition ${state.xWork === 'all' ? 'border-rose-500/70 bg-rose-600/30 text-white' : 'border-white/10 bg-surface-950 text-slate-300 hover:bg-surface-800 hover:text-white'}">전체 작품 (${total})</button>`,
    ...works.map(([work, count]) => `<button type="button" data-x-work="${escapeHtml(work)}" aria-pressed="${state.xWork === work}" onclick="selectXWork('${escapeHtml(work)}')" class="min-h-9 rounded-xl border px-3 py-1.5 text-left text-xs font-semibold transition ${state.xWork === work ? 'border-rose-500/70 bg-rose-600/30 text-white' : 'border-white/10 bg-surface-950 text-slate-300 hover:bg-surface-800 hover:text-white'}">${escapeHtml(work)} (${count})</button>`)
  ];
  picker.innerHTML = chips.join("");
}

function xCharacterLabel(key) {
  return X_CHAR_KOREAN[key] ?? key.replace(/-/g, " ").replace(/\b\w/g, letter => letter.toUpperCase());
}

let xRowCache = { key: "", rows: [] };

// 화풍 하나의 X 목록 — 일반 + 성인 + X 신작을 카드 ID 중복 없이 합친다.
function getXRows(style = state.xStyle) {
  const cacheKey = `${style}|${state.adultMix}`;
  if (xRowCache.key === cacheKey) return xRowCache.rows;
  const rows = [];
  // 중복 판정은 (출처, ID)로 한다. 성인 카탈로그가 일반 카탈로그와 같은 카드 ID를
  // 쓰기 때문에(예: 일반 SA06 · 성인 SA06) ID만으로 거르면 성인 카드가 조용히 사라진다.
  const seen = new Set();
  // 체크·복사는 카드 하나를 가리키는 토큰으로 한다. 같은 ID를 쓰는 일반·성인 카드가
  // 체크 상태와 복사 대상을 공유하지 않도록, 두 번째부터는 `출처:ID`를 토큰으로 쓴다.
  // (첫 카드는 기존 저장 키를 그대로 유지해 이미 체크해 둔 상태가 살아 있다.)
  const tokens = new Set();
  const push = (card, key, source = "") => {
    if (!card?.body || !card.id) return;
    const dedupeKey = `${source}:${card.id}`;
    if (seen.has(dedupeKey)) return;
    seen.add(dedupeKey);
    let token = card.id;
    if (tokens.has(token)) token = `${source}:${card.id}`;
    tokens.add(token);
    card.xKey = token;
    card.xStyle = style;
    card.group = `xch:${key}`;
    card.character = xCharacterLabel(key);
    rows.push({ card, key });
  };
  if (style === "anime") {
    for (const work of WORK_CATALOG) for (const card of work.anime ?? []) push(card, xAnimeCharacterKey(card), "work");
    if (state.adultMix) for (const work of ADULT_WORK_CATALOG) for (const card of work.anime ?? []) push(card, xAnimeCharacterKey(card), "adult-work");
  } else {
    for (const [id, list] of Object.entries(PROMPT_CATALOG[style] ?? {})) {
      if (id.endsWith("_training")) continue;
      for (const card of list) push(card, id, "catalog");
    }
    if (state.adultMix) {
      for (const [id, list] of Object.entries(ADULT_PROMPT_CATALOG[style] ?? {})) {
        for (const card of list) push(card, id, "adult");
      }
    }
  }
  for (const card of UPLOAD_PROMPT_CATALOG.x ?? []) {
    if (card.category !== X_STYLE_CATEGORY[style]) continue;
    if (!state.adultMix && isAdultRated(card)) continue;
    // 카드 객체의 group은 아래 push가 `xch:<캐릭터>`로 덮어쓰므로, 캐릭터 키는 ID에서 다시 읽는다.
    const key = card.id.replace(/^UP-X-/, "").replace(/\d+$/, "").toLowerCase();
    push(card, X_CHAR_ALIASES[key] ?? key, "xnew");
  }
  xRowCache = { key: cacheKey, rows };
  return rows;
}

function getXStyleCounts() {
  return Object.fromEntries(X_STYLE_IDS.map(id => [id, getXRows(id).length]));
}

// 지금 화풍에서 고를 수 있는 모델·캐릭터 — 처음 나온 순서를 그대로 쓴다.
function getXCharacterList(options = {}) {
  const counts = new Map();
  for (const { key } of getXRows()) counts.set(key, (counts.get(key) ?? 0) + 1);
  const list = [...counts.entries()].map(([id, count]) => ({ id, label: xCharacterLabel(id), count }));
  // 작품 묶음을 고르면 그 작품 캐릭터만 남긴다(v93). 전체 집계(counts)는 그대로 쓴다.
  if (!options.ignoreWork && state.xStyle === "anime" && state.xWork !== "all") {
    return list.filter(character => xWorkOfCharacter(character.id) === state.xWork);
  }
  return list;
}

function selectXStyle(id) {
  state.xStyle = id;
  state.xChar = "all";
  state.xWork = "all";
  state.filter = "all";
  // 화풍을 바꾸면 상단 배지·설명·컷 수도 함께 갱신한다.
  renderAll();
}

function selectXCharacter(id) {
  state.xChar = id;
  renderAll();
}

function isXMenu() {
  return !isWallpaperPage() && state.style === "upload" && state.section === "x";
}

// 성인 카드 표식: 19+는 `adult: true` + `성인` 태그, 17+는 `17+`/`17세급` 태그.
function isAdultRated(card) {
  const tags = card.tags ?? [];
  if (card.adult === true || tags.includes("성인")) return true;
  // 업로드 17+ 카드도 L4/L5를 달기 때문에, 17+ 표식이 있으면 성인으로 세지 않는다.
  if (tags.includes("17+") || tags.includes("17세급")) return false;
  // 성인 카탈로그 카드는 `adult` 플래그 없이 레벨 태그(L4~L6)만 달고 있다.
  return tags.some(tag => /^L[4-6]$/.test(tag));
}

function isSeventeenRated(card) {
  return (card.tags ?? []).some(tag => tag === "17+" || tag === "17세급");
}

// 지금 화면에서 '성인 포함' 스위치가 의미 있는 자리인가(화보·업로드 3용도).
function showsAdultTogether() {
  return isWallpaperPage() || isUploadMenu();
}

function adultContentOn() {
  return showsAdultTogether() ? state.adultMix : state.adult;
}

function getWallpaperSections(style = state.style) {
  const groups = getWallpaperCatalog()[style];
  if (!groups) return {};
  const sections = {};
  for (const [id, list] of Object.entries(groups)) {
    if (!list.length) continue;
    const meta = getWallpaperCharacters()[style]?.[id] ?? {};
    const sets = [...new Set(list.map(card => card.setName))];
    sections[id] = {
      title: `${meta.title ?? id} · ${list.length}장`,
      summary: meta.summary ?? "",
      sets,
      count: list.length,
      tip: `추천 세트 ${sets.length}개 · ${sets.join(", ")}`
    };
  }
  return sections;
}

function getWallpaperPrompts(style = state.style, section = state.section) {
  return getWallpaperCatalog()[style]?.[section] ?? [];
}

function workId(title) {
  return "work:" + title.normalize("NFC").trim().replace(/\s+/g, " ").toLowerCase();
}

function hasCustomPrompts(style, target, adult = state.adult) {
  return state.customPrompts.some(prompt => prompt.style === style && prompt.target === target && !!prompt.adult === adult);
}

// 업로드용 탭은 용도(포스타입·X·크랙) 묶음을 그대로 섹션으로 쓴다. 카드 수는 데이터에서 센다.
function getUploadPrompts(id = state.section) {
  if (id === "x" && isXMenu()) {
    const char = state.xChar;
    return getXRows().filter(({ key }) => char === "all" || key === char).map(({ card }) => card);
  }
  const list = UPLOAD_PROMPT_CATALOG[id] ?? [];
  return state.adultMix ? list : list.filter(card => !isAdultRated(card));
}

// 업로드 메뉴의 작품·캐릭터 구분 (v70, 2026-12-08 하리 님 지시: 크랙=작품별 · X=캐릭터별).
// 포스타입은 한 권짜리 프롬프트북이라 묶음이 없다.
const UPLOAD_GROUP_NOUNS = { crack: "작품", x: "캐릭터" };

function uploadGroupNoun() {
  return UPLOAD_GROUP_NOUNS[state.section] ?? "";
}

function getUploadGroupMeta(id) {
  return UPLOAD_GROUPS?.[state.section]?.find(group => group.id === id) ?? null;
}

function getUploadGroupList(section = state.section) {
  const groups = UPLOAD_GROUPS?.[section];
  if (!groups) return [];
  const cards = getUploadPrompts(section);
  return groups
    .map(group => ({ ...group, count: cards.filter(card => card.group === group.id).length }))
    .filter(group => group.count > 0);
}

function activeUploadGroup() {
  return state.filter.startsWith("group:") ? state.filter.slice(6) : null;
}

function selectUploadGroup(id) {
  state.filter = activeUploadGroup() === id ? "all" : `group:${id}`;
  renderFilters();
  renderPrompts();
}

// 전체 보기에서만 작품·캐릭터 섹션 헤더로 나눠 보여 준다(하나를 고르면 그 묶음만).
function groupUploadPrompts(list) {
  if (isXMenu()) return state.xChar === "all" ? xGroupBlocks(list) : null;
  if (!isUploadMenu() || activeUploadGroup()) return null;
  const groups = getUploadGroupList();
  if (!groups.length) return null;
  const byGroup = new Map(groups.map(group => [group.id, []]));
  for (const item of list) {
    if (byGroup.has(item.group)) byGroup.get(item.group).push(item);
  }
  const blocks = groups
    .map(group => ({ ...group, items: byGroup.get(group.id) }))
    .filter(group => group.items.length > 0);
  return blocks.length ? blocks : null;
}

function uploadGroupBadge(item) {
  if (isXMenu() && item.character) {
    return `<span data-group-badge="${escapeHtml(String(item.group ?? "").replace(/^xch:/, ""))}" class="rounded-md bg-indigo-500/15 border border-indigo-500/30 px-1.5 py-0.5 text-[10px] font-bold text-indigo-300">${escapeHtml(item.character)}</span>`;
  }
  if (!isUploadMenu() || !item.group) return "";
  const group = getUploadGroupMeta(item.group);
  if (!group) return "";
  const label = state.section === "x" ? item.character ?? group.label : group.badge;
  return `<span data-group-badge="${escapeHtml(group.id)}" class="rounded-md bg-indigo-500/15 border border-indigo-500/30 px-1.5 py-0.5 text-[10px] font-bold text-indigo-300">${escapeHtml(label)}</span>`;
}

function renderUploadGroupHeader(group) {
  const noun = uploadGroupNoun();
  return `
    <div data-group-header="${escapeHtml(group.id)}" class="col-span-full mt-2 flex flex-wrap items-end justify-between gap-2 border-b border-white/10 pb-2">
      <div class="min-w-0">
        <h3 class="flex flex-wrap items-center gap-2 text-sm font-bold text-white">
          <span class="rounded-md bg-indigo-500/15 border border-indigo-500/30 px-1.5 py-0.5 text-[10px] font-bold text-indigo-300">${escapeHtml(noun)}</span>
          <span data-group-title>${escapeHtml(group.label)}</span>
          <span class="font-semibold text-slate-400">· ${group.count}컷</span>
        </h3>
        <p class="mt-1 text-[11px] text-slate-500">${escapeHtml(group.note ?? "")}</p>
      </div>
      <button type="button" onclick="selectUploadGroup('${escapeHtml(group.id)}')" class="rounded-xl border border-white/10 bg-surface-900 px-2.5 py-1 text-[11px] font-semibold text-slate-300 transition hover:bg-surface-800 hover:text-white">${escapeHtml(noun)}만 보기</button>
    </div>
  `;
}

// X는 카드 그룹(`xch:<캐릭터>`)을 그대로 섹션으로 쓴다 — 전체 보기에서 캐릭터별로 나뉜다.
function xGroupBlocks(list) {
  const order = [];
  const map = new Map();
  for (const item of list) {
    const key = String(item.group ?? "").replace(/^xch:/, "");
    if (!map.has(key)) {
      map.set(key, []);
      order.push(key);
    }
    map.get(key).push(item);
  }
  return order.map(key => ({ id: key, label: xCharacterLabel(key), count: map.get(key).length, items: map.get(key) }));
}

function renderXGroupHeader(group) {
  return `
    <div data-group-header="${escapeHtml(group.id)}" class="col-span-full mt-2 flex flex-wrap items-end justify-between gap-2 border-b border-white/10 pb-2">
      <h3 class="flex flex-wrap items-center gap-2 text-sm font-bold text-white">
        <span class="rounded-md bg-indigo-500/15 border border-indigo-500/30 px-1.5 py-0.5 text-[10px] font-bold text-indigo-300">캐릭터</span>
        <span data-group-title>${escapeHtml(group.label)}</span>
        <span class="font-semibold text-slate-400">· ${group.count}컷</span>
      </h3>
      <button type="button" onclick="selectXCharacter('${escapeHtml(group.id)}')" class="rounded-xl border border-white/10 bg-surface-900 px-2.5 py-1 text-[11px] font-semibold text-slate-300 transition hover:bg-surface-800 hover:text-white">캐릭터만 보기</button>
    </div>
  `;
}

// ── 작품 도감 그리기 (v93) ────────────────────────────────────────────────────
let workBrowserCache = { key: "", rows: [] };

function getWorkBrowserRows() {
  // 직접 추가한 카드가 생기면 캐시를 버린다(새 작품 칸이 바로 서야 한다).
  const cacheKey = `${state.style}|${state.adult}|${state.customPrompts.length}`;
  if (workBrowserCache.key === cacheKey) return workBrowserCache.rows;
  const rows = getVisibleWorks().map(work => {
    const cards = work[state.style] ?? [];
    const counts = workCharacterCounts(work.title, cards);
    // v100: kinds를 WORK_SCENE_KINDS에서 만든다 — 손으로 적던 때 romance 집계만 빠져 있었다.
    const kinds = Object.fromEntries(WORK_SCENE_KINDS.map(kind => [kind.id, 0]));
    for (const card of cards) for (const kind of sceneKindsOfCard(card)) kinds[kind] = (kinds[kind] ?? 0) + 1;
    const characters = [...counts.entries()]
      .map(([key, count]) => ({ key, count, label: characterLabelOf(work.title, key) }))
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, "ko"));
    return {
      title: work.title,
      sectionId: workId(work.title),
      entry: workIndexEntry(work.title),
      total: cards.length,
      characters,
      characterCount: characters.filter(character => character.key !== "others").length,
      kinds,
      adult: cards.filter(isAdultRated).length
    };
  });
  // 직접 추가한 카드만 있는 작품(새 작품 등록)도 작품 칸으로 세운다.
  const known = new Set(rows.map(row => row.sectionId));
  for (const prompt of state.customPrompts) {
    if (prompt.style !== state.style || !!prompt.adult !== state.adult) continue;
    if (known.has(prompt.target)) continue;
    const cards = getPrompts(state.style, prompt.target);
    if (!cards.length) continue;
    const kinds = Object.fromEntries(WORK_SCENE_KINDS.map(kind => [kind.id, 0]));
    for (const card of cards) for (const kind of sceneKindsOfCard(card)) kinds[kind] = (kinds[kind] ?? 0) + 1;
    const title = WORKS_BY_ID[prompt.target]?.title ?? prompt.workTitle ?? prompt.target;
    rows.push({
      title,
      sectionId: prompt.target,
      entry: workIndexEntry(title),
      total: cards.length,
      characters: [],
      characterCount: 0,
      kinds,
      adult: cards.filter(isAdultRated).length,
      isCustom: true
    });
    known.add(prompt.target);
  }
  workBrowserCache = { key: cacheKey, rows };
  return rows;
}

// 작품으로 묶이지 않는 `others` 카드(작품 미확인·시험 컷)도 작품 카드 한 칸으로 둔다.
// v96에서 상단 작품 줄을 없앴으므로, 이 칸이 없으면 그 카드들은 화면에서 갈 곳이 없다.
function othersWorkRow() {
  const catalog = state.adult ? ADULT_PROMPT_CATALOG : PROMPT_CATALOG;
  const cards = catalog?.[state.style]?.others ?? [];
  if (!cards.length) return null;
  const kinds = Object.fromEntries(WORK_SCENE_KINDS.map(kind => [kind.id, 0]));
  for (const card of cards) for (const kind of sceneKindsOfCard(card)) kinds[kind] = (kinds[kind] ?? 0) + 1;
  return {
    title: "Others",
    sectionId: "others",
    entry: null,
    total: cards.length,
    characters: [],
    characterCount: 0,
    kinds,
    adult: cards.filter(isAdultRated).length,
    isOthers: true
  };
}

function selectWorkChar(key) {
  state.workChar = state.workChar === key ? "all" : key;
  renderWorkBrowser();
  renderPrompts();
  renderFilters();
}

function selectWorkKind(kind) {
  state.workKind = state.workKind === kind ? "all" : kind;
  renderWorkBrowser();
  renderPrompts();
  renderFilters();
}

function toggleWorkGallery() {
  state.workGalleryOpen = !state.workGalleryOpen;
  renderWorkBrowser();
}

function selectAllWorks() {
  if (isWorkGallerySection()) {
    // 돌아갈 작품: 이전에 보던 작품이 있으면 그 작품, 없으면 첫 작품.
    const fallback = state.lastWorkSection && getVisibleWorks().some(work => workId(work.title) === state.lastWorkSection)
      ? state.lastWorkSection
      : workId(getVisibleWorks()[0]?.title ?? "");
    state.section = fallback;
  } else {
    state.lastWorkSection = state.section;
    state.section = ALL_WORKS_SECTION;
  }
  state.workChar = "all";
  state.workKind = "all";
  state.filter = "all";
  renderAll();
  window.scrollTo({ top: 0 });
}

function renderWorkBrowser() {
  const panel = document.getElementById("work-browser");
  if (!panel) return;
  if (!showsWorkBrowser()) {
    panel.hidden = true;
    return;
  }
  panel.hidden = false;
  const rows = getWorkBrowserRows();
  const allView = isWorkGallerySection();
  const stat = document.getElementById("work-browser-stat");
  const totalCards = rows.reduce((sum, row) => sum + row.total, 0);
  const characterTotal = rows.reduce((sum, row) => sum + row.characterCount, 0);
  // v96 보완(2026-12-11 하린 교차검수 P2-5): 도감에는 `Others` 칸이 서는데 헤더 집계에서
  // 그 컷이 빠져 있었다. Others 컷을 합계에 넣고, 합계가 어디서 왔는지 함께 적는다.
  const othersRow = othersWorkRow();
  const otherCards = othersRow?.total ?? 0;
  if (stat) {
    stat.textContent = otherCards
      ? `${rows.length}작품 · ${characterTotal}캐릭터 · ${totalCards + otherCards}컷 (Others ${otherCards}컷 포함)`
      : `${rows.length}작품 · ${characterTotal}캐릭터 · ${totalCards}컷`;
  }
  const desc = document.getElementById("work-browser-desc");
  if (desc) {
    desc.textContent = allView
      ? "모든 작품을 한 번에 작품별로 펼칩니다. 작품 카드를 누르면 그 작품만 봅니다."
      : "작품 카드를 누르면 그 작품만 보고, 아래 캐릭터·장면 태그로 바로 좁혀집니다.";
  }
  const toggle = document.getElementById("work-browser-toggle");
  if (toggle) {
    toggle.setAttribute("aria-pressed", String(state.workGalleryOpen));
    toggle.textContent = state.workGalleryOpen ? "작품 도감 접기" : "작품 도감 펼치기";
  }
  const allButton = document.getElementById("work-all-btn");
  if (allButton) {
    allButton.setAttribute("aria-pressed", String(allView));
    allButton.textContent = allView ? "작품 하나로 돌아가기" : "전체 작품 모아 보기";
  }

  const grid = document.getElementById("work-browser-grid");
  if (grid) {
    grid.hidden = !state.workGalleryOpen;
    const gridRows = othersRow ? [othersRow, ...rows] : rows;
    grid.innerHTML = gridRows.map(row => {
      const active = !allView && state.section === row.sectionId;
      const chips = row.characters.filter(character => character.key !== "others").slice(0, 4)
        .map(character => `<span class="rounded bg-surface-950/80 px-1 py-0.5 text-[9.5px] text-slate-400">${escapeHtml(character.label)}</span>`)
        .join("");
      const more = row.characterCount > 4
        ? `<span class="rounded bg-surface-950/80 px-1 py-0.5 text-[9.5px] text-slate-500">+${row.characterCount - 4}</span>`
        : "";
      return `
        <button type="button" data-work-card="${escapeHtml(row.sectionId)}" aria-pressed="${active}" onclick="selectSection('${state.style}', '${escapeHtml(row.sectionId)}')"
          class="min-w-0 rounded-xl border px-2.5 py-2 text-left transition ${active ? 'border-indigo-400/70 bg-indigo-600/20' : 'border-white/10 bg-surface-950 hover:border-white/25 hover:bg-surface-850'}">
          <div class="flex items-center justify-between gap-1">
            <span class="rounded bg-surface-900 px-1 py-0.5 text-[9.5px] font-bold ${row.isOthers ? 'text-fuchsia-300' : row.entry?.type === '게임' ? 'text-sky-300' : 'text-fuchsia-300'}">${escapeHtml(row.isOthers ? '기타' : row.entry?.type ?? '작품')}</span>
            <span class="shrink-0 text-[9.5px] text-slate-500">${row.total}컷</span>
          </div>
          <div class="mt-1 truncate text-[12px] font-bold ${active ? 'text-white' : 'text-slate-200'}">${escapeHtml(row.title)}</div>
          <div class="mt-0.5 text-[9.5px] leading-relaxed text-slate-500">캐릭터 ${row.characterCount} · 원작 ${row.kinds.original} · 전투 ${row.kinds.battle} · 성인 ${row.adult}</div>
          <div class="mt-1 flex flex-wrap gap-1">${chips}${more}</div>
        </button>`;
    }).join("");
  }

  // 캐릭터 줄 — 작품 하나를 골랐을 때만. 「전체 작품」에서는 작품 카드가 그 역할을 한다.
  const charRow = document.getElementById("work-character-row");
  const kindRow = document.getElementById("work-kind-row");
  const list = allView ? [] : getCurrentPrompts();
  const charCounts = new Map();
  for (const item of list) {
    const key = characterKeyOfCard(workTitleOfCard(item), item);
    charCounts.set(key, (charCounts.get(key) ?? 0) + 1);
  }
  if (charRow) {
    const characters = [...charCounts.entries()]
      .map(([key, count]) => ({ key, count, label: characterLabelOf(workTitleOfCard(list[0] ?? {}), key) }))
      .filter(character => character.count > 0)
      .sort((a, b) => (a.key === "others") - (b.key === "others") || b.count - a.count);
    charRow.hidden = allView || characters.length === 0;
    charRow.classList.toggle("hidden", charRow.hidden);
    charRow.classList.toggle("flex", !charRow.hidden);
    charRow.innerHTML = charRow.hidden ? "" : [
      `<span class="shrink-0 text-[10.5px] font-semibold text-slate-500">캐릭터</span>`,
      `<button type="button" data-char-chip="all" aria-pressed="${state.workChar === 'all'}" onclick="selectWorkChar('all')"
        class="rounded-lg border px-2 py-0.5 text-[11px] font-semibold transition ${state.workChar === 'all' ? 'border-indigo-400/70 bg-indigo-600/30 text-white' : 'border-white/10 bg-surface-950 text-slate-300 hover:bg-surface-800 hover:text-white'}">전체 캐릭터 (${list.length})</button>`,
      ...characters.map(character => `<button type="button" data-char-chip="${escapeHtml(character.key)}" aria-pressed="${state.workChar === character.key}" onclick="selectWorkChar('${escapeHtml(character.key)}')"
        class="rounded-lg border px-2 py-0.5 text-[11px] font-semibold transition ${state.workChar === character.key ? 'border-indigo-400/70 bg-indigo-600/30 text-white' : 'border-white/10 bg-surface-950 text-slate-300 hover:bg-surface-800 hover:text-white'}">${escapeHtml(character.label)} (${character.count})</button>`)
    ].join("");
  }
  if (kindRow) {
    // 장면 태그는 캐릭터 좁힘과 별개로 센다 — 성인은 연령 표식이라 따로 둔다.
    const basis = list.length ? list.filter(item => state.workChar === "all" || characterKeyOfCard(workTitleOfCard(item), item) === state.workChar) : [];
    const kindCounts = new Map(WORK_SCENE_KINDS.map(kind => [kind.id, 0]));
    for (const item of basis) for (const kind of sceneKindsOfCard(item)) kindCounts.set(kind, (kindCounts.get(kind) ?? 0) + 1);
    const adultCount = basis.filter(isAdultRated).length;
    const chips = WORK_SCENE_KINDS.filter(kind => kind.id === "all" || kindCounts.get(kind.id) > 0)
      .map(kind => {
        const active = state.workKind === kind.id;
        const count = kind.id === "all" ? basis.length : kindCounts.get(kind.id);
        return `<button type="button" data-kind-chip="${kind.id}" aria-pressed="${active}" onclick="selectWorkKind('${kind.id}')"
          class="rounded-lg border px-2 py-0.5 text-[11px] font-semibold transition ${active ? 'border-amber-400/70 bg-amber-500/25 text-white' : 'border-white/10 bg-surface-950 text-slate-300 hover:bg-surface-800 hover:text-white'}">${escapeHtml(kind.label)} (${count})</button>`;
      });
    if (adultCount) {
      chips.push(`<button type="button" data-kind-chip="adult" aria-pressed="${state.workKind === 'adult'}" onclick="selectWorkKind('adult')"
        class="rounded-lg border px-2 py-0.5 text-[11px] font-semibold transition ${state.workKind === 'adult' ? 'border-rose-400/70 bg-rose-600/30 text-white' : 'border-white/10 bg-surface-950 text-slate-300 hover:bg-surface-800 hover:text-white'}">🔞 성인 (${adultCount})</button>`);
    }
    kindRow.hidden = basis.length === 0;
    kindRow.classList.toggle("hidden", kindRow.hidden);
    kindRow.classList.toggle("flex", !kindRow.hidden);
    kindRow.innerHTML = kindRow.hidden ? "" : [
      `<span class="shrink-0 text-[10.5px] font-semibold text-slate-500">장면</span>`,
      ...chips
    ].join("");
  }
}

// 「전체 작품 모아 보기」 — 카드 목록을 작품별로 나눈 블록.
function groupWorkPrompts(list) {
  if (!isWorkGallerySection()) return null;
  const order = [];
  const map = new Map();
  for (const item of list) {
    const title = item.workTitle ?? "";
    if (!map.has(title)) {
      map.set(title, []);
      order.push(title);
    }
    map.get(title).push(item);
  }
  if (order.length <= 1) return null;
  return order.map(title => ({
    id: workId(title),
    label: title,
    count: map.get(title).length,
    note: `${map.get(title).filter(isAdultRated).length}성인 · ${map.get(title).filter(item => sceneKindsOfCard(item).includes('original')).length}원작 · ${map.get(title).filter(item => sceneKindsOfCard(item).includes('battle')).length}전투`,
    items: map.get(title)
  }));
}

function renderWorkGroupHeader(group) {
  return `
    <div data-work-header="${escapeHtml(group.id)}" class="col-span-full mt-2 flex flex-wrap items-end justify-between gap-2 border-b border-indigo-400/20 pb-2">
      <h3 class="flex flex-wrap items-center gap-2 text-sm font-bold text-white">
        <span class="rounded-md border border-indigo-500/30 bg-indigo-500/15 px-1.5 py-0.5 text-[10px] font-bold text-indigo-300">작품</span>
        <span data-work-title>${escapeHtml(group.label)}</span>
        <span class="font-semibold text-slate-400">· ${group.count}컷</span>
        <span class="text-[10px] font-normal text-slate-500">${escapeHtml(group.note)}</span>
      </h3>
      <button type="button" onclick="selectSection('${state.style}', '${escapeHtml(group.id)}')" class="rounded-xl border border-white/10 bg-surface-900 px-2.5 py-1 text-[11px] font-semibold text-slate-300 transition hover:bg-surface-800 hover:text-white">작품만 보기</button>
    </div>`;
}

// 카라 애니메 LoRA 배지 — 카드 메타(`lora` 또는 제목)의 LoRA 강도를 그대로 읽는다(v93).
// v92 성인 카드 12장은 마스터피스 1.0 + 멜랑콜리 0.5 조합이라 `LoRA 1.0`으로 표시된다.
function animeLoraBadge(item) {
  const text = `${item?.lora ?? " "} ${item?.title ?? " "}`;
  const match = text.match(/LoRA\s*(\d+\.\d+)/i);
  return match ? `LoRA ${match[1]}` : "LoRA 0.5";
}

// 카드에 붙는 캐릭터 배지 — 작품 안에서 누구 컷인지 바로 보이게.
function workCharacterBadge(item) {
  const title = workTitleOfCard(item);
  if (!title) return "";
  const key = characterKeyOfCard(title, item);
  const label = characterLabelOf(title, key);
  const tone = key === "others"
    ? "border-white/10 bg-surface-800 text-slate-400"
    : "border-indigo-500/30 bg-indigo-500/15 text-indigo-200";
  return `<span data-character-badge="${escapeHtml(key)}" class="rounded-md border ${tone} px-1.5 py-0.5 text-[10px] font-bold">${escapeHtml(label)}</span>`;
}

function getUploadSections() {
  const sections = {};
  for (const id of Object.keys(UPLOAD_PROMPT_CATALOG)) {
    const list = getUploadPrompts(id);
    if (!list.length) continue;
    const meta = UPLOAD_CHARACTERS[id] ?? {};
    sections[id] = {
      title: `${meta.title ?? id} · ${list.length}`,
      summary: meta.summary ?? ""
    };
  }
  return sections;
}

function getSections(style, includeOtherStyles = false) {
  if (isWallpaperPage() && !includeOtherStyles) return getWallpaperSections(style);
  if (style === "upload" && !includeOtherStyles) return getUploadSections();
  const adultOnly = state.adult && !includeOtherStyles;
  const base = adultOnly
    ? Object.fromEntries(Object.entries(SECTIONS[style] ?? {}).filter(([id]) =>
      ADULT_PROMPT_CATALOG[style]?.[id]?.length || hasCustomPrompts(style, id)))
    // v76 신규 성인 전용 OC는 일반 모드 메뉴에 빈 탭으로 서지 않는다.
    : Object.fromEntries(Object.entries(SECTIONS[style] ?? {}).filter(([id]) =>
      !ADULT_ONLY_SECTIONS[style]?.includes(id) || PROMPT_CATALOG[style]?.[id]?.length || hasCustomPrompts(style, id)));
  if (!WORK_STYLES.includes(style)) return base;

  const sections = { ...base };
  const works = adultOnly ? ADULT_WORKS_BY_ID : WORKS_BY_ID;
  for (const [id, work] of Object.entries(works)) {
    if (includeOtherStyles || work[style]?.length) sections[id] = work;
  }
  for (const { style: promptStyle, target, workTitle, adult } of state.customPrompts) {
    if (adultOnly && !adult) continue;
    if (workTitle && (promptStyle === style || includeOtherStyles)) {
      sections[target] ??= WORKS_BY_ID[target] ?? { title: workTitle };
    }
  }
  return sections;
}

function readStored(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

function writeStored(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    showToast("브라우저에 저장하지 못했습니다.");
    return false;
  }
}

function readModels() {
  const models = readStored(STORAGE_KEYS.models);
  return Array.isArray(models) ? models : [];
}

function readPrompts() {
  const prompts = readStored(STORAGE_KEYS.prompts);
  if (!Array.isArray(prompts)) return [];
  return prompts.map(prompt => {
    if (prompt.style === "prettyline" && Object.hasOwn(LINEART_ACTORS, prompt.target)) {
      return { ...prompt, style: "lineart" };
    }
    if (prompt.target !== "main") return prompt;
    return { ...prompt, target: prompt.style === "lineart" ? "kira" : "sera" };
  });
}

function readChecks() {
  const checked = readStored(STORAGE_KEYS.checked);
  if (checked && typeof checked === "object" && !Array.isArray(checked)) {
    return Object.fromEntries(Object.entries(checked).map(([key, value]) => [
      key.replace(/^(ao|sion|minty)_prettyline_(?=MY-)/, "$1_lineart_"), value
    ]));
  }
  return Object.fromEntries(PRECHECKED_IDS.map(id => [`sera_semireal_${id}`, true]));
}

function loadState() {
  state.customModels = readModels();
  state.customPrompts = readPrompts();
  state.checked = readChecks();
  state.adult = readStored(STORAGE_KEYS.adult) === true;
  // 저장된 값이 없으면 기본 ON — 업로드·화보를 열면 성인 카드가 처음부터 함께 보인다.
  state.adultMix = readStored(STORAGE_KEYS.adultMix) !== false;

  const savedPage = readStored(STORAGE_KEYS.page);
  state.page = savedPage === "wallpaper" || savedPage === "workspace" || savedPage === "muse" ? savedPage : "catalog";
  state.workspace.items = readWorkspaceItems();
  state.muse.items = readMuseItems();
  const saved = readStored(isWallpaperPage() ? STORAGE_KEYS.wallpaperNavigation : STORAGE_KEYS.navigation);
  if (!saved || !Object.hasOwn(STYLE_RECIPES, saved.style)) return;
  state.style = saved.style;
  state.section = typeof saved.section === "string" ? saved.section : undefined;
}

function selectStyle(style) {
  if (style === state.style) return;
  const map = isWallpaperPage() ? state.lastWallpaperSections : state.lastSections;
  selectSection(style, map[style]);
}

function selectSection(style, section) {
  if (style !== state.style || section !== state.section) {
    state.workChar = "all";
    state.workKind = "all";
  }
  if (section !== ALL_WORKS_SECTION) state.lastWorkSection = section;
  state.style = style;
  state.section = section;
  state.filter = "all";
  renderAll();
  writeStored(isWallpaperPage() ? STORAGE_KEYS.wallpaperNavigation : STORAGE_KEYS.navigation, { style, section: state.section });
  if (window.innerWidth < 1024) toggleMobileSidebar(false);
}

function setPage(page) {
  if (page === state.page) return;
  if (!isWallpaperPage()) {
    state.catalogReturn = { style: state.style, section: state.section };
    writeStored(STORAGE_KEYS.catalogReturn, state.catalogReturn);
  }
  (isWallpaperPage() ? state.lastWallpaperSections : state.lastSections)[state.style] = state.section;
  state.page = page === "wallpaper" ? "wallpaper" : "catalog";
  state.filter = "all";
  writeStored(STORAGE_KEYS.page, state.page);
  if (isWallpaperPage()) {
    const styles = getVisibleStyles();
    if (!styles.includes(state.style)) state.style = styles[0];
    state.section = state.lastWallpaperSections[state.style];
  } else {
    const back = readStored(STORAGE_KEYS.catalogReturn);
    if (back && Object.hasOwn(STYLE_RECIPES, back.style)) {
      state.style = back.style;
      state.section = back.section;
    } else {
      state.section = state.lastSections[state.style];
    }
  }
  renderAll();
}

// 상단 5대 메뉴 (2026-12-08 성민 님 지시): 배경화면 화보용 · 크랙 · 포스타입 · X 업로드 · 성인.
// 일반 화풍별 카탈로그는 그 아래 작은 '일반 화풍 카탈로그' 버튼과 화풍 피커로 들어간다.
const MAIN_MENU_IDS = ["wallpaper", "comic", "crack", "postype", "x", "adult"];
const MAIN_MENU_LABELS = {
  wallpaper: "배경화면 화보용",
  comic: "만화 연재",
  format: "포맷 템플릿",
  crack: "크랙",
  postype: "포스타입",
  x: "X 업로드",
  adult: "성인 카탈로그",
  // 5대 메뉴 밖의 개인 화면이라 버튼에는 넣지 않고 라벨로만 쓴다.
  workspace: "성민 님 제작실",
  muse: "뮤즈 전용 공간"
};

function currentMainMenu() {
  if (isMusePage()) return "muse";
  if (isWorkspacePage()) return "workspace";
  if (isFormatPage()) return "format";
  if (isComicPage()) return "comic";
  if (isWallpaperPage()) return "wallpaper";
  if (state.style === "upload") return UPLOAD_PROMPT_CATALOG[state.section] ? state.section : "";
  if (state.adult) return "adult";
  return "";
}

function renderMainMenu() {
  const active = currentMainMenu();
  for (const button of document.querySelectorAll("[data-main-menu]")) {
    button.setAttribute("aria-pressed", String(button.dataset.mainMenu === active));
  }
  const catalogLink = document.getElementById("catalog-link");
  if (catalogLink) catalogLink.setAttribute("aria-pressed", String(!active));
  const workspaceLink = document.getElementById("workspace-link");
  if (workspaceLink) workspaceLink.setAttribute("aria-pressed", String(active === "workspace"));
  // 뮤즈 전용 공간 토글 — 켜져 있으면(뮤즈 화면이면) ON으로 보인다.
  const museOn = isMusePage();
  const museLink = document.getElementById("muse-link");
  if (museLink) {
    museLink.setAttribute("aria-pressed", String(museOn));
    museLink.setAttribute("aria-checked", String(museOn));
    const museLabel = museLink.querySelector("[data-muse-label]");
    if (museLabel) museLabel.textContent = museOn ? "뮤즈 전용 ON" : "뮤즈 전용 OFF";
  }
  const formatLink = document.getElementById("format-link");
  if (formatLink) formatLink.setAttribute("aria-pressed", String(active === "format"));
  const activeLabel = document.getElementById("main-menu-active-label");
  if (activeLabel) activeLabel.textContent = MAIN_MENU_LABELS[active] ?? "일반 화풍 카탈로그";
}

function openMainMenu(id) {
  // 뮤즈 전용 공간에서 5대 메뉴를 누르면 카탈로그로 돌아간 뒤 그 화면을 연다.
  if (isMusePage()) leaveMuseSpace();
  // 제작실에서 5대 메뉴를 누르면 카탈로그로 돌아간 뒤 그 화면을 연다.
  if (isWorkspacePage()) leaveWorkspace();
  // 「만화 연재」는 카탈로그·화보와 나란한 독립 화면이다.
  if (id === "comic") {
    openComicPage();
    return;
  }
  if (isComicPage()) leaveComic();
  if (isFormatPage()) leaveFormat();
  if (id === "wallpaper") {
    // 5대 메뉴의 화보 버튼은 전연령 40장 + 성인 세트 12장을 함께 연다(성인 포함 기본 ON).
    if (!isWallpaperPage()) setPage("wallpaper");
    else renderAll();
    window.scrollTo({ top: 0 });
    return;
  }
  if (id === "adult") {
    // 업로드 3용도에서 누르면 성인 카탈로그를 새로 연다(성인 포함 스위치와 다른 축).
    const leaving = state.adult && !isWallpaperPage() && state.style !== "upload";
    if (isWallpaperPage()) setPage("catalog");
    if (!leaving && state.style === "upload") {
      state.style = "semireal";
      state.section = state.lastSections.semireal;
    }
    state.adult = !leaving;
    writeStored(STORAGE_KEYS.adult, state.adult);
    state.filter = "all";
    renderAll();
    showToast(leaving ? "일반 프롬프트만 표시합니다." : "성인 카탈로그를 엽니다.");
    window.scrollTo({ top: 0 });
    return;
  }
  if (id === "catalog") {
    if (isWallpaperPage()) setPage("catalog");
    if (state.adult) {
      state.adult = false;
      writeStored(STORAGE_KEYS.adult, false);
    }
    if (state.style === "upload") {
      state.style = "semireal";
      state.section = state.lastSections.semireal;
    }
    state.filter = "all";
    renderAll();
    window.scrollTo({ top: 0 });
    return;
  }
  if (!UPLOAD_PROMPT_CATALOG[id]) return;
  if (isWallpaperPage()) setPage("catalog");
  // v69: 용도를 열 때 state.adult를 강제로 끄지 않는다. 성인·17+ 카드는 카탈로그에 그대로 있고
  // `성인 포함` 스위치(state.adultMix, 기본 ON)가 화면에 함께 보여 준다.
  state.style = "upload";
  state.section = id;
  state.filter = "all";
  state.xStyle = "semireal";
  state.xChar = "all";
  renderAll();
  writeStored(STORAGE_KEYS.navigation, { style: "upload", section: id });
  window.scrollTo({ top: 0 });
}

function toggleWallpaperMode() {
  const entering = !isWallpaperPage();
  setPage(entering ? "wallpaper" : "catalog");
  showToast(entering
    ? "화보·배경화면 판매 카드만 표시합니다."
    : "프롬프트 카탈로그로 돌아왔습니다.");
}

function toggleMobileSidebar(force) {
  const sb = document.getElementById("sidebar");
  const bd = document.getElementById("sidebar-backdrop");
  const open = typeof force === "boolean" ? force : sb.classList.contains("-translate-x-full");
  if (open) {
    sb.classList.remove("-translate-x-full");
    bd.classList.remove("hidden");
  } else {
    sb.classList.add("-translate-x-full");
    bd.classList.add("hidden");
  }
}

function getPrompts(style, section) {
  if (isWallpaperPage()) return getWallpaperPrompts(style, section);
  if (style === "upload") return getUploadPrompts(section);
  // 작품 도감 「전체 작품 모아 보기」 — 모든 작품 카드를 작품 이름표와 함께 한 줄로 폅니다.
  if (section === ALL_WORKS_SECTION) {
    const works = state.adult ? ADULT_WORK_CATALOG : WORK_CATALOG;
    return works.flatMap(work => (work[style] ?? []).map(card => {
      card.workTitle = work.title;
      return card;
    }));
  }
  const target = style === "semireal" && !Object.hasOwn(SECTIONS[style], section) ? "sera" : section;
  const userAdded = state.customPrompts.filter(prompt =>
    prompt.style === style && prompt.target === target && !!prompt.adult === state.adult);
  const builtIn = state.adult
    ? ADULT_WORKS_BY_ID[target]?.[style] ?? ADULT_PROMPT_CATALOG[style]?.[target] ?? []
    : WORKS_BY_ID[target]?.[style] ?? PROMPT_CATALOG[style][target] ?? [];
  return [...userAdded, ...builtIn];
}

function getCurrentPrompts() {
  return getPrompts(state.style, state.section);
}

function getActiveRecipe() {
  if (isWallpaperPage()) return STYLE_RECIPES[state.style];
  return SECTIONS[state.style]?.[state.section]?.recipe ?? STYLE_RECIPES[state.style];
}

// 화면의 카드 하나를 가리키는 토큰. X 업로드에서만 같은 ID의 일반·성인 카드를 가른다.
function promptToken(item) {
  return isXMenu() && item?.xKey ? item.xKey : item?.id;
}

function findPromptByToken(token) {
  const list = getCurrentPrompts();
  return list.find(item => promptToken(item) === token) ?? list.find(item => item.id === token);
}

function checkKey(promptId) {
  // 한 카드의 체크는 보기 방식(성인 포함·성인 카탈로그)과 무관하게 같은 키를 쓴다.
  if (isWallpaperPage()) return `wp_${state.style}_${state.section}_${promptId}`;
  const prefix = state.adult && !isUploadMenu() ? "adult:" : "";
  return `${prefix}${state.section}_${state.style}_${promptId}`;
}

function setAdultMode(on) {
  if (showsAdultTogether()) {
    if (on === state.adultMix) return;
    state.adultMix = on;
    state.filter = "all";
    writeStored(STORAGE_KEYS.adultMix, on);
    renderAll();
    showToast(on
      ? "성인(19+) 카드까지 함께 표시합니다."
      : "성인(19+) 카드를 숨겼습니다. 17+ 카드는 그대로 보입니다.");
    return;
  }
  if (on === state.adult) return;
  state.adult = on;
  state.filter = "all";
  writeStored(STORAGE_KEYS.adult, on);
  renderAll();
  showToast(on ? "성인 프롬프트만 표시합니다." : "일반 프롬프트만 표시합니다.");
}

function renderAdultToggle() {
  const mixed = showsAdultTogether();
  const on = mixed ? state.adultMix : state.adult;
  for (const button of document.querySelectorAll("[data-adult-toggle]")) {
    button.setAttribute("aria-checked", String(on));
    button.querySelector("[data-adult-label]").textContent = mixed
      ? (on ? "성인 포함 ON" : "성인 포함 OFF")
      : (on ? "성인 ON" : "성인 OFF");
  }
}

function getVisibleStyles() {
  if (isWallpaperPage()) {
    return Object.keys(getWallpaperCatalog()).filter(style => Object.keys(getWallpaperSections(style)).length > 0);
  }
  // 화풍 목록에는 순수 화풍만 둔다. `업로드용`은 화풍이 아니라 용도라서 상단 5대 메뉴가 맡는다
  // (2026-12-08 하리 님 지시: 「왜 화풍에 업로드용이 들어가 있냐」).
  return Object.keys(STYLE_RECIPES)
    .filter(style => style !== "upload")
    .filter(style => Object.keys(getSections(style)).length > 0);
}

// 화면에 그리는 카드의 화풍. X 업로드 화면은 state.style이 `upload`라서
// 카드가 들어온 화풍(item.xStyle)을 따로 본다.
function promptStyleOf(item) {
  if (isXMenu() && item?.xStyle) return item.xStyle;
  return state.style;
}

function buildFullPrompt(item) {
  if (isWallpaperPage()) return item.body;
  let body = item.body;
  if (state.style === "semireal" && state.section !== "sera" && state.section !== "others") {
    const cm = state.customModels.find(m => m.id === state.section);
    if (cm && cm.dna) {
      body = SERA_DNA_SHORT_REGEX.test(body)
        ? body.replace(SERA_DNA_SHORT_REGEX, cm.dna)
        : `${cm.dna}, ` + body;
    }
  }
  // 반실사 LoRA 트리거는 복사 경로와 무관하게 항상 붙인다. 카드 본문에 `NijiSIS`가 있으면
  // 그대로 두고, 없으면 앞에 붙인다(세나 섹션 예외를 두지 않는다 — v75).
  // 본문이 이미 `masterpiece, very aesthetic, `로 시작하면(세나) 그 부분을 두 번 쓰지 않는다.
  if (promptStyleOf(item) === "semireal" && !body.startsWith("NijiSIS")) {
    if (/^masterpiece, very aesthetic, /i.test(body)) return `NijiSIS, ${body}`;
    return `NijiSIS, masterpiece, very aesthetic, ${body}`;
  }
  return body;
}


function cleanAnimePromptCore(fullPrompt) {
  return fullPrompt
    .replace(/^masterpiece,\s*best quality,\s*very aesthetic,\s*(?:(?:1girl,\s*solo|1boy,\s*1girl,\s*hetero),\s*)?/i, "")
    .replace(/^masterpiece,\s*/i, "")
    .replace(/top-tier 2D anime illustration,?/gi, "")
    .replace(/modern 2025 anime illustration,?/gi, "")
    .replace(/crisp delicate thin lineart,?/gi, "")
    .replace(/fine wispy lineart,?/gi, "")
    .replace(/refined soft cel and airbrush shading,?/gi, "")
    .replace(/delicate painterly rendering,?/gi, "")
    .replace(/soft luminous skin,?/gi, "")
    .replace(/translucent hair highlights,?/gi, "")
    .replace(/subtle film grain,?/gi, "")
    .replace(/slight chromatic aberration\.?/gi, "")
    .replace(/,?\s*no 3D look\.?/gi, "")
    .replace(/\\\(/g, "(")
    .replace(/\\\)/g, ")")
    .replace(/\s*,\s*,+/g, ", ")
    .replace(/^[,\.\s]+/, "")
    .replace(/\s{2,}/g, " ")
    .replace(/\s+([,.])/g, "$1")
    .trim();
}

function convertAnimeToSemireal(fullPrompt) {
  const core = cleanAnimePromptCore(fullPrompt)
    .replace(/\b(soft\s+)?luminous\s+skin\b/gi, "natural soft matte skin")
    .replace(/\btranslucent\s+skin\b/gi, "natural soft matte skin")
    .replace(/\bglossy\s+skin\b/gi, "natural soft matte skin")
    .replace(/\bglossy\b/gi, "sleek")
    .replace(/\bDazzling rim lighting,?\s*/gi, "soft natural lighting, ")
    .replace(/\bfloating light motes\.?\s*/gi, "")
    .replace(/\s+,/g, ",")
    .replace(/,\s*,/g, ",")
    .replace(/[,\.\s]+$/, "");
  return `NijiSIS, masterpiece, very aesthetic, semi-realistic anime editorial illustration, natural soft matte skin with delicate organic blush, fine silky hair strands, balanced natural photography lighting, rich cinematic depth of field, no plastic sheen, no oily skin. ${core}.`;
}

function convertAnimeToPrettyline(fullPrompt) {
  const core = cleanAnimePromptCore(fullPrompt)
    .replace(/Dazzling rim lighting,?\s*/gi, "")
    .replace(/crisp cool ambient shadows,?\s*/gi, "")
    .replace(/floating light motes\.?\s*/gi, "")
    .replace(/[,\.\s]+$/, "");
  return `${PRETTY_LINEART_STYLE}, monochrome fine black ink lineart illustration, mostly uncolored pure white paper space, minimal delicate pastel accent tint only, crisp thin pen outlines, light ink hatching, zero heavy shading. ${core}, clean airy sketchbook negative space.`;
}

function toggleConvertPanel(promptId) {
  const panel = document.getElementById(`convert-panel-${promptId}`);
  const btn = document.querySelector(`[data-convert-toggle="${promptId}"]`);
  if (!panel || !btn) return;
  const isOpening = panel.hidden;
  panel.hidden = !isOpening;
  btn.setAttribute("aria-expanded", String(isOpening));
  const arrow = btn.querySelector(".convert-arrow");
  if (arrow) arrow.textContent = isOpening ? "▲ 닫기" : "▼ 열기";
}

function copyConvertedPrompt(promptId, targetStyle) {
  const item = getCurrentPrompts().find(p => p.id === promptId);
  if (!item) return;
  const fullPrompt = buildFullPrompt(item);
  const converted = targetStyle === "semireal"
    ? convertAnimeToSemireal(fullPrompt)
    : convertAnimeToPrettyline(fullPrompt);
  const label = targetStyle === "semireal" ? "반실사 (니지시스)" : "예쁜선화";
  copyText(converted, `[${item.id}] ${label} 변환 프롬프트가 복사되었습니다!`);
}

function renderPicker(id, items, selected, onSelect, large = false) {
  const picker = document.getElementById(id);
  const focusedValue = picker.contains(document.activeElement) ? document.activeElement.value : undefined;
  const buttons = items.map(([value, label]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.value = value;
    button.textContent = label;
    button.setAttribute("aria-pressed", String(value === selected));
    button.className = large
      ? "min-h-10 max-w-full break-words rounded-xl border border-white/10 bg-surface-950 px-4 py-2.5 text-left text-sm font-bold text-slate-300 transition hover:bg-surface-800 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-400 aria-pressed:border-rose-500/70 aria-pressed:bg-rose-600/30 aria-pressed:text-white"
      : "min-h-9 max-w-full break-words rounded-xl border border-white/10 bg-surface-950 px-3 py-1.5 text-left text-xs font-semibold text-slate-300 transition hover:bg-surface-800 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-400 aria-pressed:border-indigo-500/60 aria-pressed:bg-indigo-600/25 aria-pressed:text-white";
    button.addEventListener("click", () => onSelect(value));
    return button;
  });
  picker.replaceChildren(...buttons);
  buttons.find(button => button.value === focusedValue)?.focus();
}

function renderNavigation(sections) {
  const { style, section } = state;
  const nav = document.getElementById("section-picker");
  const styleRow = document.getElementById("nav-style-row");
  const styleLabel = document.getElementById("style-picker-label");
  const actorLabel = document.getElementById("actor-picker-label");
  // 크랙·포스타입은 상단 메뉴가 이미 용도를 정했으므로 화풍·용도 서브메뉴를 두지 않는다
  // (2026-12-08 하리 님 지시: 「왜 크랙·X·포스타입이 업로드용으로 묶여 있냐」).
  if (isUploadMenu() && !isXMenu()) {
    nav.hidden = true;
    return;
  }
  nav.hidden = false;
  styleRow.hidden = false;
  if (isXMenu()) {
    // X 업로드 — 1단 화풍, 2단 모델·캐릭터. 둘 다 최상단에서 크게 고른다.
    styleLabel.textContent = "화풍";
    actorLabel.textContent = "캐릭터";
    const counts = getXStyleCounts();
    const styles = X_STYLES.map(([id, label]) => [id, `${label} (${counts[id] ?? 0})`]);
    renderPicker("style-picker", styles, state.xStyle, selectXStyle, true);
    const chars = getXCharacterList();
    const targets = [["all", `전체 캐릭터 (${chars.reduce((sum, char) => sum + char.count, 0)})`],
      ...chars.map(char => [char.id, `${char.label} (${char.count})`])];
    renderPicker("actor-picker", targets, state.xChar, selectXCharacter, true);
    renderXWorkRow();
    return;
  }
  const xWorkRow = document.getElementById("nav-x-work-row");
  if (xWorkRow) {
    xWorkRow.hidden = true;
    xWorkRow.classList.add("hidden");
    xWorkRow.classList.remove("flex");
  }
  const styles = getVisibleStyles().map(id => [id, STYLE_RECIPES[id].label]);
  const targets = Object.entries(sections).map(([id, target]) => [id, target.title]);
  if (style === "semireal") {
    targets.push(...state.customModels.map(model => [model.id, model.name]));
  }
  const actorRow = document.getElementById("nav-actor-row");
  // v96(2026-12-11 세린 부장 지시): 카라 애니메는 상단 네비게이션에 **화풍 탭만** 둔다.
  // 작품(상위) → 인물(하위) → 장면/태그는 아래 작품 도감 한 곳에서만 고른다 — 작품 목록이
  // 상단 줄과 도감 박스에 두 번 나오던 중복을 없앴다.
  if (style === "anime") {
    if (actorRow) {
      actorRow.hidden = true;
      actorRow.classList.add("hidden");
    }
    // 숨긴 줄에 이전 화풍의 작품 버튼이 남지 않게 비운다(화면·스크린리더 모두).
    document.getElementById("actor-picker")?.replaceChildren();
    renderPicker("style-picker", styles, style, selectStyle);
    return;
  }
  if (actorRow) {
    actorRow.hidden = false;
    actorRow.classList.remove("hidden");
  }
  if (isWallpaperPage()) actorLabel.textContent = "캐릭터";
  else if (style === "prettyline") actorLabel.textContent = "목록";
  else if (style === "cinematic") actorLabel.textContent = "작품";
  else actorLabel.textContent = "배우";
  renderPicker("style-picker", styles, style, selectStyle);
  renderPicker("actor-picker", targets, section, target => selectSection(style, target));
}

function renderXHeader(section) {
  const recipe = STYLE_RECIPES.upload;
  const list = getCurrentPrompts();
  const styleLabel = X_STYLE_CATEGORY[state.xStyle] ?? "";
  const charMeta = getXCharacterList().find(char => char.id === state.xChar);
  const badge = document.getElementById("active-style-badge");
  badge.textContent = charMeta ? `${styleLabel} · ${charMeta.label}` : `${styleLabel} · 전체 캐릭터`;
  badge.className = "rounded-md bg-rose-500/15 border border-rose-500/30 px-2 py-0.5 text-[11px] font-bold text-rose-300";
  document.getElementById("active-section-title").textContent = "X 업로드";
  const description = document.getElementById("active-section-desc");
  const adult = list.filter(isAdultRated).length;
  const teen = list.filter(item => isSeventeenRated(item) && !isAdultRated(item)).length;
  // v100: 업로드 화면 요약 줄에도 원작·전투 컷 수를 적는다(작품 도감과 같은 표기).
  const original = list.filter(item => sceneKindsOfCard(item).includes('original')).length;
  const battle = list.filter(item => sceneKindsOfCard(item).includes('battle')).length;
  description.textContent = `${styleLabel} ${list.length}컷 (전연령 ${list.length - adult - teen} · 17+ ${teen} · 성인 19+ ${adult}) · 원작 ${original} · 전투 ${battle} · 위에서 화풍과 캐릭터를 골라 바로 복사하세요. ${section?.summary ?? ""}`;
  description.hidden = false;
  document.getElementById("mobile-active-label").textContent = `X 업로드 · ${styleLabel}${charMeta ? ` · ${charMeta.label}` : ""}`;
  document.getElementById("recipe-enhance-badge").hidden = true;
  const switchBanner = document.getElementById("anime-switch-banner");
  if (switchBanner) switchBanner.hidden = state.xStyle !== "anime";
  document.getElementById("recipe-title").innerHTML = `<span class="h-2 w-2 rounded-full bg-rose-500"></span> ${recipe.title}`;
  document.getElementById("recipe-grid").innerHTML = recipe.items.map(it => `
    <div class="rounded-xl bg-surface-850 border border-white/5 px-3 py-2">
      <div class="text-[10px] text-slate-400">${it.k}</div>
      <div class="text-xs font-medium text-slate-100 mt-0.5 break-all">${it.v}</div>
    </div>
  `).join("");
  document.getElementById("recipe-tip").textContent = recipe.tip;
  document.getElementById("recipe-negative").hidden = true;
  document.getElementById("recipe-negative-text").textContent = "";
}

function renderWallpaperHeader(section) {
  const recipe = STYLE_RECIPES[state.style];
  const meta = getWallpaperCharacters()[state.style]?.[state.section] ?? {};
  const cards = getWallpaperPrompts();
  const adultCards = cards.filter(card => (card.tags ?? []).includes("성인"));
  const sets = [...new Set(cards.map(card => card.setName))];
  const badge = document.getElementById("active-style-badge");
  badge.textContent = adultCards.length ? `${recipe.label} · 화보 + 성인` : `${recipe.label} · 화보`;
  badge.className = adultCards.length
    ? "rounded-md bg-rose-500/15 border border-rose-500/30 px-2 py-0.5 text-[11px] font-bold text-rose-300"
    : "rounded-md bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 text-[11px] font-bold text-amber-300";
  document.getElementById("active-section-title").textContent = `${meta.title ?? state.section} 화보·배경화면`;
  const description = document.getElementById("active-section-desc");
  description.textContent = `${meta.summary ?? ""} · ${cards.length}장 (전연령 ${cards.length - adultCards.length} + 성인 L4~L6 ${adultCards.length}) · 추천 세트 ${sets.length}개 (${sets.join(", ")})`;
  description.hidden = false;
  document.getElementById("mobile-active-label").textContent = `화보·배경화면 · ${meta.title ?? state.section}`;
  document.getElementById("recipe-enhance-badge").hidden = true;
  const switchBanner = document.getElementById("anime-switch-banner");
  if (switchBanner) switchBanner.hidden = true;
  document.getElementById("recipe-title").innerHTML = `<span class="h-2 w-2 rounded-full bg-amber-500"></span> ${recipe.title}`;
  const items = [...recipe.items, { k: "권장 규격", v: "9:16 1080×1920 · 16:9 1920×1080 · 2:3 1200×1800" }];
  document.getElementById("recipe-grid").innerHTML = items.map(it => `
    <div class="rounded-xl bg-surface-850 border border-white/5 px-3 py-2">
      <div class="text-[10px] text-slate-400">${it.k}</div>
      <div class="text-xs font-medium text-slate-100 mt-0.5 break-all">${it.v}</div>
    </div>
  `).join("");
  document.getElementById("recipe-tip").textContent = adultCards.length
    ? `${section?.tip ?? ""} 성인 세트는 L4~L6 규칙(물리적 가림 장치 필수·금지어 0건)을 따르고, 판매용이라 네거티브 프롬프트는 쓰지 않습니다. 위젯·아이콘 자리는 비워 두었습니다. 성인 카드만 따로 보려면 상단 성인 포함 스위치를 끄고 검색·태그로 골라 주세요.`
    : `${section?.tip ?? ""} 판매용 카드라 네거티브 프롬프트는 쓰지 않습니다. 잠금화면·바탕화면은 인물이 위젯·아이콘 자리를 비우도록 구도를 잡았습니다.`;
  document.getElementById("recipe-negative").hidden = true;
  document.getElementById("recipe-negative-text").textContent = "";
}

function renderHeaderAndRecipe(section) {
  if (isWallpaperPage()) return renderWallpaperHeader(section);
  if (isXMenu()) return renderXHeader(section);
  if (isWorkGallerySection() && showsWorkBrowser()) {
    const recipe = getActiveRecipe();
    const badge = document.getElementById("active-style-badge");
    badge.textContent = `${recipe.label} · 전체 작품`;
    badge.className = "rounded-md bg-indigo-500/15 border border-indigo-500/30 px-2 py-0.5 text-[11px] font-bold text-indigo-300";
    const cards = getCurrentPrompts();
    document.getElementById("active-section-title").textContent = "전체 작품 모아 보기";
    const description = document.getElementById("active-section-desc");
    const adult = cards.filter(isAdultRated).length;
    description.textContent = `${getVisibleWorks().length}작품 ${cards.length}컷 (성인 ${adult}) · 작품별로 묶어서 보여 줍니다. 카드를 누르기 전에 작품·캐릭터·장면 태그로 좁혀 보세요.`;
    description.hidden = false;
    document.getElementById("mobile-active-label").textContent = `${recipe.label} · 전체 작품`;
    document.getElementById("recipe-enhance-badge").hidden = true;
    const switchBanner = document.getElementById("anime-switch-banner");
    if (switchBanner) switchBanner.hidden = state.style !== "anime";
    document.getElementById("recipe-title").innerHTML = `<span class="h-2 w-2 rounded-full bg-indigo-500"></span> ${recipe.title}`;
    document.getElementById("recipe-grid").innerHTML = recipe.items.map(it => `
      <div class="rounded-xl bg-surface-850 border border-white/5 px-3 py-2">
        <div class="text-[10px] text-slate-400">${it.k}</div>
        <div class="text-xs font-medium text-slate-100 mt-0.5 break-all">${it.v}</div>
      </div>
    `).join("");
    document.getElementById("recipe-tip").textContent = recipe.tip;
    document.getElementById("recipe-negative").hidden = !recipe.negative;
    document.getElementById("recipe-negative-text").textContent = recipe.negative ?? "";
    return;
  }
  const isSemi = state.style === "semireal" || state.style === "korean" || state.style === "insta";
  const recipe = getActiveRecipe();
  const badge = document.getElementById("active-style-badge");
  badge.textContent = recipe.label;
  badge.className = isSemi
    ? "rounded-md bg-rose-500/15 border border-rose-500/30 px-2 py-0.5 text-[11px] font-bold text-rose-300"
    : "rounded-md bg-indigo-500/15 border border-indigo-500/30 px-2 py-0.5 text-[11px] font-bold text-indigo-300";

  const model = state.customModels.find(item => item.id === state.section);
  const title = section?.title ?? `${model?.name ?? "커스텀"} (커스텀 OC)`;
  const desc = section?.summary ?? model?.summary ?? "";

  document.getElementById("active-section-title").textContent = title;
  const description = document.getElementById("active-section-desc");
  description.textContent = desc;
  description.hidden = !desc;
  document.getElementById("mobile-active-label").textContent = `${recipe.label} · ${title}`;

  const enhanceBadge = document.getElementById("recipe-enhance-badge");
  enhanceBadge.hidden = state.section === "sena";
  const switchBanner = document.getElementById("anime-switch-banner");
  if (switchBanner) switchBanner.hidden = state.style !== "anime";
  enhanceBadge.textContent = state.style === "cinematic" ? "prompt_enhance: false" : "prompt_enhance: false 필수";
  const dotColor = isSemi ? "bg-rose-500" : "bg-indigo-500";
  document.getElementById("recipe-title").innerHTML = `<span class="h-2 w-2 rounded-full ${dotColor}"></span> ${recipe.title}`;
  document.getElementById("recipe-grid").innerHTML = recipe.items.map(it => `
    <div class="rounded-xl bg-surface-850 border border-white/5 px-3 py-2">
      <div class="text-[10px] text-slate-400">${it.k}</div>
      <div class="text-xs font-medium text-slate-100 mt-0.5 break-all">${it.v}</div>
    </div>
  `).join("");
  document.getElementById("recipe-tip").textContent = state.section === "sera"
    ? "기존 카드의 생성 설정입니다. SERA LoRA 재학습 및 비교 설정은 저장소 가이드를 참고하세요."
    : section?.tip ?? recipe.tip;
  document.getElementById("recipe-negative").hidden = !recipe.negative;
  document.getElementById("recipe-negative-text").textContent = recipe.negative ?? "";
}

function renderWallpaperFilters() {
  const list = getWallpaperPrompts();
  const activeCls = "bg-amber-600 text-white border-amber-500";
  const adultCount = list.filter(card => isAdultRated(card)).length;
  const generalCount = list.length - adultCount;
  const ratePills = [
    { id: "rate:all", label: `전연령만 (${generalCount})`, count: generalCount },
    { id: "rate:adult", label: `성인만 (${adultCount})`, count: adultCount }
  ].filter(pill => pill.count > 0);
  const pills = [
    ...WALLPAPER_PURPOSE_FILTERS.map(([id, label]) => {
      const count = id === "all" ? list.length : list.filter(card => card.purpose === id).length;
      return { id: "purpose:" + id, label: `${label} (${count})`, count };
    }).filter(pill => pill.id === "purpose:all" || pill.count > 0),
    ...ratePills
  ];
  document.getElementById("filter-pills").innerHTML = pills.map(p => `
    <button onclick="setFilter('${escapeHtml(p.id)}')"
      class="rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${state.filter === p.id ? activeCls : 'border-white/10 bg-surface-900 text-slate-300 hover:bg-surface-800 hover:text-white'}">
      ${escapeHtml(p.label)}
    </button>
  `).join("");
}

function renderFilters() {
  if (isWallpaperPage()) return renderWallpaperFilters();
  const list = getCurrentPrompts();
  // 「전체 작품」에서는 작품 수만큼 카테고리가 쏟아지므로, 장면 알약은 작품 도감의 장면 줄에 맡긴다.
  const cats = isWorkGallerySection()
    ? []
    : [...new Set(list.map(i => categoryLabel(i.category)))].filter(Boolean);
  const shots = new Set(list.map(item => item.shot));
  // v92: 원작 재현(원작 의상·배경·전투) 카드를 한 번에 골라 보는 알약을 더한다.
  // v100: 전투·액션 태그 알약을 더해 성인·X 업로드 화면에서도 전투 컷만 골라 볼 수 있게 한다.
  const tagPills = ["유혹구도", "행위묘사", "원작 재현", "전투", "액션"].map(tag => {
    const count = list.filter(item => (item.tags || []).includes(tag)).length;
    return count ? { id: "tag:" + tag, label: `${tag} (${count})` } : null;
  }).filter(Boolean);
  const ratePills = isUploadMenu()
    ? [
      { id: "rate:전연령", label: `전연령 (${list.filter(item => !isAdultRated(item) && !isSeventeenRated(item)).length})` },
      { id: "rate:17+", label: `17+ (${list.filter(item => isSeventeenRated(item) && !isAdultRated(item)).length})` },
      { id: "rate:성인", label: `성인 19+ (${list.filter(item => isAdultRated(item)).length})` }
    ].filter(pill => !pill.label.endsWith("(0)"))
    : [];
  // 작품 알약은 크랙에서만 쓴다. X는 화풍·캐릭터를 맨 위 두 줄에서 고르므로 여기에 또 두지 않는다.
  const groupPills = isUploadMenu() && !isXMenu()
    ? getUploadGroupList().map(group => ({ id: `group:${group.id}`, label: `${group.short} (${group.count})` }))
    : [];
  const pills = [
    { id: "all", label: `전체 (${list.length})` },
    ...groupPills,
    ...ratePills,
    ...tagPills,
    ...Object.entries(SHOT_LABELS).filter(([id]) => shots.has(id)).map(([id, label]) => ({ id, label })),
    ...(isXMenu() ? [] : cats.map(c => ({ id: "cat:" + c, label: c })))
  ];
  const activeCls = state.style === "semireal" ? "bg-rose-600 text-white border-rose-500" : "bg-indigo-600 text-white border-indigo-500";
  document.getElementById("filter-pills").innerHTML = pills.map(p => `
    <button onclick="setFilter('${escapeHtml(p.id)}')"
      class="rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${state.filter === p.id ? activeCls : 'border-white/10 bg-surface-900 text-slate-300 hover:bg-surface-800 hover:text-white'}">
      ${escapeHtml(p.label)}
    </button>
  `).join("");
}

function setFilter(f) { state.filter = f; renderFilters(); renderPrompts(); }
function handleSearch(val) {
  state.search = val.trim().toLowerCase();
  document.getElementById("clear-search-btn").classList.toggle("hidden", !state.search);
  renderPrompts();
}
function clearSearch() { document.getElementById("search-input").value = ""; handleSearch(""); }

function getFilteredPrompts() {
  const list = getCurrentPrompts();
  const onlyUnchecked = document.getElementById("only-unchecked").checked;
  const workFilterOn = showsWorkBrowser() && (state.workChar !== "all" || state.workKind !== "all");
  return list.filter(item => {
    // 작품 도감(v93) — 고른 캐릭터·장면 태그로 좁힌다.
    if (workFilterOn) {
      const title = workTitleOfCard(item);
      if (state.workChar !== "all" && characterKeyOfCard(title, item) !== state.workChar) return false;
      if (state.workKind === "adult") {
        if (!isAdultRated(item)) return false;
      } else if (state.workKind !== "all" && !sceneKindsOfCard(item).includes(state.workKind)) {
        return false;
      }
    }
    if (isWallpaperPage()) {
      if (state.filter.startsWith("purpose:") && state.filter !== "purpose:all" && item.purpose !== state.filter.slice(8)) return false;
      if (state.filter === "rate:adult" && !isAdultRated(item)) return false;
      if (state.filter === "rate:all" && isAdultRated(item)) return false;
    } else if (isUploadMenu()) {
      if (state.filter === "rate:성인" && !isAdultRated(item)) return false;
      if (state.filter === "rate:17+" && !(isSeventeenRated(item) && !isAdultRated(item))) return false;
      if (state.filter === "rate:전연령" && (isAdultRated(item) || isSeventeenRated(item))) return false;
      if (state.filter.startsWith("group:") && item.group !== state.filter.slice(6)) return false;
      if (Object.hasOwn(SHOT_LABELS, state.filter) && item.shot !== state.filter) return false;
      if (state.filter.startsWith("cat:") && categoryLabel(item.category) !== state.filter.slice(4)) return false;
      if (state.filter.startsWith("tag:") && !(item.tags || []).includes(state.filter.slice(4))) return false;
    } else {
      if (Object.hasOwn(SHOT_LABELS, state.filter) && item.shot !== state.filter) return false;
      if (state.filter.startsWith("cat:") && categoryLabel(item.category) !== state.filter.slice(4)) return false;
      if (state.filter.startsWith("tag:") && !(item.tags || []).includes(state.filter.slice(4))) return false;
    }

    const key = checkKey(promptToken(item));
    if (onlyUnchecked && state.checked[key]) return false;

    if (state.search) {
      const group = isUploadMenu() && item.group ? getUploadGroupMeta(item.group) : null;
      const hay = `${item.id} ${item.title} ${item.category} ${(item.tags||[]).join(" ")} ${(item.battleTags||[]).join(" ")} ${buildFullPrompt(item)} ${item.caption ?? ""} ${item.work ?? ""} ${item.character ?? ""} ${group?.label ?? ""}`.toLowerCase();
      if (!hay.includes(state.search)) return false;
    }
    return true;
  });
}

function updateWallpaperProgress() {
  const list = getCurrentPrompts();
  const counts = { mobile: 0, desktop: 0, photobook: 0 };
  let checked = 0;
  list.forEach(item => {
    counts[item.purpose] = (counts[item.purpose] ?? 0) + 1;
    if (state.checked[checkKey(promptToken(item))]) checked++;
  });
  const pct = list.length ? Math.min(100, Math.round((checked / list.length) * 100)) : 0;
  document.getElementById("collected-count").textContent = checked;
  document.getElementById("collected-goal").textContent = ` / ${list.length}장`;
  document.getElementById("collected-pct").textContent = pct + "%";
  document.getElementById("progress-bar").style.width = pct + "%";
  document.getElementById("stat-closeup").textContent = counts.mobile;
  document.getElementById("stat-upper").textContent = counts.desktop;
  document.getElementById("stat-full").textContent = counts.photobook;
}

function updateProgress() {
  if (isWallpaperPage()) return updateWallpaperProgress();
  const list = getCurrentPrompts();
  let total = 0, closeup = 0, upper = 0, full = 0;
  const goal = list.length || 1;
  list.forEach(item => {
    const key = checkKey(promptToken(item));
    if (state.checked[key]) {
      total++;
      if (item.shot === "closeup") closeup++;
      else if (item.shot === "upper") upper++;
      else if (item.shot === "full") full++;
    }
  });
  const pct = Math.min(100, Math.round((total / goal) * 100));
  document.getElementById("collected-count").textContent = total;
  document.getElementById("collected-goal").textContent = ` / ${list.length}개`;
  document.getElementById("collected-pct").textContent = pct + "%";
  document.getElementById("progress-bar").style.width = pct + "%";
  document.getElementById("stat-closeup").textContent = closeup;
  document.getElementById("stat-upper").textContent = upper;
  document.getElementById("stat-full").textContent = full;
}

function toggleCheck(promptId) {
  const checked = readChecks();
  const token = promptId;
  const key = checkKey(token);
  if (checked[key]) delete checked[key];
  else checked[key] = true;
  if (writeStored(STORAGE_KEYS.checked, checked)) state.checked = checked;
  updateProgress();
  renderPrompts();
}

function resetProgress() {
  const checked = readChecks();
  const prefix = checkKey("");
  Object.keys(checked).forEach(key => { if (key.startsWith(prefix)) delete checked[key]; });
  if (!writeStored(STORAGE_KEYS.checked, checked)) return;
  state.checked = checked;
  updateProgress();
  renderPrompts();
  showToast("현재 탭의 체크를 초기화했습니다.");
}

function deleteCustomPrompt(id) {
  const prompts = readPrompts().filter(prompt => prompt.id !== id);
  if (!writeStored(STORAGE_KEYS.prompts, prompts)) return;
  state.customPrompts = prompts;
  state.filter = "all";
  renderAll();
  showToast("추가했던 프롬프트를 삭제했습니다.");
}

function wallpaperCounts(catalog = getWallpaperCatalog()) {
  const cards = Object.values(catalog).flatMap(groups => Object.values(groups).flat());
  return {
    total: cards.length,
    mobile: cards.filter(card => card.purpose === "mobile").length,
    desktop: cards.filter(card => card.purpose === "desktop").length,
    photobook: cards.filter(card => card.purpose === "photobook").length,
    sets: new Set(cards.map(card => card.setName)).size
  };
}

function renderPageChrome() {
  const wallpaper = isWallpaperPage();
  document.body.classList.toggle("page-wallpaper", wallpaper);
  for (const button of document.querySelectorAll("[data-wallpaper-toggle]")) {
    button.setAttribute("aria-pressed", String(wallpaper));
  }
  const banner = document.getElementById("wallpaper-banner");
  if (banner) banner.hidden = !wallpaper;
  const count = document.getElementById("wallpaper-banner-count");
  if (count) {
    const totals = wallpaperCounts();
    const hidden = state.adultMix ? "" : " (전연령만)";
    count.textContent = `전체 ${totals.total}장${hidden} · 모바일 9:16 ${totals.mobile}장 · PC·태블릿 16:9 ${totals.desktop}장 · 화보집 2:3 ${totals.photobook}장 · 추천 세트 ${totals.sets}개 · 성인 세트 ${state.adultMix ? "12장 포함" : "숨김"}`;
  }
  document.getElementById("progress-title").textContent = wallpaper ? "팩 구성 · 체크 현황" : "수집 · 체크 현황";
  document.getElementById("stat-closeup-label").textContent = wallpaper ? "모바일 9:16" : "클로즈업";
  document.getElementById("stat-upper-label").textContent = wallpaper ? "PC·태블릿 16:9" : "상반신·무릎";
  document.getElementById("stat-full-label").textContent = wallpaper ? "화보집 2:3" : "전신";
  const quickActions = document.getElementById("quick-actions");
  if (quickActions) quickActions.hidden = wallpaper;
  const sidebarNote = document.getElementById("wallpaper-sidebar-note");
  if (sidebarNote) sidebarNote.hidden = !wallpaper;
  renderMainMenu();
  document.getElementById("progress-tip").innerHTML = wallpaper
    ? (state.adultMix
      ? "성인 세트는 카드마다 <strong class=\"text-slate-200\">L4(란제리)·L5(가린 알몸)·L6(뒷모습)</strong> 중 하나의 레벨과 물리적 가림 장치가 들어 있고, 전연령 카드와 같은 화면에 섞여 있습니다. 위젯·아이콘 자리는 비워 두었고, 체크박스로 실제로 뽑은 컷을 표시해 두세요."
      : "지금은 전연령 카드만 보고 있습니다. <strong class=\"text-slate-200\">성인 포함</strong> 스위치를 켜면 성인 세트 12장이 같은 화면에 함께 나타납니다. 카드 오른쪽 위 🎁 세트명으로 시리즈를 묶어 팔 수 있습니다.")
    : "팁: 좌측 사이드바에서 <strong class=\"text-slate-200\">+ 새 프롬프트 직접 추가</strong>를 누르면 현재 탭에 나만의 프롬프트를 저장할 수 있습니다.";
}

function renderWallpaperPrompts() {
  const list = getFilteredPrompts();
  document.getElementById("result-count").textContent = `${list.length}장 표시`;
  document.getElementById("random-prompt-btn").hidden = true;
  const grid = document.getElementById("prompt-grid");

  if (list.length === 0) {
    grid.innerHTML = `<div class="xl:col-span-2 rounded-2xl border border-white/10 bg-surface-900 p-10 text-center text-sm text-slate-400">조건에 맞는 화보·배경화면 카드가 없습니다.</div>`;
    return;
  }

  grid.innerHTML = list.map(item => {
    const key = checkKey(item.id);
    const isChecked = !!state.checked[key];
    const purpose = WALLPAPER_PURPOSES[item.purpose] ?? { label: item.purpose, short: item.purpose, note: "" };
    const level = (item.tags || []).find(tag => /^L[456]$/.test(tag));
    return `
      <article class="rounded-2xl border transition-all flex flex-col justify-between p-4 ${isChecked ? 'border-emerald-500/40 bg-emerald-950/15' : 'border-amber-500/15 bg-surface-900/90 hover:border-amber-400/40'}">
        <div>
          <div class="flex items-start justify-between gap-2 mb-2.5">
            <label class="flex items-start gap-2.5 cursor-pointer select-none flex-1">
              <input type="checkbox" ${isChecked ? "checked" : ""} onchange="toggleCheck('${item.id}')"
                class="mt-0.5 h-4 w-4 rounded border-white/20 bg-surface-800 text-emerald-500 cursor-pointer" />
              <div>
                <div class="flex flex-wrap items-center gap-1.5 mb-1">
                  <span class="font-mono text-[11px] font-bold text-slate-400">${escapeHtml(item.id)}</span>
                  ${level ? `<span class="rounded-md bg-rose-500/15 border border-rose-500/30 px-1.5 py-0.5 text-[10px] font-bold text-rose-300">성인 ${escapeHtml(level)}</span>` : ""}
                  <span class="rounded-md bg-amber-500/15 border border-amber-500/30 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">${escapeHtml(purpose.short)}</span>
                  <span class="rounded-md bg-surface-800 px-1.5 py-0.5 text-[10px] text-slate-300">${escapeHtml(item.ratio)}</span>
                  <span class="rounded-md bg-surface-800 px-1.5 py-0.5 text-[10px] text-slate-300">해상도 ${escapeHtml(item.resolution)}</span>
                </div>
                <h4 class="text-sm font-bold ${isChecked ? 'text-emerald-200 line-through decoration-emerald-500/50' : 'text-white'} leading-snug">
                  ${escapeHtml(item.title)}
                </h4>
              </div>
            </label>
            <div class="flex items-center gap-1.5 shrink-0">
              <button onclick="copyPrompt('${item.id}')" class="rounded-xl bg-white/10 hover:bg-amber-600 text-white px-3 py-1.5 text-xs font-semibold transition">복사</button>
            </div>
          </div>
          <div class="mb-2 flex flex-wrap items-center gap-1.5">
            <span class="rounded-lg border border-amber-500/25 bg-amber-500/10 px-2 py-0.5 text-[11px] font-bold text-amber-200">🎁 ${escapeHtml(item.setName)}</span>
            <span class="text-[10px] text-slate-500">${escapeHtml(purpose.note)}</span>
          </div>
          <div class="prompt-box rounded-xl border border-white/5 bg-surface-950 p-3 max-h-36 overflow-y-auto">
            <p class="font-mono text-[11px] leading-relaxed text-slate-300 select-all whitespace-pre-wrap break-words">${escapeHtml(item.body)}</p>
          </div>
        </div>
        <div class="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
          <div class="flex flex-wrap gap-1">${(item.tags||[]).map(t => `<span class="rounded bg-surface-850 px-1.5 py-0.5 text-[10px]">#${escapeHtml(t)}</span>`).join("")}</div>
          <span class="text-[10px] text-slate-500">${escapeHtml(purpose.label)}</span>
        </div>
      </article>
    `;
  }).join("");
}

function renderPrompts() {
  if (isWallpaperPage()) return renderWallpaperPrompts();
  const list = getFilteredPrompts();
  document.getElementById("result-count").textContent = `${list.length}개 표시`;
  const randomButton = document.getElementById("random-prompt-btn");
  randomButton.hidden = state.style !== "prettyline";
  randomButton.disabled = list.length === 0;
  const grid = document.getElementById("prompt-grid");

  if (list.length === 0) {
    grid.innerHTML = `<div class="xl:col-span-2 rounded-2xl border border-white/10 bg-surface-900 p-10 text-center text-sm text-slate-400">조건에 맞는 프롬프트가 없습니다.</div>`;
    return;
  }

  const uploadBlocks = groupUploadPrompts(list);
  const header = isXMenu() ? renderXGroupHeader : renderUploadGroupHeader;
  const workBlocks = uploadBlocks ? null : groupWorkPrompts(list);
  const blocks = uploadBlocks ?? workBlocks;
  const blockHeader = uploadBlocks ? header : renderWorkGroupHeader;
  grid.innerHTML = blocks
    ? blocks.map(block => `${blockHeader(block)}${block.items.map(renderPromptCard).join("")}`).join("")
    : list.map(renderPromptCard).join("");
}

function renderPromptCard(item) {
  const key = checkKey(promptToken(item));
  const isChecked = !!state.checked[key];
  const fullPrompt = buildFullPrompt(item);
  const shotLabel = SHOT_LABELS[item.shot];
  const token = promptToken(item);

  return `
    <article class="rounded-2xl border transition-all flex flex-col justify-between p-4 ${isChecked ? 'border-emerald-500/40 bg-emerald-950/15' : 'border-white/10 bg-surface-900/90 hover:border-white/20'}">
      <div>
        <div class="flex items-start justify-between gap-2 mb-2.5">
          <label class="flex items-start gap-2.5 cursor-pointer select-none flex-1">
            <input type="checkbox" ${isChecked ? "checked" : ""} onchange="toggleCheck('${token}')"
              class="mt-0.5 h-4 w-4 rounded border-white/20 bg-surface-800 text-emerald-500 cursor-pointer" />
            <div>
              <div class="flex flex-wrap items-center gap-1.5 mb-1">
                <span class="font-mono text-[11px] font-bold text-slate-400">${escapeHtml(item.id)}</span>
                ${uploadGroupBadge(item)}
                ${showsWorkBrowser() ? workCharacterBadge(item) : ""}
                ${state.style === "anime" || (isXMenu() && state.xStyle === "anime") ? `<span data-lora-badge="${escapeHtml(animeLoraBadge(item))}" class="rounded-md border border-indigo-500/30 bg-indigo-500/15 px-1.5 py-0.5 text-[10px] font-bold text-indigo-200">카라 애니메 · ${escapeHtml(animeLoraBadge(item))}</span>` : ""}
                ${item.isCustom ? `<span class="rounded bg-fuchsia-500/20 px-1.5 py-0.5 text-[10px] font-bold text-fuchsia-300">직접 추가</span>` : ""}
                ${isAdultRated(item) ? `<span data-rate-badge="성인" class="rounded-md bg-rose-500/20 border border-rose-500/40 px-1.5 py-0.5 text-[10px] font-bold text-rose-200">🔞 성인</span>` : ""}
                ${!isAdultRated(item) && isSeventeenRated(item) ? `<span data-rate-badge="17+" class="rounded-md bg-orange-500/20 border border-orange-500/40 px-1.5 py-0.5 text-[10px] font-bold text-orange-200">17+</span>` : ""}
                ${shotLabel ? `<span class="rounded-md bg-surface-800 px-1.5 py-0.5 text-[10px] text-slate-300">${shotLabel}</span>` : ""}
                <span class="rounded-md bg-surface-800 px-1.5 py-0.5 text-[10px] text-slate-400">${escapeHtml(item.ratio)}</span>
              </div>
              <h4 class="text-sm font-bold ${isChecked ? 'text-emerald-200 line-through decoration-emerald-500/50' : 'text-white'} leading-snug">
                ${escapeHtml(item.title)}
              </h4>
            </div>
          </label>
          <div class="flex items-center gap-1.5 shrink-0">
            ${item.isCustom ? `<button onclick="deleteCustomPrompt('${item.id}')" class="rounded-xl bg-white/5 hover:bg-red-600/80 text-slate-400 hover:text-white px-2.5 py-1.5 text-xs">삭제</button>` : ""}
            ${item.publicBody
              ? `<button onclick="copyPrompt('${token}')" class="rounded-xl bg-white/10 hover:bg-rose-600 text-white px-3 py-1.5 text-xs font-semibold transition">복사 (세나 생성용)</button>
                 <button onclick="copyPublicPrompt('${token}')" class="rounded-xl bg-emerald-500/15 hover:bg-emerald-600 text-emerald-100 px-3 py-1.5 text-xs font-semibold transition">판매용 복사 (인물 제외)</button>`
              : `<button onclick="copyPrompt('${token}')" class="rounded-xl bg-white/10 hover:bg-rose-600 text-white px-3 py-1.5 text-xs font-semibold transition">${item.caption ? "프롬프트 복사" : "복사"}</button>`}
          </div>
        </div>
        ${item.description ? `<p class="mb-2 text-xs leading-relaxed text-slate-400">${escapeHtml(plainNote(item.description))}</p>` : ""}
        ${item.publicBody ? `<div class="mb-1 flex items-center gap-1.5 text-[10.5px] font-semibold text-rose-300"><span>생성용 · 세나(SENA) 고정</span><span class="font-normal text-slate-500">Krea 2에서 뽑을 때 쓰는 프롬프트</span></div>` : ""}
        <div class="prompt-box rounded-xl border border-white/5 bg-surface-950 p-3 max-h-36 overflow-y-auto">
          <p class="font-mono text-[11px] leading-relaxed text-slate-300 select-all whitespace-pre-wrap break-words">${escapeHtml(fullPrompt)}</p>
        </div>
        ${item.publicBody ? `
          <div class="mt-2 rounded-xl border border-emerald-500/25 bg-emerald-950/15 p-3">
            <div class="mb-1 flex items-center justify-between gap-2">
              <span class="text-[11px] font-semibold text-emerald-300">판매용 · 세나 인물 DNA 제외</span>
              <span class="text-[10px] text-slate-500">위 <b class="text-emerald-200">판매용 복사 (인물 제외)</b> 버튼으로 복사</span>
            </div>
            <p data-public-prompt="${item.id}" class="font-mono text-[11px] leading-relaxed text-slate-300 max-h-28 overflow-y-auto select-all whitespace-pre-wrap break-words">${escapeHtml(item.publicBody)}</p>
            <p class="mt-1 text-[10.5px] leading-relaxed text-slate-500">포스타입 구매자에게 알려줄 벌입니다. 인물 설명 없이 화풍·구도·의상·배경만 있으니, 맨 앞 a woman 자리에 구매자 캐릭터 설명을 붙여 넣으면 됩니다.</p>
          </div>
        ` : ""}
        ${state.style === "anime" ? `
          <div class="mt-2">
            <button type="button" onclick="toggleConvertPanel('${item.id}')" aria-expanded="false" data-convert-toggle="${item.id}" class="w-full flex items-center justify-between rounded-xl border border-indigo-500/25 bg-indigo-950/25 hover:bg-indigo-900/35 px-3 py-1.5 text-[11px] font-semibold text-indigo-200 transition">
              <span>🎨 화풍 변환 (반실사 · 예쁜선화)</span>
              <span class="convert-arrow text-[10px] text-indigo-300">▼ 열기</span>
            </button>
            <div id="convert-panel-${item.id}" hidden class="mt-2 space-y-2 rounded-xl border border-indigo-500/20 bg-surface-950/90 p-2.5">
              <div>
                <div class="mb-1 flex items-center justify-between gap-2">
                  <span class="text-[11px] font-semibold text-rose-300">반실사 (니지시스) 변환</span>
                  <button type="button" onclick="copyConvertedPrompt('${item.id}', 'semireal')" class="rounded-lg bg-white/10 hover:bg-rose-600 px-2 py-1 text-[10px] font-semibold text-white transition">반실사 복사</button>
                </div>
                <p data-converted="semireal" class="font-mono text-[10.5px] leading-relaxed text-slate-300 max-h-24 overflow-y-auto select-all">${escapeHtml(convertAnimeToSemireal(fullPrompt))}</p>
              </div>
              <div class="border-t border-white/10 pt-2">
                <div class="mb-1 flex items-center justify-between gap-2">
                  <span class="text-[11px] font-semibold text-sky-300">예쁜선화 변환</span>
                  <button type="button" onclick="copyConvertedPrompt('${item.id}', 'prettyline')" class="rounded-lg bg-white/10 hover:bg-sky-600 px-2 py-1 text-[10px] font-semibold text-white transition">예쁜선화 복사</button>
                </div>
                <p data-converted="prettyline" class="font-mono text-[10.5px] leading-relaxed text-slate-300 max-h-24 overflow-y-auto select-all">${escapeHtml(convertAnimeToPrettyline(fullPrompt))}</p>
              </div>
            </div>
          </div>
        ` : ""}
        ${item.caption ? `
          <div class="mt-2 rounded-xl border border-white/5 bg-surface-950 p-3">
            <div class="mb-1 flex items-center justify-between gap-2">
              <span class="text-xs font-semibold text-slate-300">학습 캡션 초안</span>
              <button onclick="copyPrompt('${token}', true)" class="rounded-xl bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-600">캡션 복사</button>
            </div>
            <p class="font-mono text-[11px] leading-relaxed text-slate-300 select-all">${escapeHtml(item.caption)}</p>
          </div>
        ` : ""}
      </div>
      <div class="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
        <div class="flex flex-wrap gap-1">${(item.tags||[]).map(t => `<span class="rounded bg-surface-850 px-1.5 py-0.5 text-[10px]">#${escapeHtml(t)}</span>`).join("")}</div>
        <span class="text-[10px] text-slate-500">${escapeHtml(categoryLabel(item.category))}</span>
      </div>
    </article>
  `;
}

function copyPrompt(promptId, caption = false) {
  const item = findPromptByToken(promptId);
  if (!item) return;
  const text = caption ? item.caption : buildFullPrompt(item);
  copyText(text, `[${item.id}] 복사되었습니다!`);
}

function copyPublicPrompt(promptId) {
  const item = findPromptByToken(promptId);
  if (!item?.publicBody) return;
  copyText(item.publicBody, `[${item.id}] 판매용 프롬프트(세나 인물 DNA 제외)가 복사되었습니다!`);
}

function copyRandomPrettylinePrompt() {
  if (state.style !== "prettyline") return;
  const list = getFilteredPrompts();
  if (list.length === 0) return;

  const candidates = list.length > 1 ? list.filter(item => item.id !== state.lastRandomPromptId) : list;
  const item = candidates[Math.floor(Math.random() * candidates.length)];
  state.lastRandomPromptId = item.id;
  copyPrompt(item.id);
}

function copyNegativePrompt() {
  const { negative } = getActiveRecipe();
  if (negative) copyText(negative, "네거티브 프롬프트를 복사했습니다.");
}

function copyText(text, successMessage) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => showToast(successMessage))
      .catch(() => showToast("클립보드에 복사하지 못했습니다."));
  } else {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast(successMessage);
  }
}

function exportPrompts() {
  const list = getFilteredPrompts();
  if (isWallpaperPage()) {
    const meta = getWallpaperCharacters()[state.style]?.[state.section] ?? {};
    const adultCount = list.filter(card => isAdultRated(card)).length;
    const heading = `화보·배경화면 · ${meta.title ?? state.section} (전연령 ${list.length - adultCount} + 성인 ${adultCount})`;
    const lines = [`# ${heading} (${list.length}장)`, ""];
    for (const item of list) {
      lines.push(`### [${item.id}] ${item.title} · ${item.setName} · ${item.ratio} ${item.resolution}`, item.body, "");
    }
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `wallpaper_${state.style}_${state.section}_prompts.txt`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
    showToast(`${list.length}장을 TXT로 저장했습니다.`);
    return;
  }
  const { label, negative } = getActiveRecipe();
  const work = state.section.startsWith("work:") ? getSections(state.style)[state.section] : undefined;
  // 업로드 메뉴는 섹션 ID(crack·x) 대신 화면과 같은 이름(크랙 업로드용·X 업로드용)을 제목에 쓴다.
  const section = work?.title
    ?? (isUploadMenu() ? UPLOAD_CHARACTERS[state.section]?.title : undefined)
    ?? state.section;
  const lines = [`# ${label} - ${section} (${list.length}개)`, ""];
  if (negative) lines.push("## 네거티브 프롬프트", negative, "");
  // 업로드 메뉴는 카탈로그 순서가 B→C→엔딩 식으로 섮여 있어서, 내보낼 때도 작품·캐릭터 묶음끼리 모아 놓는다.
  const exportList = isUploadMenu() && getUploadGroupList().length
    ? getUploadGroupList().flatMap(group => list.filter(item => item.group === group.id))
    : list;
  let lastGroup = null;
  for (const item of exportList) {
    // 업로드 메뉴는 작품·캐릭터 묶음마다 소제목을 하나씩 둔다.
    if (isUploadMenu() && item.group && item.group !== lastGroup) {
      const group = getUploadGroupMeta(item.group);
      if (group) {
        lines.push(`## ${uploadGroupNoun()} · ${group.label}`, "");
        lastGroup = item.group;
      }
    }
    lines.push(`### [${item.id}] ${item.title} (${item.ratio})`, buildFullPrompt(item));
    if (item.publicBody) lines.push("", "판매용 (세나 인물 DNA 제외)", item.publicBody);
    if (item.caption) lines.push("", "학습 캡션 초안", item.caption);
    lines.push("");
  }
  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = `${state.adult && !isUploadMenu() ? "adult_" : ""}${state.style}_${(isUploadMenu() ? state.section : section).replace(/[<>:"/\\|?*]/g, "_")}_prompts.txt`;
  document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
  showToast(`${list.length}개 프롬프트를 TXT로 저장했습니다.`);
}

function updatePromptTargets(style, preferred = undefined) {
  const select = document.getElementById("np-target");
  const previous = preferred ?? select.value;
  const sections = getSections(style, true);
  select.replaceChildren(...Object.entries(sections).map(
    ([id, section]) => new Option(section.title, id)
  ));
  if (WORK_STYLES.includes(style)) select.add(new Option("+ 새 작품 등록", NEW_WORK_TARGET));
  if (Array.from(select.options).some(option => option.value === previous)) select.value = previous;
  updateWorkField();
}

function updateWorkField() {
  const isNewWork = document.getElementById("np-target").value === NEW_WORK_TARGET;
  const input = document.getElementById("np-work-title");
  document.getElementById("np-work-field").hidden = !isNewWork;
  input.required = isNewWork;
  input.disabled = !isNewWork;
}

function openAddPromptModal() {
  document.getElementById("np-style").value = state.style === "upload" ? "semireal" : state.style;
  updatePromptTargets(state.style, state.section);
  const m = document.getElementById("add-prompt-modal");
  m.classList.remove("hidden"); m.classList.add("flex");
}
function closeAddPromptModal() {
  const m = document.getElementById("add-prompt-modal");
  m.classList.add("hidden"); m.classList.remove("flex");
  document.getElementById("add-prompt-form").reset();
}
function submitNewPrompt(e) {
  e.preventDefault();
  if (isWallpaperPage()) {
    showToast("화보 페이지에서는 기본 카드만 사용합니다.");
    return;
  }
  const style = document.getElementById("np-style").value;
  let target = document.getElementById("np-target").value;
  const title = document.getElementById("np-title").value.trim();
  const shot = document.getElementById("np-shot").value;
  const ratio = document.getElementById("np-ratio").value.trim() || "9:16 (Portrait)";
  const body = document.getElementById("np-body").value.trim();
  const tags = document.getElementById("np-tags").value.split(",").map(s => s.trim()).filter(Boolean);
  if (!title || !body) return;
  const sections = getSections(style, true);
  let workTitle;
  if (target === NEW_WORK_TARGET) {
    const input = document.getElementById("np-work-title");
    const newTitle = input.value.trim().replace(/\s+/g, " ");
    if (!newTitle) {
      input.focus();
      showToast("작품명을 입력해 주세요.");
      return;
    }
    target = workId(newTitle);
    workTitle = sections[target]?.title ?? newTitle;
  } else {
    if (!Object.hasOwn(sections, target)) return;
    if (target.startsWith("work:")) workTitle = sections[target].title;
  }
  const id = "MY-" + crypto.randomUUID();
  const prompt = { id, style, target, title, category: "직접 추가", shot, ratio, tags, body, isCustom: true };
  if (workTitle) prompt.workTitle = workTitle;
  if (state.adult) prompt.adult = true;
  const prompts = [prompt, ...readPrompts()];
  if (!writeStored(STORAGE_KEYS.prompts, prompts)) return;
  state.customPrompts = prompts;
  closeAddPromptModal();
  clearSearch();
  selectSection(style, target);
  showToast("새 프롬프트가 저장되었습니다!");
}

function openAddModelModal() { const m = document.getElementById("add-model-modal"); m.classList.remove("hidden"); m.classList.add("flex"); }
function closeAddModelModal() { const m = document.getElementById("add-model-modal"); m.classList.add("hidden"); m.classList.remove("flex"); document.getElementById("add-model-form").reset(); }
function submitNewModel(e) {
  e.preventDefault();
  const name = document.getElementById("new-model-name").value.trim();
  const summary = document.getElementById("new-model-summary").value.trim();
  const dna = document.getElementById("new-model-dna").value.trim();
  if (!name || !dna) return;
  const id = "custom_" + crypto.randomUUID();
  const models = [...readModels(), { id, name, summary, dna }];
  if (!writeStored(STORAGE_KEYS.models, models)) return;
  state.customModels = models;
  closeAddModelModal();
  selectSection("semireal", id);
  showToast(`새 자캐 '${name}' 등록 완료!`);
}

function openAuditModal() {
  document.getElementById("excluded-list").innerHTML = EXCLUDED_LOG.map(ex => `
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1 rounded-lg border border-white/5 bg-surface-950 px-3 py-2">
      <span class="font-semibold text-slate-200">${escapeHtml(ex.id)}. ${escapeHtml(ex.title)}</span>
      <span class="text-amber-300/90 text-[11px]">${escapeHtml(ex.reason)}</span>
    </div>
  `).join("");
  const m = document.getElementById("audit-modal"); m.classList.remove("hidden"); m.classList.add("flex");
}
function closeAuditModal() { const m = document.getElementById("audit-modal"); m.classList.add("hidden"); m.classList.remove("flex"); }

let toastTimer = null;
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.remove("opacity-0", "translate-y-2"); t.classList.add("opacity-100", "translate-y-0");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.classList.add("opacity-0", "translate-y-2"); t.classList.remove("opacity-100", "translate-y-0"); }, 2200);
}

// 카드 설명(포인트·팁)은 문서 원문을 그대로 저장하므로, 화면에서는 마크다운 기호만 걷어 낸다.
function plainNote(text) {
  return String(text).replace(/\*\*/g, "").replace(/`/g, "");
}

function escapeHtml(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

// ── 성민 님 전용 프롬프트 제작실 (2026-12-09) ──────────────────────────────────
// 성민 님 지시: "사이트에 내 전용 프롬포트 제작실 만들라고 지시해. 내가 만드는거야.
// 그거는 자료가 있으면, 니들이 절대 손대지말고, 보지도 마라고 전달해."
// - 저장은 이 브라우저의 localStorage(`sera_studio_workspace_v1`) 하나뿐이다(서버 전송 0).
// - 카탈로그 데이터(`src/prompts*.js`)·카탈로그 직접 추가와도 완전히 분리한다.
// - 비서·AI 전원은 이 화면의 저장 내용을 열람·수정·참고하지 않는다(PROMPT_WRITING_RULES.md §20).
//   코드는 스키마와 화면만 다룬다.

function readWorkspaceItems() {
  const stored = readStored(STORAGE_KEYS.workspace);
  const list = Array.isArray(stored) ? stored : Array.isArray(stored?.items) ? stored.items : [];
  return list
    .filter(item => item && typeof item === "object" && typeof item.body === "string")
    .map(normalizeWorkspaceItem);
}

function newWorkspaceId() {
  return "WS-" + crypto.randomUUID();
}

// 불러오기·저장 어느 쪽으로 들어와도 같은 모양으로 맞춘다. id는 화면 속성에 들어가므로
// 안전한 문자만 남기고, 값이 비었거나 겹치면 새로 만든다.
function normalizeWorkspaceItem(item) {
  const now = new Date().toISOString();
  const id = typeof item.id === "string" && /^[A-Za-z0-9_-]{1,64}$/.test(item.id) ? item.id : newWorkspaceId();
  return {
    id,
    title: String(item.title ?? "").slice(0, 120),
    category: String(item.category ?? "").slice(0, 60),
    tags: Array.isArray(item.tags) ? item.tags.map(tag => String(tag)).slice(0, 20) : [],
    memo: String(item.memo ?? ""),
    body: String(item.body ?? ""),
    createdAt: typeof item.createdAt === "string" ? item.createdAt : now,
    updatedAt: typeof item.updatedAt === "string" ? item.updatedAt : now
  };
}

function writeWorkspaceItems(items) {
  if (!writeStored(STORAGE_KEYS.workspace, {
    app: "prompt-studio-workspace",
    owner: "성민 님 전용",
    version: 1,
    updatedAt: new Date().toISOString(),
    items
  })) return false;
  state.workspace.items = items;
  return true;
}

function workspaceItem(id) {
  return state.workspace.items.find(item => item.id === id);
}

function formatWorkspaceTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const pad = number => String(number).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

// 카탈로그 DOM·제작실 DOM·만화 연재 DOM을 화면 상태에 맞춰 가른다.
// 제작실·만화 연재에서는 카탈로그용 사이드바를 감춘다.
function renderPageVisibility() {
  const workspace = isWorkspacePage();
  const comic = isComicPage();
  const format = isFormatPage();
  const muse = isMusePage();
  const catalog = document.getElementById("catalog-page");
  if (catalog) catalog.hidden = workspace || comic || format || muse;
  const page = document.getElementById("workspace-page");
  if (page) page.hidden = !workspace;
  const comicPage = document.getElementById("comic-page");
  if (comicPage) comicPage.hidden = !comic;
  const formatPage = document.getElementById("format-page");
  if (formatPage) formatPage.hidden = !format;
  const musePage = document.getElementById("muse-page");
  if (musePage) musePage.hidden = !muse;
  const sidebar = document.getElementById("sidebar");
  if (sidebar) sidebar.classList.toggle("hidden", workspace || comic || format || muse);
  const backdrop = document.getElementById("sidebar-backdrop");
  if (backdrop) backdrop.classList.add("hidden");
  document.body.classList.toggle("page-workspace", workspace);
  document.body.classList.toggle("page-comic", comic);
  document.body.classList.toggle("page-format", format);
  document.body.classList.toggle("page-muse", muse);
}

function openWorkspace() {
  if (isWorkspacePage()) return;
  if (isMusePage()) leaveMuseSpace();
  // 돌아올 자리를 남긴다(카탈로그·화보 어느 쪽에서 왔든 그대로 돌아간다).
  state.catalogReturn = { page: isWallpaperPage() ? "wallpaper" : "catalog", style: state.style, section: state.section };
  writeStored(STORAGE_KEYS.catalogReturn, state.catalogReturn);
  state.page = "workspace";
  writeStored(STORAGE_KEYS.page, "workspace");
  state.workspace.filter = "all";
  state.workspace.search = "";
  state.workspace.editingId = null;
  renderAll();
  window.scrollTo({ top: 0 });
}

function leaveWorkspace() {
  if (!isWorkspacePage()) return;
  const back = readStored(STORAGE_KEYS.catalogReturn);
  const saved = back && Object.hasOwn(STYLE_RECIPES, back.style) ? back : null;
  state.page = saved?.page === "wallpaper" ? "wallpaper" : "catalog";
  writeStored(STORAGE_KEYS.page, state.page);
  if (saved) {
    state.style = saved.style;
    state.section = saved.section;
  }
  state.filter = "all";
  state.workspace.editingId = null;
  const form = document.getElementById("workspace-form");
  if (form) form.hidden = true;
}

function toggleWorkspace() {
  if (isWorkspacePage()) leaveWorkspace();
  else openWorkspace();
  renderAll();
  window.scrollTo({ top: 0 });
}

function renderWorkspacePage() {
  renderPageVisibility();
  renderMainMenu();
  const mobileLabel = document.getElementById("mobile-active-label");
  if (mobileLabel) mobileLabel.textContent = "성민 님 제작실 · 개인 저장 전용";
  renderWorkspace();
  renderWorkspaceReference();
}

// ── 만화 연재(만화 제작실) — 2026-12-09 신설 ──────────────────────────────
// 데이터는 `src/prompts-comic.js`(COMIC_SERIES · COMIC_EPISODES · COMIC_PRESETS).
// 화면 구조: 시리즈 알약 → 회차 → 페이지 카드 1장 = 프롬프트 1개.
const COMIC_ROLE_LABELS = {
  cover: "표지",
  intro: "도입",
  develop: "전개",
  twist: "반전",
  climax: "클라이맥스",
  punchline: "펀치라인",
  preview: "다음 화 예고",
  page: "본편"
};

function openComicPage(seriesId) {
  const known = COMIC_SERIES.some(series => series.id === seriesId);
  if (isMusePage()) leaveMuseSpace();
  if (isWorkspacePage()) leaveWorkspace();
  if (!isComicPage()) {
    // 돌아올 자리를 남긴다(카탈로그·화보 어느 쪽에서 왔든 그대로 돌아간다).
    state.catalogReturn = { page: isWallpaperPage() ? "wallpaper" : "catalog", style: state.style, section: state.section };
    writeStored(STORAGE_KEYS.catalogReturn, state.catalogReturn);
  }
  state.page = "comic";
  if (known) state.comic.series = seriesId;
  renderAll();
  window.scrollTo({ top: 0 });
}

function leaveComic() {
  if (!isComicPage()) return;
  const back = readStored(STORAGE_KEYS.catalogReturn);
  state.page = back?.page === "wallpaper" ? "wallpaper" : "catalog";
  if (back && Object.hasOwn(STYLE_RECIPES, back.style)) {
    state.style = back.style;
    state.section = back.section;
  }
  state.filter = "all";
  showToast("카탈로그로 돌아왔습니다.");
}

function setComicSeries(seriesId) {
  if (!COMIC_SERIES.some(series => series.id === seriesId)) return;
  state.comic.series = seriesId;
  renderComicPage();
  window.scrollTo({ top: 0 });
}

function toggleComicEpisode(key) {
  const closed = new Set(state.comic.closedEps ?? []);
  if (closed.has(key)) closed.delete(key);
  else closed.add(key);
  state.comic.closedEps = [...closed];
  renderComicBoard();
}

function renderComicPage() {
  renderPageVisibility();
  renderMainMenu();
  const mobileLabel = document.getElementById("mobile-active-label");
  if (mobileLabel) mobileLabel.textContent = "만화 연재 · 만화 제작실";
  renderComicSeriesPills();
  renderComicBoard();
}

function renderComicSeriesPills() {
  const pills = document.getElementById("comic-series-pills");
  if (!pills) return;
  const seriesCount = COMIC_EPISODES.length;
  const storySeries = COMIC_SERIES.filter(series => !series.templateSet).length;
  const stats = document.getElementById("comic-stat-series");
  if (stats) stats.textContent = `시리즈 ${storySeries} · 페이지 카드 ${seriesCount} + 템플릿 ${COMIC_PRESETS.length}`;
  pills.innerHTML = COMIC_SERIES.map(series => {
    const active = state.comic.series === series.id;
    const count = comicSeriesCards(series.id).length;
    return `
      <button type="button" data-comic-series="${escapeHtml(series.id)}" aria-pressed="${active}" onclick="setComicSeries('${escapeHtml(series.id)}')"
        class="rounded-xl border px-2.5 py-1.5 text-[11px] font-semibold transition ${active ? "border-sky-400/70 bg-sky-500/25 text-white" : "border-white/10 bg-surface-900 text-slate-300 hover:bg-surface-800 hover:text-white"}">
        ${escapeHtml(series.short)}<span class="ml-1 font-normal text-slate-400">${count}</span>
      </button>`;
  }).join("");
}

function renderComicBoard() {
  const board = document.getElementById("comic-board");
  if (!board) return;
  const series = COMIC_SERIES.find(item => item.id === state.comic.series) ?? COMIC_SERIES[0];
  const cards = comicSeriesCards(series.id);
  const eps = [...new Set(cards.map(card => card.ep))];
  const castHtml = series.cast.map(member => `<span class="rounded-lg border border-white/10 bg-surface-950/60 px-1.5 py-0.5 text-[10px] text-slate-300"><b class="text-slate-200">${escapeHtml(member.role)}</b> · ${escapeHtml(member.id)}</span>`).join("");
  const anchorHtml = (series.anchors ?? []).map(anchor => `<span class="rounded-lg border border-amber-400/25 bg-amber-500/10 px-1.5 py-0.5 text-[10px] text-amber-200">${escapeHtml(anchor)}</span>`).join("");
  const info = `
    <div class="rounded-2xl border border-white/10 bg-surface-900/60 p-3.5">
      <h3 class="text-sm font-bold text-white">${escapeHtml(series.title)}</h3>
      <p class="mt-1 text-[11.5px] leading-relaxed text-slate-300">${escapeHtml(series.logline)}</p>
      <div class="mt-2 flex flex-wrap items-center gap-1.5">
        <span class="rounded-lg border border-sky-400/25 bg-sky-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-sky-200">${escapeHtml(series.genre)}</span>
        <span class="rounded-lg border border-white/10 bg-surface-950/60 px-1.5 py-0.5 text-[10px] text-slate-300">${escapeHtml(series.tone)}</span>
        <span class="rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-1.5 py-0.5 text-[10px] text-emerald-200">영문 레터링 + 한글 자막 · 컷당 1개</span>
      </div>
      <div class="mt-2 flex flex-wrap gap-1.5">${castHtml}</div>
      <div class="mt-1.5 flex flex-wrap gap-1.5">${anchorHtml}</div>
      <p class="mt-2 text-[11px] leading-relaxed text-slate-400">${escapeHtml(series.note ?? "")}</p>
      ${series.uiRule ? `<p class="mt-1 rounded-lg border border-emerald-400/20 bg-emerald-500/5 px-2 py-1 text-[10.5px] leading-relaxed text-emerald-200">UI 규칙 · ${escapeHtml(series.uiRule)}</p>` : ""}
    </div>`;

  const episodeHtml = eps.map(ep => {
    const epCards = cards.filter(card => card.ep === ep);
    const key = `${series.id}-${ep}`;
    const closed = (state.comic.closedEps ?? []).includes(key);
    const cover = epCards.find(card => card.pageRole === "cover");
    const epTitle = cover?.title.split("—").pop().trim() ?? `${ep}화`;
    const climax = epCards.filter(card => card.pageRole === "climax").length;
    const single = epCards.filter(card => card.panelCount === 1).length;
    const lineCount = epCards.reduce((sum, card) => sum + card.stats.lines, 0);
    const panelCount = epCards.reduce((sum, card) => sum + card.stats.panels, 0);
    return `
      <section data-comic-episode="${escapeHtml(key)}" class="space-y-3 rounded-2xl border border-white/10 bg-surface-950/40 p-3.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="min-w-0">
            <h3 class="text-sm font-bold text-white">${ep}화 · ${escapeHtml(epTitle)}</h3>
            <p class="mt-0.5 text-[11px] text-slate-400">${epCards.length}페이지 · ${panelCount}칸 · 1칸 ${single}장 · 대사·UI·효과음 ${lineCount}줄 · 클라이맥스 풀블리드 ${climax}장</p>
          </div>
          <button type="button" onclick="toggleComicEpisode('${escapeHtml(key)}')"
            class="rounded-xl border border-white/10 bg-surface-900 px-2.5 py-1 text-[11px] font-semibold text-slate-300 transition hover:bg-surface-800 hover:text-white">${closed ? "펼치기" : "접기"}</button>
        </div>
        ${closed ? "" : `<div class="grid grid-cols-1 gap-3 xl:grid-cols-2">${epCards.map(renderComicCard).join("")}</div>`}
      </section>`;
  }).join("");

  board.innerHTML = info + episodeHtml;
}

function comicPanelPreview(card) {
  const panels = card.panels;
  const blocks = panels.map(panel => {
    const bubbles = comicPanelBubbles(panel);
    const mark = bubbles.length > 1 ? ` ·대사×${bubbles.length}` : bubbles.length ? " ·대사" : panel.ui ? " ·UI" : "";
    return `
    <div class="flex flex-1 items-center justify-center border border-dashed border-slate-500/40 bg-slate-500/10 text-[10px] font-bold text-slate-400" style="min-height:${Math.max(14, Math.round(64 / panels.length))}px">${panel.no}${mark}</div>`;
  }).join("");
  return `<div class="flex w-[76px] shrink-0 flex-col gap-1 rounded-lg border border-white/10 bg-surface-950/70 p-1" aria-hidden="true">${blocks}</div>`;
}

function renderComicCard(card) {
  const template = COMIC_TEMPLATES[card.template];
  const stats = card.stats ?? comicCardStats(card);
  const role = COMIC_ROLE_LABELS[card.pageRole] ?? card.pageRole;
  const pairs = comicDialoguePairs(card);
  // v99: 무대사 컷은 프롬프트에 말풍선을 넣지 않는다(v97까지의 `no speech bubble in this panel`이
  // 오히려 가짜 말풍선을 불렀다). 그래도 말풍선이 나오면 모델 네거티브로 빼도록 카드에서 안내한다.
  const silentHint = stats.bubbles
    ? stats.silent ? `무대사 ${stats.silent}칸 · 대사가 없는 칸은 프롬프트가 말풍선을 언급하지 않습니다.` : ""
    : "말풍선 없는 카드 · 이 카드의 프롬프트는 말풍선을 언급하지 않습니다.";
  const lineHtml = pairs.map(pair => {
    // v97: 2줄 말풍선은 줄 단위 길이로 배지·경고를 본다(굽는 글자 1줄 기준).
    const lines = pair.en.split("\n");
    const length = lines.reduce((top, line) => Math.max(top, [...line].length), 0);
    const over = pair.kind === "대사" ? length > COMIC_LIMITS.dialogueEn
      : pair.kind === "UI" ? length > COMIC_LIMITS.uiEn
      : pair.kind === "캡션" ? length > COMIC_LIMITS.captionEn : length > COMIC_LIMITS.sfxEn;
    const lineTag = lines.length > 1 ? ` · ${lines.length}줄` : "";
    return `<li class="flex items-start justify-between gap-2 border-b border-white/5 py-1 last:border-0"><span class="min-w-0 break-words text-slate-200">${escapeHtml(pair.en)}<span class="mt-0.5 block text-[10.5px] leading-snug text-slate-400">${escapeHtml(pair.ko)}</span></span><span class="shrink-0 text-[10px] ${over ? "text-rose-300" : "text-slate-500"}">${pair.kind} ${length}자${lineTag}</span></li>`;
  }).join("");
  return `
    <article data-comic-card="${escapeHtml(card.id)}" class="flex flex-col gap-2.5 rounded-2xl border border-white/10 bg-surface-900/70 p-3.5">
      <div class="flex items-start justify-between gap-2">
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-1">
            <span class="rounded-md border border-sky-400/40 bg-sky-500/15 px-1.5 py-0.5 text-[10px] font-bold text-sky-200">${escapeHtml(card.template)} · ${escapeHtml(template?.name ?? "")}</span>
            <span class="rounded-md border border-white/10 bg-surface-950/70 px-1.5 py-0.5 text-[10px] font-semibold text-slate-300">${stats.panels}칸</span>
            <span class="rounded-md border border-indigo-400/30 bg-indigo-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-200">${escapeHtml(role)}</span>
            ${card.fullBleed ? `<span class="rounded-md border border-rose-400/40 bg-rose-500/15 px-1.5 py-0.5 text-[10px] font-bold text-rose-200">풀블리드 1칸</span>` : ""}
            ${card.isKeyBeat ? `<span class="rounded-md border border-rose-400/25 bg-rose-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-rose-200">중요 비트 · 1칸 고정</span>` : ""}
            <span class="rounded-md border border-emerald-400/30 bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-200">영문 레터링 + 한글 자막</span>
          </div>
          <h4 class="mt-1.5 text-[13px] font-bold leading-snug text-white">${escapeHtml(card.title)}</h4>
          <p class="mt-0.5 text-[10.5px] text-slate-500">${escapeHtml(card.id)} · ${escapeHtml(card.ratio)}</p>
        </div>
        ${comicPanelPreview(card)}
      </div>
      <p class="text-[11px] leading-relaxed text-slate-300">${escapeHtml(card.description)}</p>
      <ul class="rounded-xl border border-white/10 bg-surface-950/60 px-2.5 py-1 text-[11px]">${lineHtml}</ul>
      <div class="flex flex-wrap items-center gap-1.5">
        <button type="button" onclick="copyComicPrompt('${escapeHtml(card.id)}')" class="rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 px-2.5 py-1.5 text-[11px] font-bold text-white transition hover:opacity-95">프롬프트 복사</button>
        <button type="button" onclick="copyComicText('${escapeHtml(card.id)}')" class="rounded-xl border border-white/10 bg-surface-900 px-2.5 py-1.5 text-[11px] font-semibold text-slate-300 transition hover:bg-surface-800 hover:text-white">Text만 복사</button>
        <button type="button" onclick="copyComicPairs('${escapeHtml(card.id)}')" class="rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-100 transition hover:bg-emerald-500/20">대사 쌍 복사</button>
        <button type="button" onclick="copyComicConti('${escapeHtml(card.id)}')" class="rounded-xl border border-white/10 bg-surface-900 px-2.5 py-1.5 text-[11px] font-semibold text-slate-300 transition hover:bg-surface-800 hover:text-white">콘티 복사</button>
        <span class="ml-auto text-[10px] text-slate-500">${stats.lines}/${stats.maxLines}줄 · 말풍선 ${stats.bubbles} · 무대사 ${stats.silent}칸</span>
      </div>
      <p class="rounded-lg border border-white/5 bg-surface-950/40 px-2 py-1 text-[10px] leading-relaxed text-slate-400">검수 · ${escapeHtml(card.review ?? "")}</p>
      ${silentHint ? `<p class="rounded-lg border border-sky-400/15 bg-sky-500/5 px-2 py-1 text-[10px] leading-relaxed text-sky-200/80">${silentHint} 그래도 말풍선이 나오면 네거티브 프롬프트(또는 <code>--no</code>)에 <code>speech bubble, text bubble</code>을 넣어 주세요.</p>` : ""}
    </article>`;
}

function copyComicPrompt(cardId) {
  const card = comicCardById(cardId);
  if (!card) return;
  copyText(card.body, `[${card.id}] 만화 프롬프트를 복사했습니다.`);
}

function copyComicText(cardId) {
  const card = comicCardById(cardId);
  if (!card) return;
  copyText(comicTextBlock(card).join("\n"), `[${card.id}] Text 줄만 복사했습니다(영어).`);
}

// 영어 원문 + 한글 번역 쌍. `Text:` 블록은 영어만이라, 번역은 여기서만 본다.
function copyComicPairs(cardId) {
  const card = comicCardById(cardId);
  if (!card) return;
  const text = comicDialoguePairs(card).map(pair => `${pair.en}\n${pair.ko}`).join("\n\n");
  copyText(text, `[${card.id}] 영어/한글 대사 쌍을 복사했습니다.`);
}

function copyComicConti(cardId) {
  const card = comicCardById(cardId);
  if (!card) return;
  const head = `${card.id} · ${card.title} · ${card.template} ${card.panels.length}칸 · ${COMIC_ROLE_LABELS[card.pageRole] ?? card.pageRole}`;
  // 2줄 대사는 한 줄 안에서 ` / `로 접어 어디까지가 영문·한글인지 보이게 한다(P3-4).
  const flat = value => String(value ?? "").replace(/\n/g, " / ");
  const pairs = comicDialoguePairs(card).map(pair => `${flat(pair.en)} / ${flat(pair.ko)}`).join("\n");
  const panels = card.panels.map(panel => {
    const bits = [`${panel.no}. ${panel.shot}/${panel.angle}`, panel.action, panel.expression];
    // v97: 2말풍선 컷은 말풍선마다 한 줄씩 남긴다(`02-07`·`04-02`·`05-03`).
    for (const bubble of comicPanelBubbles(panel)) {
      // 2줄 대사는 콘티 한 줄 안에서 ` / `로 이어 적는다(줄바꿈이 콘티 줄을 끊지 않게).
      const en = String(bubble.text ?? "").replace(/\n/g, " / ");
      const ko = String(bubble.ko ?? "").replace(/\n/g, " / ");
      bits.push(`말풍선 ${bubble.position}${en ? ` · "${en}" (${ko})` : ""}`);
    }
    if (panel.ui) bits.push(`UI ${panel.ui.position} · ${panel.ui.lines.join(" / ")} (${(panel.ui.ko ?? []).join(" / ")})`);
    if (panel.caption) bits.push(`캡션 ${panel.caption.position} · ${panel.caption.lines.join(" / ")} (${(panel.caption.ko ?? []).join(" / ")})`);
    if (panel.sfx) bits.push(`효과음 ${panel.sfx.position} · ${panel.sfx.text} (${panel.sfx.ko ?? ""})`);
    return bits.filter(Boolean).join(" | ");
  }).join("\n");
  copyText(`${head}\n${card.description}\n${panels}\n\n[영어 / 한글]\n${pairs}\n\n${card.body}`, `[${card.id}] 콘티와 프롬프트를 복사했습니다.`);
}

// ── 레퍼런스: 화풍별 접두·접미 / 애니메 캐릭터 정본 묘사 ──────────────────
// 데이터는 `src/studio-reference.js`(생성기 `scripts/generate-studio-reference.mjs`)이다.
// 모든 문장은 카탈로그 카드 본문에서 그대로 뽑은 것이라, 여기서 새로 쓰지 않는다.
function styleAsset(id) {
  return (typeof STUDIO_STYLE_ASSETS === "undefined" ? [] : STUDIO_STYLE_ASSETS).find(asset => asset.id === id);
}

function characterAsset(key) {
  return (typeof STUDIO_CHARACTER_DNA === "undefined" ? [] : STUDIO_CHARACTER_DNA).find(entry => entry.key === key);
}

function renderWorkspaceReference() {
  renderStyleAssets();
  renderCharacterAssets();
  renderQuickReference();
}

function renderStyleAssets() {
  if (typeof STUDIO_STYLE_ASSETS === "undefined") return;
  const assets = STUDIO_STYLE_ASSETS;
  const filter = state.workspaceRef.styleFilter;
  const visible = filter === "all" ? assets : assets.filter(asset => asset.id === filter);
  const count = document.getElementById("workspace-style-count");
  if (count) count.textContent = `${visible.length}개 화풍 · ${assets.reduce((sum, asset) => sum + asset.cards, 0).toLocaleString()}컷 기준`;

  const pills = document.getElementById("workspace-style-pills");
  if (pills) {
    const items = [{ id: "all", label: `전체 (${assets.length})` },
      ...assets.map(asset => ({ id: asset.id, label: asset.style }))];
    pills.innerHTML = items.map(item => `
      <button type="button" onclick="setStyleAssetFilter('${escapeHtml(item.id)}')"
        class="rounded-xl border px-2.5 py-1 text-[11px] font-semibold transition ${filter === item.id ? 'border-indigo-500 bg-indigo-600/30 text-white' : 'border-white/10 bg-surface-900 text-slate-300 hover:bg-surface-800 hover:text-white'}">
        ${escapeHtml(item.label)}
      </button>
    `).join("");
  }

  const grid = document.getElementById("workspace-style-cards");
  if (!grid) return;
  grid.innerHTML = visible.map(asset => `
    <article data-style-asset="${escapeHtml(asset.id)}" class="flex flex-col gap-2 rounded-2xl border border-indigo-500/20 bg-surface-950/60 p-3.5">
      <div class="flex items-start justify-between gap-2">
        <div class="min-w-0">
          <h4 class="text-sm font-bold leading-snug text-white">${escapeHtml(asset.style)}</h4>
          <p class="mt-0.5 text-[11px] leading-relaxed text-slate-400">${escapeHtml(asset.model)}</p>
        </div>
        <span class="shrink-0 rounded-md border border-indigo-400/30 bg-indigo-500/10 px-1.5 py-0.5 text-[10px] font-bold text-indigo-200">적용 ${Math.round(asset.coverage * 100)}%</span>
      </div>
      <div class="rounded-xl border border-indigo-500/25 bg-indigo-950/20 p-2.5">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[11px] font-bold text-indigo-200">접두 · 맨 앞</span>
          <div class="flex shrink-0 items-center gap-1.5">
            <button type="button" onclick="copyStyleAsset('${escapeHtml(asset.id)}', 'prefix')" class="rounded-lg bg-white/10 px-2 py-1 text-[10px] font-semibold text-white transition hover:bg-indigo-600">접두 복사</button>
            <button type="button" onclick="insertStyleAsset('${escapeHtml(asset.id)}', 'prefix')" class="rounded-lg bg-white/5 px-2 py-1 text-[10px] font-semibold text-slate-300 transition hover:bg-surface-800 hover:text-white">입력창에 넣기</button>
          </div>
        </div>
        <p class="mt-1 select-all whitespace-pre-wrap break-words font-mono text-[11px] leading-relaxed text-slate-200">${escapeHtml(asset.prefix)}</p>
      </div>
      <div class="rounded-xl border border-indigo-500/25 bg-indigo-950/20 p-2.5">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[11px] font-bold text-indigo-200">접미 · 장면 뒤</span>
          <div class="flex shrink-0 items-center gap-1.5">
            <button type="button" onclick="copyStyleAsset('${escapeHtml(asset.id)}', 'suffix')" class="rounded-lg bg-white/10 px-2 py-1 text-[10px] font-semibold text-white transition hover:bg-indigo-600">접미 복사</button>
            <button type="button" onclick="insertStyleAsset('${escapeHtml(asset.id)}', 'suffix')" class="rounded-lg bg-white/5 px-2 py-1 text-[10px] font-semibold text-slate-300 transition hover:bg-surface-800 hover:text-white">입력창에 넣기</button>
          </div>
        </div>
        <p class="mt-1 select-all whitespace-pre-wrap break-words font-mono text-[11px] leading-relaxed text-slate-200">${escapeHtml(asset.suffix)}</p>
      </div>
      <p class="text-[11px] leading-relaxed text-slate-400"><b class="text-slate-200">LoRA</b> · ${escapeHtml(asset.lora)}</p>
      <p class="text-[11px] leading-relaxed text-slate-400"><b class="text-slate-200">비율</b> · ${escapeHtml(asset.ratio)}</p>
      <p class="text-[10.5px] leading-relaxed text-slate-500">${escapeHtml(asset.note)}</p>
    </article>
  `).join("");
}

function renderCharacterAssets() {
  if (typeof STUDIO_CHARACTER_DNA === "undefined") return;
  const all = STUDIO_CHARACTER_DNA;
  const works = [...new Set(all.map(entry => entry.work))].sort((a, b) => a.localeCompare(b, "ko"));
  const select = document.getElementById("workspace-char-work");
  if (select) {
    const value = state.workspaceRef.charWork;
    select.innerHTML = [`<option value="all">전체 작품 (${all.length})</option>`,
      ...works.map(work => `<option value="${escapeHtml(work)}">${escapeHtml(work)} (${all.filter(entry => entry.work === work).length})</option>`)].join("");
    select.value = works.includes(value) ? value : "all";
    if (select.value !== value) state.workspaceRef.charWork = "all";
  }
  const term = state.workspaceRef.charSearch.trim().toLowerCase();
  const visible = all.filter(entry => {
    if (state.workspaceRef.charWork !== "all" && entry.work !== state.workspaceRef.charWork) return false;
    if (!term) return true;
    return `${entry.name} ${entry.key} ${entry.work} ${entry.dna}`.toLowerCase().includes(term);
  });
  const count = document.getElementById("workspace-char-count");
  if (count) count.textContent = `${visible.length} / ${all.length}명`;
  const grid = document.getElementById("workspace-char-cards");
  if (!grid) return;
  if (!visible.length) {
    grid.innerHTML = `<div class="xl:col-span-2 rounded-2xl border border-white/10 bg-surface-900 p-8 text-center text-sm text-slate-400">조건에 맞는 캐릭터가 없습니다.</div>`;
    return;
  }
  grid.innerHTML = visible.map(entry => `
    <article data-character-key="${escapeHtml(entry.key)}" class="flex flex-col gap-2 rounded-2xl border border-emerald-500/20 bg-surface-950/60 p-3.5">
      <div class="flex items-start justify-between gap-2">
        <div class="min-w-0">
          <h4 class="text-sm font-bold text-white">${escapeHtml(entry.name)}</h4>
          <p class="mt-0.5 text-[11px] text-slate-400">${escapeHtml(entry.work)} · ${escapeHtml(entry.kind)} · ${entry.cards}컷</p>
        </div>
        <div class="flex shrink-0 items-center gap-1.5">
          <button type="button" onclick="copyCharacterDna('${escapeHtml(entry.key)}')" class="rounded-lg bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-white transition hover:bg-emerald-600">복사</button>
          <button type="button" onclick="insertCharacterDna('${escapeHtml(entry.key)}')" class="rounded-lg bg-white/5 px-2 py-1 text-[10px] font-semibold text-slate-300 transition hover:bg-surface-800 hover:text-white">입력창에 넣기</button>
        </div>
      </div>
      <p class="select-all whitespace-pre-wrap break-words font-mono text-[11px] leading-relaxed text-slate-200">${escapeHtml(entry.dna)}</p>
    </article>
  `).join("");
}

function setStyleAssetFilter(id) {
  state.workspaceRef.styleFilter = id;
  renderStyleAssets();
}

function handleCharacterSearch(value) {
  state.workspaceRef.charSearch = value;
  renderCharacterAssets();
}

function setCharacterWork(value) {
  state.workspaceRef.charWork = value;
  renderCharacterAssets();
}

// ── 빠른 레퍼런스: 작성 폼 안 검색·선택 (2026-12-09 성민 님 지시) ────────────
// 성민 님 원문: "새 프롬포트 작성에서 화풍과 캐릭터를 고를려면 너무 아래로 내려가야 하는데
// 화풍 검색 및 선택 가능하게 해주고 캐릭터도 검색 및 선택 가능하게 해."
// 폼 맨 위에서 화풍·캐릭터를 검색해 고르면 접두·접미·LoRA와 정본 묘사를 바로 확인하고
// 넣거나 복사한다. 아래쪽 전체 레퍼런스 목록은 그대로 둔다.
const QUICK_CHAR_LIMIT = 30;

function renderQuickReference() {
  renderQuickStyle();
  renderQuickChar();
}

function renderQuickStyle() {
  if (typeof STUDIO_STYLE_ASSETS === "undefined") return;
  const all = STUDIO_STYLE_ASSETS;
  const term = state.workspaceRef.quickStyleSearch.trim().toLowerCase();
  const visible = all.filter(asset => !term
    || `${asset.style} ${asset.id} ${asset.model} ${asset.lora}`.toLowerCase().includes(term));
  const count = document.getElementById("ws-style-quick-count");
  if (count) count.textContent = term ? `${visible.length} / ${all.length}개` : `전체 ${all.length}개`;
  const list = document.getElementById("ws-style-quick-list");
  if (list) {
    list.innerHTML = visible.length ? visible.map(asset => {
      const selected = state.workspaceRef.quickStyle === asset.id;
      return `
        <button type="button" data-quick-style="${escapeHtml(asset.id)}" onclick="selectQuickStyle('${escapeHtml(asset.id)}')" aria-pressed="${selected}"
          class="max-w-full truncate rounded-lg border px-2 py-1 text-[10.5px] font-semibold transition ${selected ? 'border-indigo-500 bg-indigo-600/30 text-white' : 'border-white/10 bg-surface-950 text-slate-300 hover:bg-surface-800 hover:text-white'}">
          ${escapeHtml(asset.style)}
        </button>`;
    }).join("") : `<span class="text-[10.5px] text-slate-500">일치하는 화풍이 없습니다.</span>`;
  }
  renderQuickStyleDetail();
}

function renderQuickStyleDetail() {
  const box = document.getElementById("ws-style-quick-detail");
  if (!box) return;
  const asset = styleAsset(state.workspaceRef.quickStyle);
  if (!asset) {
    box.innerHTML = `<p class="text-[10.5px] leading-relaxed text-slate-500">화풍을 고르면 접두 · 접미 · LoRA가 여기 나옵니다.</p>`;
    return;
  }
  const id = escapeHtml(asset.id);
  const part = (part, label) => `
    <div class="mt-1.5">
      <div class="flex items-center justify-between gap-1.5">
        <span class="text-[10px] font-bold text-indigo-200">${label}</span>
        <span class="flex shrink-0 items-center gap-1">
          <button type="button" onclick="insertStyleAsset('${id}', '${part}')" class="rounded-md bg-white/5 px-1.5 py-0.5 text-[10px] font-semibold text-slate-300 transition hover:bg-surface-800 hover:text-white">${part === 'prefix' ? '접두' : '접미'} 넣기</button>
          <button type="button" onclick="copyStyleAsset('${id}', '${part}')" class="rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-white transition hover:bg-indigo-600">복사</button>
        </span>
      </div>
      <p data-part="${part}" class="mt-1 max-h-16 select-all overflow-y-auto whitespace-pre-wrap break-words font-mono text-[10.5px] leading-relaxed text-slate-200">${escapeHtml(asset[part])}</p>
    </div>`;
  box.innerHTML = `
    <div class="rounded-lg border border-indigo-500/25 bg-indigo-950/20 p-2">
      <p class="break-words text-[11px] font-bold text-white">${escapeHtml(asset.style)}</p>
      <p class="mt-0.5 break-words text-[10px] leading-relaxed text-slate-400">${escapeHtml(asset.model)}</p>
      ${part('prefix', '접두 · 맨 앞')}
      ${part('suffix', '접미 · 장면 뒤')}
      <button type="button" onclick="insertStyleAssetBoth('${id}')"
        class="mt-2 w-full rounded-lg bg-indigo-600 px-2 py-1.5 text-[10.5px] font-bold text-white transition hover:bg-indigo-500">접두+접미 한 번에 넣기</button>
      <p class="mt-1.5 break-words text-[10px] leading-relaxed text-slate-500"><b class="text-slate-300">LoRA</b> · ${escapeHtml(asset.lora)}</p>
    </div>`;
}

function renderQuickChar() {
  if (typeof STUDIO_CHARACTER_DNA === "undefined") return;
  const all = STUDIO_CHARACTER_DNA;
  const term = state.workspaceRef.quickCharSearch.trim().toLowerCase();
  const matched = all
    .filter(entry => !term || `${entry.name} ${entry.key} ${entry.work} ${entry.kind} ${entry.dna}`.toLowerCase().includes(term))
    .sort((a, b) => a.name.localeCompare(b.name, "ko"));
  const visible = matched.slice(0, QUICK_CHAR_LIMIT);
  const count = document.getElementById("ws-char-quick-count");
  if (count) count.textContent = `${matched.length} / ${all.length}명`;
  const list = document.getElementById("ws-char-quick-list");
  if (list) {
    const rows = visible.map(entry => {
      const selected = state.workspaceRef.quickChar === entry.key;
      return `
        <button type="button" data-quick-char="${escapeHtml(entry.key)}" onclick="selectQuickChar('${escapeHtml(entry.key)}')" aria-pressed="${selected}"
          class="flex w-full items-center justify-between gap-2 rounded-lg border px-2 py-1 text-left transition ${selected ? 'border-emerald-500 bg-emerald-600/20' : 'border-white/10 bg-surface-950 hover:bg-surface-800'}">
          <span class="truncate text-[11px] font-semibold text-white">${escapeHtml(entry.name)}</span>
          <span class="shrink-0 text-[10px] text-slate-400">${escapeHtml(entry.work)}</span>
        </button>`;
    }).join("");
    const more = matched.length > visible.length
      ? `<p class="px-1 text-[10px] leading-relaxed text-slate-500">…외 ${matched.length - visible.length}명 — 검색어로 좁혀 주세요.</p>`
      : "";
    list.innerHTML = visible.length ? rows + more
      : `<span class="text-[10.5px] text-slate-500">일치하는 캐릭터가 없습니다.</span>`;
  }
  renderQuickCharDetail();
}

function renderQuickCharDetail() {
  const box = document.getElementById("ws-char-quick-detail");
  if (!box) return;
  const entry = characterAsset(state.workspaceRef.quickChar);
  if (!entry) {
    box.innerHTML = `<p class="text-[10.5px] leading-relaxed text-slate-500">캐릭터를 고르면 정본 묘사가 여기 나옵니다.</p>`;
    return;
  }
  const key = escapeHtml(entry.key);
  box.innerHTML = `
    <div class="rounded-lg border border-emerald-500/25 bg-emerald-950/20 p-2">
      <div class="flex flex-wrap items-start justify-between gap-1.5">
        <div class="min-w-0">
          <p class="break-words text-[11px] font-bold text-white">${escapeHtml(entry.name)}</p>
          <p class="mt-0.5 text-[10px] leading-relaxed text-slate-400">${escapeHtml(entry.work)} · ${escapeHtml(entry.kind)} · ${entry.cards}컷</p>
        </div>
        <span class="flex shrink-0 items-center gap-1">
          <button type="button" onclick="insertCharacterDna('${key}')" class="rounded-md bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold text-white transition hover:bg-emerald-500">묘사 넣기</button>
          <button type="button" onclick="copyCharacterDna('${key}')" class="rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-white transition hover:bg-emerald-600">복사</button>
        </span>
      </div>
      <p data-part="dna" class="mt-1 max-h-20 select-all overflow-y-auto whitespace-pre-wrap break-words font-mono text-[10.5px] leading-relaxed text-slate-200">${escapeHtml(entry.dna)}</p>
    </div>`;
}

function handleQuickStyleSearch(value) {
  state.workspaceRef.quickStyleSearch = value;
  renderQuickStyle();
}

function selectQuickStyle(id) {
  state.workspaceRef.quickStyle = id;
  renderQuickStyle();
}

function handleQuickCharSearch(value) {
  state.workspaceRef.quickCharSearch = value;
  renderQuickChar();
}

function selectQuickChar(key) {
  state.workspaceRef.quickChar = key;
  renderQuickChar();
}

// 접두를 맨 앞, 접미를 장면 뒤에 한 번에 넣는다. 같은 문장은 두 번 붙이지 않는다.
function insertStyleAssetBoth(id) {
  const asset = styleAsset(id);
  if (!asset) return;
  const field = workspaceBodyField();
  if (!field) return;
  const prefix = asset.prefix;
  const suffix = asset.suffix;
  let value = field.value.trim();
  if (!value) value = `${prefix}${suffix}`;
  else {
    if (!value.startsWith(prefix.trim())) value = `${prefix}${value}`;
    const tail = value.trimEnd();
    if (!tail.endsWith(suffix.trim())) value = `${tail} ${suffix}`;
  }
  field.value = value;
  field.scrollIntoView({ block: "center" });
  field.focus();
  field.selectionStart = field.selectionEnd = value.length;
  showToast(`[${asset.style}] 접두 · 접미를 넣었습니다.`);
}

function copyStyleAsset(id, part) {
  const asset = styleAsset(id);
  const text = asset?.[part];
  if (!text) return;
  copyText(text, `[${asset.style}] ${part === "prefix" ? "접두" : "접미"}가 복사되었습니다!`);
}

function copyCharacterDna(key) {
  const entry = characterAsset(key);
  if (!entry) return;
  copyText(entry.dna, `[${entry.name}] 정본 묘사가 복사되었습니다!`);
}

// 작성 폼이 닫혀 있으면 열고, 본문 입력창을 돌려준다.
function workspaceBodyField() {
  const form = document.getElementById("workspace-form");
  if (form && form.hidden) openWorkspaceForm();
  return document.getElementById("ws-body");
}

function insertIntoWorkspaceBody(text, position = "end") {
  const field = workspaceBodyField();
  if (!field || !text) return;
  const current = field.value.trim();
  let value;
  if (position === "start") {
    value = current.startsWith(text.trim()) ? current : `${text}${current}`;
  } else {
    value = !current ? text : current.endsWith(text.trim()) ? current : `${current} ${text}`;
  }
  field.value = value;
  field.scrollIntoView({ block: "center" });
  field.focus();
  field.selectionStart = field.selectionEnd = value.length;
  showToast("작성 입력창에 넣었습니다.");
}

function insertStyleAsset(id, part) {
  const asset = styleAsset(id);
  if (!asset) return;
  insertIntoWorkspaceBody(asset[part], part === "prefix" ? "start" : "end");
}

function insertCharacterDna(key) {
  const entry = characterAsset(key);
  if (!entry) return;
  insertIntoWorkspaceBody(entry.dna, "end");
}

function renderWorkspace() {
  const items = state.workspace.items;
  const term = state.workspace.search.trim().toLowerCase();
  const categories = [...new Set(items.map(item => item.category.trim()).filter(Boolean))];
  if (state.workspace.filter.startsWith("cat:") && !categories.includes(state.workspace.filter.slice(4))) {
    state.workspace.filter = "all";
  }
  const visible = items
    .filter(item => {
      if (state.workspace.filter.startsWith("cat:") && item.category.trim() !== state.workspace.filter.slice(4)) return false;
      if (!term) return true;
      const hay = `${item.title} ${item.category} ${item.tags.join(" ")} ${item.memo} ${item.body}`.toLowerCase();
      return hay.includes(term);
    })
    .sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));

  const count = document.getElementById("workspace-count");
  if (count) count.textContent = items.length === visible.length ? `${visible.length}개` : `${visible.length}개 / 전체 ${items.length}개`;

  const pills = [
    { id: "all", label: `전체 (${items.length})` },
    ...categories.map(category => ({
      id: "cat:" + category,
      label: `${category} (${items.filter(item => item.category.trim() === category).length})`
    }))
  ];
  const pillsBox = document.getElementById("workspace-filter-pills");
  if (pillsBox) {
    pillsBox.innerHTML = pills.length > 1 ? pills.map(pill => `
      <button type="button" onclick="setWorkspaceFilter('${escapeHtml(pill.id)}')"
        class="rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${state.workspace.filter === pill.id ? 'border-fuchsia-500 bg-fuchsia-600/30 text-white' : 'border-white/10 bg-surface-900 text-slate-300 hover:bg-surface-800 hover:text-white'}">
        ${escapeHtml(pill.label)}
      </button>
    `).join("") : "";
  }

  const search = document.getElementById("workspace-search");
  if (search && search.value !== state.workspace.search) search.value = state.workspace.search;
  const clearSearch = document.getElementById("workspace-clear-search");
  if (clearSearch) clearSearch.classList.toggle("hidden", !state.workspace.search.trim());

  const grid = document.getElementById("workspace-grid");
  if (!grid) return;
  if (!items.length) {
    grid.innerHTML = `<div class="xl:col-span-2 rounded-2xl border border-white/10 bg-surface-900 p-10 text-center text-sm text-slate-400">
      아직 저장한 프롬프트가 없습니다. <button type="button" onclick="openWorkspaceForm()" class="rounded-lg bg-fuchsia-600 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-fuchsia-500">+ 새 프롬프트</button>로 첫 프롬프트를 만드세요.
    </div>`;
    return;
  }
  if (!visible.length) {
    grid.innerHTML = `<div class="xl:col-span-2 rounded-2xl border border-white/10 bg-surface-900 p-10 text-center text-sm text-slate-400">검색 조건에 맞는 프롬프트가 없습니다.</div>`;
    return;
  }
  grid.innerHTML = visible.map(renderWorkspaceCard).join("");
}

function renderWorkspaceCard(item) {
  const tags = item.tags ?? [];
  return `
    <article data-workspace-id="${escapeHtml(item.id)}" class="flex flex-col justify-between rounded-2xl border border-fuchsia-500/20 bg-surface-900/90 p-4 transition-all hover:border-fuchsia-400/40">
      <div>
        <div class="mb-2.5 flex items-start justify-between gap-2">
          <div class="min-w-0">
            <div class="mb-1 flex flex-wrap items-center gap-1.5">
              ${item.category ? `<span class="rounded-md border border-fuchsia-400/30 bg-fuchsia-500/15 px-1.5 py-0.5 text-[10px] font-bold text-fuchsia-200">${escapeHtml(item.category)}</span>` : ""}
              <span class="rounded-md bg-surface-800 px-1.5 py-0.5 text-[10px] text-slate-400">내 제작</span>
            </div>
            <h4 class="text-sm font-bold leading-snug text-white">${escapeHtml(item.title || "(제목 없음)")}</h4>
          </div>
          <div class="flex shrink-0 items-center gap-1.5">
            <button type="button" onclick="copyWorkspacePrompt('${escapeHtml(item.id)}')"
              class="rounded-xl bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-fuchsia-600">복사</button>
            <button type="button" onclick="openWorkspaceForm('${escapeHtml(item.id)}')"
              class="rounded-xl bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-slate-300 transition hover:bg-surface-800 hover:text-white">수정</button>
            <button type="button" onclick="deleteWorkspacePrompt('${escapeHtml(item.id)}')"
              class="rounded-xl bg-white/5 px-2.5 py-1.5 text-xs text-slate-400 transition hover:bg-red-600/80 hover:text-white">삭제</button>
          </div>
        </div>
        ${item.memo ? `<p class="mb-2 whitespace-pre-wrap text-xs leading-relaxed text-slate-400">${escapeHtml(item.memo)}</p>` : ""}
        <div class="prompt-box max-h-40 overflow-y-auto rounded-xl border border-white/5 bg-surface-950 p-3">
          <p class="select-all whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-slate-300">${escapeHtml(item.body)}</p>
        </div>
      </div>
      <div class="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
        <div class="flex flex-wrap gap-1">${tags.map(tag => `<span class="rounded bg-surface-850 px-1.5 py-0.5 text-[10px]">#${escapeHtml(tag)}</span>`).join("")}</div>
        <span class="text-[10px] text-slate-500">수정 ${escapeHtml(formatWorkspaceTime(item.updatedAt))}</span>
      </div>
    </article>
  `;
}

function openWorkspaceForm(id = null) {
  const item = id ? workspaceItem(id) : null;
  state.workspace.editingId = item ? item.id : null;
  const form = document.getElementById("workspace-form");
  if (!form) return;
  document.getElementById("workspace-form-title").textContent = item ? "프롬프트 수정" : "새 프롬프트 작성";
  document.getElementById("workspace-save-btn").textContent = item ? "수정 저장" : "저장";
  document.getElementById("ws-title").value = item?.title ?? "";
  document.getElementById("ws-category").value = item?.category ?? "";
  document.getElementById("ws-tags").value = (item?.tags ?? []).join(", ");
  document.getElementById("ws-memo").value = item?.memo ?? "";
  document.getElementById("ws-body").value = item?.body ?? "";
  form.hidden = false;
  // 폼을 열면 빠른 레퍼런스 검색·선택 목록을 최신 상태로 그린다.
  renderQuickReference();
  form.scrollIntoView({ block: "nearest" });
  document.getElementById("ws-title").focus();
}

function closeWorkspaceForm() {
  state.workspace.editingId = null;
  const form = document.getElementById("workspace-form");
  if (!form) return;
  form.hidden = true;
  form.reset();
}

function saveWorkspacePrompt(event) {
  event.preventDefault();
  const title = document.getElementById("ws-title").value.trim();
  const body = document.getElementById("ws-body").value.trim();
  if (!title || !body) {
    showToast("제목과 프롬프트 본문을 입력해 주세요.");
    return;
  }
  const category = document.getElementById("ws-category").value.trim();
  const tags = document.getElementById("ws-tags").value.split(",").map(tag => tag.trim()).filter(Boolean);
  const memo = document.getElementById("ws-memo").value.trim();
  const now = new Date().toISOString();
  const editing = workspaceItem(state.workspace.editingId);
  const items = editing
    ? state.workspace.items.map(item => item.id === editing.id
      ? { ...item, title, category, tags, memo, body, updatedAt: now }
      : item)
    : [{ id: newWorkspaceId(), title, category, tags, memo, body, createdAt: now, updatedAt: now }, ...state.workspace.items];
  if (!writeWorkspaceItems(items)) return;
  closeWorkspaceForm();
  state.workspace.filter = "all";
  state.workspace.search = "";
  renderWorkspace();
  showToast(editing ? "프롬프트를 수정했습니다." : "내 제작실에 저장했습니다.");
}

function copyWorkspacePrompt(id) {
  const item = workspaceItem(id);
  if (!item) return;
  copyText(item.body, `[${item.title || "내 프롬프트"}] 복사되었습니다!`);
}

function deleteWorkspacePrompt(id) {
  const item = workspaceItem(id);
  if (!item) return;
  if (!window.confirm(`'${item.title || "(제목 없음)"}' 프롬프트를 삭제할까요? 삭제한 프롬프트는 되돌릴 수 없습니다.`)) return;
  const items = state.workspace.items.filter(entry => entry.id !== id);
  if (!writeWorkspaceItems(items)) return;
  if (state.workspace.editingId === id) closeWorkspaceForm();
  renderWorkspace();
  showToast("프롬프트를 삭제했습니다.");
}

function handleWorkspaceSearch(value) {
  state.workspace.search = value;
  renderWorkspace();
}

function clearWorkspaceSearch() {
  state.workspace.search = "";
  renderWorkspace();
  document.getElementById("workspace-search").focus();
}

function setWorkspaceFilter(id) {
  state.workspace.filter = id;
  renderWorkspace();
}

function exportWorkspace() {
  const items = state.workspace.items;
  if (!items.length) {
    showToast("내보낼 프롬프트가 없습니다.");
    return;
  }
  const payload = {
    app: "prompt-studio-workspace",
    owner: "성민 님 전용",
    version: 1,
    exportedAt: new Date().toISOString(),
    items
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `seongmin_prompt_workshop_${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast(`${items.length}개 프롬프트를 JSON으로 저장했습니다.`);
}

function pickWorkspaceFile() {
  document.getElementById("workspace-import-file").click();
}

async function importWorkspaceFile(input) {
  const file = input?.files?.[0];
  if (!file) return;
  let parsed;
  try {
    parsed = JSON.parse(await file.text());
  } catch {
    input.value = "";
    showToast("JSON 파일을 읽지 못했습니다.");
    return;
  }
  const list = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.items) ? parsed.items : null;
  if (!list) {
    input.value = "";
    showToast("이 파일에는 제작실 프롬프트가 없습니다.");
    return;
  }
  const seen = new Set(state.workspace.items.map(item => `${item.title.trim()}\n${item.body.trim()}`));
  const ids = new Set(state.workspace.items.map(item => item.id));
  const added = [];
  let duplicate = 0;
  let invalid = 0;
  for (const raw of list) {
    if (!raw || typeof raw !== "object" || typeof raw.body !== "string" || !raw.body.trim()) {
      invalid += 1;
      continue;
    }
    const title = String(raw.title ?? "").trim();
    const key = `${title}\n${raw.body.trim()}`;
    if (seen.has(key)) {
      duplicate += 1;
      continue;
    }
    const item = normalizeWorkspaceItem({ ...raw, title: title || "(제목 없음)" });
    if (ids.has(item.id)) item.id = newWorkspaceId();
    seen.add(key);
    ids.add(item.id);
    added.push(item);
  }
  input.value = "";
  if (!added.length) {
    showToast(duplicate ? `이미 있는 프롬프트 ${duplicate}개라 새로 넣을 것이 없습니다.` : "불러올 프롬프트가 없습니다.");
    return;
  }
  if (!writeWorkspaceItems([...added, ...state.workspace.items])) return;
  state.workspace.filter = "all";
  state.workspace.search = "";
  renderWorkspace();
  const skipped = [duplicate ? `이미 있어 건너뜀 ${duplicate}개` : "", invalid ? `형식이 맞지 않아 건너뜀 ${invalid}개` : ""].filter(Boolean).join(" · ");
  showToast(`${added.length}개를 불러왔습니다.${skipped ? ` (${skipped})` : ""}`);
}

// ── 뮤즈 전용 공간 (v101, 2026-12-11) ────────────────────────────────────
// 성민 님 전달 지시: "뮤즈 전용 공간을 따로 만들고, 너희는 프롬프트를 보지 마."
// - 화면에서 저장한 카드는 이 브라우저의 localStorage(`sera_studio_muse_v1`) 하나뿐이다(서버 전송 0).
// - 저장소 슬롯 `src/prompts-muse.js`의 `MUSE_PROMPTS`는 화면에 카드로 보여 주기만 한다(읽기 전용).
//   화면의 작성·수정·삭제는 이 브라우저 저장분에만 적용되고 저장소 파일은 건드리지 않는다.
// - 카탈로그(일반·성인)·성민 님 제작실과 검색·카운트·필터·저장 키를 모두 나눈다.
// - 비서·AI 전원은 이 화면의 프롬프트를 열람·수정·검수하지 않는다(PROMPT_WRITING_RULES.md §21-5).
//   코드는 스키마와 화면만 다룬다.
const MUSE_ID_PATTERN = /^[A-Za-z0-9_-]{1,64}$/;

function museSlotPrompts() {
  const list = typeof MUSE_PROMPTS !== "undefined" && Array.isArray(MUSE_PROMPTS) ? MUSE_PROMPTS : [];
  return list
    .filter(item => item && typeof item === "object" && typeof item.body === "string" && !!item.body.trim())
    .map((item, index) => {
      // 저장소 카드의 id는 화면 속성에만 쓰인다. id가 없거나 형식이 다르면 순번으로 고정한다
      // (화면을 다시 그릴 때마다 새 id를 만들지 않는다).
      const id = typeof item.id === "string" && MUSE_ID_PATTERN.test(item.id) ? item.id : `MU-SLOT-${index + 1}`;
      return normalizeMuseItem({ ...item, id });
    });
}

function readMuseItems() {
  const stored = readStored(STORAGE_KEYS.muse);
  const list = Array.isArray(stored) ? stored : Array.isArray(stored?.items) ? stored.items : [];
  return list
    .filter(item => item && typeof item === "object" && typeof item.body === "string")
    .map(normalizeMuseItem);
}

function newMuseId() {
  return "MU-" + crypto.randomUUID();
}

function normalizeMuseItem(item) {
  const now = new Date().toISOString();
  const id = typeof item.id === "string" && MUSE_ID_PATTERN.test(item.id) ? item.id : newMuseId();
  return {
    id,
    title: String(item.title ?? "").slice(0, 120),
    category: String(item.category ?? "").slice(0, 60),
    tags: Array.isArray(item.tags) ? item.tags.map(tag => String(tag)).slice(0, 20) : [],
    memo: String(item.memo ?? ""),
    body: String(item.body ?? ""),
    createdAt: typeof item.createdAt === "string" ? item.createdAt : now,
    updatedAt: typeof item.updatedAt === "string" ? item.updatedAt : now
  };
}

function writeMuseItems(items) {
  if (!writeStored(STORAGE_KEYS.muse, {
    app: "prompt-studio-muse-space",
    owner: "뮤즈 전용",
    version: 1,
    updatedAt: new Date().toISOString(),
    items
  })) return false;
  state.muse.items = items;
  return true;
}

function openMuseSpace() {
  if (isMusePage()) return;
  // 제작실 폼을 열어 둔 채로 넘어와도 저장하지 않은 입력이 화면에 남지 않게 닫는다.
  if (isWorkspacePage()) {
    state.workspace.editingId = null;
    const workspaceForm = document.getElementById("workspace-form");
    if (workspaceForm) workspaceForm.hidden = true;
  }
  state.catalogReturn = { page: isWallpaperPage() ? "wallpaper" : "catalog", style: state.style, section: state.section };
  writeStored(STORAGE_KEYS.catalogReturn, state.catalogReturn);
  state.page = "muse";
  writeStored(STORAGE_KEYS.page, "muse");
  state.muse.filter = "all";
  state.muse.search = "";
  state.muse.editingId = null;
}

function leaveMuseSpace() {
  if (!isMusePage()) return;
  const back = readStored(STORAGE_KEYS.catalogReturn);
  state.page = back?.page === "wallpaper" ? "wallpaper" : "catalog";
  writeStored(STORAGE_KEYS.page, state.page);
  if (back && Object.hasOwn(STYLE_RECIPES, back.style)) {
    state.style = back.style;
    state.section = back.section;
  }
  state.filter = "all";
  state.muse.editingId = null;
  const form = document.getElementById("muse-form");
  if (form) form.hidden = true;
}

// `🎨 뮤즈 전용` 토글 — 켜면 뮤즈 전용 공간이 열리고, 끄면 보던 카탈로그로 돌아간다.
function toggleMuseSpace() {
  if (isMusePage()) {
    leaveMuseSpace();
    showToast("뮤즈 전용 공간을 닫았습니다.");
  } else {
    openMuseSpace();
    showToast("뮤즈 전용 공간을 열었습니다.");
  }
  renderAll();
  window.scrollTo({ top: 0 });
}

function renderMusePage() {
  renderPageVisibility();
  renderMainMenu();
  const mobileLabel = document.getElementById("mobile-active-label");
  if (mobileLabel) mobileLabel.textContent = "뮤즈 전용 공간 · 독립 저장";
  renderMuse();
}

function museCards() {
  return [
    ...museSlotPrompts().map(item => ({ ...item, source: "slot" })),
    ...state.muse.items.map(item => ({ ...item, source: "local" }))
  ];
}

function museCard(key) {
  const [source, id] = String(key).split(":");
  return museCards().find(card => card.source === source && card.id === id);
}

function renderMuse() {
  const cards = museCards();
  const slotCount = cards.filter(card => card.source === "slot").length;
  const term = state.muse.search.trim().toLowerCase();
  const categories = [...new Set(cards.map(card => card.category.trim()).filter(Boolean))];
  if (state.muse.filter.startsWith("cat:") && !categories.includes(state.muse.filter.slice(4))) {
    state.muse.filter = "all";
  }
  const visible = cards
    .filter(card => {
      if (state.muse.filter.startsWith("cat:") && card.category.trim() !== state.muse.filter.slice(4)) return false;
      if (!term) return true;
      const hay = `${card.title} ${card.category} ${card.tags.join(" ")} ${card.memo} ${card.body}`.toLowerCase();
      return hay.includes(term);
    })
    .sort((a, b) => {
      if (a.source !== b.source) return a.source === "slot" ? -1 : 1;
      return String(b.updatedAt).localeCompare(String(a.updatedAt));
    });

  const slotBadge = document.getElementById("muse-slot-badge");
  if (slotBadge) slotBadge.textContent = `저장소 슬롯 ${slotCount}`;
  const count = document.getElementById("muse-count");
  if (count) count.textContent = cards.length === visible.length ? `${visible.length}개` : `${visible.length}개 / 전체 ${cards.length}개`;

  const pills = [
    { id: "all", label: `전체 (${cards.length})` },
    ...categories.map(category => ({
      id: "cat:" + category,
      label: `${category} (${cards.filter(card => card.category.trim() === category).length})`
    }))
  ];
  const pillsBox = document.getElementById("muse-filter-pills");
  if (pillsBox) {
    pillsBox.innerHTML = pills.length > 1 ? pills.map(pill => `
      <button type="button" onclick="setMuseFilter('${escapeHtml(pill.id)}')"
        class="rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${state.muse.filter === pill.id ? 'border-teal-500 bg-teal-600/30 text-white' : 'border-white/10 bg-surface-900 text-slate-300 hover:bg-surface-800 hover:text-white'}">
        ${escapeHtml(pill.label)}
      </button>
    `).join("") : "";
  }

  const search = document.getElementById("muse-search");
  if (search && search.value !== state.muse.search) search.value = state.muse.search;
  const clearSearch = document.getElementById("muse-clear-search");
  if (clearSearch) clearSearch.classList.toggle("hidden", !state.muse.search.trim());

  const grid = document.getElementById("muse-grid");
  if (!grid) return;
  if (!cards.length) {
    grid.innerHTML = `<div class="xl:col-span-2 rounded-2xl border border-white/10 bg-surface-900 p-10 text-center text-sm text-slate-400">
      아직 뮤즈 님의 프롬프트가 없습니다. <button type="button" onclick="openMuseForm()" class="rounded-lg bg-teal-600 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-teal-500">+ 새 프롬프트</button>로 이 브라우저에 저장하거나, 뮤즈 님이 <code class="rounded bg-surface-850 px-1">src/prompts-muse.js</code>의 <code class="rounded bg-surface-850 px-1">MUSE_PROMPTS</code>를 채우면 이 화면에 <b class="text-teal-200">저장소</b> 카드로 나타납니다.
    </div>`;
    return;
  }
  if (!visible.length) {
    grid.innerHTML = `<div class="xl:col-span-2 rounded-2xl border border-white/10 bg-surface-900 p-10 text-center text-sm text-slate-400">검색 조건에 맞는 프롬프트가 없습니다.</div>`;
    return;
  }
  grid.innerHTML = visible.map(renderMuseCard).join("");
}

function renderMuseCard(card) {
  const key = `${card.source}:${card.id}`;
  const tags = card.tags ?? [];
  const isSlot = card.source === "slot";
  return `
    <article data-muse-id="${escapeHtml(key)}" data-muse-source="${escapeHtml(card.source)}" class="flex flex-col justify-between rounded-2xl border ${isSlot ? 'border-teal-500/25' : 'border-teal-500/15'} bg-surface-900/90 p-4 transition-all hover:border-teal-400/40">
      <div>
        <div class="mb-2.5 flex items-start justify-between gap-2">
          <div class="min-w-0">
            <div class="mb-1 flex flex-wrap items-center gap-1.5">
              ${card.category ? `<span class="rounded-md border border-teal-400/30 bg-teal-500/15 px-1.5 py-0.5 text-[10px] font-bold text-teal-200">${escapeHtml(card.category)}</span>` : ""}
              <span class="rounded-md bg-surface-800 px-1.5 py-0.5 text-[10px] ${isSlot ? 'text-teal-300' : 'text-slate-400'}">${isSlot ? "저장소" : "내 저장"}</span>
            </div>
            <h4 class="text-sm font-bold leading-snug text-white">${escapeHtml(card.title || "(제목 없음)")}</h4>
          </div>
          <div class="flex shrink-0 items-center gap-1.5">
            <button type="button" onclick="copyMusePrompt('${escapeHtml(key)}')"
              class="rounded-xl bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-600">복사</button>
            ${isSlot ? "" : `
            <button type="button" onclick="openMuseForm('${escapeHtml(card.id)}')"
              class="rounded-xl bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-slate-300 transition hover:bg-surface-800 hover:text-white">수정</button>
            <button type="button" onclick="deleteMusePrompt('${escapeHtml(card.id)}')"
              class="rounded-xl bg-white/5 px-2.5 py-1.5 text-xs text-slate-400 transition hover:bg-red-600/80 hover:text-white">삭제</button>`}
          </div>
        </div>
        ${card.memo ? `<p class="mb-2 whitespace-pre-wrap text-xs leading-relaxed text-slate-400">${escapeHtml(card.memo)}</p>` : ""}
        <div class="prompt-box max-h-40 overflow-y-auto rounded-xl border border-white/5 bg-surface-950 p-3">
          <p class="select-all whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-slate-300">${escapeHtml(card.body)}</p>
        </div>
      </div>
      <div class="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
        <div class="flex flex-wrap gap-1">${tags.map(tag => `<span class="rounded bg-surface-850 px-1.5 py-0.5 text-[10px]">#${escapeHtml(tag)}</span>`).join("")}</div>
        <span class="text-[10px] text-slate-500">${isSlot ? "저장소 슬롯" : `수정 ${escapeHtml(formatWorkspaceTime(card.updatedAt))}`}</span>
      </div>
    </article>
  `;
}

function openMuseForm(id = null) {
  const item = id ? state.muse.items.find(entry => entry.id === id) : null;
  state.muse.editingId = item ? item.id : null;
  const form = document.getElementById("muse-form");
  if (!form) return;
  document.getElementById("muse-form-title").textContent = item ? "프롬프트 수정" : "새 프롬프트 작성";
  document.getElementById("muse-save-btn").textContent = item ? "수정 저장" : "저장";
  document.getElementById("muse-title").value = item?.title ?? "";
  document.getElementById("muse-category").value = item?.category ?? "";
  document.getElementById("muse-tags").value = (item?.tags ?? []).join(", ");
  document.getElementById("muse-memo").value = item?.memo ?? "";
  document.getElementById("muse-body").value = item?.body ?? "";
  form.hidden = false;
  form.scrollIntoView({ block: "nearest" });
  document.getElementById("muse-title").focus();
}

function closeMuseForm() {
  state.muse.editingId = null;
  const form = document.getElementById("muse-form");
  if (!form) return;
  form.hidden = true;
  form.reset();
}

function saveMusePrompt(event) {
  event.preventDefault();
  const title = document.getElementById("muse-title").value.trim();
  const body = document.getElementById("muse-body").value.trim();
  if (!title || !body) {
    showToast("제목과 프롬프트 본문을 입력해 주세요.");
    return;
  }
  const category = document.getElementById("muse-category").value.trim();
  const tags = document.getElementById("muse-tags").value.split(",").map(tag => tag.trim()).filter(Boolean);
  const memo = document.getElementById("muse-memo").value.trim();
  const now = new Date().toISOString();
  const editing = state.muse.items.find(item => item.id === state.muse.editingId);
  const items = editing
    ? state.muse.items.map(item => item.id === editing.id
      ? { ...item, title, category, tags, memo, body, updatedAt: now }
      : item)
    : [{ id: newMuseId(), title, category, tags, memo, body, createdAt: now, updatedAt: now }, ...state.muse.items];
  if (!writeMuseItems(items)) return;
  closeMuseForm();
  state.muse.filter = "all";
  state.muse.search = "";
  renderMuse();
  showToast(editing ? "프롬프트를 수정했습니다." : "뮤즈 전용 공간에 저장했습니다.");
}

function copyMusePrompt(key) {
  const card = museCard(key);
  if (!card) return;
  copyText(card.body, `[${card.title || "뮤즈 프롬프트"}] 복사되었습니다!`);
}

function deleteMusePrompt(id) {
  const item = state.muse.items.find(entry => entry.id === id);
  if (!item) return;
  if (!window.confirm(`'${item.title || "(제목 없음)"}' 프롬프트를 삭제할까요? 삭제한 프롬프트는 되돌릴 수 없습니다.`)) return;
  const items = state.muse.items.filter(entry => entry.id !== id);
  if (!writeMuseItems(items)) return;
  if (state.muse.editingId === id) closeMuseForm();
  renderMuse();
  showToast("프롬프트를 삭제했습니다.");
}

function handleMuseSearch(value) {
  state.muse.search = value;
  renderMuse();
}

function clearMuseSearch() {
  state.muse.search = "";
  renderMuse();
  document.getElementById("muse-search").focus();
}

function setMuseFilter(id) {
  state.muse.filter = id;
  renderMuse();
}

function exportMuse() {
  const items = state.muse.items;
  if (!items.length) {
    showToast("내보낼 프롬프트가 없습니다.");
    return;
  }
  const payload = {
    app: "prompt-studio-muse-space",
    owner: "뮤즈 전용",
    version: 1,
    exportedAt: new Date().toISOString(),
    items
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `muse_prompt_space_${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast(`${items.length}개 프롬프트를 JSON으로 저장했습니다.`);
}

function pickMuseFile() {
  document.getElementById("muse-import-file").click();
}

async function importMuseFile(input) {
  const file = input?.files?.[0];
  if (!file) return;
  let parsed;
  try {
    parsed = JSON.parse(await file.text());
  } catch {
    input.value = "";
    showToast("JSON 파일을 읽지 못했습니다.");
    return;
  }
  const list = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.items) ? parsed.items : null;
  if (!list) {
    input.value = "";
    showToast("이 파일에는 뮤즈 전용 공간 프롬프트가 없습니다.");
    return;
  }
  const seen = new Set(state.muse.items.map(item => `${item.title.trim()}\n${item.body.trim()}`));
  const ids = new Set(state.muse.items.map(item => item.id));
  const added = [];
  let duplicate = 0;
  let invalid = 0;
  for (const raw of list) {
    if (!raw || typeof raw !== "object" || typeof raw.body !== "string" || !raw.body.trim()) {
      invalid += 1;
      continue;
    }
    const title = String(raw.title ?? "").trim();
    const key = `${title}\n${raw.body.trim()}`;
    if (seen.has(key)) {
      duplicate += 1;
      continue;
    }
    const item = normalizeMuseItem({ ...raw, title: title || "(제목 없음)" });
    if (ids.has(item.id)) item.id = newMuseId();
    seen.add(key);
    ids.add(item.id);
    added.push(item);
  }
  input.value = "";
  if (!added.length) {
    showToast(duplicate ? `이미 있는 프롬프트 ${duplicate}개라 새로 넣을 것이 없습니다.` : "불러올 프롬프트가 없습니다.");
    return;
  }
  if (!writeMuseItems([...added, ...state.muse.items])) return;
  state.muse.filter = "all";
  state.muse.search = "";
  renderMuse();
  const skipped = [duplicate ? `이미 있어 건너뜀 ${duplicate}개` : "", invalid ? `형식이 맞지 않아 건너뜀 ${invalid}개` : ""].filter(Boolean).join(" · ");
  showToast(`${added.length}개를 불러왔습니다.${skipped ? ` (${skipped})` : ""}`);
}

// ── 포맷 템플릿(v85, 2026-12-10) — X 레퍼런스 2곳 분석분 ────────────────────
// 데이터는 `src/prompts-format.js`(FORMAT_GROUPS · FORMAT_CARDS · buildFormatPrompt).
// 카드 1장이 곧 프롬프트 1개이고, 입력한 값이 본문의 대괄호 자리를 바꾼다.
// 화면 구조: 그룹 알약 → 값 채우기 → 그룹 설명 → 카드(본문 + 복사 + 구조만 복사).
const FORMAT_ACCENTS = {
  amber: {
    pill: "border-amber-400/70 bg-amber-500/25 text-white",
    chip: "border-amber-400/25 bg-amber-500/10 text-amber-200",
    button: "border-amber-400/30 bg-amber-500/10 text-amber-100 hover:bg-amber-500/20"
  },
  violet: {
    pill: "border-violet-400/70 bg-violet-500/25 text-white",
    chip: "border-violet-400/25 bg-violet-500/10 text-violet-200",
    button: "border-violet-400/30 bg-violet-500/10 text-violet-100 hover:bg-violet-500/20"
  },
  sky: {
    pill: "border-sky-400/70 bg-sky-500/25 text-white",
    chip: "border-sky-400/25 bg-sky-500/10 text-sky-200",
    button: "border-sky-400/30 bg-sky-500/10 text-sky-100 hover:bg-sky-500/20"
  }
};

function formatGroupById(id) {
  return FORMAT_GROUPS.find(group => group.id === id) ?? FORMAT_GROUPS[0];
}

function openFormatPage(groupId) {
  if (isMusePage()) leaveMuseSpace();
  if (isWorkspacePage()) leaveWorkspace();
  if (isComicPage()) leaveComic();
  if (!isFormatPage()) {
    state.catalogReturn = { page: isWallpaperPage() ? "wallpaper" : "catalog", style: state.style, section: state.section };
    writeStored(STORAGE_KEYS.catalogReturn, state.catalogReturn);
  }
  state.page = "format";
  writeStored(STORAGE_KEYS.page, "format");
  if (FORMAT_GROUPS.some(group => group.id === groupId)) state.format.group = groupId;
  renderAll();
  window.scrollTo({ top: 0 });
}

function leaveFormat() {
  if (!isFormatPage()) return;
  const back = readStored(STORAGE_KEYS.catalogReturn);
  state.page = back?.page === "wallpaper" ? "wallpaper" : "catalog";
  if (back && Object.hasOwn(STYLE_RECIPES, back.style)) {
    state.style = back.style;
    state.section = back.section;
  }
  state.filter = "all";
}

function toggleFormatPage() {
  if (isFormatPage()) {
    leaveFormat();
    showToast("카탈로그로 돌아왔습니다.");
  } else {
    openFormatPage();
  }
  renderAll();
  window.scrollTo({ top: 0 });
}

function setFormatGroup(groupId) {
  if (!FORMAT_GROUPS.some(group => group.id === groupId)) return;
  state.format.group = groupId;
  renderFormatGroups();
  renderFormatInputs();
  renderFormatNote();
  renderFormatBoard();
  window.scrollTo({ top: 0 });
}

// 입력은 화면만 갱신한다(카드 본문 교체) — 입력 창을 다시 그리지 않아 커서가 튀지 않는다.
function setFormatValue(slot, value) {
  if (!FORMAT_SLOTS[slot]) return;
  state.format.values[slot] = String(value ?? "");
  renderFormatBoard();
}

function resetFormatValues() {
  for (const slot of Object.keys(FORMAT_SLOTS)) state.format.values[slot] = "";
  renderFormatInputs();
  renderFormatBoard();
  showToast("입력을 비웠습니다. 대괄호 자리가 그대로 보입니다.");
}

function renderFormatPage() {
  renderPageVisibility();
  renderMainMenu();
  const mobileLabel = document.getElementById("mobile-active-label");
  if (mobileLabel) mobileLabel.textContent = "포맷 템플릿 · 의상 분해도 · 화풍 공식";
  const stat = document.getElementById("format-stat");
  if (stat) {
    const group = formatGroupById(state.format.group);
    stat.textContent = `템플릿 ${FORMAT_CARDS.length} · ${group.short} ${group.cards.length}`;
  }
  renderFormatGroups();
  renderFormatInputs();
  renderFormatNote();
  renderFormatBoard();
}

function renderFormatGroups() {
  const pills = document.getElementById("format-group-pills");
  if (!pills) return;
  pills.innerHTML = FORMAT_GROUPS.map(group => {
    const active = state.format.group === group.id;
    const tone = FORMAT_ACCENTS[group.accent] ?? FORMAT_ACCENTS.amber;
    return `
      <button type="button" data-format-group="${escapeHtml(group.id)}" aria-pressed="${active}" onclick="setFormatGroup('${escapeHtml(group.id)}')"
        class="rounded-xl border px-2.5 py-1.5 text-left text-[11px] font-semibold transition ${active ? tone.pill : "border-white/10 bg-surface-900 text-slate-300 hover:bg-surface-800 hover:text-white"}">
        ${escapeHtml(group.short)}<span class="ml-1 font-normal text-slate-400">${group.cards.length}</span>
      </button>`;
  }).join("");
}

function renderFormatInputs() {
  const box = document.getElementById("format-inputs");
  if (!box) return;
  const group = formatGroupById(state.format.group);
  box.innerHTML = group.slots.map(slotKey => {
    const slot = FORMAT_SLOTS[slotKey];
    if (!slot) return "";
    const tone = FORMAT_ACCENTS[slot.tone] ?? FORMAT_ACCENTS.amber;
    return `
      <label class="block min-w-0 rounded-xl border border-white/10 bg-surface-950/60 p-2">
        <span class="flex flex-wrap items-center gap-1.5">
          <span class="text-[11px] font-bold text-slate-200">${escapeHtml(slot.label)}</span>
          <span class="rounded border ${tone.chip} px-1 py-0.5 font-mono text-[9.5px]">[${escapeHtml(slot.key)}]</span>
        </span>
        <input id="format-input-${escapeHtml(slot.key)}" type="text" autocomplete="off" value="${escapeHtml(state.format.values[slotKey] ?? "")}"
          placeholder="${escapeHtml(slot.hint)}" oninput="setFormatValue('${escapeHtml(slot.key)}', this.value)"
          class="mt-1 w-full rounded-lg border border-white/10 bg-surface-950 px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none" />
      </label>`;
  }).join("");
}

function renderFormatNote() {
  const box = document.getElementById("format-note");
  if (!box) return;
  const group = formatGroupById(state.format.group);
  box.innerHTML = `
    <p class="text-[11.5px] font-semibold text-slate-200">${escapeHtml(group.name)}</p>
    <p class="mt-1 text-[10.5px] leading-relaxed text-slate-400">${escapeHtml(group.note)}</p>
    <p class="mt-1 text-[10px] leading-relaxed text-slate-500">레퍼런스 · ${escapeHtml(group.source)}</p>`;
}

function formatCardText(card) {
  return buildFormatPrompt(card.body, state.format.values);
}

function renderFormatBoard() {
  const board = document.getElementById("format-board");
  if (!board) return;
  const group = formatGroupById(state.format.group);
  const tone = FORMAT_ACCENTS[group.accent] ?? FORMAT_ACCENTS.amber;
  board.innerHTML = formatCardsByGroup(group.id).map(card => {
    const slots = formatCardSlots(card);
    const slotHtml = slots.map(key => `<span class="rounded border border-white/10 bg-surface-950/60 px-1 py-0.5 font-mono text-[9.5px] text-slate-300">[${escapeHtml(key)}]</span>`).join("");
    const stageHtml = (group.stages ?? []).map((stage, index) => `<span class="rounded border ${tone.chip} px-1.5 py-0.5 text-[9.5px] font-semibold">${index + 1}. ${escapeHtml(stage)}</span>`).join("");
    return `
      <article data-format-card="${escapeHtml(card.id)}" class="rounded-2xl border border-white/10 bg-surface-900/70 p-3.5">
        <div class="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between">
          <div class="min-w-0">
            <h3 class="text-[13px] font-bold text-white"><span class="mr-1 font-mono text-[10px] font-normal text-slate-500">${escapeHtml(card.id)}</span>${escapeHtml(card.title)}</h3>
            <p class="mt-0.5 text-[11px] leading-relaxed text-slate-400">${escapeHtml(card.subtitle)}</p>
          </div>
          <span class="shrink-0 self-start rounded-lg border border-white/10 bg-surface-950/60 px-2 py-0.5 text-[10px] font-semibold text-slate-300">${escapeHtml(card.ratio)}</span>
        </div>
        <div class="mt-1.5 flex flex-wrap items-center gap-1">${stageHtml}</div>
        <div class="mt-1.5 flex flex-wrap items-center gap-1">
          ${(card.tags ?? []).map(tag => `<span class="rounded-lg border border-white/10 bg-surface-950/60 px-1.5 py-0.5 text-[9.5px] text-slate-400">${escapeHtml(tag)}</span>`).join("")}
          ${slotHtml}
        </div>
        <pre data-format-body="${escapeHtml(card.id)}" class="mt-2 max-h-60 overflow-y-auto whitespace-pre-wrap break-words rounded-xl border border-white/5 bg-surface-950 p-2.5 font-mono text-[10.5px] leading-relaxed text-slate-300 select-all">${escapeHtml(formatCardText(card))}</pre>
        <div class="mt-2 flex flex-wrap items-center gap-1.5">
          <button type="button" onclick="copyFormatCard('${escapeHtml(card.id)}')" class="rounded-xl border ${tone.button} px-2.5 py-1.5 text-[11px] font-bold transition">프롬프트 복사</button>
          ${card.skeleton ? `<button type="button" onclick="copyFormatSkeleton('${escapeHtml(card.id)}')" class="rounded-xl border border-white/10 bg-surface-900 px-2.5 py-1.5 text-[11px] font-semibold text-slate-200 transition hover:bg-surface-800">구조만 복사</button>` : ""}
          <span class="text-[10px] text-slate-500">${(card.body.match(/\n\n/g) ?? []).length + 1}문단 · 빈 줄(\\n\\n) 규격</span>
        </div>
      </article>`;
  }).join("");
}

function copyFormatCard(id) {
  const card = formatCardById(id);
  if (!card) return;
  const text = formatCardText(card);
  copyText(text, `${card.title} 프롬프트를 복사했습니다. (${(text.match(/\n\n/g) ?? []).length + 1}문단)`);
}

function copyFormatSkeleton(id) {
  const card = formatCardById(id);
  if (!card?.skeleton) return;
  copyText(card.skeleton, `${card.title} 구조(빈칸 채우기용)를 복사했습니다.`);
}

function renderAll() {
  if (isMusePage()) {
    renderMusePage();
    return;
  }
  if (isWorkspacePage()) {
    renderWorkspacePage();
    return;
  }
  if (isFormatPage()) {
    renderFormatPage();
    return;
  }
  if (isComicPage()) {
    renderComicPage();
    return;
  }
  renderPageVisibility();
  const visibleStyles = getVisibleStyles();
  const navMap = isWallpaperPage() ? state.lastWallpaperSections : state.lastSections;
  if (!visibleStyles.includes(state.style) && !isUploadMenu()) {
    state.style = visibleStyles[0];
    state.section = navMap[state.style];
    state.filter = "all";
  }
  const { style } = state;
  const sections = getSections(style);
  const isCustomModel = !isWallpaperPage() && style === "semireal" && state.customModels.some(model => model.id === state.section);
  const isAllWorks = showsWorkBrowser() && isWorkGallerySection();
  if (!Object.hasOwn(sections, state.section) && !isCustomModel && !isAllWorks) {
    state.section = Object.keys(sections)[0];
    state.filter = "all";
  }
  navMap[style] = state.section;
  renderPageChrome();
  renderAdultToggle();
  renderNavigation(sections);
  renderHeaderAndRecipe(sections[state.section]);
  renderWorkBrowser();
  renderFilters();
  updateProgress();
  renderPrompts();
}

loadState();
renderAll();

window.addEventListener("storage", event => {
  if (event.key === STORAGE_KEYS.checked) {
    state.checked = readChecks();
    updateProgress();
    renderPrompts();
  } else if (event.key === STORAGE_KEYS.adult) {
    state.adult = readStored(STORAGE_KEYS.adult) === true;
    state.filter = "all";
    renderAll();
  } else if (event.key === STORAGE_KEYS.adultMix) {
    state.adultMix = readStored(STORAGE_KEYS.adultMix) !== false;
    state.filter = "all";
    renderAll();
  } else if (event.key === STORAGE_KEYS.prompts || event.key === STORAGE_KEYS.models) {
    state.customPrompts = readPrompts();
    state.customModels = readModels();
    renderAll();
  } else if (event.key === STORAGE_KEYS.workspace) {
    // 다른 탭에서 제작실을 고쳤을 때만 다시 그린다(화면 내용은 읽지 않고 항목만 맞춘다).
    state.workspace.items = readWorkspaceItems();
    if (isWorkspacePage()) renderWorkspace();
  } else if (event.key === STORAGE_KEYS.muse) {
    // 다른 탭에서 뮤즈 전용 공간을 고쳤을 때만 다시 그린다.
    state.muse.items = readMuseItems();
    if (isMusePage()) renderMuse();
  }
});
