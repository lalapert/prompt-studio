// 제작실 레퍼런스 데이터 생성기 — scripts/generate-studio-reference.mjs
//
// 성민 님 추가 지시(2026-12-09): 「거기 프롬포트제작실에는 화풍별로 접두, 접미에 뭐가 들어가는지
// 보고, 복붙 편하게 화풍별, 모델별로 정리해주고, 애니메 캐릭일 경우에는 캐릭터를 어떻게
// 묘사하는지도 복붙되게 정리해.」
//
// 이 스크립트는 카탈로그 원본(`src/prompts*.js`)에서 ① 화풍별 접두·접미 문자열과 실제 적용률,
// ② 애니메 캐릭터별 정본 DNA 문구를 뽑아 `src/studio-reference.js`로 내보낸다.
// 카드 본문을 새로 쓰지 않는다. 화면에 보여 줄 문자열은 카탈로그에 실제로 들어 있는 문장만 쓴다.
//
// 실행: node scripts/generate-studio-reference.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const load = (file, names) => new Function(`${read(file)}; return { ${names.join(', ')} };`)();

const { PROMPT_CATALOG, WORK_CATALOG } = load('src/prompts.js', ['PROMPT_CATALOG', 'WORK_CATALOG']);
const { ADULT_PROMPT_CATALOG, ADULT_WORK_CATALOG } = load('src/prompts-adult.js', ['ADULT_PROMPT_CATALOG', 'ADULT_WORK_CATALOG']);
const { ANIME_V73_WORKS, ANIME_V73_ADULT_WORKS } = load('src/prompts-anime-v73.js', ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']);
const { ANIME_V75_WORKS, ANIME_V75_ADULT_WORKS } = load('src/prompts-anime-v75.js', ['ANIME_V75_WORKS', 'ANIME_V75_ADULT_WORKS']);
const { ANIME_V92_WORKS, ANIME_V92_ADULT_WORKS } = load('src/prompts-anime-v92.js', ['ANIME_V92_WORKS', 'ANIME_V92_ADULT_WORKS']);
// v96(2026-12-11): 제작실 캐릭터 카드 수도 카탈로그 실물에서 센다. 하드코딩 값이 남지 않게
// v93·v94·v95·v96 배치도 같은 방식으로 함께 읽는다.
const { ANIME_V93_WORKS } = load('src/prompts-anime-v93.js', ['ANIME_V93_WORKS']);
const { ANIME_V94_ADULT_WORKS } = load('src/prompts-anime-v94.js', ['ANIME_V94_ADULT_WORKS']);
const { ANIME_V95_ADULT_WORKS, ANIME_V95_ROMANCE_WORKS } = load('src/prompts-anime-v95.js', ['ANIME_V95_ADULT_WORKS', 'ANIME_V95_ROMANCE_WORKS']);
const { ANIME_V96_WORKS, ANIME_V96_ADULT_WORKS } = load('src/prompts-anime-v96.js', ['ANIME_V96_WORKS', 'ANIME_V96_ADULT_WORKS']);

const appSource = read('src/app.js');
const koreanTable = new Function(`${appSource.match(/const X_CHAR_KOREAN = \{[\s\S]*?\n\};/)[0]}; return X_CHAR_KOREAN;`)();

// ── 화풍별 접두 · 접미 ────────────────────────────────────────────────────────
// `prefix`/`suffix`는 카탈로그에 실제로 반복되는 문장이고, `coverage`는 그 화풍 카드 중
// 접두로 시작하고 접미로 끝나는(애니메는 접미가 태그 블록 뒤에 오는) 비율이다.
const group = catalog => Object.values(catalog).flatMap(groups => Object.values(groups).flat());
const works = list => list.flatMap(work => Object.values(work).filter(Array.isArray).flat());

const STYLE_ASSETS = [
  {
    id: 'semireal',
    style: '반실사 (니지시스 NijiSIS)',
    model: 'Krea 2 Turbo · 다시와.safetensors (또는 순정 Krea 2 Turbo)',
    lora: '화질미감강화_마스터피스 1.3 ~ 1.5 → 감성색감_멜랑콜리 1.0 → 스트릿팝애니_니지시스 1.0',
    ratio: '2:3 (832×1248) · 4배 애니샤프',
    prefix: 'NijiSIS, masterpiece, very aesthetic, ',
    suffix: 'Tasteful non-explicit framing, every garment stays fully in place and opaque.',
    note: 'LoRA 트리거 블록입니다. 바로 뒤에 `semi-realistic anime fashion editorial of <장면>` 문장이 이어집니다(세나만 `illustration of Sena`). SERA LoRA는 캐릭터 카드에만 켭니다.',
    sample: [...group(PROMPT_CATALOG.semireal)]
  },
  {
    id: 'semireal-sena',
    style: '반실사 · 세나 (다크니스 헤더)',
    model: 'Krea 2 + Krea 2 다크니스 (세나 전용)',
    lora: '다크니스 LoRA 생성 강도 · 마스터피스 1.3',
    ratio: '2:3 (832×1248)',
    prefix: 'NijiSIS, masterpiece, very aesthetic, semi-realistic anime fashion illustration of Sena, ',
    suffix: 'Tasteful non-explicit framing, every garment stays fully in place and opaque.',
    note: '세나 카드만 `editorial`이 아니라 `illustration of Sena`로 시작합니다. 같은 반실사 메뉴 안에서 헤더가 다른 유일한 모델입니다.',
    sample: PROMPT_CATALOG.semireal.sena ?? []
  },
  {
    id: 'lineart',
    style: '카라선화',
    model: '공식터보_NVFP4.safetensors + 애니전용_색감보정VAE',
    lora: '화질미감강화_마스터피스 1.50 → 감성색감_멜랑콜리 1.00 → 날카로운원색_모치즈키화풍 1.00',
    ratio: '9:16 (1.0 MP) · 4배 애니샤프',
    prefix: 'masterpiece, very aesthetic, zidiusArt, modern Japanese pop-street anime illustration, crisp clean black ink lineart with sharp delicate contours and detailed eyelashes, clean flat cel shading with crisp sunlit diagonal shadows and subtle hair tone gradations, vertical 9:16 frame.',
    suffix: 'Tasteful non-explicit framing, every garment stays fully in place and opaque. -text, -watermark',
    note: '아오=코발트 · 시온=시안 · 민티=민트를 배경이나 소품에 씁니다(§7-6). 2026-12-10 v90에서 민티 00011·00012 확정 톤(`crisp clean black ink lineart … subtle hair tone gradations`)으로 통일했고, 카드 끝에 `-text, -watermark`가 붙습니다.',
    sample: group(PROMPT_CATALOG.lineart)
  },
  {
    id: 'prettyline',
    style: '예쁜선화',
    model: '공식터보_NVFP4 + qwen3vl_4b + 애니전용_색감보정VAE',
    lora: '마스터피스 0.9 → 멜랑콜리 0.8 → 모치즈키 0.7',
    ratio: '2:3 (1.0 MP) · 4배 애니샤프',
    prefix: 'masterpiece, very aesthetic, clean Japanese anime ink lineart illustration, flat minimal cel shading, pure paper-white unshaded skin, stark monochrome black ink lineart, solid pure white background with subtle hand-drawn accent lines, only one vivid accent color, ',
    suffix: 'tasteful non-explicit framing, every garment stays fully in place and opaque, limited monochrome and {시그니처 색} color palette.',
    placeholder: true,
    note: '노아=코발트 · 베라=에메랄드 · 키라=크림슨. 검정·흰색·회색 외 포인트 컬러는 한 색만 씁니다(§7-7). {시그니처 색} 자리에 그 한 색을 넣으세요.',
    sample: group(PROMPT_CATALOG.prettyline)
  },
  {
    id: 'rofan',
    style: '로판웹툰체',
    model: '애니반실사(Krea2)_무검열터보_다시와.safetensors',
    lora: 'irt_5433 style Krea2 v1 EP8 0.8 ~ 1.0 · 마스터피스 0.8 ~ 1.0 · 멜랑콜리 0.0 ~ 0.3',
    ratio: '2:3 (832×1248) · 1.0 MP · Shift 6.0',
    prefix: '@irt_5433, irt_5433 style, soft rofan manhwa illustration, delicate cel shading, luminous anime eyes, ',
    suffix: 'tasteful non-explicit framing, every garment stays fully in place and opaque, soft rofan manhwa rendering with warm gradient tones, clean expressive linework.',
    note: '트리거 `@irt_5433, irt_5433 style`를 반드시 맨 앞에 둡니다. 네거티브는 쓰지 않습니다.',
    sample: group(PROMPT_CATALOG.rofan)
  },
  {
    id: 'colorline',
    style: '색연필선화',
    model: '애니반실사(Krea2) 터보 + Colorful_Line_Art_Krea2.safetensors',
    lora: 'Colorful_Line_Art_Krea2 1.00 · 마스터피스 0.80 ~ 1.00 · 멜랑콜리 0.00 ~ 0.30',
    ratio: '2:3 (832×1248) · 1.0 MP · Clip Skip 2',
    prefix: 'Colorful Line Art, masterpiece, very aesthetic, partially colored, color trace, clean white paper background. ',
    suffix: 'tasteful non-explicit framing, every garment stays fully in place and opaque, loose colored pencil contour lines with visible paper grain and soft graphite shading.',
    note: '트리거 워드 `Colorful Line Art`가 맨 앞입니다. 다인=슬레이트블루 · 하윤=코랄 포인트.',
    sample: group(PROMPT_CATALOG.colorline)
  },
  {
    id: 'anime',
    style: '카라 애니메 (Krea 2 Anime-tuned = 카라2-애니메)',
    model: '카라2-애니메.safetensors (krea2_anime_tuned_turbo_fp8_scaled) · qwen_image_vae',
    lora: '기본 마스터피스 0.5 + 멜랑콜리 0.3 (선명한 캐릭터 컷은 마스터피스 0.5 단독) · 고대비·분위기 테스트 마스터피스 1.0 + 멜랑콜리 0.5 · 8 steps · CFG 1.0',
    ratio: '2:3 (832×1248) · ModelSamplingFlux shift 1.15',
    prefix: 'masterpiece, best quality, very aesthetic, 1girl, solo, ',
    suffix: 'top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and airbrush shading, subtle film grain, slight chromatic aberration. … Dazzling rim lighting, crisp cool ambient shadows, floating light motes, no 3D look.',
    note: '접두 뒤에 `<캐릭터 태그>, <작품 태그>,`를 붙이고, 그다음 규격 블록(접미 앞부분) → 장면 문장 → 테일 순서입니다. 카드 끝에는 `-tag` 제외 태그가 붙지 않습니다(자연어 문법). 제목의 `LoRA 1.0`은 신규 LoRA 조합(마스터피스 1.0 + 멜랑콜리 0.5) 고대비·분위기 테스트 카드이고, `LoRA 0.5`는 기본값(0.5+0.3) 카드입니다.',
    sample: [...works(ANIME_V73_WORKS), ...works(ANIME_V75_WORKS), ...works(ANIME_V92_WORKS)]
  },
  {
    id: 'anime-anima',
    style: '애니 일러스트 (Anima · Hoseki, 구형 태그 문법)',
    model: 'Anima(Hoseki - LustrousMix) 계열 · 보조 옵션',
    lora: '기존 카드 세팅 그대로 (Krea 2 전환 전 문법)',
    ratio: '2:3 (832×1248)',
    prefix: 'masterpiece, best quality, very aesthetic, 1girl, solo, ',
    suffix: 'Tasteful non-explicit framing, every garment stays fully in place and opaque.',
    note: '단부루 태그 문법이라 Krea 2(카라 애니메)에서는 색이 뭉칠 수 있습니다. 일부 카드는 끝에 `-3d, -photorealistic, -extra fingers, -bad hands, -watermark, -text, -signature` 제외 태그가 붙습니다.',
    sample: WORK_CATALOG.flatMap(work => work.anime ?? [])
  },
  {
    id: 'insta',
    style: '한국인 실사 (인스타)',
    model: 'krea2_turbo_1.0 · RawGirl [Krea2] v3.0',
    lora: 'RawGirl 0.70 · Real Skin | Pores 0.50 ~ 0.70 · Casual Smartphone Realism 0.70 ~ 1.00',
    ratio: '2:3 (832×1248) · prompt_enhance: false',
    prefix: 'Realistic candid smartphone photograph, natural Instagram daily snapshot of a Korean woman in her early 20s with clear cool-tone pale skin, ',
    suffix: 'tasteful non-explicit framing, every garment stays fully in place and opaque, shot hand-held on a phone camera at natural depth of field with honest grain, real skin texture and the light that is already there.',
    note: '가짜 보케·스튜디오 조명·뷰티 리터치를 넣지 않고 렌즈·플래시·피부 질감을 자연어로 적습니다. `{머리}` 자리에 머리 모양을 넣으세요.',
    sample: group(PROMPT_CATALOG.insta)
  },
  {
    id: 'korean',
    style: '한국인 (35mm 직광 플래시 · 서울 스트릿)',
    model: '순정 Krea 2 Turbo · 다시와.safetensors',
    lora: '마스터피스 1.3 ~ 1.5 → 멜랑콜리 1.0 → 니지시스 1.0',
    ratio: '2:3 (832×1248) · 4배 애니샤프',
    prefix: 'NijiSIS, masterpiece, very aesthetic, semi-realistic anime fashion editorial styled like candid 35mm direct-flash night photography in ',
    suffix: 'Tasteful non-explicit framing, every garment stays fully in place and opaque.',
    note: '성수·한남·홍대 35mm 직광 플래시와 자연광 필름 20컷입니다. SERA LoRA는 끕니다.',
    sample: group(PROMPT_CATALOG.korean)
  }
];

const normalize = text => text.replace(/\s+/g, ' ').trim();

// 복사본(`buildFullPrompt`)과 같은 형태로 맞춘다. 반실사 계열 카드는 앱이 `NijiSIS` 트리거를
// 앞에 붙여 복사하므로, 접두 검사도 그 복사본 기준으로 한다.
const copyForm = (card, prefix) => {
  if (!prefix.startsWith('NijiSIS')) return card.body;
  if (card.body.startsWith('NijiSIS')) return card.body;
  if (/^masterpiece, very aesthetic, /i.test(card.body)) return `NijiSIS, ${card.body}`;
  return `NijiSIS, masterpiece, very aesthetic, ${card.body}`;
};

function coverage(entry) {
  const bodies = entry.sample.map(card => normalize(copyForm(card, entry.prefix)));
  if (!bodies.length) return 0;
  const start = normalize(entry.prefix);
  const end = normalize(entry.suffix);
  const head = start.slice(0, Math.min(48, start.length));
  // 시그니처 색 자리({시그니처 색})는 카드마다 다르므로 고정 꼬리만 비교한다.
  const tail = entry.placeholder ? end.slice(0, 30) : end.slice(Math.max(0, end.length - 40));
  const hits = bodies.filter(text => text.startsWith(head) && (entry.placeholder ? text.includes(tail) : text.endsWith(tail))).length;
  return Number((hits / bodies.length).toFixed(2));
}

const styleAssets = STYLE_ASSETS.map(entry => {
  const result = {
    id: entry.id,
    style: entry.style,
    model: entry.model,
    lora: entry.lora,
    ratio: entry.ratio,
    prefix: entry.prefix,
    suffix: entry.suffix,
    note: entry.note,
    cards: entry.sample.length
  };
  result.coverage = coverage(entry);
  return result;
});

// ── 애니메 캐릭터 정본 묘사 ───────────────────────────────────────────────────
const X_CHAR_ALIASES = {
  yor: 'yor-forger', jane: 'jane-doe', n2b: '2b', ai: 'hoshino-ai', hoshino: 'hoshino-blue-archive',
  'aerith-gainsborough': 'aerith', 'jeanne-d-arc': 'jeanne-d-arc-alter',
  raiden: 'raiden-shogun', arle: 'arlecchino', misato: 'katsuragi-misato', tifa: 'tifa-lockhart',
  jeanne: 'jeanne-d-arc-alter', 'kochou-shinobu': 'shinobu-kocho'
};
const xSlug = text => String(text).toLowerCase().replace(/\\/g, '').replace(/\([^)]*\)/g, ' ')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const keyOf = card => {
  const nl = card.body.match(/^anime illustration of ([^,]+?)(?: from [^,]+)?, /);
  const tag = card.body.match(/1girl, solo, ([^,]+)/);
  const raw = (nl ? nl[1] : tag ? tag[1] : '').split(' from ')[0];
  const key = xSlug(raw) || 'others';
  return X_CHAR_ALIASES[key] ?? key;
};
// 카드 본문에서 캐릭터 묘사 문장을 뽑는다. 자연어 카드는 `An anime illustration of X, <DNA>.`,
// 태그 카드는 `1girl, solo, <캐릭터>, <작품>, <태그…>, top-tier` 블록을 정본으로 본다.
const dnaOf = body => {
  // v92: 호시노 정본에 `6.5-head`가 들어가면서 `[^.]*`가 `6`에서 끊겼다.
  // 문장 끝은 마침표 뒤에 공백+대문자가 오는 자리로 본다.
  const sentence = body.match(/An anime illustration of [^,]+, (a[n]? .+?)\.(?=\s+[A-Z])/);
  if (sentence) return { text: sentence[1].trim(), kind: '자연어 묘사' };
  const tags = body.match(/1girl, solo, ([^,]+, [^,]+, .*?), (?:top-tier|Dazzling|[A-Z])/);
  if (tags) return { text: tags[1].trim(), kind: '태그 묘사' };
  return null;
};

