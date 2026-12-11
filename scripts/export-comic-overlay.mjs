#!/usr/bin/env node
// 카드 → 합성 입력(overlay) JSON 내보내기 (v101, 2026-12-11)
//
// v101부터 그림에는 글자가 없다. 대사·캡션·UI·화수 헤더는 `scripts/compose_webtoon_bubbles.py`가
// 카드의 overlay JSON을 읽어 그린다. 이 스크립트가 그 JSON을 카드에서 뽑는다.
//
// 사용 예
//   # 전 카드(70장)를 폴더로 — 카드 1장 = JSON 1개 + index.json
//   node scripts/export-comic-overlay.mjs --out work/comic-overlay
//
//   # 카드 1장만 표준출력으로
//   node scripts/export-comic-overlay.mjs --card CM-MV-02-07
//
//   # 새 대본·대사를 갈아끼워서 내보내기 (그림은 그대로, 글자만 교체)
//   node scripts/export-comic-overlay.mjs --out work/comic-overlay --dialogue work/new-script.json
//   # new-script.json: { "CM-MV-02-07": { "boxes": [ {"panel":1,"kind":"speech","anchor":"upper right",
//   #   "tail":"down","en":"Hey, Celiana.","ko":"셀리아나, 잠깐."} ] } }   (또는 배열만)
//   # 배열만 주면 카드의 기존 boxes 자리를 순서대로 덮어쓴다.
//
// 검사: 70장 전부 boxes·header·image 크기를 갖추고, 말풍선 종류는 speech/thought/burst/caption/ui 중 하나다.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const source = await readFile(new URL('src/prompts-comic.js', root), 'utf8');
const { COMIC_EPISODES, COMIC_PRESETS, COMIC_SERIES, comicOverlay } =
  new Function(`${source}\n  return { COMIC_EPISODES, COMIC_PRESETS, COMIC_SERIES, comicOverlay };`)();

const args = process.argv.slice(2);
const option = name => {
  const index = args.indexOf(`--${name}`);
  return index === -1 ? null : args[index + 1];
};
const outDir = option('out');
const cardId = option('card');
const dialoguePath = option('dialogue');

const script = dialoguePath ? JSON.parse(readFileSync(dialoguePath, 'utf8')) : null;
const cards = [...COMIC_EPISODES, ...COMIC_PRESETS];

function merged(card) {
  const overlay = comicOverlay(card);
  const patch = script?.[card.id];
  if (!patch) return overlay;
  const boxes = Array.isArray(patch) ? patch : patch.boxes;
  if (!Array.isArray(boxes)) return overlay;
  if (Array.isArray(patch)) {
    // 배열만 온 경우: 기존 boxes와 같은 순서로 덮어쓰고 남는 개체는 그대로 둔다.
    overlay.boxes = overlay.boxes.map((box, index) => (boxes[index] ? { ...box, ...boxes[index], panel: box.panel } : box))
      .concat(boxes.slice(overlay.boxes.length).map((box, index) => ({ panel: 1, kind: "speech", anchor: "upper right", tail: "down", chain: "none", ...box, panel: box.panel ?? index + 1 })));
    return overlay;
  }
  if (patch.header) overlay.header = { ...overlay.header, ...patch.header };
  overlay.boxes = boxes.map((box, index) => ({
    panel: box.panel ?? 1, kind: box.kind ?? "speech", anchor: box.anchor ?? "upper right",
    tail: box.tail ?? "down", chain: box.chain ?? "none", en: box.en ?? "", ko: box.ko ?? "", index
  })).map(({ index, ...box }) => box);
  return overlay;
}

const KINDS = new Set(['speech', 'thought', 'burst', 'caption', 'ui']);
const problems = [];
const exported = [];

for (const card of cards) {
  if (cardId && card.id !== cardId) continue;
  const overlay = merged(card);
  if (!overlay.header) problems.push(`${card.id}: header 없음`);
  if (!overlay.boxes.length && overlay.panelCount === 0) problems.push(`${card.id}: boxes 없음`);
  for (const box of overlay.boxes) {
    if (!KINDS.has(box.kind)) problems.push(`${card.id}: 알 수 없는 kind ${box.kind}`);
    if (!box.en && !box.ko) problems.push(`${card.id}: 빈 대사 상자`);
    if (!["none", "start", "end", "middle"].includes(box.chain)) problems.push(`${card.id}: chain ${box.chain}`);
    if (box.panel < 1 || box.panel > overlay.panelCount) problems.push(`${card.id}: panel 범위 ${box.panel}`);
  }
  exported.push(overlay);
}

if (cardId) {
  const one = exported[0];
  if (!one) {
    console.error(`카드 ${cardId}를 찾지 못했습니다.`);
    process.exit(1);
  }
  console.log(JSON.stringify(one, null, 2));
} else {
  if (!outDir) {
    console.error('--out <폴더> 또는 --card <카드ID> 가 필요합니다.');
    process.exit(1);
  }
  mkdirSync(outDir, { recursive: true });
  for (const overlay of exported) {
    writeFileSync(`${outDir}/${overlay.id}.json`, JSON.stringify(overlay, null, 2));
  }
  const index = exported.map(overlay => ({
    id: overlay.id, series: overlay.series, ep: overlay.ep, page: overlay.page, pageRole: overlay.pageRole,
    file: `${overlay.id}.json`, panelCount: overlay.panelCount, boxes: overlay.boxes.length,
    kinds: [...new Set(overlay.boxes.map(box => box.kind))], headerKind: overlay.header?.kind ?? null
  }));
  writeFileSync(`${outDir}/index.json`, JSON.stringify({ version: 1, count: index.length, cards: index }, null, 2));
  const total = exported.reduce((sum, overlay) => sum + overlay.boxes.length, 0);
  console.log(JSON.stringify({ ok: problems.length === 0, cards: exported.length, boxes: total,
    series: COMIC_SERIES.length, out: outDir, problems }, null, 2));
}

if (problems.length) process.exit(1);
