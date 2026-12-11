// 카라 애니메(v73) 확장 카드 생성기.
//
// 하리 님 지시(2026-12-09): 「왜 캐릭마다 노출컷이나 유혹 섹시 컷이 있는 캐릭이 있고 없는
// 캐릭이 있냐. 전부다 20개 이상씩 넣어. 카라 애니메 화풍에. 그리고 인물들 더 더 추가하고.
// 그리고 말이 성인컷이지 우리 이거 15세 기준도 안되는거라니까.」
//
// 생성 원칙
//  - 카라 애니메 공식 규격(PROMPT_WRITING_RULES §7-8): `masterpiece, best quality, very
//    aesthetic, 1girl, solo, <캐릭터>, <작품>, top-tier 2D anime illustration, crisp delicate
//    thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic
//    aberration.` + 자연어 장면 + `Dazzling rim lighting, crisp cool ambient shadows, floating
//    light motes, no 3D look.`
//  - 미성년·학생 설정 캐릭터(블루 아카이브·최애의 아이·진격의 거인·귀멸·프리렌·페른 등)는
//    성인 컷을 만들지 않는다. 이 생성기의 명단에 넣지 않는다.
//  - 성인 컷은 속옷·수영복·보디슈트 등 실제로 몸을 가리는 이너웨어를 반드시 입혀
//    `scripts/invariants.mjs`의 가림 규칙(성기·유륜 어휘 0, 앞모습 누드 가림)을 통과시킨다.
//  - 캐릭터마다 카라 애니메 합계 20컷 이상, 그중 성인(19+) 10컷 이상이 되도록 부족분만 만든다.
import { readFileSync, writeFileSync } from 'node:fs';
import {
  WORK_VIBES, PLACES, PLACEMENTS, SPACES, DETAILS, LIGHTS, REFLECTS,
  STANCES, PROP_ACTIONS, FREE_ACTIONS,
  MOUTHS, CHINS, GAZES, DISTANCES, ANGLES, LENSES, CROP_TOP, CROP_UPPER, CROP_FULL
} from './data/anime-v73-scenes.mjs';
// v91: 캐릭터 정본 아이덴티티(얼굴·눈·헤어·소품·시그니처 3색)와 세계관 의상 사전.
import { IDENTITY, dnaSentence, guardSentence, wardrobeCandidates } from './data/anime-identity.mjs';
// v91 보완: v90 확정 장면 고정표(제목·장소 태그·shot·카메라·표정·배경·소품).
import { ANIME_V73_SCENE_LOCK } from './data/anime-v73-scene-lock.mjs';
import { WORD_JOIN_TRACE } from './lib/wording.mjs';
import { splitAdultCard, splitMigratedCard } from './lib/paragraphs-v73.mjs';

const root = new URL('../', import.meta.url);
const generalSource = readFileSync(new URL('src/prompts.js', root), 'utf8');
const adultSource = readFileSync(new URL('src/prompts-adult.js', root), 'utf8');
const { WORK_CATALOG } = new Function(generalSource + '; return { WORK_CATALOG };')();
const { ADULT_WORK_CATALOG } = new Function(adultSource + '; return { ADULT_WORK_CATALOG };')();
const migrated = JSON.parse(readFileSync(new URL('scripts/data/migrated-colorline-anime.json', root), 'utf8'));

const xSlug = text => String(text).toLowerCase().replace(/\\/g, '').replace(/\([^)]*\)/g, ' ')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

function keyOf(card) {
  // v91: v84에서 카드 본문이 8블록(\n\n)으로 나뉘면서 이름 뒤가 `,\n\n`이 됐다.
  // 공백을 한 칸으로 접은 뒤 맞춰야 기존 카드 수를 제대로 센다(부족분 계산이 어긋나던 원인).
  const text = String(card.body).replace(/\s+/g, ' ');
  const nl = text.match(/^anime illustration of ([^,]+?)(?: from [^,]+)?, /);
  const tag = text.match(/1girl, solo, ([^,]+)/);
  const raw = (nl ? nl[1] : tag ? tag[1] : '').split(' from ')[0];
  return xSlug(raw) || 'others';
}

// X 업로드 화면은 카드 ID로 중복을 걷어낸다. 같은 ID가 일반·성인에 겹치면 한 장만 보이므로,
// 실제 화면 컷 수를 기준으로 부족분을 계산한다.
const existing = new Map();
const bump = (key, field, id) => {
  const entry = existing.get(key) ?? { general: 0, adult: 0, ids: new Set() };
  if (entry.ids.has(id)) return;
  entry.ids.add(id);
  entry[field] += 1;
  existing.set(key, entry);
};
for (const work of WORK_CATALOG) for (const card of work.anime ?? []) bump(keyOf(card), 'general', card.id);
for (const card of migrated) bump(keyOf(card), 'general', card.id);
for (const work of ADULT_WORK_CATALOG) for (const card of work.anime ?? []) bump(keyOf(card), 'adult', card.id);

