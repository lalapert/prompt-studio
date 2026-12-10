// 카라선화(lineart) 8블록 재작성 라이브러리 (v89).
//
// 원칙 (2026-12-10 화수 님 지시 · PROMPT_WRITING_RULES §22·§28):
//  - 카드의 수위·포즈·의상·장면은 그대로 둔다. 문장을 새로 쓰지 않고 골격만 8블록으로 다시 세운다.
//  - 화풍 헤더·팔레트는 민티 00011/00012 확정 톤으로 바꾼다(`bold black ink`·`hard black ink shadows`·
//    `desaturated greys`·`Modest neckline` 폐지).
//  - 본문은 빈 줄(\n\n)로 끊은 8문단: ① 헤더 ② 카메라 3층 한 문장 ③ DNA ④ 의상·손·자세
//    ⑤ 표정(입·시선·고개) ⑥ 배경·여백 ⑦ 빛 1 + 반사면 1 + 팔레트 ⑧ 마감(잠금·`-text, -watermark`).

export const STYLE_MARK = 'masterpiece, very aesthetic, zidiusArt, modern Japanese pop-street anime illustration';

/** 민티 00011/00012 확정 톤 (하리 님 측 확정). */
export const MINT_TONE = 'crisp clean black ink lineart with sharp delicate contours and detailed eyelashes, clean flat cel shading with crisp sunlit diagonal shadows and subtle hair tone gradations';

/** 캐릭터 고정 DNA (§7-1). 카라선화 아오·시온·민티는 이 문장을 그대로 쓴다. */
export const DNA = {
  ao: 'Ao, a confident early-20s fashion model, dark-navy hair in a high ponytail with blunt bangs, hypnotic cobalt-blue spiral eyes, small cobalt-blue ear cuffs and a thin blue choker, curvy voluptuous figure with a large heavy bust, narrow waist and glamorous hourglass silhouette',
  sion: 'Sion, a calm reserved early-20s woman, mature female, chin-length silver-white layered bob with blunt bangs, hypnotic ice-cyan spiral eyes, black teardrop earrings and a studded black choker, curvy voluptuous figure with large breasts, a large heavy bust, narrow waist, wide hips and soft glamorous hourglass silhouette',
  minty: 'Minty, a playful mischievous early-20s adult woman, mature female, ash-mint hair in twin low buns with loose framing strands, hypnotic mint-green spiral eyes, a tiny star sticker on one cheek and black nails, slender build'
};

/** 캐릭터별 시그니처 색. */
export const SIGNATURE = { ao: 'cobalt-blue', sion: 'ice-cyan', minty: 'seafoam-mint' };

/** 아오·시온은 볼륨이 죽지 않도록 의상 핏을 첫 옷 문장에 붙인다(2026-12-10 화수 님 지시). */
export const VOLUME_CHARACTER = new Set(['ao', 'sion']);

const ACCENT_THING = {
  ao: 'the small cobalt enamel of her ear cuff',
  sion: 'the thin edge of her choker',
  minty: 'the star sticker on her cheek'
};

// ── 문장 다루기 ───────────────────────────────────────────────────────────────

const RATIO_CANON = 'Her proportions are 7.5 heads tall with a natural head size.';

export function normalizeGuards(body) {
  return body
    .replace(/her proportions are\s*(?:\d+(?:\.\d+)?|seven and a half)\s*heads?[^.]*\.?/gi, RATIO_CANON)
    .replace(/(?<!proportions are )\b(?:7\.5|seven and a half)\s*heads?[^.]*\.?/gi, RATIO_CANON)
    .replace(/(?<!with a )\bnatural head size\.?/gi, RATIO_CANON);
}

