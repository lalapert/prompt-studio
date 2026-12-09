// 문단 줄바꿈(\n\n) 포매터 — 프롬프트 본문을 의미 단위 블록으로 나눈다.
// 8블록 해부 기준(src/prompts-anime-v73.js): 화풍·태그 → 카메라 → 캐릭터·DNA →
// 의상·디테일 → 포즈·표정 → 배경·소품 → 조명·색감 → 마무리·가드.
// 규칙: 단어·태그·문장 내용은 그대로 두고 줄바꿈만 넣는다(문단 경계의 쉼표·공백만 정리).

const SENT = /(?<=\.)\s+/;
const COMMA = /(?<=,)\s+/;

const STOP = new Set(['she', 'he', 'the', 'her', 'his', 'him', 'they', 'them', 'this', 'that', 'these', 'those', 'frame', 'shot', 'view', 'light', 'hair', 'face', 'skin', 'eyes', 'lips', 'one', 'two', 'both', 'all', 'and', 'but', 'from', 'with', 'over', 'under', 'into', 'onto', 'behind', 'above', 'below', 'beside', 'inside', 'front', 'back', 'side', 'left', 'right', 'full', 'wide', 'high', 'low', 'close', 'only', 'still', 'quiet', 'calm', 'soft', 'warm', 'cool', 'clean', 'plain', 'bare', 'long', 'short', 'tall', 'small', 'large', 'deep', 'pale', 'dark', 'thin', 'she\'s', 'it', 'a', 'an', 'in', 'on', 'at', 'as']);