const characterMap = new Map();
const collect = (card, workTitle) => {
  const key = keyOf(card);
  const dna = dnaOf(card.body);
  if (!dna) return;
  const entry = characterMap.get(key) ?? { key, work: workTitle, dnas: new Map(), cards: 0 };
  if (!entry.work) entry.work = workTitle;
  entry.cards += 1;
  entry.dnas.set(dna.text, { count: (entry.dnas.get(dna.text)?.count ?? 0) + 1, kind: dna.kind });
  characterMap.set(key, entry);
};

for (const work of WORK_CATALOG) for (const card of work.anime ?? []) collect(card, work.title);
for (const work of ADULT_WORK_CATALOG) for (const card of work.anime ?? []) collect(card, work.title);
for (const work of ANIME_V73_WORKS) for (const card of work.anime ?? []) collect(card, work.title);
for (const work of ANIME_V73_ADULT_WORKS) for (const card of work.anime ?? []) collect(card, work.title);
for (const work of ANIME_V75_WORKS) for (const card of work.anime ?? []) collect(card, work.title);
for (const work of ANIME_V75_ADULT_WORKS) for (const card of work.anime ?? []) collect(card, work.title);
for (const work of ANIME_V92_WORKS) for (const card of work.anime ?? []) collect(card, work.title);
for (const work of ANIME_V92_ADULT_WORKS) for (const card of work.anime ?? []) collect(card, work.title);
for (const work of ANIME_V93_WORKS) for (const card of work.anime ?? []) collect(card, work.title);
for (const work of ANIME_V94_ADULT_WORKS) for (const card of work.anime ?? []) collect(card, work.title);
for (const work of ANIME_V95_ADULT_WORKS) for (const card of work.anime ?? []) collect(card, work.title);
for (const work of ANIME_V95_ROMANCE_WORKS) for (const card of work.anime ?? []) collect(card, work.title);
for (const work of ANIME_V96_WORKS) for (const card of work.anime ?? []) collect(card, work.title);
for (const work of ANIME_V96_ADULT_WORKS) for (const card of work.anime ?? []) collect(card, work.title);

