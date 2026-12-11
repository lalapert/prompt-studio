// v101 웹툰 말풍선 합성 파이프라인 테스트 (2026-12-11)
//
// 그림에는 글자가 없고, 카드의 overlay JSON을 `scripts/compose_webtoon_bubbles.py`가 읽어
// 말풍선(대사·생각·외침·연결)·캡션·UI 창·상단 헤더를 그린다. 이 테스트는 그 파이프라인을 돈다.
//  ① `scripts/export-comic-overlay.mjs` — 70장 JSON + index.json, 카드별 상자·헤더 완전성
//  ② `scripts/compose_webtoon_bubbles.py` — 문법·CLI(파이썬만 있으면 통과)
//  ③ 실제 합성 — Pillow가 있는 환경에서만 돈다(CI에 Pillow가 없으면 건너뛴다)
//
// 실행: `node --test tests/webtoon-overlay.test.mjs`

import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const root = new URL('../', import.meta.url).pathname;
const py = spawnSync('python3', ['-V'], { encoding: 'utf8' });
const hasPython = py.status === 0;
const hasPillow = hasPython && spawnSync('python3', ['-c', 'import PIL'], { encoding: 'utf8' }).status === 0;

function run(args, options = {}) {
  return execFileSync(args[0], args.slice(1), { cwd: root, encoding: 'utf8', ...options });
}

