// 작품 도감 — 카라 애니메 카탈로그를 작품 → 캐릭터 → 장면 태그로 탐색하는 색인 (v93, 2026-12-10).
//
// 세린 부장 지시(2026-12-10 19:30·19:31, 하리 님 전달):
//   「80명+ 캐릭터가 평면으로 나열돼 찾기 어렵다. 애니·게임 작품별로 묶고, 작품 안에서 캐릭터와
//    상황·원작·전투·성인 태그로 바로 검색·필터되게 해라. 아스나는 블루 아카이브와 SAO를 완전히 분리.」
//
// 이 파일은 카드 본문을 담지 않는다. `src/prompts*.js`의 카드에서 캐릭터를 읽어 묶는 **색인**만 둔다.
//  - 작품 31개 · 캐릭터 82명(2026-12-10 기준, v93 신작 포함 전 카탈로그)
//  - `characterKeyOfCard`는 카드 본문의 `1girl, solo, <태그>,`(v94부터 `1boy, 1girl, <태그>,`도)와
//    카테고리·첫 태그로 캐릭터를 찾는다. 카드에 `characterKey`가 적혀 있으면 그것을 먼저 믿는다.
//    같은 캐릭터가 배치마다 다른 카테고리(예: `아스마 토키`/`토키`)를 써도 한 사람으로 모은다.
//  - 아스나는 작품이 다르므로 키도 다르다: 블루 아카이브 `asuna` · SAO `asuna-sao`.
//  - 화면 상태(선택한 캐릭터·태그)는 app.js가 들고, 이 파일은 순수 함수만 둔다.
//
// 카탈로그에 캐릭터를 새로 넣으면 이 표에도 한 줄 넣는다. 표에 없으면 `기타 컷`으로 모인다.