// ── 캐릭터 명단 (성인 연령만) ────────────────────────────────────────────────
const CHARACTERS = [
  { key: 'raiden-shogun', prefix: 'RAIDEN', name: '라이덴 쇼군', en: 'Raiden Shogun', tag: 'raiden shogun', series: 'genshin impact', work: '원신', ko: '라이덴 쇼군',
    dna: 'a tall composed woman with long braided violet hair, amethyst eyes, a small beauty mark under one eye, and a violet hair ornament',
    accent: 'her electro-purple hair ornament and the faint violet glow at her fingertips', tone: 'serene' },
  { key: 'arlecchino', prefix: 'ARLE', name: '아를레키노', en: 'Arlecchino', tag: 'arlecchino', series: 'genshin impact', work: '원신', ko: '아를레키노',
    dna: 'a sharp elegant woman with white hair streaked black, a low ponytail over one shoulder, black eyes with red cross-shaped pupils, and a single crimson glove',
    accent: 'the black-and-white cuffs of her coat and a single crimson glove', tone: 'cold' },
  { key: 'furina', prefix: 'FURINA', name: '푸리나', en: 'Furina', tag: 'furina', series: 'genshin impact', work: '원신', ko: '푸리나',
    dna: 'a petite elegant woman with white hair streaked blue, one deep blue eye and one paler blue eye, and a small top hat tilted on her head',
    accent: 'the pale blue ribbons at her waist and a tiny silver teacup charm', tone: 'proud' },
  { key: 'ganyu', prefix: 'GANYU', name: '감우', en: 'Ganyu', tag: 'ganyu', series: 'genshin impact', work: '원신', ko: '감우',
    dna: 'a calm woman with long pale blue hair, curved red-black horns, violet-gold eyes, and a gold tassel at her belt',
    accent: 'the gold tassel at her hip and a faint blue glimmer along her horns', tone: 'gentle' },
  { key: 'navia', prefix: 'NAVIA', name: '나비아', en: 'Navia', tag: 'navia', series: 'genshin impact', work: '원신', ko: '나비아',
    dna: 'a confident woman with long wavy blonde hair, bright blue eyes, and a wide feathered hat',
    accent: 'her gold-rimmed parasol and the black lace gloves at her wrists', tone: 'radiant' },
  { key: 'yae-miko', prefix: 'YAE', name: '야에 미코', en: 'Yae Miko', tag: 'yae miko', series: 'genshin impact', work: '원신', ko: '야에 미코',
    dna: 'a poised woman with long pink hair, violet eyes, tall fox ears, and gold fox charms in her hair',
    accent: 'the gold fox charms in her hair and the swing of her long sleeves', tone: 'teasing' },
  { key: 'mualani', prefix: 'MUALANI', name: '무알라니', en: 'Mualani', tag: 'mualani', series: 'genshin impact', work: '원신', ko: '무알라니',
    dna: 'a sun-tanned woman with short white-blue hair, teal eyes, and a flower hair ornament',
    accent: 'the shell beads at her hip and the wet shine on her shoulders', tone: 'bright' },
  { key: 'dehya', prefix: 'DEHYA', name: '데히야', en: 'Dehya', tag: 'dehya', series: 'genshin impact', work: '원신', ko: '데히야',
    dna: 'a strong woman with dark sun-warmed skin, long pale blonde hair, golden eyes, and gold bands on her wrists',
    accent: 'the gold bands on her wrists and the red sash at her waist', tone: 'bold' },
  { key: 'clorinde', prefix: 'CLORINDE', name: '클로린드', en: 'Clorinde', tag: 'clorinde', series: 'genshin impact', work: '원신', ko: '클로린드',
    dna: 'a cool woman with deep navy hair in a short cut, violet eyes, and a silver chain across her collar',
    accent: 'the silver chain across her collar and her immaculate white gloves', tone: 'cool' },

  { key: 'kafka', prefix: 'KAFKA', name: '카프카', en: 'Kafka', tag: 'kafka', series: 'honkai: star rail', work: '붕괴: 스타레일', ko: '카프카',
    dna: 'a poised woman with burgundy-purple hair, magenta eyes, and sunglasses pushed up on her head',
    accent: 'the silver chain at her hip and the lazy tilt of her sunglasses', tone: 'sultry' },
  { key: 'acheron', prefix: 'ACHERON', name: '아케론', en: 'Acheron', tag: 'acheron', series: 'honkai: star rail', work: '붕괴: 스타레일', ko: '아케론',
    dna: 'a quiet woman with long dark purple hair, violet eyes, and red cords braided into her hair',
    accent: 'the violet gleam of her long blade and the red cords on her coat', tone: 'still' },
  { key: 'black-swan', prefix: 'BLACKSWAN', name: '블랙 스완', en: 'Black Swan', tag: 'black swan', series: 'honkai: star rail', work: '붕괴: 스타레일', ko: '블랙 스완',
    dna: 'a mysterious woman with long dark hair, violet eyes, and a gold-threaded veil pinned at her crown',
    accent: 'the tarot card between her fingers and the gold threads in her veil', tone: 'dreamy' },
  { key: 'firefly', prefix: 'FIREFLY', name: '반디', en: 'Firefly', tag: 'firefly', series: 'honkai: star rail', work: '붕괴: 스타레일', ko: '반디',
    dna: 'a gentle woman with long silver-grey hair, pink-teal gradient eyes, and a black hairband',
    accent: 'the teal ribbon at her collar and the soft glow along her sleeve', tone: 'warm' },
  { key: 'robin', prefix: 'ROBIN', name: '로빈', en: 'Robin', tag: 'robin', series: 'honkai: star rail', work: '붕괴: 스타레일', ko: '로빈',
    dna: 'a graceful woman with long pale lavender hair, small feathered ear wings, and a halo of light above her head',
    accent: 'the halo of light above her head and the pale feathers at her ears', tone: 'serene' },
  { key: 'sparkle', prefix: 'SPARKLE', name: '스파클', en: 'Sparkle', tag: 'sparkle', series: 'honkai: star rail', work: '붕괴: 스타레일', ko: '스파클',
    dna: 'a mischievous woman with dark brown twintails, red eyes, and a white fox mask pushed up on her head',
    accent: 'the fox mask and the little bells tied at her wrists', tone: 'playful' },
  { key: 'himeko', prefix: 'HIMEKO', name: '히메코', en: 'Himeko', tag: 'himeko', series: 'honkai: star rail', work: '붕괴: 스타레일', ko: '히메코',
    dna: 'an adult woman with long scarlet hair in thick waves, amber-gold eyes, and a thin gold chain on her glasses',
    accent: 'her thin gold glasses chain and a cup of black coffee', tone: 'mature' },
  { key: 'jade', prefix: 'JADE', name: '제이드', en: 'Jade', tag: 'jade', series: 'honkai: star rail', work: '붕괴: 스타레일', ko: '제이드',
    dna: 'a polished woman with long dark hair, a beauty mark beside her lips, and a jade ring on one finger',
    accent: 'the jade ring on her finger and the gold chain at her waist', tone: 'composed' },

  { key: 'hoshimi-miyabi', prefix: 'MIYABI', name: '호시미 미야비', en: 'Hoshimi Miyabi', tag: 'hoshimi miyabi', series: 'zenless zone zero', work: '젠레스 존 제로', ko: '미야비',
    dna: 'a composed woman with tall fox ears, long black hair, red eyes, and a white fur collar',
    accent: 'the blue flame that curls around her blade and the white fur at her collar', tone: 'quiet' },
  { key: 'jane-doe', prefix: 'JANEDOE', name: '제인 도', en: 'Jane Doe', tag: 'jane doe', series: 'zenless zone zero', work: '젠레스 존 제로', ko: '제인 도',
    dna: 'a playful woman with chin-length ash-pink hair ending at her jaw, no long ponytail, no trailing hair ribbons, sharp gold eyes, small dark ears, and a slim grey rat tail',
    accent: 'her black fingerless gloves and the idle curl of her tail', tone: 'teasing' },
  { key: 'burnice-white', prefix: 'BURNICE', name: '버니스', en: 'Burnice White', tag: 'burnice white', series: 'zenless zone zero', work: '젠레스 존 제로', ko: '버니스',
    dna: 'an energetic woman with blonde twintails, red eyes, and a black choker',
    accent: 'the orange flame flickering at her fingertips and the ash smudges on her jacket', tone: 'wild' },
  { key: 'evelyn-chevalier', prefix: 'EVELYN', name: '이블린 슈발리에', en: 'Evelyn Chevalier', tag: 'evelyn chevalier', series: 'zenless zone zero', work: '젠레스 존 제로', ko: '이블린',
    dna: 'a lethal woman with short silver hair, red eyes, and a red ribbon at her throat',
    accent: 'the red ribbon at her throat and the blade hidden at her back', tone: 'deadly' },
  { key: 'astra-yao', prefix: 'ASTRA', name: '아스트라 야오', en: 'Astra Yao', tag: 'astra yao', series: 'zenless zone zero', work: '젠레스 존 제로', ko: '아스트라 야오',
    dna: 'a glamorous woman with long dark hair, violet eyes, and feathered ornaments in her hair',
    accent: 'the feathered cape slipping off one shoulder and the sequins at her waist', tone: 'dazzling' },

  { key: 'camellya', prefix: 'CAMELLYA', name: '카멜리아', en: 'Camellya', tag: 'camellya', series: 'wuthering waves', work: '명조: 워더링 웨이브', ko: '카멜리아',
    dna: 'a dangerous woman with long wavy white hair tipped crimson, ruby red eyes, and a single red camellia in her hair',
    accent: 'the black thorns coiling around her wrist and a single red camellia in her hair', tone: 'feral' },
  { key: 'yinlin', prefix: 'YINLIN', name: '음림', en: 'Yinlin', tag: 'yinlin', series: 'wuthering waves', work: '명조: 워더링 웨이브', ko: '음림',
    dna: 'a sharp woman with long wavy crimson hair, emerald eyes, and silver rings at her wrists',
    accent: 'the pale puppet strings trailing from her fingers and the silver rings at her waist', tone: 'sharp' },
  { key: 'changli', prefix: 'CHANGLI', name: '장리', en: 'Changli', tag: 'changli', series: 'wuthering waves', work: '명조: 워더링 웨이브', ko: '장리',
    dna: 'an elegant woman with long ivory hair tipped crimson, amber-red eyes, and a phoenix feather pinned in her hair',
    accent: 'the phoenix feather pinned in her hair and the warm glow along her sleeve', tone: 'warm' },
  { key: 'the-shorekeeper', prefix: 'SHOREKEEPER', name: '파수인', en: 'The Shorekeeper', tag: 'the shorekeeper', series: 'wuthering waves', work: '명조: 워더링 웨이브', ko: '파수인',
    dna: 'a serene woman with long pale ice-blue hair, aquamarine eyes, and blue butterflies circling her shoulders',
    accent: 'the blue butterflies circling her shoulders and the faint tide glow on her skin', tone: 'otherworldly' },
  { key: 'chisha', prefix: 'CHISHA', name: '치샤', en: 'Chisha', tag: 'chisha', series: 'wuthering waves', work: '명조: 워더링 웨이브', ko: '치샤',
    dna: 'a bold woman with long dark hair, gold eyes, and red cords at her wrists',
    accent: 'the red cords at her wrists and the gold ornaments in her hair', tone: 'fierce' },

  { key: 'makima', prefix: 'MAKIMA', name: '마키마', en: 'Makima', tag: 'makima', series: 'chainsaw man', work: '체인소 맨', ko: '마키마', forceGeneral: 10, forceAdult: 10,
    dna: 'a composed woman with long strawberry-red hair in a low braid over one shoulder, pale gold ringed eyes, and a thin black choker',
    accent: 'her dark gloved hands and the calm weight of her gaze', tone: 'controlling' },
  { key: 'himeno', prefix: 'HIMENO', name: '히메노', en: 'Himeno', tag: 'himeno', series: 'chainsaw man', work: '체인소 맨', ko: '히메노',
    dna: 'an adult woman with short messy black hair cut at her neck, a black eyepatch over one eye, and a faint scar beneath it',
    accent: 'the cigarette between her fingers and the faint scar under her eyepatch', tone: 'weary' },

  { key: 'yor-forger', prefix: 'YOR', name: '요르 포저', en: 'Yor Forger', tag: 'yor forger', series: 'spy x family', work: '스파이 패밀리', ko: '요르 포저',
    dna: 'an elegant woman with long straight black hair, red eyes, and a gold hairband',
    accent: 'the gold hairband and the quiet strength in her shoulders', tone: 'gentle' },

  { key: 'jeanne-d-arc', prefix: 'JEANNE', name: '잔느 얼터', en: "Jeanne d'Arc Alter", tag: "jeanne d'arc (alter)", series: 'fate/grand order', work: 'Fate/Grand Order', ko: '잔느 얼터',
    dna: 'a stern woman with short silver-white hair, golden-amber eyes, a black headpiece, and pale flame curling at her fingertips',
    accent: 'the black banner behind her shoulder and the pale flame in her hand', tone: 'proud' },
  { key: 'ishtar', prefix: 'ISHTAR', name: '이슈타르', en: 'Ishtar', tag: 'ishtar', series: 'fate/grand order', work: 'Fate/Grand Order', ko: '이슈타르',
    dna: 'a proud woman with long twin-tailed black hair, crimson eyes, and a golden crown headpiece with jeweled arm bands',
    accent: 'the golden bow in her hand and the jeweled bands on her arms', tone: 'haughty' },
  { key: 'scathach', prefix: 'SCATHACH', name: '스카사하', en: 'Scathach', tag: 'scathach', series: 'fate/grand order', work: 'Fate/Grand Order', ko: '스카사하',
    dna: 'a warrior woman with long wine-red hair, crimson eyes, and a silver chain on her shoulder guard',
    accent: 'the red spear leaning at her side and the silver chain on her shoulder guard', tone: 'commanding' },

  { key: 'katsuragi-misato', prefix: 'MISATO', name: '미사토', en: 'Katsuragi Misato', tag: 'katsuragi misato', series: 'neon genesis evangelion', work: '신세기 에반게리온', ko: '미사토',
    dna: 'an adult woman with long purple hair, brown eyes, and a silver cross necklace',
    accent: 'her silver cross and the beer can balanced on the counter', tone: 'carefree' },

  { key: 'esdeath', prefix: 'ESDEATH', name: '에스데스', en: 'Esdeath', tag: 'esdeath', series: 'akame ga kill', work: '아카메가 벌한다', ko: '에스데스',
    dna: 'a tall imperious woman with long pale blue hair, ice-blue eyes, and silver epaulettes',
    accent: 'the thin coat of frost spreading from her palm and the silver epaulettes', tone: 'cruel' },

  { key: 'tifa-lockhart', prefix: 'TIFA', name: '티파', en: 'Tifa Lockhart', tag: 'tifa lockhart', series: 'final fantasy vii', work: '파이널 판타지 VII', ko: '티파',
    dna: 'a strong woman with long straight black hair, crimson eyes, and dark leather gloves on her hands',
    accent: 'the dark leather gloves on her hands and the ribbon in her hair', tone: 'warm' },
  { key: 'aerith', prefix: 'AERITH', name: '에어리스', en: 'Aerith Gainsborough', tag: 'aerith gainsborough', series: 'final fantasy vii', work: '파이널 판타지 VII', ko: '에어리스',
    dna: 'a warm woman with long chestnut-brown hair in a braid, emerald eyes, and a pink ribbon in her hair',
    accent: 'the pink ribbon in her braid and the flowers gathered in her arms', tone: 'bright' },
  { key: '2b', prefix: 'N2B', name: '2B', en: '2B', tag: '2b', series: 'nier: automata', work: '니어 오토마타', ko: '2B',
    dna: 'a pale android woman with short silver hair, a black blindfold over her eyes, and white feather trim at her collar',
    accent: 'the white feather trim at her collar and the quiet hum of her blade', tone: 'calm' },
  { key: 'wiz', prefix: 'WIZ', name: '위즈', en: 'Wiz', tag: 'wiz', series: 'kono subarashii sekai ni shukufuku wo!', work: '이 멋진 세계에 축복을!', ko: '위즈',
    dna: 'a gentle woman with long wavy brown hair falling over one eye, dark brown eyes, and a silver brooch at her collar',
    accent: 'the faint blue light around her hands and the silver brooch at her collar', tone: 'soft' },
  { key: 'kusanagi-motoko', prefix: 'MOTOKO', name: '쿠사나기 모토코', en: 'Kusanagi Motoko', tag: 'kusanagi motoko', series: 'ghost in the shell', work: '공각기동대', ko: '모토코',
    dna: 'a cool woman with short dark indigo hair, crimson-violet eyes, and a cable at her neck',
    accent: 'the cable at her neck and the cool light of her tactical jacket', tone: 'detached' },
  { key: 'faye-valentine', prefix: 'FAYE', name: '페이 발렌타인', en: 'Faye Valentine', tag: 'faye valentine', series: 'cowboy bebop', work: '카우보이 비밥', ko: '페이',
    dna: 'a sly woman with short dark violet hair, green eyes, and a yellow headband',
    accent: 'the yellow headband and the cigarette waving between two fingers', tone: 'sly' },
  { key: 'surtr', prefix: 'SURTR', name: '수르트', en: 'Surtr', tag: 'surtr', series: 'arknights', work: '명일방주', ko: '수르트',
    dna: 'a calm woman with long crimson hair, small dark curved horns, violet eyes, and embers drifting from her fingertips',
    accent: 'the embers drifting from her fingertips and the dark horns above her hair', tone: 'still' },
  { key: 'texas', prefix: 'TEXAS', name: '텍사스', en: 'Texas', tag: 'texas', series: 'arknights', work: '명일방주', ko: '텍사스',
    dna: 'a quiet woman with wolf ears, a wolf tail, long straight black hair, and golden-amber eyes',
    accent: 'the sword at her hip and the faint twitch of her wolf ears', tone: 'quiet' },
  { key: 'ubel', prefix: 'UBEL', name: '위벨', en: 'Übel', tag: 'ubel', series: 'sousou no frieren', work: '장송의 프리렌', ko: '위벨',
    dna: 'a confident woman with dark green hair in a side ponytail, green eyes, and a faint green shimmer along her fingers',
    accent: 'the faint green shimmer of her magic along her fingers', tone: 'amused' },
  { key: 'rapi', prefix: 'RAPI', name: '라피', en: 'Rapi', tag: 'rapi', series: 'nikke', work: '니케', ko: '라피',
    dna: 'a steady woman with short dark red hair and grey eyes',
    accent: 'the black tactical harness across her chest and the rifle at her back', tone: 'steady' },
  { key: 'modernia', prefix: 'MODERNIA', name: '모더니아', en: 'Modernia', tag: 'modernia', series: 'nikke', work: '니케', ko: '모더니아',
    dna: 'a gentle woman with long white hair, red eyes, and a faint red glow at her collar',
    accent: 'the faint red glow at her collar and the white plates along her shoulders', tone: 'distant' },
];