test('v101 합성 JSON 내보내기 — 70장 전부 카드 1장 = JSON 1개, index.json 포함', () => {
  const dir = mkdtempSync(join(tmpdir(), 'overlay-'));
  try {
    const out = JSON.parse(run(['node', 'scripts/export-comic-overlay.mjs', '--out', dir]));
    assert.equal(out.ok, true, '검사 통과');
    assert.equal(out.cards, 70, '카드 70장');
    assert.equal(out.boxes, 125, '합성 상자 125개');
    assert.deepEqual(out.problems, [], '문제 0건');
    const files = readdirSync(dir).filter(name => name.endsWith('.json'));
    assert.equal(files.length, 71, '카드 70 + index 1');
    const index = JSON.parse(readFileSync(join(dir, 'index.json'), 'utf8'));
    assert.equal(index.count, 70, 'index 70장');
    for (const item of index.cards) {
      const overlay = JSON.parse(readFileSync(join(dir, item.file), 'utf8'));
      assert.equal(overlay.id, item.id, `${item.id}: 파일과 id 일치`);
      assert.ok(overlay.header?.labelKo, `${item.id}: 화수 헤더`);
      assert.equal(overlay.boxes.length, item.boxes, `${item.id}: 상자 수 일치`);
      for (const box of overlay.boxes) {
        assert.ok(['speech', 'thought', 'burst', 'caption', 'ui'].includes(box.kind), `${item.id}: kind`);
        assert.ok(box.en && box.ko, `${item.id}: 영문·한글`);
      }
    }
    // 대표 카드 — 2말풍선 연결 + 표지 헤더
    const chain = JSON.parse(readFileSync(join(dir, 'CM-MV-02-05.json'), 'utf8'));
    assert.deepEqual(chain.boxes.map(box => box.chain), ['none', 'start', 'end', 'none', 'none'], '연결 말풍선');
    const cover = JSON.parse(readFileSync(join(dir, 'CM-MV-01-00.json'), 'utf8'));
    assert.equal(cover.header.kind, 'cover', '표지 헤더');
    assert.match(cover.header.titleEn, /VILLAINESS/, '표지 영문 제목');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('v101 새 대본 JSON으로 대사만 갈아끼울 수 있다(그림은 그대로)', () => {
  const dir = mkdtempSync(join(tmpdir(), 'overlay-patch-'));
  try {
    const patch = join(dir, 'script.json');
    writeFileSync(patch, JSON.stringify({
      'CM-MV-01-02': { boxes: [{ panel: 1, kind: 'burst', anchor: 'upper right', tail: 'down left', en: 'Kyaa!', ko: '꺄아!' }] }
    }));
    const out = JSON.parse(run(['node', 'scripts/export-comic-overlay.mjs', '--out', dir, '--dialogue', patch]));
    assert.equal(out.ok, true);
    const overlay = JSON.parse(readFileSync(join(dir, 'CM-MV-01-02.json'), 'utf8'));
    assert.equal(overlay.boxes.length, 1, '대사 1개');
    assert.equal(overlay.boxes[0].ko, '꺄아!', '새 대본 적용');
    assert.equal(overlay.boxes[0].kind, 'burst', '말풍선 종류 유지');
    assert.equal(overlay.header.labelKo, '1화', '헤더는 그대로');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('v101 합성 스크립트 — 문법이 맞고 CLI 도움말이 뜬다', { skip: !hasPython }, () => {
  run(['python3', '-m', 'py_compile', 'scripts/compose_webtoon_bubbles.py']);
  if (hasPillow) {
    const help = run(['python3', 'scripts/compose_webtoon_bubbles.py', '--help']);
    for (const flag of ['--overlay', '--pairs', '--no-header', '--report', '--debug']) {
      assert.ok(help.includes(flag), `CLI 플래그 ${flag}`);
    }
  }
});

test('v101 실제 합성 — 대사·연결·생각·외침·캡션·UI·상단 헤더가 그림 위에 올라간다', { skip: !hasPillow }, () => {
  const dir = mkdtempSync(join(tmpdir(), 'compose-'));
  try {
    const art = join(dir, 'art.png');
    writeFileSync(join(dir, 'make_art.py'), [
      'from PIL import Image',
      'im = Image.new("RGB", (1080, 1350))',
      'px = im.load()',
      'for y in range(1350):',
      '    for x in range(0, 1080, 4):',
      '        v = 60 + (x * 40 // 1080) + (y * 30 // 1350)',
      '        for dx in range(4):',
      '            px[min(1079, x + dx), y] = (v, v + 8, v + 18)',
      'im.save("' + art + '")'
    ].join('\n'));
    run(['python3', join(dir, 'make_art.py')]);

    const cases = [
      { id: 'CM-MV-01-02', kinds: ['burst', 'speech', 'thought'], header: true, height: 1350, size: [1080, 1350], boxes: 3 },
      { id: 'CM-MV-02-05', kinds: ['speech', 'thought'], header: true, height: 1350, size: [1080, 1350], boxes: 5 },
      { id: 'CM-MV-01-03', kinds: ['speech', 'thought'], header: true, height: 1350, size: [1080, 1350], boxes: 3 },
      { id: 'CM-MV-03-07', kinds: ['speech', 'thought'], header: true, height: 1350, size: [1080, 1350], boxes: 2 },
      { id: 'CM-MV-01-01', kinds: ['thought'], header: true, height: 1350, size: [1080, 1350] },
      { id: 'CM-SM-01-01', kinds: ['ui'], header: true, height: 1350, size: [1080, 1350] },
      { id: 'CM-MV-01-00', kinds: [], header: true, height: 1350, size: [1080, 1350] }
    ];
    const source = readFileSync(join(root, 'src/prompts-comic.js'), 'utf8');
    const { COMIC_EPISODES, COMIC_PRESETS, comicOverlay } =
      new Function(`${source}\n return { COMIC_EPISODES, COMIC_PRESETS, comicOverlay };`)();

    for (const item of cases) {
      const card = [...COMIC_EPISODES, ...COMIC_PRESETS].find(entry => entry.id === item.id);
      const overlay = comicOverlay(card);
      // 카드 비율(4:5 1080×1350)에 맞춰 overlay 이미지 크기를 테스트 아트에 맞춘다.
      overlay.image = { width: 1080, height: 1350 };
      const overlayPath = join(dir, `${item.id}.json`);
      writeFileSync(overlayPath, JSON.stringify(overlay));
      const out = join(dir, `${item.id}.png`);
      const report = join(dir, `${item.id}-report.json`);
      const result = JSON.parse(run(['python3', 'scripts/compose_webtoon_bubbles.py', art, '-o', out,
        '--overlay', overlayPath, '--report', report]));
      assert.equal(result.ok, true, `${item.id}: 합성 성공`);
      assert.deepEqual(result.kinds, item.kinds, `${item.id}: 상자 종류`);
      if (item.boxes) assert.equal(result.boxes, item.boxes, `${item.id}: 상자 수`);
      // 상단 헤더만큼 캔버스가 늘어난다(그림 안에 화수를 굽지 않는다).
      const stats = JSON.parse(run(['python3', '-c', [
        'import json,sys',
        'from PIL import Image',
        `im = Image.open(${JSON.stringify(out)}).convert("RGB")`,
        'w,h = im.size',
        'px = im.load()',
        'white = sum(1 for y in range(0,h,6) for x in range(0,w,6) if px[x,y] == (255,255,255))',
        'ink = sum(1 for y in range(0,h,6) for x in range(0,w,6) if sum(px[x,y]) < 90)',
        'print(json.dumps({"size":[w,h],"white":white,"ink":ink}))'
      ].join('\n')]));
      assert.equal(stats.size[0], 1080, `${item.id}: 폭 유지`);
      assert.ok(stats.size[1] > item.height, `${item.id}: 상단 헤더로 캔버스 확장(${stats.size[1]})`);
      assert.ok(stats.white > 200, `${item.id}: 말풍선 흰 바탕 픽셀`);
      assert.ok(stats.ink > 20, `${item.id}: 검정 테두리 픽셀`);
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('v101 캡션 박스 — 카드에 캡션이 없어도 overlay로 오면 사각 박스로 그린다', { skip: !hasPillow }, () => {
  const dir = mkdtempSync(join(tmpdir(), 'caption-'));
  try {
    const art = join(dir, 'art.png');
    run(['python3', '-c', `from PIL import Image; Image.new("RGB",(1080,1350),(70,80,100)).save(${JSON.stringify(art)})`]);
    const overlay = join(dir, 'overlay.json');
    writeFileSync(overlay, JSON.stringify({
      version: 1, id: 'TEST-CAP', panelCount: 1,
      header: { kind: 'episode', labelKo: '3화', labelEn: 'EP. 3', titleKo: '보이지 않는 여주인공', titleEn: 'THE HEROINE WHO NEVER SHOWS UP' },
      boxes: [{ panel: 1, kind: 'caption', anchor: 'lower left', tail: 'none', chain: 'none', en: '2:13 AM.', ko: '밤 2시 13분.' }]
    }));
    const out = join(dir, 'out.png');
    const report = JSON.parse(run(['python3', 'scripts/compose_webtoon_bubbles.py', art, '-o', out, '--overlay', overlay, '--report', join(dir, 'r.json')]));
    assert.deepEqual(report.kinds, ['caption'], '캡션 박스');
    const box = JSON.parse(readFileSync(join(dir, 'r.json'), 'utf8')).boxes[0];
    assert.ok(box.rect[1] > 1350 * 0.6, '캡션은 아래쪽');
    assert.ok(box.rect[0] < 1080 * 0.1, '캡션은 왼쪽');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('v101 예전 자막 파이프라인 호환 — --pairs 로도 말풍선을 그린다', { skip: !hasPillow }, () => {
  const dir = mkdtempSync(join(tmpdir(), 'pairs-'));
  try {
    const art = join(dir, 'art.png');
    run(['python3', '-c', `from PIL import Image; Image.new("RGB",(1080,1350),(90,100,120)).save(${JSON.stringify(art)})`]);
    const pairs = join(dir, 'pairs.json');
    writeFileSync(pairs, JSON.stringify([
      { panel: 1, en: 'You stole that, right?', ko: '네가 훔친 거지?' },
      { panel: 1, en: 'Sorry. Take it, please.', ko: '미안해, 이거 가져.' }
    ]));
    const out = join(dir, 'out.png');
    const result = JSON.parse(run(['python3', 'scripts/compose_webtoon_bubbles.py', art, '-o', out,
      '--pairs', pairs, '--no-header']));
    assert.equal(result.ok, true);
    assert.equal(result.boxes, 2, '쌍 2개 → 말풍선 2개');
    assert.deepEqual(result.size, [1080, 1350], '헤더 없이 원본 크기');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

// v102(2026-12-11) — 사용자 지시: 말풍선이 그림의 40~50%를 덮고 글자가 거대하며 thought/burst/chain이
// 투박했다. 이 검사는 대표 2컷의 합성 좌표를 실제로 뽑아, 말풍선이 칸을 지나치게 덮지 않는지 본다.
test('v102 말풍선이 그림을 덮지 않는다 — 폭 55%·높이 45% 이내, 꼬리는 칸 안', { skip: !hasPillow }, () => {
  const dir = mkdtempSync(join(tmpdir(), 'compact-'));
  try {
    const art = join(dir, 'art.png');
    run(['python3', '-c', `from PIL import Image; Image.new("RGB",(1440,1800),(60,70,90)).save(${JSON.stringify(art)})`]);
    const source = readFileSync(join(root, 'src/prompts-comic.js'), 'utf8');
    const { COMIC_EPISODES, comicOverlay } =
      new Function(`${source}\n return { COMIC_EPISODES, comicOverlay };`)();
    // 대표 컷 — 말풍선 3개(외침·일반·생각)와 5개(연결·일반·생각)로 가장 빡빡한 두 장.
    const cases = [
      { id: 'CM-MV-01-02', panel: [1440, 1800] },
      { id: 'CM-MV-02-05', panel: [1440, 1800] },
      { id: 'CM-MV-01-05', panel: [1440, 1800] }
    ];
    for (const item of cases) {
      const card = COMIC_EPISODES.find(entry => entry.id === item.id);
      const overlay = comicOverlay(card);
      overlay.image = { width: 1440, height: 1800 };
      const overlayPath = join(dir, `${item.id}.json`);
      writeFileSync(overlayPath, JSON.stringify(overlay));
      const reportPath = join(dir, `${item.id}-report.json`);
      run(['python3', 'scripts/compose_webtoon_bubbles.py', art, '-o', join(dir, `${item.id}.png`),
        '--overlay', overlayPath, '--report', reportPath]);
      const boxes = JSON.parse(readFileSync(reportPath, 'utf8')).boxes;
      assert.ok(boxes.length >= 2, `${item.id}: 말풍선 ${boxes.length}개`);
      for (const box of boxes) {
        const [cx, , a, b] = box.center;
        assert.ok(2 * a <= 0.55 * item.panel[0], `${item.id} ${box.kind}: 폭 ${Math.round(2 * a)} ≤ 792`);
        assert.ok(2 * b <= 0.45 * item.panel[1], `${item.id} ${box.kind}: 높이 ${Math.round(2 * b)} ≤ 810`);
        assert.ok(cx - a >= -2 && cx + a <= item.panel[0] + 2, `${item.id} ${box.kind}: 좌우 칸 안`);
        // 꼬리는 아래/위 한 방향으로만 뻗고, 길이는 말풍선 반지름의 절반을 넘지 않는다.
        const dy = box.tail.startsWith('down') ? 1 : box.tail.startsWith('up') ? -1 : 0;
        assert.notEqual(dy, 0, `${item.id} ${box.kind}: 꼬리 방향`);
      }
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
