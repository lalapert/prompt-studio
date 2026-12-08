// v74 1회성: PROMPT_CATALOG.colorline 에 애니·게임 캐릭터 4명(마키마·레제·시로코·제인 도)
// 일상 카드를 각 5장씩 다시 넣는다.
//
// 배경: v73 「화풍 경계 정리」에서 이 4명의 일상 20컷(CL-MK01~05·CL-RZ01~05·CL-SK01~05·
// CL-JD01~05)을 카라 애니메 규격으로 변환해 `src/prompts-anime-v73.js` 로 옮기면서 일반
// 색연필선화에는 `dain`·`hayun` 만 남았다. 그래서 화면의 색연필선화 배우 목록에 마키마·
// 레제·시로코·제인 도 그룹이 0장으로 남았다(2026-12-09 Min 님 비서 세린 님 요청).
//
// 이 스크립트는 옮겨 간 20컷과 ID가 겹치지 않는 새 카드(CL-MK06~10·CL-RZ06~10·
// CL-SK06~10·CL-JD06~10)를 색연필선화 규격으로 새로 쓴다. 카라 애니메로 옮긴 카드는
// 건드리지 않고, 성인 카탈로그에도 넣지 않는다(일반 모드 전용 일상 컷).
//
// 규격(PROMPT_WRITING_RULES §7-6 · CHECKPOINT_LORA_MATCHING §3)
//  - 헤더 `Colorful Line Art, masterpiece, very aesthetic, partially colored, color trace,
//    clean white paper background.` → 카메라 → DNA → 장면 → 포인트 컬러 →
//    `loose colored pencil contour lines with visible paper grain and soft graphite shading.`
//  - 일반 카드 잠금 문구와 목선 가드, 네거티브 없음, 전신·와이드에는 발 묘사(§11-6).
import { readFileSync, writeFileSync } from 'node:fs';

const path = new URL('../src/prompts.js', import.meta.url);
let source = readFileSync(path, 'utf8');

const HEAD = 'Colorful Line Art, masterpiece, very aesthetic, partially colored, color trace, clean white paper background. ';
const END = 'tasteful non-explicit framing, every garment stays fully in place and opaque, loose colored pencil contour lines with visible paper grain and soft graphite shading. Modest neckline with the chest fully covered, no visible cleavage.';
const body = text => `${HEAD}${text} ${END}`;

const MAKIMA = 'Makima, a composed woman in her late 20s with long straight strawberry-red hair in a low braid over one shoulder, pale gold eyes with fine rings around the pupils, a thin black choker, clean skin with no visible tattoos';
const REZE = 'Reze, a sly woman in her early 20s with dark purple hair gathered in a low bun, deep green eyes, a thin black choker with a small silver pull-pin ring, clean skin with no visible tattoos';
const SHIROKO = 'Shiroko, a quiet reserved young woman with long silver-white hair, soft wolf-ear tufts and a faint pale-blue halo floating above her head, bright blue eyes, clean skin with no visible tattoos';
const JANE = 'Jane Doe, a playful young woman with long ash-grey hair past her shoulders, a pair of grey animal ears standing up from her head and a long grey tail curling behind her, sharp red eyes, black fingerless gloves, clean skin with no visible tattoos';

