// 시노부 두 벌 통합 후속 — KOCHOU 13장의 장면 문장을 시노부 벌과 겹치지 않게 다시 쓴다.
// (통합으로 같은 캐릭터가 되면서 8단어 겹침이 드러난 카드들. 의상·표정·빛 블록만 손대고
//  카메라·배경 블록은 v90 고정표 그대로 둔다. 표정은 고정표도 함께 갱신한다.)
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const GUARD = 'tasteful non-explicit framing, every garment stays fully in place and opaque.';

const OUT = {
  G01: {
    outfit: 'A short-sleeve blouse in black silk, tailored trousers in black, violet ankle boots and a butterfly purple cord wound twice around her wrist. She crosses the planks toward the lens, one hand lowering a woven bag, the other brushing the tide-worn rail.',
    expr: 'Her lips stay flat and composed, her head tilts barely a degree, and her gaze gives nothing away.',
    light: `Late gold reaches a long way across the boards, and the far water goes white. Violet and butterfly purple hold the frame, and the seam of her sleeve takes the brightest edge. ${GUARD}`
  },
  G02: {
    outfit: 'A high-collared tunic in butterfly purple silk, a layered skirt in the same shade, black calf boots and a single violet band low on her wrist. She lowers herself onto the edge, one hand setting a pair of sandals down by the straps, the other smoothing her fringe aside.',
    expr: 'Her lips pinch a little as she looks past her own shoulder, and her eyes slide toward the doorway.',
    light: `A wide puddle holds the whole sky in flat white light and a haze of pollen. Violet and butterfly purple carry the picture, and one pale shoulder seam answers it. ${GUARD}`
  },
  G03: {
    outfit: 'A lace-up blouse in violet silk, a wrap skirt in butterfly purple, strapped violet sandals and a small butterfly purple pendant on a fine chain. She folds down cross-legged on the concrete, one hand setting a clipboard aside, the other opening palm up at her waist.',
    expr: 'She takes one short audible breath, chin tipped high, and squints into the glare.',
    light: `Cold daylight carries a green cast, and a steel drum lid throws the lamp back. Black and butterfly purple take the frame, with her belt as the one bright line. ${GUARD}`
  },
  G04: {
    outfit: 'A cropped knit top in violet silk, belted trousers in violet, butterfly purple ankle boots and a small butterfly purple brooch pinned at her collar. She stops mid-step, one hand raising a brass key ring to catch the sun, the other turning back her cuff.',
    expr: 'Her face stays easy, her chin dropping toward her collarbone, and her look drifts toward the window.',
    light: `A single iron ring flashes as low sun comes through the tall openings. Violet and black run through the room, and her wrist keeps the one bright note. ${GUARD}`
  },
  G05: {
    outfit: 'A wide-sleeved robe top in violet silk, high-waisted riding trousers in butterfly purple, black knee boots and a black brooch at her collar. She turns toward the window, a folded umbrella held against her hip, the other hand curled around a bag strap.',
    expr: 'A small smile shows her teeth, her head turning after a sound, and her eyes come to rest on the lens.',
    light: `Rain-cool air brightens the room, and a glass bottle by the step throws a spark. Butterfly purple and black hold the picture, and the strap of her shoe picks it up. ${GUARD}`
  },
  G06: {
    outfit: 'A sleeveless knit top in butterfly purple silk, a pleated black skirt, black ankle boots and a small butterfly purple pouch clipped to her belt. She steps sideways through the gap, one hand raising a wooden plaque, the other folded over her elbow.',
    expr: 'One corner of her mouth lifts, her chin dipping slightly, and her eyes wander to the bay window.',
    light: `Grey light falls from a high pane, and the carved wood keeps a low sheen. Violet and black settle the frame, and her lapel takes the shine. ${GUARD}`
  },
  G07: {
    outfit: 'A belted tunic in butterfly purple silk, wide-leg trousers in violet, flat butterfly purple slippers and a wide sash of the same colour at her waist. She crouches down on her heels, a horseshoe kept in one hand, the other resting just under her collar.',
    expr: 'Her lips part slightly, her chin drawing back, and her attention stays on her own hands.',
    light: `Steep light from the roof catches one iron ring. Black and violet fill the space, and the butterfly at the back of her head keeps the brightest note. ${GUARD}`
  },
  G08: {
    outfit: 'A belted robe top in black silk, a layered skirt in black, butterfly purple knee boots and a violet cord braided around one wrist. She settles sideways with her knees together, a folded net against her hip, one hand dusting off her knee.',
    expr: 'The corners of her mouth ease, her head turning over one shoulder, and her eyes stay fixed on the door.',
    light: `Green light sifts down between leaves, and grass heads glow at the border. Violet and butterfly purple hold the frame, and the knot at her waist takes the brightest edge. ${GUARD}`
  },
  G09: {
    outfit: 'A wrap blouse in black silk, a pleated skirt in violet, wrapped violet boots and a narrow violet ribbon tied at her throat. She waits with her shoulders dropped, a mug balanced on the chair arm near her hip, one hand resting on the door frame.',
    expr: 'She lets a slow breath out, her chin settling low, her gaze moving along the counter.',
    light: `Lamplight from one side pools on the polished table and comes back warm. Butterfly purple and black settle the room, and her cuff keeps the note. ${GUARD}`
  },
  G10: {
    outfit: 'A belted vest in violet silk, wide-leg trousers in black, violet calf boots and a broad violet sash around her waist. She sits back against the wall, a sketchbook held at her side, the other hand gripping the seat edge.',
    expr: 'She swallows a laugh before it lands, her chin angling to the light, her eyes half hidden under her lashes.',
    light: `A warm lamp on one side draws a bright line along the sill. Violet and black fill the attic, and her collar takes the shine. ${GUARD}`
  },
  G11: {
    outfit: 'A sleeveless tunic in black silk, loose shorts in violet, black low heels and a black cord braided at her wrist. She leans back on the wall, one hand holding a contact sheet up to the light, the other dropping loose at her side.',
    expr: 'A half smile pulls at her mouth, her chin pushes faintly forward, and her eyes go past the lens.',
    light: `Evening light lies flat on the table, and a ring left on the counter takes a spark. Butterfly purple and violet hold the picture, and her lapel answers it. ${GUARD}`
  },
  G12: {
    outfit: 'A belted bodice in violet silk, straight trousers in butterfly purple, butterfly purple strapped sandals and a violet pendant on a fine chain. She turns halfway from the waist, a wooden spoon lifted to the light, the other hand hanging open at her fingertips.',
    expr: 'A word stays half formed on her lips, her head turning from the light, her eyes on the floorboards.',
    light: `One cool window and one warm bulb, and a wet spoon bright against a cloth. Violet and black hold the frame, with the knot at her waist catching the light. ${GUARD}`
  },
  G13: {
    outfit: 'A sleeveless blouse in violet silk, loose shorts in butterfly purple, black wrapped boots and a small black pouch at her belt. She faces the lens squarely, one hand laid on a folded letter, the other pointing down at the path.',
    expr: 'A slight frown stays on her mouth, her chin tracking the line of moss, her eyes falling to her hands.',
    light: `Low sun reaches far through the stalks. Water cuts the light into pieces. Violet and butterfly purple hold the frame, and her wrist takes the brightest edge. ${GUARD}`
  }
};