export function sentences(body) {
  return stripStyle(normalizeGuards(body))
    .split(/\n{2,}/)
    .flatMap(paragraph => paragraph.split(/(?<=[.!?])\s+(?=[A-Za-z"'“])/))
    .map(text => text.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
}

/** 화풍 헤더 조각만 지우고, 헤더에 붙어 있던 인물 묘사(`hypnotic … eyes, …`)는 살린다. */
export function stripStyle(body) {
  let text = body;
  const fragments = [
    /masterpiece,\s*very aesthetic,\s*zidiusArt,?\s*/gi,
    /modern Japanese pop-street anime illustration,?\s*/gi,
    /bold black ink (?:lineart|linework),?\s*/gi,
    /bright clean flat graphic cel shading with sharp white highlights(?: and explosive [a-z-]+ accents on a crisp bright white background)?,?\s*/gi,
    /flat graphic cel shading(?: with sharp white highlights)?(?: and explosive [a-z-]+ accents)?,?\s*/gi,
    /with (?:sharp white|white|edge) highlights(?: and explosive [a-z-]+ accents)?,?\s*/gi,
    /and explosive [a-z-]+ accents on a crisp bright white background,?\s*/gi,
    /on a (?:neutral )?grayscale palette,?\s*/gi,
    /with (?:mint-green|electric-cyan|cobalt-blue|seafoam-mint|neon-mint|ice-cyan) accents,?\s*/gi,
    /and (?:[a-z-]+) accents(?: on a [a-z ]+ palette)?\.?,?\s*/gi
  ];
  for (const fragment of fragments) text = text.replace(fragment, '');
  return text
    .replace(/([,.])(\s*[,.;:])+/g, '$1')
    .replace(/^[ \t,.;:]+/, '')
    .replace(/[ \t]{2,}/g, ' ');
}

const LOCK = /tasteful non-explicit[^.]*\.?/i;
const PALETTE = /(?:limited pop-art palette|on a grayscale palette|on a neutral grayscale palette)[^.]*\.?/i;
const SOLID = /Use solid ([a-z-]+) on ((?:the|a|an) [^,]+?)(?:, with|\.)/i;
const SURFACES_TAIL = /(?:Clean off-white and light cool gray\.?|with the other surfaces in [^.]*\.?)/i;
const RATIO_GUARD = /(?:heads tall|head size|heads (?:tall|high)|7\.5 heads|seven and a half heads)/i;
const STYLE_JUNK = /(?:bold black ink|ink linework|ink lineart|cel shading|zidiusArt|pop-street|sharp white highlights|explosive [a-z-]+ accents|crisp bright white background|grayscale palette|graphic cel|very aesthetic|masterpiece)/i;

/** 빛·여백만 말하는 상투 문장 — 새 빛 문장과 겹치므로 버린다. */
const JUNK_SENTENCE = /^(?:seven and a half(?: heads)?|7\.5(?: heads)?|natural head size|full body|portrait|close-up)[.,]?$/i;

const LIGHT_FILLER = /^(?:Cool light lies on the surfaces|Soft light fills the space|Hard light cuts the shapes|Warm light catches the edges|Even light keeps edges readable|A quiet light fills the room|Crisp overhead flash shadows)[.,]?$/i;

/** 캐릭터 외형(DNA) 문장 — 고정 DNA로 대체한다. */
const DNA_MARK = /(?:dark-navy hair in a high ponytail|silver-white layered bob|ash-mint hair in twin low buns|curvy voluptuous figure|hypnotic (?:cobalt-blue|ice-cyan|mint-green) spiral eyes|slender build)/i;

/** 문장 끝에 붙은 표정 절 — P4에서 떼어 5블록으로 옮긴다. */
const EXPRESSION_TAIL = /,\s*((?:with )?(?:an? |her )?[a-z\s-]{0,44}?(?:expression|smile|smirks?|grin|gaze|glance|lips|mouth|half-lidded eyes)[^.]*)$/i;

/** 카메라만 말하는 문장 — 새 카메라 3층 문장으로 대체한다. */
const CAMERA_ONLY = /\b(?:the camera|the lens|the frame|a low frame|a level frame|frame keeps|frames? her|cropped|close-up|close three-quarter|three-quarter view|eye-level|bust-up|waist-up|full body|editorial shot|fashion shot|portrait|from above|from below|shot from|view from|view includes|view sees|a level|viewer sees|the viewer)\b/i;

/** 문장 앞에 붙은 카메라 구 — 때어 낸 뒤 나머지 내용은 살린다. */
const CAMERA_LEAD = /^(?:[A-Za-z-]+\s+){0,4}?(?:three-quarter|side|rear|back|front|low|high|eye-level|close|full|waist-up|bust-up)[A-Za-z\s-]{0,42}?(?:view|angle|shot|frame|crop(?:ped)?)\b[^.]{0,60}?,\s+/i;

const OUTFIT = /\b(?:wears?|wearing|dressed|in a |in an |over a |under a |tucked into|buttoned|cuffs?|hem|neckline|skirt|trousers|jeans|dress|knit|shirt|blouse|tee|top|jacket|coat|blazer|cardigan|vest|hoodie|bra|bikini|swimsuit|boots|heels|sneakers|loafers|sandals|stockings|tights|socks|belt|scarf|gloves|apron|uniform|camisole|robe|pyjamas|pajamas|overalls|shorts|leggings|kimono|yukata|poncho|tank|sweater|sweatshirt|polo|gown|slacks|culottes|jumpsuit|coveralls|cargo|denim|linen|wool|satin|silk|leather|lace|chiffon|corduroy|tweed|fleece|terry|ribbed)\b/i;

const POSE = /\b(?:hands?|arms?|fingers?|elbows?|shoulders?|knees?|feet|foot|shoes?|boots?|heels?|legs?|thigh|stands?|standing|sits?|sitting|seated|kneels?|steps?|walks?|leans?|leaning|holds?|holding|rests?|resting|turns?|turned|swings?|grips?|gripping|presses|pressing|lifts?|lifting|raises?|lowering|rocking|balanced|weight|aims?|aiming|points?|pointing|waves?|reaches?|reaching)\b/i;

const CONTENT = /\b(?:nude|naked|bare|buttocks|thighs|chest|stomach|sprawled|lying|lies|kneeling|knees|hips|bosom)\b/i;

const EXPRESSION = /\b(?:smile|smiles|grin|smirk|laugh|lips?|mouth|expression|gaze|glance|glancing|brows?|blush|chin|stare|staring|wink|pout|tongue|teeth|fang|breath|jaw)\b/i;

const APPEARANCE = /\b(?:hair|bangs|bob|ponytail|bun|braid|curls|eyes|earrings?|choker|piercing|freckles?|tattoo|scar|silhouette|figure|bust|waist|hips|build|mature female|complexion|skin|spiral)\b/i;

// ── 파생 문장 만들기 ──────────────────────────────────────────────────────────

const frameOf = ratio => {
  const clean = (ratio ?? '9:16').replace(/\s*\(.*\)\s*/, '');
  const [w, h] = clean.split(':').map(Number);
  const dir = Number.isFinite(w) && Number.isFinite(h) && w > h ? 'horizontal' : Number.isFinite(w) && Number.isFinite(h) && w === h ? 'square' : 'vertical';
  return `${dir} ${clean} frame`;
};

const SHOT_PLAN = {
  closeup: { distance: 'an arm’s length away', lens: 'an 85mm', bottom: 'the base of her throat' },
  upper: { distance: 'two paces back', lens: 'an 85mm', bottom: 'her waistline' },
  full: { distance: 'four paces back', lens: 'a 50mm', bottom: 'both shoes and a strip of floor beneath them' },
  wide: { distance: 'across the room', lens: 'a 35mm', bottom: 'both shoes and the floor around them' }
};

const ANGLES = [
  { re: /low[- ]angle|from below|looking up|low frame/i, text: { low: 'below her chin, tilted a little up' } },
  { re: /high[- ]angle|from above|looking down|overhead|top[- ]down/i, text: { low: 'above her eye line, tilted gently down' } },
  { re: /rear|behind her|back view|over her shoulder|turned away/i, text: { low: 'a step behind her shoulder line, level' } },
  { re: /side view|profile/i, text: { low: 'level with her shoulder, square to her profile' } }
];

const TOP_END = ['just above the crown of her hair', 'a hand’s width above her hair', 'the top of her head with a little air above it'];

/** 장소 어휘 → 시점 근거 면(카메라 3층의 세 번째 층). */
const ANCHORS = [
  { re: /rooftop|terrace|balcony|parapet/i, text: 'the parapet’s flat top edge' },
  { re: /studio|backdrop|seamless/i, text: 'the seamless backdrop’s soft lower fold' },
  { re: /pool|tile|lane\b/i, text: 'the tile line at the water’s edge' },
  { re: /street|pavement|sidewalk|kerb|alley|lane\b/i, text: 'the kerb line along the pavement' },
  { re: /caf[eé]|counter|bar\b|table|booth/i, text: 'the counter’s front edge' },
  { re: /classroom|desk|lecture|library|shelf|shelves/i, text: 'the desk line running across the room' },
  { re: /window|glass|pane|mullion/i, text: 'the window’s horizontal transom' },
  { re: /gallery|museum|corridor|stairs?|staircase/i, text: 'the low wall’s straight top edge' },
  { re: /platform|station|train|bus stop|shelter/i, text: 'the platform’s painted edge line' },
  { re: /bed|sheet|mattress|sofa|couch|chair|bench|stool|pouf/i, text: 'the seat’s front rail' },
  { re: /lab|beaker|clinic|hospital|medical/i, text: 'the bench’s steel lip' },
  { re: /fitting|dressing|mirror|boutique|shop|store|arcade/i, text: 'the mirror frames and shelf edges' },
  { re: /rain|wet|puddle|water|bath|shower|river|sea/i, text: 'the wet ground under her feet' },
  { re: /bridge|railing|rail\b|catwalk|gantry/i, text: 'the rail’s top bar' }
];
const ANCHOR_FALLBACK = 'the pale wall’s low skirting line';

/** 장소 어휘 → 반사면(빛 1 + 반사면 1의 두 번째 층). */
const REFLECTIONS = [
  { re: /glass|window|pane|mirror/i, text: 'the glass behind her answers it as a pale doubled edge' },
  { re: /water|pool|bath|rain|wet|puddle/i, text: 'the water under her hands returns it as a broken sheen' },
  { re: /marble|polished|tile|floor|boards/i, text: 'the floor at her feet draws it into a long pale streak' },
  { re: /chrome|steel|metal|rail|rack|machine/i, text: 'the metal beside her keeps it as a thin bright line' },
  { re: /white|studio|paper|backdrop|seamless/i, text: 'the white surfaces bounce it back as a soft wash' },
  { re: /lamp|neon|sign|screen|monitor/i, text: 'the lit panel behind her gives it back as a small square' }
];
const REFLECTION_FALLBACK = 'the wall behind her takes it as a quiet second tone';

const hashOf = seed => {
  let hash = 0;
  for (let index = 0; index < seed.length; index += 1) hash = (hash * 31 + seed.charCodeAt(index)) % 100000;
  return hash;
};
const seedPick = (list, seed) => list[hashOf(seed) % list.length];

/** 하루 때 판정. */
export function timeOfDay(text) {
  if (/\b(?:studio|backdrop|seamless|softbox)\b/i.test(text)) return 'studio';
  if (/\b(?:night|midnight|neon|lamplit|dark|dusk|twilight|evening|late)\b/i.test(text)) return 'night';
  if (/\b(?:overcast|fog|mist|grey|gray|cloud|rain|wet)\b/i.test(text)) return 'grey';
  return 'sun';
}

function lightSentence(text, seed, anchor) {
  const time = timeOfDay(text);
  const pool = {
    studio: [
      `One soft key from the front edge drops a clean fall across ${anchor} and her shoulder, and the paper behind her keeps it as a flat bright field`,
      `One large light above and in front lays a wide even panel over ${anchor} and her shoulder, and the studio wall takes it as a pale wash`,
      `One cool key from her left runs a crisp edge down her arm and across ${anchor}, and the floor bounces a white pool back under her`
    ],
    night: [
      `One coloured sign throws a hard diagonal across ${anchor} and her shoulder, and the dark room holds it as a single bright bar`,
      `One lamp from the side cuts a thin line down her arm and over ${anchor}, and the glossy dark surfaces return it as one narrow streak`,
      `One lit panel behind her rims her shoulder and ${anchor} in a clean edge, and the shadowed room eats the rest of it`
    ],
    grey: [
      `One flat grey light from above lays an even fall over ${anchor} and her shoulders, and the pale surfaces answer it without a hard edge`,
      `One soft overcast sky fills from behind the lens and lights ${anchor} and her face evenly, and the damp ground picks it up as a dull shine`,
      `One low diffuse light through the haze touches ${anchor} and her sleeve, and the far surfaces fade into the same grey`
    ],
    sun: [
      `One low sun comes in from the side and lays a long crisp diagonal across ${anchor} and her shoulder, and the pale floor returns it as a soft bright band`,
      `One high sun cuts down past the edge of the roof and drops a hard shape over ${anchor} and her arm, and the bright wall beside her throws it back`,
      `One shaft of afternoon sun reaches ${anchor} and her shoulder through a gap in the frame, and the bright surfaces behind her carry it as a second glow`,
      `One bright sun from her right runs a clean edge along her sleeve and ${anchor}, and the standing surfaces bounce a wide wash back up`
    ]
  };
  return seedPick(pool[time], seed);
}

const airOf = text => {
  const time = timeOfDay(text);
  if (time === 'night') return 'clean quiet night air';
  if (time === 'grey') return 'clean soft grey air';
  if (time === 'studio') return 'clean dry studio air';
  return 'clean sunlit atmosphere';
};

/** 표정 태그를 입·시선·고개 문장으로 바꾼다(눈 표정 형용사 금지). */
function expressionSentence(text) {
  const mouth =
    /\bgrin\b/i.test(text) ? 'a grin pulls at one corner of her mouth'
      : /\bsmirk/i.test(text) ? 'one corner of her mouth stays lifted'
        : /\bsmil/i.test(text) ? 'her mouth keeps a soft, easy curve'
          : /\blaugh/i.test(text) ? 'her mouth is open around a laugh'
            : /\bpout/i.test(text) ? 'her lower lip pushes out a little'
              : /\btongue/i.test(text) ? 'the tip of her tongue shows between her teeth'
                : 'her lips stay closed';
  const gaze =
    /\b(down|notes|notebook|page|book|screen|phone|watch|label|plate|beaker|paper|letter)\b/i.test(text) ? 'her gaze rests on what her hands are doing'
      : /\b(away|window|street|distance|past|beyond|sky|horizon|station|road)\b/i.test(text) ? 'her gaze goes past the frame to the far side of the room'
        : /\b(viewer|lens|camera|straight)\b/i.test(text) ? 'her gaze comes straight down the lens'
          : 'her gaze settles a little past the lens';
  const head =
    /\btilt/i.test(text) ? 'her head tips a little to one side'
      : /\b(chin (?:lift|up|raised)|lifts her chin)\b/i.test(text) ? 'her chin comes up'
        : /\b(lowers? her head|tips? down|bowed)\b/i.test(text) ? 'her chin drops toward her collar'
          : 'her chin stays level';
  return `${mouth.charAt(0).toUpperCase()}${mouth.slice(1)}; ${gaze}, and ${head}.`;
}

/** 폐지된 목선 가드·과잉 수위 문구 정리(2026-12-10: `Modest neckline` 폐지). */
function softenGarment(sentence) {
  return sentence
    .replace(/[,\s]*with a modest neckline[^,.]*/gi, '')
    .replace(/\bmodest\s+/gi, '')
    .replace(/\s{2,}/g, ' ');
}

/** 외형 문장이 장면까지 먹었을 때 외형 절만 떼고 나머지를 돌려준다. */
function splitAppearance(sentence, force = false) {
  if (!force && sentence.length <= 200) return [sentence.replace(/[,\s]+$/, ''), ''];
  const clauses = sentence.split(/,\s+/);
  const head = [];
  for (const clause of clauses) {
    if (APPEARANCE.test(clause) || /^\s*(?:a|an|the)?\s*(?:curvy|glamorous|athletic|slim|tall|mature|young|petite)/i.test(clause)) head.push(clause);
    else break;
  }
  const rest = clauses.slice(head.length).join(', ').replace(/^[,\s]+/, '');
  return [head.join(', ').replace(/[,\s]+$/, ''), rest];
}

/** 의상 핏 보강 — 아오·시온의 볼륨이 죽지 않게 옷 문장에 핏을 붙인다. */
function withFit(sentence, key) {
  if (!VOLUME_CHARACTER.has(key)) return sentence;
  return sentence.replace(/(^|\.\s+)((?:She wears|Wearing|In) an? )/gi,
    (match, lead, verb) => (/fitted|fits|hugging|figure[- ]hugging|close across/i.test(sentence) ? `${lead}${verb}` : `${lead}${verb}fitted `));
}

/** 문장 끝의 표정 절을 떼어 5블록으로 넘긴다. */
function stripExpression(sentence, splits) {
  const match = sentence.match(EXPRESSION_TAIL);
  if (!match) return sentence;
  splits.push(match[1]);
  return sentence.slice(0, match.index).replace(/[,\s]+$/, '');
}

// ── 본문 → 8블록 ─────────────────────────────────────────────────────────────

const COLOR_NORMALIZE = { 'electric-cyan': 'ice-cyan', 'ice-blue': 'ice-cyan', 'mint-green': 'seafoam-mint', 'neon-mint': 'seafoam-mint', 'seafoam': 'seafoam-mint' };

export function accentOf(body, key) {
  const raw = body.match(/explosive ([a-z-]+) accents/i)?.[1] ?? body.match(/palette with ([a-z-]+) accents/i)?.[1] ?? body.match(/with ([a-z-]+) accents/i)?.[1] ?? body.match(/solid ([a-z-]+) on/i)?.[1];
  return SIGNATURE[key] ?? COLOR_NORMALIZE[raw] ?? raw ?? 'cobalt-blue';
}

/** 이미 8블록으로 손수 쓴 카드(카메라 3층·표정·빛·배경이 다 있는 카드)는 문장을 건드리지 않고 톤만 바꿔 끼운다. */
export function isConforming8(body) {
  const blocks = body.split('\n\n').map(block => block.trim()).filter(Boolean);
  if (blocks.length !== 8) return false;
  const [head, camera] = blocks;
  if (!/\d+\s?mm\b|\b(?:lens|frame|view|camera|cropped)/i.test(camera ?? '')) return false;
  if (!/\b(?:lips?|mouth|gaze|chin|head|eyes)\b/i.test(body)) return false;
  if (!/\b(?:light|lights|sun|sunlight|shadow|glow|glowing|lit|flash|spotlight|lamp|neon|gleam|sheen|beam|shaft|fixture|fixtures|rim|bright|dim)\b/i.test(body)) return false;
  return Boolean(head && /masterpiece/.test(head));
}

export function toneOnly({ body, id, ratio, key, adult = false }) {
  const accent = accentOf(body, key);
  const solid = body.match(SOLID)?.[2]?.trim().replace(/,\s*$/, '');
  const accentThing = solid ?? ACCENT_THING[key] ?? 'focal props';
  const blocks = body.split('\n\n').map(block => block.trim()).filter(Boolean);
  blocks.forEach((block, index) => { blocks[index] = cleanPhrases(block); });
  blocks[0] = `${STYLE_MARK}, ${MINT_TONE}, ${frameOf(ratio)}.`;
  let light = cleanTone(blocks[6]);
  if (/^$/.test(light)) light = 'The light sits soft on her shoulder and the nearest surface, with one clean reflection under it';
  if (!/[.?!]$/.test(light)) light = `${light}.`;
  const palette = `Quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear ${accent} accent on eyes, nails, and ${accentThing}, ${airOf(light)}.`;
  blocks[6] = `${light} ${palette}`.replace(/\s{2,}/g, ' ');
  const closing = adult ? '-text, -watermark' : 'Tasteful non-explicit framing, every garment stays fully in place and opaque. -text, -watermark';
  blocks[7] = `${cleanTone(blocks[7])} ${closing}`.replace(/\s{2,}/g, ' ').trim();
  return blocks.join('\n\n');
}

function cleanPhrases(text) {
  return text
    .replace(/in desaturated greys and bone white/gi, 'in neutral grey and bone white')
    .replace(/desaturated greys?/gi, 'neutral greys')
    .replace(/\s*Modest neckline with the chest fully covered, no visible cleavage\.?/gi, '')
    .replace(/\s*No signage lettering appears in the frame\.?/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function cleanTone(text) {
  return cleanPhrases(text)
    .replace(PALETTE, '')
    .replace(/Use solid [a-z-]+ on [^,]+(, with [^.]*)?\.?/gi, '')
    .replace(SURFACES_TAIL, '')
    .replace(/\btasteful non-explicit[^.]*\.?/gi, '')
    .replace(/desaturated greys?/gi, 'neutral greys')
    .replace(/\s{2,}/g, ' ')
    .replace(/^[\s,.;]+/, '')
    .trim();
}

export function rebuildBody({ body, id, title, shot, ratio, key, adult = false }) {
  const all = sentences(body);
  const accent = accentOf(body, key);
  const solid = body.match(SOLID)?.[2]?.trim().replace(/,\s*$/, '');
  const dna = DNA[key] ?? null;
  const guardSentences = [];

  const kept = [];
  const appearance = [];
  for (const sentence of all) {
    if (!sentence.trim()) continue;
    if (/^(?:Ao|Sion|Minty)[.,]?$/i.test(sentence)) continue;
    if (STYLE_JUNK.test(sentence)) continue;
    if (SOLID.test(sentence)) continue;
    if (SURFACES_TAIL.test(sentence)) continue;
    if (PALETTE.test(sentence)) continue;
    if (LIGHT_FILLER.test(sentence)) continue;
    if (JUNK_SENTENCE.test(sentence)) continue;
    if (dna && DNA_MARK.test(sentence)) continue;
    if (RATIO_GUARD.test(sentence)) {
      guardSentences.push(sentence.replace(/^[,\s]+/, '').replace(/[,\s]+$/, ''));
      continue;
    }
    if (LOCK.test(sentence)) {
      const specific = sentence.replace(LOCK, '').replace(/^[,\s]+/, '');
      if (specific.length > 8) guardSentences.push(specific);
      continue;
    }
    if (dna && !DNA_MARK.test(sentence) && !/\bshe\b/i.test(sentence) && APPEARANCE.test(sentence) && !OUTFIT.test(sentence) && !POSE.test(sentence)) {
      const [, tail] = splitAppearance(sentence, true);
      if (tail) kept.push(tail);
      continue;
    }
    if (!dna && appearance.length === 0 && APPEARANCE.test(sentence) && !OUTFIT.test(sentence) && !POSE.test(sentence)) {
      const [head, tail] = splitAppearance(sentence);
      if (head) appearance.push(head);
      if (tail) kept.push(tail);
      continue;
    }
    kept.push(sentence.replace(/[,\s]+$/, ''));
  }

  const outfit = [];
  const pose = [];
  const expression = [];
  const scene = [];
  const splits = [];
  let cameraPick = null;
  let expressionPick = null;
  let lightPick = null;
  const CAMERA_PICK = /\d+\s?mm\b|the lens|frame runs|cropped at|eye[- ]level (?:view|shot|frame|portrait)|from above|from below|a low frame|three-quarter view/i;
  const EXPRESSION_PICK = /\b(?:lips?|mouth|gaze|chin|eyes on|eyes (?:stay|stays|go|goes|drop|drops|rest|rests|hold|holds)|head (?:tips|turns|tilts))\b/i;
  const LIGHT_PICK = /\b(?:light|sunlight|sun|shadow|glow|lit|neon|lamp)\b/i;
  for (const rawSentence of [...new Set(kept)]) {
    let sentence = rawSentence;
    if (sentence.length < 3) continue;
    if (CAMERA_ONLY.test(sentence) && CONTENT.test(sentence)) {
      pose.push(sentence.replace(/[,\s]+$/, ''));
      continue;
    }
    if (CAMERA_ONLY.test(sentence)) {
      const trimmed = sentence.replace(CAMERA_LEAD, '').trim();
      if (trimmed.length < 18 || CAMERA_ONLY.test(trimmed) && trimmed.length < 40) {
        if (!cameraPick && CAMERA_PICK.test(sentence) && sentence.split(/\s+/).length >= 6) cameraPick = sentence.replace(/[,\s]+$/, '');
        continue;
      }
      sentence = trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
    }
    // 캐릭터 DNA가 없는 카드(others)는 외형 문장을 3블록으로 살린다.
    if (!dna && appearance.length && APPEARANCE.test(sentence) && !OUTFIT.test(sentence) && sentence.split(/\s+/).length <= 9) {
      appearance.push(sentence.replace(/[,\s]+$/, ''));
      continue;
    }
    if (!dna && appearance.length === 0 && APPEARANCE.test(sentence) && !OUTFIT.test(sentence)) {
      const [head, tail] = splitAppearance(sentence);
      if (head) appearance.push(head);
      if (tail) kept.push(tail);
      continue;
    }
    if (/\b(?:shot|view|portrait|frame|angle|crop)\b/i.test(sentence) && sentence.split(/\s+/).length <= 8 && !OUTFIT.test(sentence) && !CONTENT.test(sentence)) continue;
    // 이미 손으로 쓴 카메라·표정·빛 문장은 살린다.
    if (!cameraPick && CAMERA_PICK.test(sentence) && sentence.split(/\s+/).length >= 6 && sentence.split(/\s+/).length <= 40 && (/(?:\d+\s?mm|the lens|crop)/i.test(sentence) || sentence.split(/\s+/).length >= 11)) {
      cameraPick = sentence.replace(/[,\s]+$/, '');
      continue;
    }
    if (!OUTFIT.test(sentence) && /^(?:standing|sits|sitting|seated|leans|leaning|kneels|steps|walks|waits|pauses)\s+(?:on|at|in|beside|near|against|by|before|under|outside|inside|along|between)\b/i.test(sentence)) { scene.push(sentence); continue; }
    if (OUTFIT.test(sentence)) { outfit.push(stripExpression(sentence, splits)); continue; }
    if (EXPRESSION.test(sentence) && !POSE.test(sentence)) {
      if (!expressionPick && EXPRESSION_PICK.test(sentence)) { expressionPick = sentence.replace(/[,\s]+$/, ''); continue; }
      expression.push(sentence);
      continue;
    }
    if (POSE.test(sentence)) { pose.push(stripExpression(sentence, splits)); continue; }
    if (!lightPick && LIGHT_PICK.test(sentence) && !CONTENT.test(sentence) && !POSE.test(sentence) && sentence.split(/\s+/).length >= 7 && sentence.split(/\s+/).length <= 30) {
      lightPick = sentence.replace(/[,\s]+$/, '');
      continue;
    }
    scene.push(sentence);
  }

  const tidy = list => list
    .map(text => text.replace(/^[,\s]+/, '').replace(/\s+/g, ' ').trim())
    .filter(text => (text.match(/[A-Za-z]/g) ?? []).length > 2)
    .map(text => text.replace(/^[,.;:\s]+/, ''))
    .map(text => text.charAt(0).toUpperCase() + text.slice(1))
    .map(text => (/[.!?]$/.test(text) ? text : `${text.replace(/[,\s]+$/, '')}.`));
  const joinList = list => tidy(list).join(' ');

  const outfitText = outfit.length ? withFit(softenGarment(joinList(outfit)), key) : '';
  const poseText = joinList(pose);
  const guardText = guardSentences.join(' ');
  const expressionText = expressionPick
    ? (/[.!?]$/.test(expressionPick) ? expressionPick : `${expressionPick}.`)
    : expressionSentence(`${expression.join(' ')} ${splits.join(' ')} ${kept.join(' ')}`);
  const appearanceText = dna ?? appearance.join(', ');
  const accentThing = solid ?? ACCENT_THING[key] ?? 'the nearest painted edge behind her';

  const plan = SHOT_PLAN[shot] ?? SHOT_PLAN.upper;
  const angle = ANGLES.find(item => item.re.test(kept.join(' ')))?.text.low ?? 'level with her eyes';
  const fallbackPose = tidy([[...kept].sort((a, b) => b.length - a.length)[0] ?? ''])[0] ?? '';
  const paragraph4 = [outfitText, poseText, guardText].filter(Boolean).join(' ') || fallbackPose || 'She holds still in the middle of the frame.';
  let sceneText = joinList(fallbackPose ? scene.filter(sentence => !fallbackPose.startsWith(sentence.slice(0, 40))) : scene);
  const seed = (sceneText.length > 20 ? sceneText : `${title} ${sceneText}`).slice(0, 160);
  const topEnd = seedPick(TOP_END, seed);
  if (!sceneText) sceneText = seedPick([
    'Behind her the room stays bare and pale, with the far edge left open and empty.',
    'The space behind her runs clean and mostly empty, one plane of pale wall and the floor meeting without clutter.',
    'Behind her the setting stays quiet and uncluttered, with the far corner fading into the same pale tone.',
    'The background holds only the bare geometry of the place, its far end losing itself in pale light.',
    'Behind her the room recedes in plain surfaces, and the empty stretch above her head keeps the frame clean.'
  ], id);
  const anchor = ANCHORS.find(item => item.re.test(`${sceneText} ${poseText}`))?.text ?? ANCHOR_FALLBACK;
  const reflection = REFLECTIONS.find(item => item.re.test(`${sceneText} ${poseText}`))?.text ?? REFLECTION_FALLBACK;

  const camera = cameraPick
    ? (/crop|from [a-z’ ]+ to /i.test(cameraPick)
      ? `${cameraPick.replace(/[,.\s]+$/, '')}.`
      : `${cameraPick.replace(/[,.\s]+$/, '')}; the frame runs from ${topEnd} to ${plan.bottom}.`)
    : `The camera stands ${plan.distance}, ${angle}, with the flat compression of ${plan.lens}; the frame runs from ${topEnd} to ${plan.bottom}, and ${anchor} crosses behind her.`;

  const lightText = lightPick
    ? `${lightPick.replace(/[.!?]+$/, '')}, and ${reflection}`
    : lightSentence(`${title} ${sceneText}`, seed, anchor);
  const reflectionEcho = lightPick ? lightText.includes(reflection) : true;

  const palette = `Quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear ${accent} accent on eyes, nails, and ${accentThing}, ${airOf(`${title} ${sceneText}`)}${reflectionEcho ? '' : `; the same ${accent} sits on ${anchor}`}.`;

  const closing = adult
    ? '-text, -watermark'
    : 'Tasteful non-explicit framing, every garment stays fully in place and opaque. -text, -watermark';

  return [
    `${STYLE_MARK}, ${MINT_TONE}, ${frameOf(ratio)}.`,
    camera,
    appearanceText,
    paragraph4,
    expressionText,
    sceneText,
    `${lightText}. ${palette}`,
    closing
  ].map(block => block.replace(/\s*\.\s*\./g, '.').replace(/\s{2,}/g, ' ').trim()).join('\n\n');
}