const groups = {
  makima: [
    {
      id: 'CL-MK06',
      title: '마키마 (MAKIMA) 색연필 01 · 도서관 열람실 · 책을 덮고 턱을 괸',
      shot: 'closeup',
      ratio: '2:3 (832×1248)',
      category: '일상 화보',
      tags: ['일반', '색연필선화', 'MAKIMA', '도서관', '책', '낮', '클로즈업'],
      body: body(`A close view across a library reading table, ${MAKIMA}, she sits with a closed hardback lying flat under her right palm and her chin resting on the back of her left hand, a thin brass table lamp standing at the far corner of the table, the tall shelves behind her drawn as straight pale uprights, her eyes lifting out of the page straight into the lens, the camera at her seated eye height a step across the table, white daylight from the high windows lying flat on the tabletop, brick-red marking the book's spine and the edge of the lamp shade.`)
    },
    {
      id: 'CL-MK07',
      title: '마키마 (MAKIMA) 색연필 02 · 횡단보도 앞 · 접은 우산을 든',
      shot: 'full',
      ratio: '2:3 (832×1248)',
      category: '일상 화보',
      tags: ['일반', '색연필선화', 'MAKIMA', '횡단보도', '우산', '비갠뒤', '전신'],
      body: body(`An eye-level full view at a crosswalk after the rain, ${MAKIMA}, she stands at the kerb with a folded black umbrella held down at her side and her other hand in her coat pocket, a wet signal pole and a striped crossing drawn in clean outline ahead of her, the shopfronts on the far side left as pale flat shapes, her weight on her back foot and both heels set on the pavement, a strip of wet asphalt running under her low boots, the camera two paces back on the kerb at hip height, grey daylight spread evenly across the street, brick-red on the umbrella's tight folds and the signal's small lamp.`)
    },
    {
      id: 'CL-MK08',
      title: '마키마 (MAKIMA) 색연필 03 · 찻집 카운터 · 잔을 받침에 내려놓는',
      shot: 'upper',
      ratio: '2:3 (832×1248)',
      category: '일상 화보',
      tags: ['일반', '색연필선화', 'MAKIMA', '찻집', '찻잔', '오후', '상반신'],
      body: body(`A waist-high view across a small tea counter, ${MAKIMA}, she stands behind the counter and sets a pale porcelain cup down on its saucer with her fingertips still on the rim, her other hand steadying the pot's handle, a narrow shelf of tins climbing the wall behind her in loose outline, an apron over a dark high-necked blouse buttoned at the wrist, the camera level with the counter a step away, soft white light from the shop's front glass falling across the counter, brick-red touching the saucer's thin band and the tin labels.`)
    },
    {
      id: 'CL-MK09',
      title: '마키마 (MAKIMA) 색연필 04 · 우체국 창구 · 등기 봉투를 저울에 올리는',
      shot: 'upper',
      ratio: '2:3 (832×1248)',
      category: '일상 화보',
      tags: ['일반', '색연필선화', 'MAKIMA', '우체국', '봉투', '낮', '상반신'],
      body: body(`A chest-height view across a post office counter, ${MAKIMA}, she stands at the window and lays a registered envelope flat on the brass weighing pan, her left hand holding the flap closed, the counter's wooden divider and a rack of forms behind her drawn as thin outline, a grey coat over a white shirt with the collar closed, the clerk's grille and a row of stamp sheets lining the back wall, the camera at counter height one step back, even white light from the ceiling panels lying over the pan, brick-red running along the envelope's stripe and the pan's edge.`)
    },
    {
      id: 'CL-MK10',
      title: '마키마 (MAKIMA) 색연필 05 · 강변 산책로 · 난간에 기대 강을 보는',
      shot: 'wide',
      ratio: '2:3 (832×1248)',
      category: '일상 화보',
      tags: ['일반', '색연필선화', 'MAKIMA', '강변', '난간', '저녁', '와이드'],
      body: body(`A wide view along a riverside promenade, ${MAKIMA}, she stands with both forearms resting on a low stone railing and her shoulders turned a little toward the water, a paper cup set on the rail beside her elbow, the far bank's trees drawn as a single soft band and the bridge left in clean outline, her whole figure inside the frame with air above her head, both shoes flat on the paving and a strip of stone beneath them, the camera on the path three paces back at hip height, flat late-day light over the water, brick-red catching the cup's rim and the rail's top edge.`)
    }
  ],
  reze: [
    {
      id: 'CL-RZ06',
      title: '레제 (REZE) 색연필 01 · 동네 세탁소 · 건조기에서 빨래를 걷는',
      shot: 'upper',
      ratio: '2:3 (832×1248)',
      category: '일상 화보',
      tags: ['일반', '색연필선화', 'REZE', '세탁소', '빨래', '낮', '상반신'],
      body: body(`A waist-high view down a row of dryers in a small laundromat, ${REZE}, she stands at an open dryer with a folded towel in one hand and her other hand pulling a shirt from the drum, a plastic basket resting on the bench beside her knee, the machine fronts drawn as clean squares behind her, a worn bomber jacket over a striped tee, the camera at her shoulder height two steps away, white light from the ceiling tubes lying across the bench, burnt-orange marking the basket's rim and the towel's edge.`)
    },
    {
      id: 'CL-RZ07',
      title: '레제 (REZE) 색연필 02 · 주말 벼룩시장 좌판 · 값을 매기는',
      shot: 'full',
      ratio: '2:3 (832×1248)',
      category: '일상 화보',
      tags: ['일반', '색연필선화', 'REZE', '벼룩시장', '좌판', '낮', '전신'],
      body: body(`An eye-level full view between two trestle tables at a weekend flea market, ${REZE}, she stands behind her own table with a small brass clock in one raised hand and a roll of price tags in the other, folded clothes stacked square in front of her, the neighbouring stalls drawn as pale canopies down the row, her weight even on both feet, the toes of her boots at the table's edge and a strip of asphalt beneath them, the camera a step back in the walkway at chest height, flat white daylight under the canopies, burnt-orange on the price tags and the clock's face.`)
    },
    {
      id: 'CL-RZ08',
      title: '레제 (REZE) 색연필 03 · 철물점 진열대 · 나사를 고르는',
      shot: 'closeup',
      ratio: '2:3 (832×1248)',
      category: '일상 화보',
      tags: ['일반', '색연필선화', 'REZE', '철물점', '나사', '낮', '클로즈업'],
      body: body(`A close view over a hardware shop's drawer counter, ${REZE}, she leans in with a small paper bag open in her left hand and her right fingers lifting a screw out of a bin, the rows of labelled drawers rising behind her shoulder in loose outline, her eyes down on the bin and then lifting to the lens, a canvas jacket over a grey shirt, the camera just above the counter at her eye height, even white light from the shop's open front, burnt-orange along the drawer handles and the curl of the bag.`)
    },
    {
      id: 'CL-RZ09',
      title: '레제 (REZE) 색연필 04 · 옥상 빨랫줄 · 이불을 널며',
      shot: 'upper',
      ratio: '2:3 (832×1248)',
      category: '일상 화보',
      tags: ['일반', '색연필선화', 'REZE', '옥상', '빨랫줄', '오후', '상반신'],
      body: body(`A three-quarter view on a rooftop laundry line, ${REZE}, she reaches up to drape a folded quilt over the line with both hands, a bag of pegs at her hip and one peg already between her teeth, the water tank and the stairwell door drawn as straight pale shapes behind her, a short-sleeved shirt with the cuffs turned back, the camera at her chest height a step to the side, bright white light across the rooftop with the quilt's shadow on the concrete, burnt-orange on the quilt's stitching and the peg basket.`)
    },
    {
      id: 'CL-RZ10',
      title: '레제 (REZE) 색연필 05 · 한강 공원 계단 · 자전거를 세워 두고 앉아',
      shot: 'wide',
      ratio: '2:3 (832×1248)',
      category: '일상 화보',
      tags: ['일반', '색연필선화', 'REZE', '한강', '자전거', '낮', '와이드'],
      body: body(`A wide view at the foot of a riverside park stair, ${REZE}, she sits on the lowest step with a bicycle propped against the handrail beside her and both hands around its top tube, a paper cup resting on the step beside her knee, the river path and the bridge drawn as clean lines behind her, both sneakers on the paving with her heels on the next tread and a strip of concrete beneath them, the camera three paces back at hip height, flat white daylight over the path, burnt-orange touching the bicycle's frame and the cup.`)
    }
  ],
  shiroko: [
    {
      id: 'CL-SK06',
      title: '시로코 (SHIROKO) 색연필 01 · 아침 공원 음수대 · 물을 받는',
      shot: 'upper',
      ratio: '2:3 (832×1248)',
      category: '일상 화보',
      tags: ['일반', '색연필선화', 'SHIROKO', '공원', '음수대', '아침', '상반신'],
      body: body(`A waist-high view at a park drinking fountain in the early morning, ${SHIROKO}, she stands with both hands cupped under the spout while the water runs, a small towel over her shoulder, the low hedge and the empty path drawn as a pale band behind her, a pale blue track jacket zipped to the collar over a white tee, the camera a step back at her chest height, clean white morning light across the fountain's stone, mint marking the towel's stripe and the curve of the water.`)
    },
    {
      id: 'CL-SK07',
      title: '시로코 (SHIROKO) 색연필 02 · 한강 자전거길 · 자전거를 멈추고',
      shot: 'full',
      ratio: '2:3 (832×1248)',
      category: '일상 화보',
      tags: ['일반', '색연필선화', 'SHIROKO', '자전거길', '자전거', '낮', '전신'],
      body: body(`An eye-level full view on a riverside bicycle path, ${SHIROKO}, she stands astride a stopped bicycle with both hands on the handlebar and one foot down on the path, the other pedal raised, the guard rail and the far reeds drawn as thin outline behind her, both sneakers on the asphalt and a strip of path beneath them, the camera two paces ahead at her hip height, flat white daylight over the water, mint running along the bicycle's down tube and the cuff of her sock.`)
    },
    {
      id: 'CL-SK08',
      title: '시로코 (SHIROKO) 색연필 03 · 문구점 진열대 · 노트를 들여다보는',
      shot: 'closeup',
      ratio: '2:3 (832×1248)',
      category: '일상 화보',
      tags: ['일반', '색연필선화', 'SHIROKO', '문구점', '노트', '낮', '클로즈업'],
      body: body(`A close view along a stationery shop shelf, ${SHIROKO}, she holds a wire-bound notebook open at chest height with both hands and reads the first page, a basket of pens hanging beside her elbow, the stacked notebooks behind her shoulder drawn as pale rows, her eyes down on the page and then lifting to the lens, a pale blue track jacket over a white tee, the camera just past the shelf at her eye height, even white light from the shop's front, mint on the notebook's cover and the pen barrels.`)
    },
    {
      id: 'CL-SK09',
      title: '시로코 (SHIROKO) 색연필 04 · 동네 빵집 · 종이봉투를 두 손으로 받는',
      shot: 'upper',
      ratio: '2:3 (832×1248)',
      category: '일상 화보',
      tags: ['일반', '색연필선화', 'SHIROKO', '빵집', '봉투', '낮', '상반신'],
      body: body(`A chest-height view across a bakery counter, ${SHIROKO}, she takes a paper bag of bread with both hands and the bag's corner folds under her fingers, a tray of rolls and a small brass scale drawn in clean outline on the counter, a grey scarf wound to her chin under the open track jacket, the camera level with the counter a step back, warm flat white light from the shop's front glass, mint touching the bag's folded edge and the scale's pan.`)
    },
    {
      id: 'CL-SK10',
      title: '시로코 (SHIROKO) 색연필 05 · 호숫가 나무 데크 · 앉아 발을 늘어뜨린',
      shot: 'wide',
      ratio: '2:3 (832×1248)',
      category: '일상 화보',
      tags: ['일반', '색연필선화', 'SHIROKO', '호수', '데크', '오후', '와이드'],
      body: body(`A wide view from the side of a lakeside wooden deck, ${SHIROKO}, she sits on the edge with her palms flat on the planks behind her and both legs hanging above the water, a pair of sneakers set side by side beside her hip and her bare feet a little above the water's line with five toes on each foot, the rail and the far treeline drawn as a single pale band, her whole figure inside the frame with air above her head, the camera three paces along the deck at knee height, soft white light over the water, mint marking the toe of one sneaker and the rail's top edge.`)
    }
  ],
  jane: [
    {
      id: 'CL-JD06',
      title: '제인 도 (JANE DOE) 색연필 01 · 당구장 · 큐를 짚고 상대를 보는',
      shot: 'upper',
      ratio: '2:3 (832×1248)',
      category: '일상 화보',
      tags: ['일반', '색연필선화', 'JANE DOE', '당구장', '큐', '밤', '상반신'],
      body: body(`A waist-high view across a pool table, ${JANE}, she stands with the butt of a cue resting on the floor and both hands folded over its tip, a triangle of balls racked at the far end and a glass of soda on the rail beside her, the green baize and the hanging lamps drawn in clean outline behind her, a black top under a cropped grey utility jacket, the camera across the table at her chest height, low shaded white light over the baize, magenta marking the triangle's edge and the soda's straw.`)
    },
    {
      id: 'CL-JD07',
      title: '제인 도 (JANE DOE) 색연필 02 · 야시장 통닭집 앞 · 봉지를 든',
      shot: 'full',
      ratio: '2:3 (832×1248)',
      category: '일상 화보',
      tags: ['일반', '색연필선화', 'JANE DOE', '야시장', '통닭', '밤', '전신'],
      body: body(`An eye-level full view on a night market lane, ${JANE}, she stands at a chicken stall with a paper bag held open in one hand and a wooden skewer in the other, the stall's griddle and hanging lamps drawn as pale flat shapes behind her, her weight on one hip and both boots planted on the paving with a strip of lane beneath them, the camera two paces back at hip height, glowing white light from the stall's lamps over the lane, magenta on the hung lamps and the bag's fold.`)
    },
    {
      id: 'CL-JD08',
      title: '제인 도 (JANE DOE) 색연필 03 · 지하 상가 액세서리 가게 · 귀걸이를 들어 보는',
      shot: 'closeup',
      ratio: '2:3 (832×1248)',
      category: '일상 화보',
      tags: ['일반', '색연필선화', 'JANE DOE', '지하상가', '귀걸이', '실내', '클로즈업'],
      body: body(`A close view over a jewellery case in an underground arcade, ${JANE}, she holds a small hoop earring up between two fingers at eye level and tilts her head to look through it, the felt trays and the mirrored back of the case rising behind her shoulder, the black fingerless gloves on both hands, her eyes flicking from the hoop to the lens, the camera just above the glass at her eye height, cool white light from the arcade's tubes, magenta along the tray's felt edge and the hoop's rim.`)
    },
    {
      id: 'CL-JD09',
      title: '제인 도 (JANE DOE) 색연필 04 · 공원 농구장 철망 · 기대서',
      shot: 'upper',
      ratio: '2:3 (832×1248)',
      category: '일상 화보',
      tags: ['일반', '색연필선화', 'JANE DOE', '농구장', '철망', '낮', '상반신'],
      body: body(`A three-quarter view against the chain-link fence of a park basketball court, ${JANE}, she leans her shoulder on a fence post with one arm hooked through the mesh and a basketball resting on her hip under her other hand, the empty court and the goal drawn as thin outline behind her, a short jacket over a plain tee, the camera a step away at her shoulder height, flat white daylight across the court, magenta marking the basketball and the fence's taped edge.`)
    },
    {
      id: 'CL-JD10',
      title: '제인 도 (JANE DOE) 색연필 05 · 놀이공원 회전목마 앞 · 서서',
      shot: 'wide',
      ratio: '2:3 (832×1248)',
      category: '일상 화보',
      tags: ['일반', '색연필선화', 'JANE DOE', '놀이공원', '회전목마', '낮', '와이드'],
      body: body(`A wide view in front of a carousel in an amusement park, ${JANE}, she stands with her back half turned to the ride and both hands tucked into her jacket pockets, the painted horses and the striped canopy drawn as pale shapes behind her, her whole figure inside the frame with air above her head, both boots on the paved square and a strip of stone beneath them, the camera four paces back at hip height, soft white daylight under the canopy, magenta touching the canopy's stripe and the fencing post.`)
    }
  ]
};