const characters = [...characterMap.values()]
  .map(entry => {
    const [text, meta] = [...entry.dnas.entries()].sort((a, b) => b[1].count - a[1].count)[0];
    return {
      key: entry.key,
      name: koreanTable[entry.key] ?? entry.key.replace(/-/g, ' '),
      work: entry.work,
      kind: meta.kind,
      dna: text,
      cards: entry.cards
    };
  })
  .filter(entry => entry.key !== 'others')
  .sort((a, b) => a.work.localeCompare(b.work, 'ko') || a.name.localeCompare(b.name, 'ko'));

const source = `// 제작실 레퍼런스 데이터 — scripts/generate-studio-reference.mjs 가 생성한다. 직접 고치지 말 것.
// 성민 님 추가 지시(2026-12-09): 화풍별 접두·접미와 애니메 캐릭터 정본 묘사를 제작실에서 바로 복붙.
// 모든 문자열은 카탈로그(src/prompts*.js)에 실제로 들어 있는 문장에서 뽑았고, coverage는 그 화풍
// 카드 중 접두로 시작하고 접미를 포함하는 비율이다. 카드 본문을 새로 쓰지 않는다.

const STUDIO_STYLE_ASSETS = ${JSON.stringify(styleAssets, null, 2)};

const STUDIO_CHARACTER_DNA = ${JSON.stringify(characters, null, 2)};

if (typeof module !== 'undefined') module.exports = { STUDIO_STYLE_ASSETS, STUDIO_CHARACTER_DNA };
`;

writeFileSync(new URL('src/studio-reference.js', root), source);
console.log(JSON.stringify({
  styleAssets: styleAssets.map(a => ({ id: a.id, cards: a.cards, coverage: a.coverage })),
  characters: characters.length,
  byWork: [...new Set(characters.map(c => c.work))].length
}, null, 2));