const WORK_INDEX = [
  {
    title: "장송의 프리렌",
    type: "애니",
    characters: [
      { key: "ubel", label: "위벨", cards: 23, aliases: ["cat:위벨","cat:유혹·그라비아","tag:위벨","tag:유혹구도","tag:L5","tag:L4"] },
      { key: "frieren", label: "프리렌", cards: 20, aliases: ["cat:추억","cat:마법","cat:마법서","cat:일상","cat:겨울","cat:감성","cat:프리렌","tag:프리렌"] },
      { key: "fern", label: "페른", cards: 20, aliases: ["cat:페른","tag:페른"] }
    ]
  },
  {
    title: "체인소 맨",
    type: "애니",
    characters: [
      { key: "power", label: "파워", cards: 23, aliases: ["cat:파워","tag:파워"] },
      { key: "makima", label: "마키마", cards: 77, aliases: ["cat:마키마","tag:마키마"] },
      { key: "reze", label: "레제", cards: 67, aliases: ["cat:비","cat:카페","cat:기차역","cat:공중전화","cat:옥상","cat:수영장","cat:꽃","cat:축제","cat:레제","tag:레제"] },
      { key: "himeno", label: "히메노", cards: 24, aliases: ["cat:히메노"] }
    ]
  },
  {
    title: "젠레스 존 제로",
    type: "게임",
    characters: [
      { key: "burnice white", label: "버니스", cards: 23, aliases: ["cat:버니스","tag:버니스"] },
      { key: "ellen joe", label: "엘렌 조", cards: 20, aliases: ["cat:사복","cat:휴식","cat:전투","cat:일상","cat:메이드","cat:엘렌 조","tag:엘렌 조"] },
      { key: "jane doe", label: "제인 도", cards: 53, aliases: ["cat:제인 도","cat:일상 화보","tag:제인도","tag:제인 도"] },
      { key: "hoshimi miyabi", label: "미야비", cards: 32, aliases: ["cat:호시미 미야비","cat:미야비","tag:미야비"] },
      { key: "evelyn chevalier", label: "이블린", cards: 20, aliases: ["cat:이블린","cat:이블린 슈발리에"] },
      { key: "astra yao", label: "아스트라 야오", cards: 20, aliases: ["cat:아스트라 야오"] }
    ]
  },
  {
    title: "붕괴: 스타레일",
    type: "게임",
    characters: [
      { key: "firefly", label: "반디", cards: 21, aliases: ["cat:카페","cat:비","cat:일상","cat:우주","cat:SAM","cat:축제","cat:반딧불","cat:여행","cat:추억","tag:반디"] },
      { key: "acheron", label: "아케론", cards: 40, aliases: ["cat:아케론","tag:아케론"] },
      { key: "kafka", label: "카프카", cards: 55, aliases: ["cat:카프카","tag:카프카"] },
      { key: "robin", label: "로빈", cards: 26, aliases: ["cat:로빈","tag:로빈"] },
      { key: "sparkle", label: "스파클", cards: 25, aliases: ["cat:스파클","tag:스파클"] },
      { key: "himeko", label: "히메코", cards: 21, aliases: ["cat:히메코"] },
      { key: "black swan", label: "블랙 스완", cards: 21, aliases: ["cat:블랙 스완"] },
      { key: "jade", label: "제이드", cards: 21, aliases: ["cat:제이드"] }
    ]
  },
  {
    title: "Fate/Grand Order",
    type: "게임",
    characters: [
      { key: "ishtar", label: "이슈타르", cards: 28, aliases: ["cat:이슈타르","tag:이슈타르"] },
      { key: "artoria pendragon", label: "아르토리아", cards: 22, aliases: ["cat:세이버","cat:아르토리아","tag:FGO"] },
      { key: "jeanne d'arc", label: "잔느 얼터", cards: 28, aliases: ["cat:잔느 얼터","tag:잔느얼터","tag:잔느 얼터"] },
      { key: "scathach", label: "스카사하", cards: 22, aliases: ["cat:스카사하","cat:성인 L6","tag:L6"] }
    ]
  },
  {
    title: "신세기 에반게리온",
    type: "애니",
    characters: [
      { key: "ayanami rei", label: "레이 아야나미", cards: 20, aliases: ["cat:레이","cat:레이 아야나미","tag:레이"] },
      { key: "souryuu asuka langley", label: "아스카", cards: 20, aliases: ["cat:아스카","tag:아스카"] },
      { key: "katsuragi misato", label: "미사토", cards: 55, aliases: ["cat:미사토","cat:카츠라기 미사토","cat:유혹·그라비아","tag:미사토","tag:유혹구도","tag:성인","tag:L4","tag:L5","tag:L6"] }
    ]
  },
  {
    title: "스파이 패밀리",
    type: "애니",
    characters: [
      { key: "yor forger", label: "요르 포저", cards: 58, aliases: ["cat:요르 포저","cat:유혹·그라비아","tag:요르","tag:요르 포저","tag:일반","tag:유혹구도","tag:성인","tag:L4","tag:L5","tag:L6"] }
    ]
  },
  {
    title: "원신",
    type: "게임",
    characters: [
      { key: "ganyu", label: "감우", cards: 24, aliases: ["cat:감우","tag:감우"] },
      { key: "raiden shogun", label: "라이덴 쇼군", cards: 51, aliases: ["cat:라이덴 쇼군","tag:라이덴쇼군","tag:라이덴 쇼군"] },
      { key: "furina", label: "푸리나", cards: 23, aliases: ["cat:푸리나","tag:푸리나"] },
      { key: "hu tao", label: "호두", cards: 23, aliases: ["cat:호두","tag:호두"] },
      { key: "navia", label: "나비아", cards: 27, aliases: ["cat:나비아","tag:나비아"] },
      { key: "mualani", label: "무알라니", cards: 23, aliases: ["cat:무알라니","tag:무알라니"] },
      { key: "arlecchino", label: "아를레키노", cards: 28, aliases: ["cat:아를레키노","tag:아를레키노"] },
      { key: "yae miko", label: "야에 미코", cards: 21, aliases: ["cat:야에 미코"] },
      { key: "dehya", label: "데히야", cards: 21, aliases: ["cat:데히야"] },
      { key: "clorinde", label: "클로린드", cards: 21, aliases: ["cat:클로린드"] }
    ]
  },
  {
    title: "달링 인 더 프랑키스",
    type: "애니",
    characters: [
      { key: "zero two", label: "제로투", cards: 23, aliases: ["cat:제로투","tag:제로투","tag:일반","tag:유혹구도"] }
    ]
  },
  {
    title: "귀멸의 칼날",
    type: "애니",
    characters: [
      { key: "kanroji mitsuri", label: "미츠리", cards: 27, aliases: ["cat:칸로지 미츠리","tag:미츠리","tag:칸로지 미츠리"] },
      { key: "kochou shinobu", label: "시노부", cards: 46, aliases: ["cat:코쵸우 시노부","cat:시노부","tag:시노부"] }
    ]
  },
  {
    title: "바이올렛 에버가든",
    type: "애니",
    characters: [
      { key: "violet evergarden", label: "바이올렛", cards: 20, aliases: ["cat:바이올렛 에버가든","cat:바이올렛","tag:바이올렛","tag:일반"] }
    ]
  },
  {
    title: "최애의 아이",
    type: "애니",
    characters: [
      { key: "kurokawa akane", label: "아카네", cards: 20, aliases: ["cat:쿠로카와 아카네","tag:아카네"] },
      { key: "hoshino ai", label: "호시노 아이", cards: 20, aliases: ["cat:호시노 아이","tag:호시노 아이"] }
    ]
  },
  {
    title: "진격의 거인",
    type: "애니",
    characters: [
      { key: "mikasa ackerman", label: "미카사", cards: 20, aliases: ["cat:미카사 아커만","tag:미카사","tag:일반"] }
    ]
  },
  {
    title: "블루 아카이브",
    type: "게임",
    characters: [
      { key: "hoshino", label: "호시노", cards: 30, aliases: ["cat:호시노","tag:호시노"] },
      { key: "asuma toki", label: "토키", cards: 20, aliases: ["cat:아스마 토키","cat:토키","tag:토키"] },
      { key: "misono mika", label: "미카", cards: 26, aliases: ["cat:미소노 미카","cat:미카","tag:미카"] },
      { key: "shiroko", label: "시로코", cards: 35, aliases: ["cat:시로코","cat:일상 화보","tag:시로코"] },
      { key: "asuna", label: "아스나 (블루 아카이브)", cards: 17, aliases: ["cat:아스나 (블루 아카이브)","tag:아스나"] },
      { key: "hayase yuuka", label: "유우카", cards: 20, aliases: ["cat:하야세 유우카","cat:유우카","tag:유우카"] },
      { key: "tsukatsuki rio", label: "리오", cards: 20, aliases: ["cat:츠카츠키 리오","cat:리오","tag:리오"] },
      { key: "aris", label: "아리스", cards: 10, aliases: ["cat:아리스"] }
    ]
  },
  {
    title: "봇치 더 록!",
    type: "애니",
    characters: [
      { key: "gotoh hitori", label: "고토 히토리", cards: 20, aliases: ["cat:고토 히토리","tag:봇치","tag:일반"] }
    ]
  },
  {
    title: "그 비스크 돌은 사랑을 한다",
    type: "애니",
    characters: [
      { key: "kitagawa marin", label: "마린", cards: 20, aliases: ["cat:키타가와 마린","tag:일반","tag:마린"] }
    ]
  },
  {
    title: "리코리스 리코일",
    type: "애니",
    characters: [
      { key: "nishikigi chisato", label: "치사토", cards: 20, aliases: ["cat:니시키기 치사토","tag:치사토","tag:일반"] }
    ]
  },
  {
    title: "공각기동대",
    type: "애니",
    characters: [
      { key: "kusanagi motoko", label: "모토코", cards: 26, aliases: ["cat:쿠사나기 모토코","cat:모토코","cat:유혹·그라비아","cat:성인 L6","tag:모토코","tag:쿠사나기 모토코","tag:일반","tag:유혹구도","tag:L4","tag:L5","tag:L6"] }
    ]
  },
  {
    title: "약사의 혼잣말",
    type: "애니",
    characters: [
      { key: "maomao", label: "마오마오", cards: 20, aliases: ["cat:마오마오","tag:마오마오","tag:일반"] }
    ]
  },
  {
    title: "카우보이 비밥",
    type: "애니",
    characters: [
      { key: "faye valentine", label: "페이", cards: 27, aliases: ["cat:페이 발렌타인","cat:페이","cat:유혹·그라비아","tag:페이","tag:페이 발렌타인","tag:일반","tag:유혹구도","tag:L4","tag:L5"] }
    ]
  },
  {
    title: "주술회전",
    type: "애니",
    characters: [
      { key: "zen'in maki", label: "젠인 마키", cards: 20, aliases: ["cat:젠인 마키","tag:마키"] },
      { key: "kugisaki nobara", label: "노바라", cards: 20, aliases: ["cat:쿠기사키 노바라","tag:노바라"] }
    ]
  },
  {
    title: "명일방주",
    type: "게임",
    characters: [
      { key: "surtr", label: "수르트", cards: 22, aliases: ["cat:수르트","tag:수르트","tag:유혹구도"] },
      { key: "texas", label: "텍사스", cards: 20, aliases: ["cat:텍사스","tag:텍사스"] }
    ]
  },
  {
    title: "소드 아트 온라인",
    type: "애니",
    characters: [
      { key: "asuna-sao", label: "아스나 (SAO)", cards: 5, aliases: ["cat:아스나 (SAO)","tag:아스나"] }
    ]
  },
  {
    title: "페르소나 5",
    type: "게임",
    characters: [
      { key: "niijima makoto", label: "마코토", cards: 20, aliases: ["cat:니지마 마코토","tag:마코토","tag:일반"] }
    ]
  },
  {
    title: "파이널 판타지 VII",
    type: "게임",
    characters: [
      { key: "tifa lockhart", label: "티파", cards: 39, aliases: ["cat:티파 록하트","tag:티파","tag:티파 록하트","tag:유혹구도","tag:성인"] },
      { key: "aerith gainsborough", label: "에어리스", cards: 20, aliases: ["cat:에어리스","cat:성인 L6","tag:일반","tag:L4","tag:L6","tag:L5"] }
    ]
  },
  {
    title: "명조: 워더링 웨이브",
    type: "게임",
    characters: [
      { key: "yinlin", label: "음림", cards: 28, aliases: ["cat:음림","tag:음림"] },
      { key: "changli", label: "장리", cards: 28, aliases: ["cat:장리","tag:장리"] },
      { key: "the shorekeeper", label: "파수인", cards: 21, aliases: ["cat:파수인","tag:파수인"] },
      { key: "camellya", label: "카멜리아", cards: 25, aliases: ["cat:카멜리아","tag:카멜리아"] },
      { key: "chisha", label: "치샤", cards: 21, aliases: ["cat:치샤"] }
    ]
  },
  {
    title: "이 멋진 세계에 축복을!",
    type: "애니",
    characters: [
      { key: "aqua", label: "아쿠아", cards: 25, aliases: ["cat:아쿠아","tag:아쿠아"] },
      { key: "darkness", label: "다크니스", cards: 25, aliases: ["cat:다크니스","tag:다크니스"] },
      { key: "wiz", label: "위즈", cards: 26, aliases: ["cat:위즈","cat:유혹·그라비아","cat:성인 L6","tag:위즈","tag:L5","tag:L4","tag:L6"] },
      { key: "yunyun", label: "융융", cards: 20, aliases: ["cat:융융","tag:융융"] }
    ]
  },
  {
    title: "원펀맨",
    type: "애니",
    characters: [
      { key: "fubuki", label: "후부키", cards: 20, aliases: ["cat:후부키","tag:일반","tag:성인"] }
    ]
  },
  {
    title: "아카메가 벌한다",
    type: "애니",
    characters: [
      { key: "esdeath", label: "에스데스", cards: 20, aliases: ["cat:에스데스","cat:유혹·그라비아","cat:성인 L6","tag:일반","tag:L4","tag:L5","tag:L6"] }
    ]
  },
  {
    title: "니어 오토마타",
    type: "게임",
    characters: [
      { key: "2b", label: "2B", cards: 34, aliases: ["cat:2B","cat:유혹·그라비아","tag:일반","tag:성인","tag:L4","tag:L5","tag:L6"] }
    ]
  },
  {
    title: "니케",
    type: "게임",
    characters: [
      { key: "rapi", label: "라피", cards: 23, aliases: ["cat:라피"] },
      { key: "modernia", label: "모더니아", cards: 23, aliases: ["cat:모더니아"] }
    ]
  }
];


