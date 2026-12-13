// 카라 애니메 v92 자체 평가 30지표 — 2026-12-10.
//
// ── ARCHIVED (2026-12-14, 핫픽스 PR) ──────────────────────────────────────────
// 이 감사는 v92 시점(기준 커밋 1d5d8f2)의 기대값에 묶여 있어, 그 뒤 배치가 카탈로그를
// 키울 때마다 「v73 장면 고정표 0/673」·「카탈로그 총량」·「기존 카드 본문 변경」·「검수 자동화」
// 지표가 구조적으로 실패합니다(PR #95 교차검수 P3-5: 25/30 이월, 기준값 노후).
// v92 이후 규격은 audit-v102~audit-v117(각 배치 100/100)과 audit-identity-v98(정본 87/87)이 맡으므로
// 이 파일은 **archive 표시**하고 기본 실행에서는 결과를 내지 않습니다(exit 0).
// PR #97 교차검수 P3-2: supersededBy에 실제로 통과하지 않는 감사(audit-kara-v100 27/30 exit 1)를
// 넣지 않습니다. 노후 감사(audit-kara-v91·v93·v95·v100·audit-v96-p2)는 별도 정비 대상입니다.
// 과거 기준으로 다시 돌려볼 때만 `--force`(필요하면 `--base <commit>`)를 붙입니다.
//
//   node scripts/audit-kara-v92.mjs            # 30지표 JSON
//   node scripts/audit-kara-v92.mjs --md       # 마크다운 표
//   node scripts/audit-kara-v92.mjs --skip-run # 검수 자동화(30번) 실행 생략
//   node scripts/audit-kara-v92.mjs --base 1d5d8f2  # 보존 지표 비교 기준 커밋(기본 v91)
//
// v91 감사(scripts/audit-kara-v91.mjs)는 「기존 카드를 한 장도 바꾸지 않는다」를 지표로 삼았다.
// v92는 반대로 ⑴ 호시노 문구·카메라 22장 수정 ⑵ 신규 카드 40장 추가가 지시 사항이므로,
// 지표를 v92 목표(6.5등신·신규 LoRA·원작 재현·성인 경계)로 다시 세운다.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { IDENTITY, MINOR_KEYS, dnaSentence, guardSentence } from './data/anime-identity.mjs';
import { ANIME_V73_SCENE_LOCK } from './data/anime-v73-scene-lock.mjs';
import { PUNCT_DEFECT, WORD_JOIN_TRACE } from './lib/wording.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const load = (source, names) => new Function(`${source}; return { ${names.join(', ')} };`)();
const args = process.argv.slice(2);
const force = args.includes('--force');
if (!force) {
  console.log(JSON.stringify({
    archived: true,
    audit: 'audit-kara-v92',
    archivedAt: '2026-12-14',
    reason: 'v92 시점 기준값(커밋 1d5d8f2)이 노후 — v73 장면 고정표·카탈로그 총량·기존 카드 본문 지표가 구조적으로 실패',
    supersededBy: ['audit-identity-v98', 'audit-v102', 'audit-v103', 'audit-v104', 'audit-v105', 'audit-v106',
      'audit-v108', 'audit-v109', 'audit-v110', 'audit-v111', 'audit-v112', 'audit-v113', 'audit-v114', 'audit-v115',
      'audit-v116', 'audit-v117'],
    // PR #98 교차검수 P3-1: `audit-kara-v100`은 클린 트리에서 30/30 exit 0로 통과한다.
    // 27/30은 `src/prompts-anime-v93.js`가 생성기 산출물 상태(드리프트)일 때만 재현되는 값이라 노후 감사 목록에서 뺀다.
    staleAudits: ['audit-kara-v91 (22/30)', 'audit-kara-v93 (25/30)', 'audit-kara-v95 (26/30)', 'audit-v96-p2 (exit 1)'],
    run: 'ARCHIVED — 결과를 보려면 --force (예: node scripts/audit-kara-v92.mjs --force --base 1811ec5)'
  }, null, 2));
  process.exit(0);
}
const baseIndex = args.indexOf('--base');
const BASE = baseIndex >= 0 ? args[baseIndex + 1] : (process.env.AUDIT_BASE || '1d5d8f2');
const skipRun = args.includes('--skip-run');