const srcPath = 'src/prompts-anime-v73.js';
let text = readFileSync(new URL(srcPath, root), 'utf8');
const lockPath = 'scripts/data/anime-v73-scene-lock.mjs';
let lock = readFileSync(new URL(lockPath, root), 'utf8');

let done = 0;
for (const [suffix, next] of Object.entries(OUT)) {
  const id = `KA-KOCHOUG${suffix.slice(1)}`;
  const idAt = text.indexOf(`id: "${id}"`);
  if (idAt < 0) throw new Error(`${id} 없음`);
  const bodyAt = text.indexOf('body: "', idAt);
  const start = bodyAt + 'body: "'.length;
  let end = start;
  while (end < text.length) {
    if (text[end] === '\\') { end += 2; continue; }
    if (text[end] === '"') break;
    end += 1;
  }
  const raw = text.slice(start, end);
  const blocks = raw.split('\\n\\n');
  if (blocks.length !== 8) throw new Error(`${id} 블록 ${blocks.length}`);
  blocks[3] = next.outfit;
  blocks[4] = next.expr;
  blocks[6] = next.light;
  text = text.slice(0, start) + blocks.join('\\n\\n') + text.slice(end);

  // 고정표도 같은 문장으로(표정) + 새 제목(시노부 카라 18~30)
  const lockRe = new RegExp(`("${id}": \\{[^\\n]*?\\})`);
  const line = lock.match(lockRe);
  if (!line) throw new Error(`${id} 고정표 없음`);
  const serial = String(17 + Number(suffix.slice(1))).padStart(2, '0');
  let entry = line[1]
    .replace(/"title":"[^"]*"/, `"title":"시노부 카라 ${serial} · ${JSON.parse('"' + line[1].match(/"title":"([^"]*)"/)[1].split(' · ')[1] + '"')} · LoRA 0.5"`)
    .replace(/"expression":"[^"]*"/, `"expression":${JSON.stringify(next.expr)}`);
  lock = lock.replace(line[1], entry);
  done += 1;
}
writeFileSync(new URL(srcPath, root), text);
writeFileSync(new URL(lockPath, root), lock);
console.log(JSON.stringify({ cards: done }));