function findArray(text, from, key) {
  const start = text.indexOf(`"${key}": [`, from);
  if (start < 0) throw new Error(`${key} 배열을 찾지 못했습니다`);
  const open = text.indexOf('[', start);
  let depth = 0;
  let inString = false;
  let escape = false;
  for (let i = open; i < text.length; i += 1) {
    const ch = text[i];
    if (inString) {
      if (escape) escape = false;
      else if (ch === '\\') escape = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') { inString = true; continue; }
    if (ch === '[') depth += 1;
    else if (ch === ']') {
      depth -= 1;
      if (depth === 0) return { start, close: i };
    }
  }
  throw new Error(`${key} 배열 끝을 찾지 못했습니다`);
}

const colorlineAt = source.indexOf('  "colorline": {');
if (colorlineAt < 0) throw new Error('colorline 섹션을 찾지 못했습니다');
const existing = new Function(source + '; return { PROMPT_CATALOG };')().PROMPT_CATALOG.colorline;
for (const key of Object.keys(groups)) {
  if (Object.hasOwn(existing, key) && existing[key].length) throw new Error(`${key} 그룹이 이미 있습니다`);
}
const allIds = new Set(Object.values(existing).flat().map(card => card.id));
for (const card of Object.values(groups).flat()) {
  if (allIds.has(card.id)) throw new Error(`${card.id} 가 이미 있습니다`);
}

const hayun = findArray(source, colorlineAt, 'hayun');
const indent = '    ';
const block = Object.entries(groups)
  .map(([key, cards]) => `,\n${indent}"${key}": ${JSON.stringify(cards, null, 2).split('\n').join('\n' + indent)}`)
  .join('');
source = source.slice(0, hayun.close + 1) + block + source.slice(hayun.close + 1);
writeFileSync(path, source);
console.log(`colorline에 ${Object.keys(groups).length}그룹 ${Object.values(groups).flat().length}장을 넣었습니다`);