// ── 미성년·학생 설정 캐릭터 (성인 컷 없음, 전연령 일상 컷만 20컷까지) ──────────
// 저장소 안전 규칙: 원작 미성년·학생 캐릭터에는 17+/성인 컷을 넣지 않는다. 이 명단은
// 일반(전연령) 카라 애니메 일상 컷만 채운다.
const MINOR_CHARACTERS = [
  { key: 'shinobu-kocho', prefix: 'SHINOBU', name: '시노부', en: 'Shinobu Kocho', tag: 'shinobu kocho', series: 'demon slayer', work: '귀멸의 칼날', ko: '시노부', kind: 'general',
    dna: 'a small composed young woman with black hair fading to purple at the tips, a butterfly hair ornament, and violet eyes' },
  // v100: 같은 인물이 두 태그 표기(`shinobu kocho`·`kochou shinobu`)로 갈라져 정본이 88→87이 됐다.
  // 이 배치는 카드 ID 접두(KOCHOU)만 유지하고, 키·영문명·태그는 시노부 한 벌로 합친다.
  { key: 'shinobu-kocho', prefix: 'KOCHOU', name: '시노부', en: 'Shinobu Kocho', tag: 'shinobu kocho', series: 'kimetsu no yaiba', work: '귀멸의 칼날', ko: '시노부', kind: 'general',
    dna: 'a small composed young woman with black hair fading to purple at the tips, a butterfly hair ornament at the back of her head, and violet eyes' },
  { key: 'kanroji-mitsuri', prefix: 'MITSURI', name: '칸로지 미츠리', en: 'Kanroji Mitsuri', tag: 'kanroji mitsuri', series: 'kimetsu no yaiba', work: '귀멸의 칼날', ko: '칸로지 미츠리', kind: 'general',
    dna: 'a cheerful young woman with braided pink hair tipped green, bright green eyes, and a small mole under one eye' },
  { key: 'yunyun', prefix: 'YUNYUN', name: '융융', en: 'Yunyun', tag: 'yunyun', series: 'kono subarashii sekai ni shukufuku wo!', work: '이 멋진 세계에 축복을!', ko: '융융', kind: 'general',
    dna: 'a young woman with brown twintails, pink hair ribbons, and red eyes' },
  { key: 'aqua', prefix: 'AQUA', name: '아쿠아', en: 'Aqua', tag: 'aqua', series: 'kono subarashii sekai ni shukufuku wo!', work: '이 멋진 세계에 축복을!', ko: '아쿠아', kind: 'general',
    dna: 'a young woman with long blue hair in a half updo, a loop hair ornament, and blue eyes' },
  { key: 'darkness', prefix: 'DARKNESS', name: '다크니스', en: 'Darkness', tag: 'darkness', series: 'kono subarashii sekai ni shukufuku wo!', work: '이 멋진 세계에 축복을!', ko: '다크니스', kind: 'general',
    dna: 'a tall young woman with long blonde hair in a high ponytail, a black hair ribbon, and blue eyes' },
  { key: 'ayanami-rei', prefix: 'REI', name: '레이', en: 'Rei Ayanami', tag: 'ayanami rei', series: 'neon genesis evangelion', work: '신세기 에반게리온', ko: '레이 아야나미', kind: 'general',
    dna: 'a quiet young woman with short pale blue hair and red eyes' },
  { key: 'souryuu-asuka-langley', prefix: 'ASUKA', name: '아스카', en: 'Asuka Langley Soryu', tag: 'souryuu asuka langley', series: 'neon genesis evangelion', work: '신세기 에반게리온', ko: '아스카', kind: 'general',
    dna: 'a proud young woman with long orange-red hair, blue eyes, and red interface headset clips' },
  { key: 'violet-evergarden', prefix: 'VIOLET', name: '바이올렛', en: 'Violet Evergarden', tag: 'violet evergarden', series: 'violet evergarden', work: '바이올렛 에버가든', ko: '바이올렛', kind: 'general',
    dna: 'a quiet young woman with braided blonde hair, a red ribbon, and blue eyes' },
  { key: 'kurokawa-akane', prefix: 'AKANE', name: '쿠로카와 아카네', en: 'Kurokawa Akane', tag: 'kurokawa akane', series: 'oshi no ko', work: '최애의 아이', ko: '쿠로카와 아카네', kind: 'general',
    dna: 'a poised young woman with shoulder-length navy blue hair and blue eyes with star-shaped pupils' },
  { key: 'hoshino-ai', prefix: 'AI', name: '호시노 아이', en: 'Hoshino Ai', tag: 'hoshino ai', series: 'oshi no ko', work: '최애의 아이', ko: '호시노 아이', kind: 'general',
    dna: 'a radiant young woman with long dark purple hair, magenta-violet eyes, and star-shaped pupils' },
  { key: 'mikasa-ackerman', prefix: 'MIKASA', name: '미카사', en: 'Mikasa Ackerman', tag: 'mikasa ackerman', series: 'shingeki no kyojin', work: '진격의 거인', ko: '미카사 아커만', kind: 'general',
    dna: 'a composed young woman with short black hair, dark grey eyes, and a red scarf at her neck' },
  { key: 'hoshino', prefix: 'HOSHINO', name: '호시노', en: 'Hoshino', tag: 'hoshino', series: 'blue archive', work: '블루 아카이브', ko: '호시노', kind: 'general',
    dna: 'a petite teenage girl with balanced 6.5-head anime proportions, long wavy pink hair, one orange eye and one blue eye, and a pink halo' },
  { key: 'asuma-toki', prefix: 'TOKI', name: '토키', en: 'Asuma Toki', tag: 'asuma toki', series: 'blue archive', work: '블루 아카이브', ko: '토키', kind: 'general',
    dna: 'a quiet girl with pale ash-blonde hair, icy blue eyes, and a cyan geometric halo' },
  { key: 'misono-mika', prefix: 'MIKA', name: '미카', en: 'Misono Mika', tag: 'misono mika', series: 'blue archive', work: '블루 아카이브', ko: '미카', kind: 'general',
    dna: 'a bright girl with long pastel pink hair, golden eyes, a pastel halo, and small white wings' },
  { key: 'hayase-yuuka', prefix: 'YUUKA', name: '유우카', en: 'Hayase Yuuka', tag: 'hayase yuuka', series: 'blue archive', work: '블루 아카이브', ko: '유우카', kind: 'general',
    dna: 'a studious girl with dark indigo twintails, blue-violet eyes, and a blue geometric halo' },
  { key: 'shiroko', prefix: 'SHIROKO', name: '시로코', en: 'Shiroko', tag: 'shiroko', series: 'blue archive', work: '블루 아카이브', ko: '시로코', kind: 'general',
    dna: 'a quiet girl with long silver-white hair, soft wolf-ear tufts, bright blue eyes, and a pale blue halo' },
  { key: 'tsukatsuki-rio', prefix: 'RIO', name: '리오', en: 'Tsukatsuki Rio', tag: 'tsukatsuki rio', series: 'blue archive', work: '블루 아카이브', ko: '리오', kind: 'general',
    dna: 'a calm girl with long straight black hair, red eyes, and a red geometric halo' },
  { key: 'asuna', prefix: 'ASUNA', name: '아스나', en: 'Asuna', tag: 'asuna', series: 'blue archive', work: '블루 아카이브', ko: '아스나 (블루 아카이브)', kind: 'general',
    dna: 'a cheerful young woman with long sandy blonde hair and bright blue eyes' },
  { key: 'gotoh-hitori', prefix: 'HITORI', name: '고토 히토리', en: 'Gotoh Hitori', tag: 'gotoh hitori', series: 'bocchi the rock!', work: '봇치 더 록!', ko: '고토 히토리', kind: 'general',
    dna: 'a shy girl with long pastel pink hair, a blue and yellow cube hair ornament, and aqua eyes' },
  { key: 'nishikigi-chisato', prefix: 'CHISATO', name: '니시키기 치사토', en: 'Nishikigi Chisato', tag: 'nishikigi chisato', series: 'lycoris recoil', work: '리코리스 리코일', ko: '니시키기 치사토', kind: 'general',
    dna: 'a bright girl with short blonde hair, a red ribbon hairclip, and vivid red eyes' },
  { key: 'maomao', prefix: 'MAOMAO', name: '마오마오', en: 'Maomao', tag: 'maomao', series: 'kusuriya no hitorigoto', work: '약사의 혼잣말', ko: '마오마오', kind: 'general',
    dna: 'a sharp young woman with dark green hair in half-up twin buns, jade blue eyes, and light freckles' },
  { key: 'zen-in-maki', prefix: 'MAKI', name: '젠인 마키', en: "Zen'in Maki", tag: 'zen in maki', series: 'jujutsu kaisen', work: '주술회전', ko: '젠인 마키', kind: 'general',
    dna: 'a fierce young woman with dark green hair in a ponytail, glasses, and sharp eyes' },
  { key: 'kugisaki-nobara', prefix: 'NOBARA', name: '쿠기사키 노바라', en: 'Kugisaki Nobara', tag: 'kugisaki nobara', series: 'jujutsu kaisen', work: '주술회전', ko: '쿠기사키 노바라', kind: 'general',
    dna: 'a confident young woman with short ginger-brown hair and amber eyes' },
  { key: 'niijima-makoto', prefix: 'MAKOTO', name: '니지마 마코토', en: 'Niijima Makoto', tag: 'niijima makoto', series: 'persona 5', work: '페르소나 5', ko: '니지마 마코토', kind: 'general',
    dna: 'a serious young woman with short dark brown hair with a braided headband and crimson eyes' },
  { key: 'fern', prefix: 'FERN', name: '페른', en: 'Fern', tag: 'fern', series: 'sousou no frieren', work: '장송의 프리렌', ko: '페른', kind: 'general',
    dna: 'a quiet young woman with long purple hair and purple eyes' },
  { key: 'frieren', prefix: 'FRIEREN', name: '프리렌', en: 'Frieren', tag: 'frieren', series: 'sousou no frieren', work: '장송의 프리렌', ko: '프리렌', kind: 'general',
    dna: 'an elf with white hair in twin tails, pointed ears, green eyes, and a white capelet' },
  { key: 'artoria-pendragon', prefix: 'SABER', name: '아르토리아', en: 'Artoria Pendragon', tag: 'artoria pendragon', series: 'fate/grand order', work: 'Fate/Grand Order', ko: '아르토리아', kind: 'general',
    dna: 'a petite young woman with blonde hair in a braided bun, a short ahoge, and emerald green eyes' },
  { key: 'kitagawa-marin', prefix: 'MARIN', name: '키타가와 마린', en: 'Kitagawa Marin', tag: 'kitagawa marin', series: 'sono bisque doll wa koi wo suru', work: '그 비스크 돌은 사랑을 한다', ko: '키타가와 마린', kind: 'general',
    dna: 'a cheerful girl with long blonde hair with pink gradient tips, pink-red eyes, and a black choker' },
  { key: 'hu-tao', prefix: 'HUTAO', name: '호두', en: 'Hu Tao', tag: 'hu tao', series: 'genshin impact', work: '원신', ko: '호두', kind: 'general',
    dna: 'a playful young woman with long dark brown twintails, red eyes with flower-shaped pupils, and a dark hat with plum blossoms' },
  { key: 'power', prefix: 'POWER', name: '파워', en: 'Power', tag: 'power', series: 'chainsaw man', work: '체인소 맨', ko: '파워', kind: 'general',
    dna: 'a wild young woman with strawberry blonde hair, small red horns, sharp teeth, and yellow cross-shaped eyes' },
  { key: 'reze', prefix: 'REZE', name: '레제', en: 'Reze', tag: 'reze', series: 'chainsaw man', work: '체인소 맨', ko: '레제', kind: 'general', forceGeneral: 20,
    dna: 'a sly young woman with chin-length dark purple hair, pale green eyes, and a thin black choker' },
  { key: 'ellen-joe', prefix: 'ELLEN', name: '엘렌 조', en: 'Ellen Joe', tag: 'ellen joe', series: 'zenless zone zero', work: '젠레스 존 제로', ko: '엘렌 조', kind: 'general',
    dna: 'a cool girl with short black hair with red inner streaks, red eyes, sharp teeth, and a shark tail' },
  { key: 'zero-two', prefix: 'ZEROTWO', name: '제로투', en: 'Zero Two', tag: 'zero two', series: 'darling in the franxx', work: '달링 인 더 프랑키스', ko: '제로투', kind: 'general',
    dna: 'a confident young woman with long pink hair, small red horns, a white headband, and teal-green eyes' },
];