const CATALOGS = [
  ['src/prompts.js', ['PROMPT_CATALOG', 'WORK_CATALOG']],
  ['src/prompts-adult.js', ['ADULT_PROMPT_CATALOG', 'ADULT_WORK_CATALOG']],
  ['src/prompts-upload.js', ['UPLOAD_PROMPT_CATALOG']],
  ['src/prompts-wallpaper.js', ['WALLPAPER_CATALOG', 'WALLPAPER_ADULT_CATALOG']],
  ['src/prompts-anime-v73.js', ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']],
  ['src/prompts-anime-v75.js', ['ANIME_V75_WORKS', 'ANIME_V75_ADULT_WORKS']],
  ['src/prompts-anime-v92.js', ['ANIME_V92_WORKS', 'ANIME_V92_ADULT_WORKS']],
  ['src/prompts-oc-v76.js', ['OC_V76_ADULT']],
  ['src/prompts-comic.js', ['COMIC_EPISODES', 'COMIC_PRESETS']],
  ['src/prompts-format.js', ['FORMAT_CARDS']]
];

const walk = (value, out = []) => {
  if (Array.isArray(value)) value.forEach(item => walk(item, out));
  else if (value && typeof value === 'object') {
    if (typeof value.body === 'string') out.push(value);
    else Object.values(value).forEach(item => walk(item, out));
  }
  return out;
};

const git = (...command) => execFileSync('git', command, {
  cwd: new URL('.', root), encoding: 'utf8', maxBuffer: 256 * 1024 * 1024
});
const baseCards = new Map();
try {
  for (const [file, names] of CATALOGS) {
    let source;
    try {
      source = git('show', `${BASE}:${file}`);
    } catch {
      continue; // v92 모듈처럼 기준 커밋에 없던 파일은 비교 대상이 아니다.
    }
    for (const card of Object.values(load(source, names)).flatMap(value => walk(value))) {
      baseCards.set(`${file}|${card.id}`, card);
    }
  }
} catch (error) {
  console.error(`기준 커밋 ${BASE} 를 읽지 못했습니다: ${error.message}`);
  process.exit(2);
}

const headCards = new Map();
for (const [file, names] of CATALOGS) {
  for (const card of Object.values(load(read(file), names)).flatMap(value => walk(value))) {
    headCards.set(`${file}|${card.id}`, card);
  }
}

const v92 = load(read('src/prompts-anime-v92.js'), ['ANIME_V92_WORKS', 'ANIME_V92_ADULT_WORKS']);
const v73 = load(read('src/prompts-anime-v73.js'), ['ANIME_V73_WORKS', 'ANIME_V73_ADULT_WORKS']);
const v73General = v73.ANIME_V73_WORKS.flatMap(work => work.anime).filter(card => /^KA-[A-Z0-9]+G\d+$/.test(card.id));
const general = v92.ANIME_V92_WORKS.flatMap(work => work.anime);
const adult = v92.ANIME_V92_ADULT_WORKS.flatMap(work => work.anime);
const all = [...general, ...adult];
const everyCard = [...headCards.values()];
const blocks = card => card.body.split('\n\n');
const TAG_KEYS = {
  'raiden shogun': 'raiden-shogun', 'hoshimi miyabi': 'hoshimi-miyabi', 'jane doe': 'jane-doe',
  'burnice white': 'burnice-white', 'evelyn chevalier': 'evelyn-chevalier', 'astra yao': 'astra-yao',
  'the shorekeeper': 'the-shorekeeper', 'yor forger': 'yor-forger', "jeanne d'arc (alter)": 'jeanne-d-arc',
  'katsuragi misato': 'katsuragi-misato', 'tifa lockhart': 'tifa-lockhart', 'aerith gainsborough': 'aerith',
  'kusanagi motoko': 'kusanagi-motoko', 'faye valentine': 'faye-valentine', '2b': '2b', ubel: 'ubel',
  'shinobu kocho': 'shinobu-kocho', 'kochou shinobu': 'shinobu-kocho', 'kanroji mitsuri': 'kanroji-mitsuri',
  'ayanami rei': 'ayanami-rei', 'souryuu asuka langley': 'souryuu-asuka-langley', 'violet evergarden': 'violet-evergarden',
  'kurokawa akane': 'kurokawa-akane', 'hoshino ai': 'hoshino-ai', 'mikasa ackerman': 'mikasa-ackerman',
  'asuma toki': 'asuma-toki', 'misono mika': 'misono-mika', 'hayase yuuka': 'hayase-yuuka', aris: 'aris',
  'tsukatsuki-rio': 'tsukatsuki-rio', 'gotoh hitori': 'gotoh-hitori', 'nishikigi chisato': 'nishikigi-chisato',
  "zen'in maki": 'zen-in-maki', 'kugisaki nobara': 'kugisaki-nobara', 'niijima makoto': 'niijima-makoto',
  'artoria pendragon': 'artoria-pendragon', 'kitagawa marin': 'kitagawa-marin', 'hu tao': 'hu-tao',
  'ellen joe': 'ellen-joe', 'zero two': 'zero-two'
};
const keyOf = body => {
  const tag = String(body).match(/1girl, solo, ([^,]+)/);
  const raw = (tag ? tag[1] : '').toLowerCase().replace(/\\/g, '');
  return TAG_KEYS[raw] ?? raw.replace(/\s+/g, '-');
};
const entryOf = card => Object.values(IDENTITY).find(entry => card.body.includes(`An anime illustration of ${entry.en},`));

const sources = {
  app: read('src/app.js'),
  html: read('index.html'),
  loraDoc: read('CHECKPOINT_LORA_MATCHING.md'),
  reference: read('src/studio-reference.js')
};

// ── 1. 데이터 규격 ────────────────────────────────────────────────────────────
const eightBlocks = all.filter(card => blocks(card).length === 8).length;
const cameraOk = all.filter(card => {
  const camera = blocks(card)[1] ?? '';
  return /\d+mm/.test(camera) && /(top of her hair|crown of her head)/.test(camera) &&
    /(carrying the lens height|fixes the camera height)/.test(camera);
}).length;
const shotOk = all.filter(card => {
  const camera = (blocks(card)[1] ?? '').toLowerCase();
  return card.shot === 'full' || card.shot === 'wide' ? /both (shoes|boots)/.test(camera) : /(knee|thigh)/.test(camera);
}).length;
const uniqueSettings = new Set(all.map(card => blocks(card)[5])).size;

// ── 2. 호시노 6.5등신 ─────────────────────────────────────────────────────────
const PHRASE = 'a petite teenage girl with balanced 6.5-head anime proportions';
const identityOk = [
  IDENTITY.hoshino.identity.includes(PHRASE),
  IDENTITY.hoshino.lock.includes('balanced 6.5-head proportions'),
  IDENTITY.hoshino.figure === 'A petite light frame with balanced six-and-a-half-head proportions'
].filter(Boolean).length;
const hoshinoV73 = v73.ANIME_V73_WORKS.flatMap(work => work.anime).filter(card => card.id.startsWith('KA-HOSHINOG'));
const hoshinoFixed = hoshinoV73.filter(card => card.body.includes(PHRASE)).length;
const hoshinoTag = load(read('src/prompts.js'), ['WORK_CATALOG']).WORK_CATALOG
  .flatMap(work => work.anime ?? []).filter(card => /^HOSHINO\d+$/.test(card.id));
const hoshinoTagFixed = hoshinoTag.filter(card => card.body.includes('petite teenage girl with balanced 6.5-head anime proportions')).length;
const smallGirlLeft = everyCard.filter(card => /\ba small girl\b/i.test(card.body)).length;
const hoshinoHighAngle = [...hoshinoV73, ...general.filter(card => card.id.startsWith('KA-V92-HOSHINO'))]
  .filter(card => /from just above her brow|from a step above her|tipped downward|angled down/i.test(blocks(card)[1] ?? '')).length;
const lockMismatch = v73General.filter(card => {
  const lock = ANIME_V73_SCENE_LOCK[card.id];
  if (!lock) return true;
  const body = blocks(card);
  return card.title !== lock.title || card.tags?.[3] !== lock.tag || card.shot !== lock.shot ||
    body[1] !== lock.camera || body[4] !== lock.expression || body[5] !== lock.setting;
}).length;

// ── 3. 신규 LoRA 조합 ─────────────────────────────────────────────────────────
const loraSurfaces = [
  /고대비·분위기 테스트/.test(sources.app) && /화질미감강화_마스터피스 \(1\.0\) \+ 감성색감_멜랑콜리 \(0\.5\)/.test(sources.app),
  /마스터피스 1\.0 \+ 멜랑콜리 0\.5/.test(sources.html),
  /마스터피스 1\.0 \+ 멜랑콜리 0\.5/.test(sources.loraDoc) && /고대비·분위기 테스트/.test(sources.loraDoc),
  /고대비·분위기 테스트 마스터피스 1\.0 \+ 멜랑콜리 0\.5/.test(sources.reference)
].filter(Boolean).length;
const newLoraMeta = adult.filter(card => card.lora === 'LoRA 1.0 (마스터피스 1.0 + 멜랑콜리 0.5)').length;
const emphasisOk = all.filter(card => (card.body.match(/1\.\d+::/g) ?? []).length === 1).length;

// ── 4. 원작 재현 ──────────────────────────────────────────────────────────────
const kinds = new Map();
for (const card of general) {
  const name = entryOf(card)?.en ?? '?';
  const kind = card.tags[4];
  kinds.set(`${name}|${kind}`, (kinds.get(`${name}|${kind}`) ?? 0) + 1);
}
const kindCoverage = ['Hoshino', 'Shiroko', 'Aris', 'Misono Mika']
  .every(name => ['원작 의상', '원작 배경', '전투'].every(kind => (kinds.get(`${name}|${kind}`) ?? 0) >= 1));
const everyday = /\b(?:sleeveless|off-shoulder|cropped|tank top|choker|shorts|skirt|tee|cardigan|jeans|sneakers|ribbon|tunic|vest|bodice|blouse|shirt|dress|robe|boots|sweater|hoodie|top|trousers)\b/i;
const everydayOk = general.filter(card => everyday.test(blocks(card)[3] ?? '')).length;
const minorSexual = general.filter(card => /\b(?:voluptuous|large bust|heavy bust|bust line|cleavage|lingerie|naked|nude|topless)\b/i.test(card.body)).length;
const minorAdult = adult.filter(card => MINOR_KEYS.has(keyOf(card.body))).length;
const adultOriginal = adult.filter(card => card.tags.includes('원작 재현')).length;
const adultLevelOk = adult.filter(card => card.tags.filter(tag => /^L[4-6]$/.test(tag)).length === 1).length;
const genitalLeft = everyCard.filter(card => /\b(?:nipples?|areolas?|pussy|genitals?|genitalia|vulva|crotch|penis|vagina|cock|groin|pubic)\b/i.test(card.body)).length;
const arisOk = Boolean(IDENTITY.aris) && MINOR_KEYS.has('aris') && general.some(card => card.id.startsWith('KA-V92-ARIS'));

// ── 5. 문장 품질 ──────────────────────────────────────────────────────────────
const punctDefects = all.filter(card => PUNCT_DEFECT.test(card.body)).length;
const wordJoins = all.filter(card => WORD_JOIN_TRACE.test(card.body)).length;
const paragraphMissing = all.filter(card => !card.body.includes('\n\n')).length;

// ── 6. 무결성(기준 커밋 대비) ─────────────────────────────────────────────────
const baseIds = new Set(baseCards.keys());
const headIds = new Set(headCards.keys());
const removedIds = [...baseIds].filter(id => !headIds.has(id));
const addedIds = [...headIds].filter(id => !baseIds.has(id));
const changed = [...headCards].filter(([id, card]) => {
  const base = baseCards.get(id);
  return base && base.body !== card.body;
});
const changedHoshino = changed.filter(([id]) => id.includes('HOSHI')).length;

// ── 7. 검수 자동화 (실제 실행) ────────────────────────────────────────────────
const runNode = (file, extra = []) => {
  try {
    execFileSync('node', [file, ...extra], { cwd: new URL('.', root), encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
    return true;
  } catch {
    return false;
  }
};
const automation = { skipped: skipRun };
if (!skipRun) {
  automation.identity = runNode('scripts/verify-kara-identity.mjs');
  automation.v73 = runNode('scripts/verify-anime-v73.mjs');
  automation.lineart = runNode('scripts/verify-lineart-v89.mjs');
  automation.invariants = runNode('scripts/invariants.mjs');
  automation.build = (() => {
    try {
      execFileSync('npm', ['run', 'build'], { cwd: new URL('.', root), encoding: 'utf8', stdio: 'pipe' });
      return true;
    } catch { return false; }
  })();
  automation.tests = (() => {
    try {
      const output = execFileSync('npm', ['test'], { cwd: new URL('.', root), encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
      return { ok: true, pass: output.match(/ℹ pass (\d+)/)?.[1] ?? '?', fail: output.match(/ℹ fail (\d+)/)?.[1] ?? '0' };
    } catch (error) {
      const output = `${error.stdout ?? ''}${error.stderr ?? ''}`;
      return { ok: false, pass: output.match(/ℹ pass (\d+)/)?.[1] ?? '?', fail: output.match(/ℹ fail (\d+)/)?.[1] ?? '?' };
    }
  })();
}
const automationOk = !skipRun && automation.identity && automation.v73 && automation.lineart &&
  automation.invariants && automation.build && automation.tests.ok;

const metrics = [
  { group: '데이터 규격', name: 'v92 원작 재현 일반 카드', value: `${general.length}장(28)`, ok: general.length === 28 },
  { group: '데이터 규격', name: 'v92 원작 성인 카드', value: `${adult.length}장(12)`, ok: adult.length === 12 },
  { group: '데이터 규격', name: '8블록 구조', value: `${eightBlocks}/${all.length}`, ok: eightBlocks === all.length },
  { group: '데이터 규격', name: '카메라 3층 문장', value: `${cameraOk}/${all.length}`, ok: cameraOk === all.length },
  { group: '데이터 규격', name: 'shot↔크롭 정합', value: `${shotOk}/${all.length}`, ok: shotOk === all.length },
  { group: '데이터 규격', name: '배경 문장 고유성', value: `${uniqueSettings}/${all.length}`, ok: uniqueSettings === all.length },
  { group: '호시노 6.5등신', name: '정본 identity·lock·figure 문구', value: `${identityOk}/3`, ok: identityOk === 3 },
  { group: '호시노 6.5등신', name: 'v73 호시노 15장 새 문구', value: `${hoshinoFixed}/${hoshinoV73.length}`, ok: hoshinoFixed === hoshinoV73.length && hoshinoV73.length === 15 },
  { group: '호시노 6.5등신', name: 'prompts.js 호시노 태그 5장', value: `${hoshinoTagFixed}/${hoshinoTag.length}`, ok: hoshinoTagFixed === 5 },
  { group: '호시노 6.5등신', name: '전 카탈로그 a small girl', value: `${smallGirlLeft}건`, ok: smallGirlLeft === 0 },
  { group: '호시노 6.5등신', name: '호시노 하이앵글 카메라', value: `${hoshinoHighAngle}건(23장)`, ok: hoshinoHighAngle === 0 },
  { group: '호시노 6.5등신', name: 'v73 장면 고정표 불일치', value: `${lockMismatch}/${v73General.length}`, ok: lockMismatch === 0 && v73General.length === 675 },
  { group: '신규 LoRA', name: '레시피 안내 4곳(app·html·문서·제작실)', value: `${loraSurfaces}/4`, ok: loraSurfaces === 4 },
  { group: '신규 LoRA', name: 'v92 성인 카드 LoRA 1.0 메타', value: `${newLoraMeta}/${adult.length}`, ok: newLoraMeta === adult.length },
  { group: '신규 LoRA', name: 'Krea2 1.2:: 카드당 1회', value: `${emphasisOk}/${all.length}`, ok: emphasisOk === all.length },
  { group: '원작 재현', name: '캐릭터 4명 × 의상·배경·전투', value: kindCoverage ? '4/4명 3종' : '누락', ok: kindCoverage },
  { group: '원작 재현', name: '미성년 카드 일상 패션 어휘', value: `${everydayOk}/${general.length}`, ok: everydayOk === general.length },
  { group: '원작 재현', name: '미성년 카드 성적 어휘', value: `${minorSexual}/${general.length}`, ok: minorSexual === 0 },
  { group: '원작 재현', name: '성인 카드의 미성년 캐릭터', value: `${minorAdult}장`, ok: minorAdult === 0 },
  { group: '원작 재현', name: '성인 카드 원작 재현 태그·레벨', value: `원작 ${adultOriginal}/${adult.length} · 레벨 ${adultLevelOk}/${adult.length}`, ok: adultOriginal === adult.length && adultLevelOk === adult.length },
  { group: '안전 경계', name: '성기·유륜 어휘(전 카탈로그)', value: `${genitalLeft}건`, ok: genitalLeft === 0 },
  { group: '안전 경계', name: '미성년·학생 명단 확장', value: `${MINOR_KEYS.size}명(아리스 포함)`, ok: MINOR_KEYS.size === 35 && arisOk },
  { group: '문장 품질', name: '구두점 흔적', value: `${punctDefects}건`, ok: punctDefects === 0 },
  { group: '문장 품질', name: '단어 접합·중복어', value: `${wordJoins}건`, ok: wordJoins === 0 },
  { group: '문장 품질', name: '문단(\\n\\n) 누락', value: `${paragraphMissing}건`, ok: paragraphMissing === 0 },
  { group: '무결성', name: '기존 카드 삭제', value: `${removedIds.length}장`, ok: removedIds.length === 0 },
  { group: '무결성', name: '기존 카드 본문 변경', value: `${changed.length}장(호시노 ${changedHoshino})`, ok: changed.length === 20 && changedHoshino === 20 },
  { group: '무결성', name: '신규 카드 ID·제목 중복', value: `ID ${new Set(all.map(c => c.id)).size}/${all.length} · 제목 ${new Set(all.map(c => c.title)).size}/${all.length}`, ok: new Set(all.map(c => c.id)).size === all.length && new Set(all.map(c => c.title)).size === all.length },
  { group: '무결성', name: '카탈로그 총량', value: `${headCards.size}장(기준 ${baseCards.size} + ${addedIds.length})`, ok: headCards.size === baseCards.size + addedIds.length && addedIds.length === 40 },
  {
    group: '검수 자동화', name: 'verify 3종·불변식·빌드·테스트',
    value: skipRun ? '실행 생략(--skip-run)' : automationOk
      ? `위반 0 · 빌드 성공 · 테스트 ${automation.tests.pass}/${Number(automation.tests.pass) + Number(automation.tests.fail)}`
      : '실패',
    ok: automationOk
  }
];

const passed = metrics.filter(metric => metric.ok).length;
const score = Number(((passed / metrics.length) * 100).toFixed(1));
if (args.includes('--md')) {
  console.log('| # | 묶음 | 지표 | 측정값 | 판정 |');
  console.log('| --- | --- | --- | --- | --- |');
  metrics.forEach((metric, index) => {
    console.log(`| ${index + 1} | ${metric.group} | ${metric.name} | ${metric.value} | ${metric.ok ? '통과' : '실패'} |`);
  });
  console.log(`\n통과 ${passed}/${metrics.length} · 자체 점수 ${score} (기준 커밋 ${BASE})`);
} else {
  console.log(JSON.stringify({ metrics: metrics.length, passed, score, base: BASE, added: addedIds.length, table: metrics }, null, 2));
}
if (passed !== metrics.length) process.exitCode = 1;