// 작품 안에서 장면 종류를 가르는 태그. 카드 태그는 배치마다 달라서, 여러 표기를 한 묶음으로 본다.
const WORK_SCENE_KINDS = [
  { id: 'all', label: '전체', tags: [] },
  { id: 'original', label: '원작 재현', tags: ['원작 재현', '원작 의상', '원작 배경'] },
  { id: 'battle', label: '전투', tags: ['전투', '액션'] },
  { id: 'story', label: '애니 상황', tags: ['애니 상황', '애니이식'] },
  { id: 'daily', label: '일상', tags: ['일상', '일상 화보'] },
  { id: 'romance', label: '로맨스·밀착', tags: ['로맨스', '밀착'] }
];

// v94(2026-12-10): 실제 2인 카드(`1boy, 1girl, <태그>,`)도 같은 캐릭터로 센다. 솔로 카드만
// 보던 예전 식은 2인 카드를 모두 `기타 컷`으로 밀어냈다.
const WORK_INDEX_BY_TITLE = new Map(WORK_INDEX.map(work => [work.title, work]));
const WORK_INDEX_TOTAL = WORK_INDEX.reduce((sum, work) => sum + work.characters.length, 0);

function workIndexEntry(title) {
  return WORK_INDEX_BY_TITLE.get(title) ?? null;
}