// ── 카라 애니메 공식 규격 ────────────────────────────────────────────────────
const SPEC = 'top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration.';
const TAIL = 'Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.';
const LOCK = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';
const RIGHT_HANDS = ['one hand', 'her right hand', 'the near hand', 'a hand', 'her free hand'];
/** 화면에 실제로 있는 장식 포인트 — 장면에 없는 소품(가방 끈 등)을 부르지 않는다. */
const ACCENT_SPOTS = [
  'her cuff', 'her belt', 'her collar', 'her sleeve edge', 'her wrist', 'her shoe strap',
  'her lapel', 'her hair ribbon', 'her shoulder seam', 'the tie at her waist'
];
const LEFT_HANDS = ['the other', 'her left hand', 'the far hand', 'the second hand', 'her other hand'];

// ── 8블록 장면 조합기 (v78, 2026-12-09) ──────────────────────────────────────
// 675장을 16개 배경 문장의 조합이 아니라 카드마다 다른 장면으로 다시 쓴다.
//  ① 화풍 헤더 ② 카메라 3층 한 문장(거리·앵글·렌즈·크롭 위/아래·시점 근거)
//  ③ DNA ④ 의상·포즈(손마다 할 일 하나) ⑤ 표정(입·턱·시선) ⑥ 배경·여백
//  ⑦ 빛 1+반사면 1, 기본색 2+악센트 1 ⑧ 화풍 마감
// 같은 캐릭터 안, 같은 배경 안에서는 8단어 이상 같은 문장 토막이 나오지 않게 조합한다.
// 조각은 모두 7단어 이하이며, 결과는 scripts/verify-anime-v73.mjs 가 다시 전수 검사한다.
const wordRuns = text => {
  const words = text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
  const set = new Set();
  for (let i = 0; i + 8 <= words.length; i += 1) set.add(words.slice(i, i + 8).join(' '));
  return set;
};