const AGE_START = /^(?:(?:an?|the) )?\d{2}-year-old|^(?:an?|the) (?:early|mid|late)[- ]\d0s/i;
const NAME_START = /^(?:[A-Z][A-Za-z'’.·-]{1,15}|[A-Z][A-Za-z'’.-]+(?: [A-Z][A-Za-z'’.-]+)*, (?:a|an|the) |an anime illustration of|an original character|the same adult woman)/;
const PERSON_START = /^(?:an?|the)(?: [\w'’.-]+){0,6} (?:woman|man|girl|boy|adult|model|character|figure)\b/;
const isName = t => {
  if (/^[A-Z][A-Za-z'’.·-]{1,15}$/.test(t)) return !STOP.has(t.toLowerCase());
  const first = t.split(/[,\s]/)[0];
  return /^[A-Z][A-Za-z'’-]{1,15}, (?:a|an|the)\b/.test(t) && !STOP.has(first.toLowerCase());
};
const CHAR_INTRO = t => AGE_START.test(t) || isName(t) || PERSON_START.test(t) || /^an anime illustration of/i.test(t) || /\b\d{2}-year-old\b|\b\d{3} ?cm\b/.test(t);

const STYLE = /(masterpiece|best quality|very aesthetic|NijiSIS|zidiusArt|@irt_5433|irt_5433 style|Colorful Line Art|Photorealistic|top-tier 2D|anime illustration|illustration|lineart|line art|ink line|cel shading|shading|film grain|chromatic aberration|highlights|\b1girl\b|\bsolo\b|art style|\bstyle\b|editorial photograph|fashion editorial|photo is taken)/i;

const DNA = /(\bwoman\b|\bwomen\b|\bman\b|\bgirl\b|\bboy\b|character|\bperson\b|\bmodel\b|figure|\btall\b|height|\d+ ?cm|\bhair\b|\beyes\b|bangs|jawline|\bskin\b|complexion|\bbust\b|waistline|\bwaist\b|\bhips\b|\blegs\b|thigh|\bchest\b|collarbone|shoulders?|\barms\b|\bface\b|features|\bbuild\b|proportions|breasts?|silhouette|beauty mark|\bmole\b|freckles|\bears\b|\bneck\b|fingers|\bnails\b|tattoo|\bage\b)/i;

const ACCESSORY = /\b(?:necklace|earrings?|ear cuffs?|choker|pendant|bracelet|rings?|cuffs?|brooch|hair clip|hairpin|beauty mark|mole|freckles|nails)\b/i;

const OUTFIT = /\b(wearing|wears|dressed|outfit|clothing|garment|uniform|shirts?|blouse|dresses?|skirt|trousers|pants|jeans|shorts|jackets?|coats?|blazer|sweater|knit|cardigan|hoodie|vest|tops?|crop top|tank top|camisole|bra|bikini|swimsuit|bodysuit|corset|robe|kimono|yukata|apron|suit|stockings|tights|socks|boots|heels|sandals|sneakers|loafers|gloves|scarf|hat|cap|beanie|belt|fabric|lace|satin|silk|linen|denim|leather|wool|velvet|tucked|hem|neckline|sleeves?|straps?|laced|buttoned|unbuttoned|zipped|collar)\b/i;

const POSE = /\b(standing|stands|sitting|sits|seated|kneeling|kneels|crouched|leaning|leans|lying|lies|reclining|sprawled|walking|walks|striding|turned|turns|turning|posed|posing|perched|weight on|one knee|both feet|bare feet|stockinged feet|hands?|arms?|hips?|knees?|legs?|feet|foot|thumbs?|wrists?|elbows?|forearms?|palms?|fingers|facing|holds?|holding|rests?|hooked|braced|planted|folded|posture|stance)\b/i;

const EXPR = /\b(smile|smiles|smirk|grin|gaze|gazes|expression|lips?|mouth|blush|flush|cheeks?|breath|half-lidded|lidded|glance|chin|frown|tears?|wistful|pensive|unbothered|sleepy)\b|\blooks? (?:at|down|up|back|away|toward)\b|\beyes (?:narrow|widen|lower|lift|close|cast)\b/i;

const SETTING = /\b(background|backdrop|behind|in front of|beside|beyond|against|inside|setting is|room|wall|street|alley|lane|floor|carpet|ground|bed|desk|bench|table|window|door|terrace|roof|sky|city|forest|garden|field|hall|kitchen|studio|lobby|stage|counter|rail|sill|doorway|corridor|stairs|path|beach|pool|shower|bath|closet|cell|study|office|classroom|shrine|gate|bridge|platform|scattered|nearby|surround|props?|curtain|shelves|shelf|mirror|nightstand|pillow|blanket|sheets?|towel|cup|bottle|books?|ledger|paper|tray|candle|torch|snow|rain|skyline|horizon|rooftop|pavement|flagstones|marble)\b/i;

const CAMERA = /(camera|lens|\bframe\b|crop|\bshot\b|angle|headroom|composition|viewpoint|\bview\b|pov|portrait|close-up|medium shot|full[- ]length|full[- ]body|wide cinematic|vertical|\bsquare\b|three-quarter|eye level|eye height|eye line|1:1|2:3|9:16|16:9|filled with|the image|the picture|the photo)/i;
const CAMERA_START = /^(?:the camera|the lens|the frame|the shot|the crop|the image|the picture|from (?:above|below|across|behind|the|just)|a (?:level|low|high|close|tight|wide|vertical|square|three-quarter|full|medium)\b|two (?:paces|steps)|three (?:paces|steps)|a few (?:paces|steps)|eye-level|eye level)/i;

const LIGHT = /(light|lighting|shadow|shadows|\bsun\b|sunlit|sunlight|daylight|lamplight|glow|palette|tones?|colou?r|bokeh|reflect|haze|\bhue\b|chrome|luminosity|illuminat|backlit|caustic|bright|\bdim\b|neon|spotlight|afterlight|ember)/i;

const FINISH_STRONG = /^(?:tasteful|dazzling rim lighting|no 3d look|her proportions are)/i;
const FINISH_SOFT = /^(?:natural head size|seven and a half|natural skin texture|one clearly visible face|clean ink contours|soft rofan manhwa rendering|the only colou?r|exactly one|five toes|her bare feet|her stockinged feet|modest neckline)/i;
const FINISH_INLINE = /(no 3d look|tasteful non-explicit|her proportions are 7\.5|clean ink contours|soft rofan manhwa rendering|the only colou?r on)/i;

function splitUnits(text) {
  const units = [];
  const sentences = text.split(SENT);
  sentences.forEach((sentence, si) => {
    const parts = sentence.split(COMMA);
    parts.forEach((part) => { if (part.trim()) units.push({ text: part, sentence: si }); });
  });
  return units;
}

function scene(t, previous) {
  if (CAMERA_START.test(t)) return 'CAMERA';
  if (OUTFIT.test(t)) return 'OUTFIT';
  if (ACCESSORY.test(t)) return 'DNA';
  if (isName(t)) return 'DNA';
  if (POSE.test(t)) return 'POSE';
  if (EXPR.test(t)) return 'EXPR';
  if (DNA.test(t)) return 'DNA';
  if (CAMERA.test(t)) return 'CAMERA';
  if (SETTING.test(t)) return 'SETTING';
  if (LIGHT.test(t)) return 'LIGHT';
  return previous ?? 'DNA';
}

function classify(units, startInStyle) {
  let inStyle = startInStyle;
  let finished = false;
  const cls = [];
  units.forEach((unit, i) => {
    const t = unit.text.trim();
    const late = i >= units.length * 0.6;
    let c;
    if (FINISH_STRONG.test(t) || FINISH_INLINE.test(t) || (late && FINISH_SOFT.test(t))) { finished = true; c = 'FINISH'; }
    else if (finished) c = 'FINISH';
    else if (inStyle) {
      if (unit.sentence > 0 || CHAR_INTRO(t) || i > 8) { inStyle = false; c = STYLE.test(t) ? 'STYLE' : scene(t, 'DNA'); }
      else c = 'STYLE';
    } else if (STYLE.test(t)) c = cls.length ? cls[cls.length - 1] : 'STYLE';
    else c = scene(t, cls.length ? cls[cls.length - 1] : 'DNA');
    cls.push(c);
  });
  return { cls, inStyle };
}

const band = c => (c === 'EXPR' ? 'POSE' : c);
const family = c => (c === 'DNA' || c === 'OUTFIT' || c === 'POSE' ? 'char' : c === 'SETTING' || c === 'CAMERA' || c === 'LIGHT' ? 'scene' : c);

/**
 * @param {string} text 프롬프트 본문(문단 기호가 없거나 있어도 무방)
 * @param {{inStyle?: boolean}} [options] 문단 첫 조각이 화풍 헤더인지 여부
 */
export function paragraphize(text, options = {}) {
  const trimmed = text.trim();
  const units = splitUnits(trimmed);
  const { cls } = classify(units, options.inStyle ?? true);
  const blocks = [];
  units.forEach((unit, i) => {
    const b = band(cls[i]);
    const last = blocks[blocks.length - 1];
    if (last && last.band === b) last.units.push(unit.text);
    else blocks.push({ band: b, units: [unit.text] });
  });
  // 같은 계열 안에서 아주 짧은 블록은 앞 블록에 붙인다.
  const merged = [];
  blocks.forEach(block => {
    const prev = merged[merged.length - 1];
    const len = block.units.join(' ').length;
    if (prev && prev.band === block.band) { prev.units.push(...block.units); return; }
    if (prev && family(prev.band) === family(block.band) && len < 90 && prev.units.join(' ').length < 200) {
      prev.units.push(...block.units);
      return;
    }
    merged.push({ band: block.band, units: [...block.units] });
  });
  // 이름·표정처럼 한 조각만 떨어진 아주 짧은 블록은 앞뒤 블록에 붙인다.
  const glued = [];
  merged.forEach((block, i) => {
    const len = block.units.join(' ').length;
    const prev = glued[glued.length - 1];
    const next = merged[i + 1];
    if (family(block.band) === 'char' && len < 45) {
      if (prev && family(prev.band) === 'char') { prev.units.push(...block.units); return; }
      if (next && family(next.band) === 'char') { next.units.unshift(...block.units); return; }
      if (prev && prev.band !== 'FINISH' && prev.band !== 'STYLE') { prev.units.push(...block.units); return; }
    }
    if (prev && prev.band === block.band) { prev.units.push(...block.units); return; }
    glued.push({ band: block.band, units: [...block.units] });
  });
  return glued.map(b => b.units.join(' ')).filter(Boolean).join('\n\n');
}

/** 문단 기호를 되돌려 원문과 같은지 확인할 때 쓴다(공백만 다르고 글자는 같아야 한다). */
export function unparagraphize(text) {
  return text.replace(/\n\n/g, ' ');
}

export const __internal = { splitUnits, classify, band, family };