// 카드 본문의 캐릭터 태그(`1girl, solo, <tag>,`)를 정규화한다.
// 괄호 작품 표기(`asuna \\(sao\\)`)와 남은 괄호를 떼고 소문자로 만든다.
function workIndexTagKey(text) {
  return String(text)
    .replace(/\\/g, '')
    .replace(/\s*\([^)]*\)\s*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function workCharacterEntry(workTitle, key) {
  return workIndexEntry(workTitle)?.characters.find(character => character.key === key) ?? null;
}

// 카드 하나가 어느 캐릭터인지. 본문 태그 → 카테고리 별칭 → 첫 태그 별칭 순서로 찾고, 없으면 `others`.
function characterKeyOfCard(workTitle, card) {
  const entry = workIndexEntry(workTitle);
  if (!entry) return 'others';
  if (!card) return 'others';
  const known = new Set(entry.characters.map(character => character.key));
  if (card.characterKey && (known.has(card.characterKey) || card.characterKey === 'others')) return card.characterKey;
  const match = String(card.body ?? '').match(/(?:1girl, solo|1boy, 1girl), ([^,]+),/);
  const tagKey = match ? workIndexTagKey(match[1]) : '';
  let found = tagKey && known.has(tagKey) ? tagKey : null;
  if (!found && card.category) {
    const alias = 'cat:' + card.category;
    found = entry.characters.find(character => character.aliases.includes(alias))?.key ?? null;
  }
  if (!found && card.tags?.[0]) {
    const alias = 'tag:' + card.tags[0];
    found = entry.characters.find(character => character.aliases.includes(alias))?.key ?? null;
  }
  return found ?? 'others';
}

function characterLabelOf(workTitle, key) {
  if (!key || key === 'all') return '전체 캐릭터';
  if (key === 'others') return '기타 컷';
  return workCharacterEntry(workTitle, key)?.label ?? key;
}

// 카드가 속한 장면 종류(원작 재현·전투·애니 상황·일상). 여러 개일 수 있다.
function sceneKindsOfCard(card) {
  const tags = new Set(card?.tags ?? []);
  return WORK_SCENE_KINDS
    .filter(kind => kind.id !== 'all' && kind.tags.some(tag => tags.has(tag)))
    .map(kind => kind.id);
}

function workCharacterCounts(workTitle, cards) {
  const counts = new Map();
  for (const card of cards) {
    const key = characterKeyOfCard(workTitle, card);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return counts;
}

if (typeof module !== 'undefined') module.exports = {
  WORK_INDEX, WORK_SCENE_KINDS, WORK_INDEX_TOTAL, workIndexEntry, workIndexTagKey,
  characterKeyOfCard, characterLabelOf, sceneKindsOfCard, workCharacterCounts, workCharacterEntry
};