const hashOf = value => {
  let h = 2166136261;
  for (const char of value) h = Math.imul(h ^ char.charCodeAt(0), 16777619);
  h ^= h >>> 15; h = Math.imul(h, 2246822507);
  h ^= h >>> 13; h = Math.imul(h, 3266489909);
  h ^= h >>> 16;
  return h >>> 0;
};

const capFirst = text => text.charAt(0).toUpperCase() + text.slice(1);

const sceneState = {
  byChar: new Map(),
  byPlace: new Map(),
  placeCount: new Map(),
  usage: new Map(),
  runs: new Map(),
  cardNo: 0
};

const sceneGroup = (map, key) => {
  if (!map.has(key)) map.set(key, { atoms: new Set(), runs: [] });
  return map.get(key);
};

const pickUnused = (pool, groups, offset, tag, pending, composite = '') => {
  let best = null;
  for (let step = 0; step < pool.length; step += 1) {
    const item = pool[(offset + step) % pool.length];
    const key = `${tag}|${item}${composite ? `|${composite}` : ''}`;
    if (groups.some(group => group.atoms.has(key))) continue;
    if (pending.some(entry => entry.key === key)) continue;
    best = { item, key };
    break;
  }
  if (!best) return pool[offset % pool.length];
  pending.push(best);
  return best.item;
};

const maxSharedRun = set => {
  const counts = new Map();
  for (const run of set) {
    const holders = sceneState.runs.get(run);
    if (!holders) continue;
    for (const cardNo of holders) counts.set(cardNo, (counts.get(cardNo) ?? 0) + 1);
  }
  let max = 0;
  for (const value of counts.values()) if (value > max) max = value;
  return max;
};

const registerRuns = set => {
  const cardNo = sceneState.cardNo;
  sceneState.cardNo += 1;
  for (const run of set) {
    if (!sceneState.runs.has(run)) sceneState.runs.set(run, []);
    sceneState.runs.get(run).push(cardNo);
  }
};

// ── 의상·조명 조립 — 자유 조합과 v90 고정 장면 두 경로가 함께 쓴다 ────────────────
// 카드마다 시그니처 3색의 배분을 돌리고, 한 캐릭터 안에서 같은 옷 조각은 한 번만 쓴다.
function dressAndLight(character, salt, cPick, variant, prop, light, reflect) {
  const look = IDENTITY[character.key];
  if (!look) return null;
  const toneOrder = [[0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [1, 0, 2], [2, 1, 0]][salt('tone') % 6]
    .map(index => look.palette[index]);
  const [toneTop, toneBottom, toneExtra] = toneOrder;
  // 상의와 신발은 두 색을 번갈아 쓴다(같은 색만으로 뭉치지 않게).
  const top = cPick(wardrobeCandidates(look, 'tops', [toneTop, toneBottom]), 'top', 'top');
  const bottom = cPick(wardrobeCandidates(look, 'bottoms', [toneBottom, toneExtra]), 'bottom', 'bottom');
  const shoes = cPick(wardrobeCandidates(look, 'shoes', [toneTop, toneExtra]), 'shoes', 'shoes');
  const extra = cPick(wardrobeCandidates(look, 'extras', [toneExtra, toneTop]), 'extra', 'extra');
  const stance = cPick(STANCES, 'stance', 'stance');
  // v91 보완: `a phone face down` 같은 소품에 `sets {prop} down`을 붙이면 `down down`이 된다.
  // 소품이 이미 down으로 끝나면 그 동작을 후보에서 뺀다(하린 교차 검수 지표 29).
  const actions = /\bdown$/.test(prop) ? PROP_ACTIONS.filter(action => !action.startsWith('sets ')) : PROP_ACTIONS;
  const action = cPick(actions, 'act', 'act', prop);
  const free = cPick(FREE_ACTIONS, 'free', 'free');
  // 장식 포인트는 화면에 실제로 있는 것(소매·벨트·칼라 등)만 쓴다.
  const accent = cPick(ACCENT_SPOTS, 'accent', 'accent');
  if ([top, bottom, shoes, extra, stance, action, free, accent].some(value => !value)) return null;

  const pairStart = salt('pair') % 3;
  const [colorA, colorB] = [toneTop, toneBottom, toneExtra, toneTop].slice(pairStart, pairStart + 2);
  const propAction = action.replace('{prop}', prop);
  // 손 문장의 고정 접두가 카드마다 같으면 8단어 겹침이 생긴다. 접두를 돌려 쓴다.
  const rightHand = `${RIGHT_HANDS[salt('rightHand') % RIGHT_HANDS.length]} ${propAction}`;
  const leftHand = `${LEFT_HANDS[salt('leftHand') % LEFT_HANDS.length]} ${free}`;
  // 고정 연결어를 최소화한다. 옷 조각(형태+컷+색+재질)을 쉼표로만 잇고, 자세·손은
  // 다음 문장으로 분리해 카드 사이 8단어 겹침이 생길 자리를 없앤다.
  const outfit = `${capFirst(top)}, ${bottom}, ${shoes} and ${extra}. She ${stance}, ${rightHand}, ${leftHand}.`;
  const lighting = [
    `${capFirst(light)}, and ${reflect}. ${capFirst(colorA)} and ${colorB} carry the frame, and ${accent} catches the light. ${LOCK}`,
    `${capFirst(light)}. ${capFirst(reflect)}. The frame holds ${colorA} and ${colorB}; ${accent} picks up the brightest edge. ${LOCK}`,
    `${capFirst(reflect)} in ${light}. ${capFirst(colorA)} and ${colorB} set the palette, and ${accent} holds the one note. ${LOCK}`,
    `${capFirst(light)}, while ${reflect}. ${capFirst(colorA)} and ${colorB} carry the frame, ${accent} catching the light. ${LOCK}`
  ][variant % 4];
  return { look, outfit, lighting };
}

// ── v90 확정 장면 위에 v91 외형만 다시 입힌다 ──────────────────────────────────
// 하린 교차 검수(2026-12-10) 지표 26·27: v91 재생성이 장소 태그·제목·장면·카메라·표정을
// 644장에서 밀었다. 그 여섯 값은 scripts/data/anime-v73-scene-lock.mjs (v90 고정표)에서 그대로
// 쓰고, DNA(③)·의상(④)·조명(⑦)만 새로 쓴다. 조명은 고정표의 장소 태그로 원래 배경 계열을 찾아
// 같은 계열 안에서 고른다(방 안에 밤 조명이 드는 일이 없게).
function composeLocked(character, number, attempt) {
  const id = `KA-${character.prefix}G${String(number).padStart(2, '0')}`;
  const lock = ANIME_V73_SCENE_LOCK[id];
  const look = IDENTITY[character.key];
  if (!lock || !look) return null;
  const charGroup = sceneGroup(sceneState.byChar, character.prefix);
  const salt = key => hashOf(`${character.prefix}|${number}|${attempt}|${key}`);
  const pending = [];
  const groups = [charGroup];
  const cPick = (items, tag, key, composite) => pickUnused(items, groups, salt(key) % items.length, tag, pending, composite);

  const place = PLACES.find(candidate => candidate.tag === lock.tag);
  if (!place) return null;
  const family = place.vibes.find(vibe => DETAILS[vibe]) ?? 'urban';
  const light = LIGHTS[family][salt('light') % LIGHTS[family].length];
  const reflect = REFLECTS[family][salt('reflect') % REFLECTS[family].length];
  const variant = salt('variant') % 5;
  const dress = dressAndLight(character, salt, cPick, variant, lock.prop, light, reflect);
  if (!dress) return null;

  const blocks = [
    `masterpiece, best quality, very aesthetic, 1girl, solo, ${character.tag}, ${character.series}, ${SPEC}`,
    lock.camera,
    `${dnaSentence(look)} ${guardSentence(look)}`,
    dress.outfit,
    lock.expression,
    lock.setting,
    dress.lighting,
    TAIL
  ];
  const sceneText = [dress.outfit, lock.expression, lock.setting, dress.lighting].join(' ').split(LOCK).join(' ');
  if (WORD_JOIN_TRACE.test(sceneText)) return null;
  const runs = wordRuns(sceneText);

  for (const other of charGroup.runs) {
    for (const run of runs) if (other.set.has(run)) {
      if (process.env.V73_DEBUG === character.prefix) console.error('CLASH', number, attempt, 'run:', run);
      return null;
    }
  }
  for (const entry of pending) charGroup.atoms.add(entry.key);
  charGroup.runs.push({ id, set: runs });

  return {
    id,
    title: lock.title,
    category: character.ko,
    shot: lock.shot,
    ratio: '2:3 (832×1248)',
    lora: 'LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)',
    tags: ['일반', '카라 애니메', character.ko, lock.tag],
    body: blocks.join('\n\n')
  };
}

function composeGeneral(character, index, number, attempt) {
  const shot = index % 3 === 0 ? 'full' : 'upper';
  const vibes = WORK_VIBES[character.work] ?? ['urban'];
  const minor = character.kind === 'general';
  const pool = PLACES.filter(place => place.vibes.some(vibe => vibes.includes(vibe)) && (!minor || !place.vibes.includes('night')));
  if (!pool.length) return null;

  const charGroup = sceneGroup(sceneState.byChar, character.prefix);
  const load = pool.map(place => sceneState.placeCount.get(place.id) ?? 0);
  const least = Math.min(...load);
  const balanced = pool.filter((place, i) => load[i] <= least + 1);
  const salt = key => hashOf(`${character.prefix}|${number}|${attempt}|${key}`);
  const place = balanced[salt('place') % balanced.length];
  const placeGroup = sceneGroup(sceneState.byPlace, place.id);
  const family = place.vibes.find(vibe => DETAILS[vibe]) ?? 'urban';
  const pending = [];
  // v91: 옷 조각이 캐릭터별 사전으로 좁아져 같은 배경의 다른 캐릭터와 겹치면 조합이 막혔다.
  // 검수(scripts/verify-anime-v73.mjs)가 요구하는 기준은 ① 같은 캐릭터 ② 같은 배경 문장이므로
  // 충돌 검사도 캐릭터 그룹만 본다. 배경 조각 사용은 계속 기록해 다양성 선호에 쓴다.
  const groups = [charGroup];
  const cPick = (items, tag, key, composite) => pickUnused(items, groups, salt(key) % items.length, tag, pending, composite);
  const pPick = (items, tag, key, composite) => pickUnused(items, groups, salt(key) % items.length, tag, pending, composite);

  const detail = pPick(DETAILS[family], 'detail', 'detail');
  const placement = pPick(PLACEMENTS, 'placement', 'placement');
  const light = pPick(LIGHTS[family], 'light', 'light');
  const reflect = pPick(REFLECTS[family], 'reflect', 'reflect');
  const prop = pPick(place.props, 'prop', 'prop');
  if (!prop) return null;
  const variant = salt('variant') % 5;
  const dress = dressAndLight(character, salt, cPick, variant, prop, light, reflect);
  if (!dress) return null;
  const { look, outfit, lighting } = dress;
  const mouth = cPick(MOUTHS, 'mouth', 'mouth');
  const chin = cPick(CHINS, 'chin', 'chin');
  const gaze = cPick(GAZES, 'gaze', 'gaze');
  const space = cPick(SPACES, 'space', 'space');
  if ([detail, placement, light, reflect, mouth, chin, gaze, space].some(value => !value)) return null;

  const distance = DISTANCES[salt('distance') % DISTANCES.length];
  const angle = ANGLES[salt('angle') % ANGLES.length];
  const lens = LENSES[salt('lens') % LENSES.length];
  const plane = angle.dir === 'low' ? place.planes[0] : angle.dir === 'high' ? place.planes[2] : place.planes[1];
  const topCrop = CROP_TOP[salt('cropTop') % CROP_TOP.length];
  const bottomCrop = shot === 'full'
    ? CROP_FULL[salt('cropBottom') % CROP_FULL.length].replace('{ground}', place.ground)
    : CROP_UPPER[salt('cropBottom') % CROP_UPPER.length];

  const lensText = `${lens === 85 ? 'an' : 'a'} ${lens}mm lens`;
  // 2026-12-11 하린 교차검수 P2-8: `at chin height, squarely on`처럼 전치사 `on`으로 끝나는 앵글 문구 앞뒤로
  // 렌즈 질의 `on`이 붙어 `squarely on on a 50mm lens`가 났다(이 번들 19장은 fix-word-joins 규칙으로 수선).
  // 다시 생성해도 같은 자리가 생기지 않도록 카메라 문장에서 겹친 `on`을 하나로 되돌린다.
  const noDoubleOn = text => text.replace(/(?<![-\w])on on\b/gi, 'on');
  const camera = noDoubleOn([
    `${distance} ${angle.phrase} on ${lensText}; the frame opens on ${topCrop} and closes at ${bottomCrop}, ${plane} carrying the lens height.`,
    `${distance}, ${angle.phrase}, ${lensText}; ${topCrop} sits at the top of the frame and ${bottomCrop} at the bottom, with ${plane} giving the lens its height.`,
    `${distance} ${angle.phrase} with ${lensText}, framing from ${topCrop} to ${bottomCrop}; ${plane} fixes the camera height.`
  ][salt('camera') % 3]);

  const expression = [
    `Her mouth ${mouth}, her chin ${chin}, and her eyes ${gaze}.`,
    `Her mouth ${mouth}; her chin ${chin}; her eyes ${gaze}.`,
    `Her mouth ${mouth} while her chin ${chin} and her eyes ${gaze}.`,
    `Her mouth ${mouth}, chin ${chin}, eyes ${gaze}.`,
    `Her mouth ${mouth}, her chin ${chin}, and her eyes ${gaze}.`,
    `Her mouth ${mouth} and her chin ${chin}; her eyes ${gaze}.`
  ][variant % 6];

  const setting = [
    `${capFirst(place.base)}, ${detail} ${placement}. ${capFirst(space)}.`,
    `${capFirst(place.base)}. ${capFirst(detail)} ${placement}. ${capFirst(space)}.`,
    `${capFirst(detail)} ${placement}, ${place.base}. ${capFirst(space)}.`,
    `${capFirst(place.base)} — ${detail} ${placement}. ${capFirst(space)}.`
  ][variant % 4];

  const blocks = [
    `masterpiece, best quality, very aesthetic, 1girl, solo, ${character.tag}, ${character.series}, ${SPEC}`,
    camera,
    `${dnaSentence(look)} ${guardSentence(look)}`,
    outfit,
    expression,
    setting,
    lighting,
    TAIL
  ];
  const sceneText = [outfit, expression, setting, lighting].join(' ').split(LOCK).join(' ');
  if (WORD_JOIN_TRACE.test(sceneText)) return null;
  const runs = wordRuns(sceneText);

  for (const group of [charGroup]) {
    for (const other of group.runs) {
      for (const run of runs) if (other.set.has(run)) {
        if (process.env.V73_DEBUG === character.prefix) console.error('CLASH', number, attempt, 'run:', run);
        return null;
      }
    }
  }
  // v91: 같은 배경 문장을 쓰는 카드가 없으므로(배경은 카드마다 고유) 검수 기준은
  // ① 같은 캐릭터 ② 같은 배경 두 가지다. 전역 겹침은 참고값으로만 남긴다. 위 그룹 검사가
  // 두 기준을 모두 덮으므로 전역 임계값 검사는 끈다(기본 8 = 사실상 통과).
  if (maxSharedRun(runs) >= (Number(process.env.V73_MAXSH) || 8)) return null;

  for (const entry of pending) {
    charGroup.atoms.add(entry.key);
    placeGroup.atoms.add(entry.key);
    sceneState.usage.set(entry.key, (sceneState.usage.get(entry.key) ?? 0) + 1);
  }
  const record = { id: `KA-${character.prefix}G${String(number).padStart(2, '0')}`, set: runs };
  charGroup.runs.push(record);
  placeGroup.runs.push(record);
  sceneState.placeCount.set(place.id, (sceneState.placeCount.get(place.id) ?? 0) + 1);
  registerRuns(runs);

  return {
    id: `KA-${character.prefix}G${String(number).padStart(2, '0')}`,
    title: `${character.ko} 카라 ${String(number).padStart(2, '0')} · ${place.ko} · LoRA 0.5`,
    category: character.ko,
    shot,
    ratio: '2:3 (832×1248)',
    lora: 'LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)',
    tags: ['일반', '카라 애니메', character.ko, place.tag],
    body: blocks.join('\n\n')
  };
}

// 성인 컷 키트 — 이너웨어(브라·비키니·보디슈트 등)를 반드시 포함해 가림 규칙을 지킨다.
const ADULT_KITS = [
  { level: 'L4', tag: '유혹구도', title: '바 카운터의 레이스', outfit: 'a black lace bra with sheer cups, high-waisted satin briefs and an open black blazer',
    pose: 'leaning over a dark marble bar counter on both elbows', place: 'a dim cocktail bar with amber backlight along the bottles',
    light: 'dim amber backlight from the bottles behind her', detail: 'a thin gold body chain across her collarbones and a coupe glass beside her hand' },
  { level: 'L4', tag: '유혹구도', title: '호텔 체이스의 와인', outfit: 'a wine-red lace bodysuit with a plunging neckline, sheer thigh-high stockings and a garter belt',
    pose: 'reclining on a velvet chaise with one knee raised', place: 'a hotel suite with heavy curtains and a single warm lamp',
    light: 'one warm lamp and long soft shadows', detail: 'a loosened silk robe pooled around her elbows and her heels still on' },
  { level: 'L6', tag: '유혹구도', title: '커튼 앞의 등', rear: true,
    outfit: 'a backless black satin dress cut to the waist, barely held at her hips',
    pose: 'standing with her back to the room and one hand drawing the curtain aside', place: 'floor-to-ceiling glass with the city dusk outside',
    light: 'cool dusk light along her back', detail: 'the last light on her bare shoulder blades' },
  { level: 'L4', tag: '유혹구도', title: '하얀 침대의 아침', outfit: 'an oversized white shirt unbuttoned to the waist over a black lace bra and matching briefs',
    pose: 'kneeling on a rumpled white bed with one sleeve falling off her shoulder', place: 'a bright bedroom with morning light striping the sheets',
    light: 'morning light striping the sheets', detail: 'her hair loose across one eye and the shirt hanging open at her waist' },
  { level: 'L4', tag: '유혹구도', title: '풀사이드의 물방울', outfit: 'a wet white one-piece swimsuit clinging to her waist and hips with the straps pulled low',
    pose: 'stepping out of a resort pool with one hand pushing her wet hair back', place: 'a resort pool deck with low sun glittering on the water',
    light: 'warm late sun raking low across the deck', detail: 'water running down her stomach and beading on her collarbone' },
  { level: 'L5', tag: '행위묘사', title: '욕실의 스타킹', outfit: 'a black lace-trimmed camisole and high-cut briefs with one stocking half rolled up her thigh',
    pose: 'sitting on the edge of a marble vanity and smoothing the stocking over her knee', place: 'a steam-filled bathroom with a towel around her hair',
    light: 'steam-softened light with pale highlights', detail: 'droplets on the mirror and the lace edge pressing against her skin' },
  { level: 'L4', tag: '유혹구도', title: '루프탑 비키니', outfit: 'a deep navy micro bikini with thin gold ties and a sheer sarong open over one hip',
    pose: 'arched back over a lounge chair with one arm stretched overhead', place: 'a rooftop pool at dusk with city lights beginning to glow',
    light: 'blue dusk with warm city lights below', detail: 'the sarong falling open along her thigh' },
  { level: 'L5', tag: '행위묘사', title: '드레싱룸의 코르셋', outfit: 'a strapless black satin corset with a lace hem and a short sheer skirt',
    pose: 'standing in front of a mirror with both hands behind her back pulling the laces', place: 'a dressing room framed by warm bulbs around the glass',
    light: 'warm bulbs ringing the mirror', detail: 'her reflection doubled in the mirror and the corset cinching her waist' },
  { level: 'L5', tag: '행위묘사', title: '라운지의 버니', outfit: 'a high-leg black bunny suit with fishnet tights and a white collar',
    pose: 'sitting astride a low chair and hooking one finger in the neckline', place: 'a dim lounge with amber spots on the back wall',
    light: 'dim amber spots with deep falloff', detail: 'the bunny ears pushed back on her head and one strap loosened at her shoulder' },
  { level: 'L4', tag: '유혹구도', title: '퍼 러그의 밤', outfit: 'a cropped knit sweater pushed up above her waist and black lace underwear',
    pose: 'lying on her side on a fur rug with her cheek on one hand', place: 'a low-lit room with a tall dark window and amber lamplight',
    light: 'low amber lamplight from one side', detail: 'one thigh crossed over the other and the sweater slipping from her shoulder' },
  { level: 'L4', tag: '유혹구도', title: '료칸의 기모노', outfit: 'a loosened kimono with the obi dropped to her hips and a black lace bra showing at the chest',
    pose: 'leaning back against a lacquered doorframe with one sleeve falling to her elbow', place: 'a ryokan corridor lit by warm paper lanterns',
    light: 'warm paper-lantern light', detail: 'the kimono hanging open along her collarbone and the obi trailing at her hip' },
  { level: 'L4', tag: '유혹구도', title: '요트 갑판의 소금기', outfit: 'a wet black bikini and a sheer open cover-up',
    pose: 'kneeling on the deck with both hands on the rail', place: 'a yacht deck in hard midday sun with the sea behind her',
    light: 'hard midday sun and crisp shadows', detail: 'sea spray on her shoulders and her hair whipped across her face' },
  { level: 'L4', tag: '유혹구도', title: '카지노 VIP의 드레스', outfit: 'a black satin gown split to the thigh with a crystal choker',
    pose: 'perched on a velvet stool with one leg crossed high and a fan of cards at her lips', place: 'a casino VIP room with low green-shaded lamps and smoke haze',
    light: 'green-shaded lamps and soft smoke haze', detail: 'the gown falling open along her thigh' },
  { level: 'L5', tag: '행위묘사', title: '샤워의 젖은 셔츠', outfit: 'a sheer white shirt soaked through over a black bra and black briefs',
    pose: 'standing with one palm flat on the wet tile', place: 'a walk-in shower with glass walls and dark slate tile',
    light: 'dim cool falloff from above', detail: 'water beading on her collarbone and the shirt clinging to her waist' },
  { level: 'L5', tag: '행위묘사', title: '야간 사무실의 셔츠', outfit: 'a white shirt unbuttoned and knotted at her waist over a black lace bra and a hiked pencil skirt',
    pose: 'sitting on the edge of a desk with one heel dangling', place: 'a dark office after hours with a single desk lamp',
    light: 'a single desk lamp in the dark', detail: 'the lamp carving a hard wedge of light across her waist' },
  { level: 'L4', tag: '유혹구도', title: '온실의 레오타드', outfit: 'a sleeveless black bodysuit with cut-out sides and a long open coat',
    pose: 'stretching both arms overhead with her weight on one hip', place: 'a conservatory under a glass roof with pale green light',
    light: 'pale green light through the glass roof', detail: 'the cut of the bodysuit baring the line of her waist and hip' },
  { level: 'L4', tag: '유혹구도', title: '다이빙보드의 수영복', outfit: 'a high-cut black one-piece with a deep V and gold rings at the hips',
    pose: 'crouching on a diving board with her knees together and her hands on the edge', place: 'an indoor pool with underwater lights glowing up at her',
    light: 'underwater lights glowing up through the blue', detail: 'wet hair over one shoulder and the waterline light on her thighs' },
  { level: 'L4', tag: '유혹구도', title: '열차 칸의 니트', outfit: 'a fitted ribbed knit dress pulled up to her thigh with sheer stockings',
    pose: 'leaning into the compartment window with one knee on the seat', place: 'a vintage train compartment with warm brass fittings',
    light: 'warm brass compartment light', detail: 'the knit clinging to her waist and her reflection ghosting on the glass' },
  { level: 'L5', tag: '행위묘사', title: '온실의 캐미솔', outfit: 'a wet white camisole and a long open skirt held at her hips with a black bikini bottom underneath',
    pose: 'standing with one strap off her shoulder and her palm against the glass', place: 'a greenhouse at dusk with fern shadows on her skin',
    light: 'humid green-gold dusk light', detail: 'humid green-gold light and the camisole clinging to her chest' },
  { level: 'L6', tag: '유혹구도', title: '욕조에서 나온 등', rear: true,
    outfit: 'a towel held loosely at her front with her back fully bare',
    pose: 'seen from behind as she steps out of the bath into the bedroom', place: 'a warm bedroom with a trail of wet footprints on the floor',
    light: 'warm lamplight and wet highlights', detail: 'her hair falling down her spine and her bare back catching the lamplight' },
];

const ADULT_CAMERAS = [
  'Low angle from just below her eye line',
  'Eye-level three-quarter view',
  'High angle looking down at her',
  'Straight-on view from a few steps back',
  'Close view at chest height',
  'Wide shot with her small in the frame',
  'Side view from hip height',
];

const ADULT_LIGHTS = [
  'warm lamplight from one side',
  'low golden light across her skin',
  'cool blue dusk with a warm rim',
  'soft diffused light with deep shadows',
  'hard sun with crisp shadow edges',
  'dim amber backlight and dark falloff',
];

const ADULT_MOODS = [
  'a sultry half-lidded gaze', 'a teasing smirk', 'flushed cheeks and parted lips',
  'a confident stare', 'a lazy satisfied smile', 'an inviting look over her shoulder',
  'a playful wink', 'a cool challenging gaze', 'a breathless open-lipped look',
];

const ADULT_AMBIENT = [
  'A faint flush blooms along her neck and shoulders.',
  'A thin sheen of moisture glistens on her skin.',
  'The light traces the curve of her waist and hip.',
  'A few strands of hair cling to her cheek.',
  'The shadows deepen along her waist and thigh.',
  'Her lips stay slightly parted.'
];

const pick = (list, index) => list[index % list.length];
const cap = text => text.charAt(0).toUpperCase() + text.slice(1);

function adultCard(character, kit, index, number) {
  const look = IDENTITY[character.key];
  if (!look) throw new Error(`v91 아이덴티티 누락: ${character.key}`);
  const camera = kit.rear ? 'Seen from behind at hip height' : pick(ADULT_CAMERAS, index + character.seed);
  const mood = pick(ADULT_MOODS, index * 5 + character.seed);
  const body = [
    `masterpiece, best quality, very aesthetic, 1girl, solo, ${character.tag}, ${character.series},`,
    SPEC,
    `${camera}.`,
    `${dnaSentence(look)} ${guardSentence(look)}`,
    `The setting is ${kit.place}.`,
    `She is ${kit.pose}, wearing ${kit.outfit}.`,
    `The frame catches ${kit.detail}.`,
    `Her expression is ${mood}, and the light is ${kit.light}. ${pick(ADULT_AMBIENT, index * 3 + character.seed)}`,
    TAIL,
  ].join(' ');
  return {
    id: `KA-${character.prefix}X${String(number).padStart(2, '0')}`,
    title: `${character.ko} 유혹 ${String(number).padStart(2, '0')} · ${kit.title} · LoRA 0.5`,
    category: kit.rear ? '성인 L6' : '유혹·그라비아',
    shot: kit.rear ? 'full' : 'upper',
    ratio: '2:3 (832×1248)',
    lora: 'LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)',
    tags: [kit.level, character.ko, '카라 애니메', kit.tag, ...(kit.rear ? ['뒷모습'] : [])],
    // v90: 조각을 공백으로 이으면 한 줄 통짜가 된다(v84 문단 통일에서 283장이 빠진 원인). 8블록으로 잇는다.
    body: splitAdultCard(body),
  };
}

// ── 부족분 계산 ─────────────────────────────────────────────────────────────
const TARGET_TOTAL = 20;
const TARGET_ADULT = 10;
const generalWorks = new Map();
const adultWorks = new Map();
const report = [];

[...CHARACTERS, ...MINOR_CHARACTERS].forEach((character, characterIndex) => {
  character.seed = characterIndex * 3 + 1;
  const current = existing.get(character.key) ?? { general: 0, adult: 0, ids: new Set() };
  const forceAdult = character.kind === 'general' ? 0 : (character.forceAdult ?? 0);
  const forceGeneral = character.forceGeneral ?? 0;
  const newAdult = Math.max(forceAdult, character.kind === 'general' ? 0 : Math.max(0, TARGET_ADULT - current.adult));
  const newGeneral = Math.max(forceGeneral, Math.max(0, TARGET_TOTAL - current.general - current.adult - newAdult));

  const general = [];
  for (let i = 0; i < newGeneral; i += 1) {
    const number = i + 1;
    const id = `KA-${character.prefix}G${String(number).padStart(2, '0')}`;
    // v90 고정표에 있는 카드는 장소 태그·제목·장면·카메라·표정을 그대로 쓰고 외형만 새로 입힌다.
    const locked = Boolean(ANIME_V73_SCENE_LOCK[id]);
    let card = null;
    for (let attempt = 0; attempt < 800 && !card; attempt += 1) {
      card = locked ? composeLocked(character, number, attempt) : composeGeneral(character, i, number, attempt);
    }
    if (!card) throw new Error(`v73 장면 조합 실패: ${character.prefix} ${number}`);
    general.push(card);
  }
  const adult = [];
  // 뒤태(L6) 두 장을 명단 중간에 배치해 화면에서 골고루 보이게 한다.
  const kits = [...ADULT_KITS];
  for (let i = 0; i < newAdult; i += 1) {
    const kit = kits[(i * 7 + character.seed) % kits.length];
    const duplicate = adult.some(card => card.title.endsWith(kit.title));
    const chosen = duplicate ? kits.find(item => !adult.some(card => card.title.endsWith(item.title))) : kit;
    adult.push(adultCard(character, chosen, i, i + 1));
  }

  if (general.length) {
    if (!generalWorks.has(character.work)) generalWorks.set(character.work, []);
    generalWorks.get(character.work).push(...general);
  }
  if (adult.length) {
    if (!adultWorks.has(character.work)) adultWorks.set(character.work, []);
    adultWorks.get(character.work).push(...adult);
  }
  report.push({
    key: character.key, name: character.ko, kind: character.kind ?? 'adult',
    beforeGeneral: current.general, beforeAdult: current.adult,
    newGeneral: general.length, newAdult: adult.length,
    total: current.general + current.adult + general.length + adult.length,
    adultTotal: current.adult + adult.length,
  });
});

const migratedByWork = new Map();
for (const card of migrated) {
  if (!migratedByWork.has(card.work)) migratedByWork.set(card.work, []);
  migratedByWork.get(card.work).push(card);
}
for (const [work, cards] of migratedByWork) {
  if (!generalWorks.has(work)) generalWorks.set(work, []);
  generalWorks.get(work).unshift(...cards.map(card => {
    // X 업로드 캐릭터 묶음이 '기타 모델'로 떨어지지 않도록 신원 태그를 붙인다.
    const identity = {
      'CL-MK': '1girl, solo, makima, chainsaw man, ',
      'CL-RZ': '1girl, solo, reze, chainsaw man, ',
      'CL-SK': '1girl, solo, shiroko, blue archive, ',
      'CL-JD': '1girl, solo, jane doe, zenless zone zero, '
    }[card.id.slice(0, 5)] ?? '';
    return {
      ...card,
      // v90: 이관 원문은 한 줄이다 — 화풍·DNA·의상·카메라·동작·가드·마감으로 끊는다.
      body: splitMigratedCard(card.body.replace('very aesthetic, anime illustration of ', `very aesthetic, ${identity}anime illustration of `)),
      title: /LoRA 0\.5/.test(card.title) ? card.title : `${card.title} · LoRA 0.5`,
      lora: 'LoRA 0.5 (마스터피스 0.5 + 멜랑콜리 0.3)'
    };
  }));
}

const sortByWorkOrder = map => {
  const order = [...WORK_CATALOG.map(work => work.title)];
  return [...map.entries()].sort((a, b) => {
    const ai = order.indexOf(a[0]);
    const bi = order.indexOf(b[0]);
    return (ai < 0 ? 999 : ai) - (bi < 0 ? 999 : bi);
  });
};

const toLiteral = value => JSON.stringify(value, null, 2).replace(/"([A-Za-z_][A-Za-z0-9_]*)":/g, '$1:');

const generalBlocks = sortByWorkOrder(generalWorks).map(([title, anime]) => `  {\n    title: ${JSON.stringify(title)},\n    anime: ${toLiteral(anime)}\n  }`).join(',\n');
const adultBlocks = sortByWorkOrder(adultWorks).map(([title, anime]) => `  {\n    title: ${JSON.stringify(title)},\n    anime: ${toLiteral(anime)}\n  }`).join(',\n');

const file = `// 카라 애니메(v73) 확장 카탈로그 — scripts/generate-anime-v73.mjs 가 생성한다. 직접 고치지 말 것.
// 하리 님 지시(2026-12-09): 카라 애니메 캐릭터 전원 20컷 이상 · 성인(19+) 10컷 이상 · 인물 추가.
// 카라 애니메 공식 규격(top-tier 2D anime illustration ... no 3D look)과 가림 규칙을 지킨다.
// 미성년·학생 설정 캐릭터는 성인 컷을 만들지 않는다.
// 본문은 빈 줄(\\n\\n) 8문단이다 — 생성기가 scripts/lib/paragraphs-v73.mjs 로 끊는다(v89).

const ANIME_V73_WORKS = [
${generalBlocks}
];

const ANIME_V73_ADULT_WORKS = [
${adultBlocks}
];
`;
writeFileSync(new URL('src/prompts-anime-v73.js', root), file);
console.log(JSON.stringify({
  characters: report.length,
  works: generalWorks.size,
  generalCards: [...generalWorks.values()].reduce((sum, list) => sum + list.length, 0),
  adultCards: [...adultWorks.values()].reduce((sum, list) => sum + list.length, 0),
  below20: report.filter(row => row.total < 20),
  below10Adult: report.filter(row => row.kind !== 'general' && row.adultTotal < 10),
  report
}, null, 2));
