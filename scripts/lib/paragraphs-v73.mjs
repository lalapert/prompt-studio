// v73 카라 애니메 카탈로그 전용 문단(\n\n) 분해기.
//
// v73 파일은 생성기(scripts/generate-anime-v73.mjs)가 만든다. 생성기 안에서 문단을 잇는
// 두 자리(성인 컷 `adultCard` · 이관 카드 `migrated`)가 한 줄로 이어 붙여서, v84 문단 통일에서
// 빠진 283장(성인 263 · 이관 20)이 한 줄 통짜로 남았다. 이 파일이 그 두 자리의 규칙을 한곳에 둔다.
//
// 원칙(v84 §28과 같다): 단어·태그·문장·쉼표는 건드리지 않고, 문단 경계에서만 빈 줄을 넣는다.
// 그래서 `join('\n\n')` 결과를 공백 하나로 되돌리면 원문과 같아야 하고, 다르면 예외를 던진다.
//
// 문단 축(v73 8블록):
//   ① 화풍·품질 태그 ② 카메라 ③ 캐릭터 DNA ④ 배경·소품 ⑤ 의상·포즈 ⑥ 디테일
//   ⑦ 표정·조명 ⑧ 마무리·가드

const squeeze = text => text.replace(/\s+/g, ' ').trim();
const commas = text => (text.match(/,/g) ?? []).length;

function check(source, blocks) {
  const joined = squeeze(blocks.join(' '));
  if (joined !== squeeze(source)) {
    throw new Error(`문단을 되돌리면 원문과 달라짐: ${source.slice(0, 70)}`);
  }
  if (commas(blocks.join(' ')) !== commas(source)) {
    throw new Error(`쉼표 수가 달라짐: ${source.slice(0, 70)}`);
  }
  return blocks.map(block => block.trim()).filter(Boolean);
}

// 성인 컷(`adultCard`) — `화풍. 카메라. DNA. The setting is …. She is …, wearing …. The frame
// catches …. Her expression is …, and the light is …. <ambient> Dazzling rim lighting … no 3D look.`
export function splitAdultCard(body) {
  if (body.includes('\n\n')) return body;
  const styleEnd = body.indexOf('slight chromatic aberration.');
  const dna = body.indexOf(' An anime illustration of ');
  const setting = body.indexOf(' The setting is ');
  const outfit = body.indexOf(' She is ');
  const detail = body.indexOf(' The frame catches ');
  const expression = body.indexOf(' Her expression is ');
  const finish = body.indexOf(' Dazzling rim lighting');
  const marks = [styleEnd, dna, setting, outfit, detail, expression, finish];
  if (marks.some(index => index < 0) || !(styleEnd < dna && dna < setting && setting < outfit && outfit < detail && detail < expression && expression < finish)) {
    throw new Error(`성인 컷 문단 앵커를 찾지 못함: ${body.slice(0, 70)}`);
  }
  const styleCut = styleEnd + 'slight chromatic aberration.'.length;
  return check(body, [
    body.slice(0, styleCut),
    body.slice(styleCut, dna),
    body.slice(dna, setting),
    body.slice(setting, outfit),
    body.slice(outfit, detail),
    body.slice(detail, expression),
    body.slice(expression, finish),
    body.slice(finish)
  ]).join('\n\n');
}

// 이관 카드(`migrated`, CL-…) — 태그 묶음이 쉼표로 이어지고, `anime illustration of …`,
// `wearing …`, 카메라 한 절, 동작·배경 한 문장, 가드, 화풍 꼬리, 마감 순서다.
export function splitMigratedCard(body) {
  if (body.includes('\n\n')) return body;
  const dna = body.indexOf('anime illustration of ');
  const wearing = body.indexOf(' wearing ');
  const guard = body.indexOf('tasteful non-explicit framing');
  const tail = body.indexOf('top-tier 2D anime illustration');
  const finish = body.indexOf(' Dazzling rim lighting');
  if (dna < 0 || guard < 0 || tail < 0 || finish < 0 || !(dna < guard && guard < tail && tail < finish)) {
    throw new Error(`이관 카드 문단 앵커를 찾지 못함: ${body.slice(0, 70)}`);
  }
  const outfitStart = wearing > dna && wearing < guard ? wearing : guard;
  // 카메라 절: `A waist-height view …,` 처럼 대문자로 시작해 view/shot 을 품은 절.
  const cameraMatch = /(?:^|[.,]\s+)((?:A|An|The) [^,.]{0,48}\b(?:view|shot)\b)/.exec(body.slice(outfitStart, guard));
  if (!cameraMatch) throw new Error(`이관 카드 카메라 절을 찾지 못함: ${body.slice(0, 70)}`);
  const cameraStart = outfitStart + cameraMatch.index + cameraMatch[0].length - cameraMatch[1].length;
  const cameraEnd = body.indexOf(', ', cameraStart);
  if (cameraEnd < 0 || cameraEnd > guard) throw new Error(`이관 카드 카메라 절 끝을 찾지 못함: ${body.slice(0, 70)}`);
  const blocks = [
    body.slice(0, dna),
    body.slice(dna, outfitStart),
    body.slice(outfitStart, cameraStart),
    body.slice(cameraStart, cameraEnd + 1),
    body.slice(cameraEnd + 1, guard),
    body.slice(guard, tail),
    body.slice(tail, finish),
    body.slice(finish)
  ];
  return check(body, blocks).join('\n\n');
}

/** 두 템플릿을 문장 구조로 알아보고 문단을 넣는다. 이미 문단이 있으면 그대로 돌려준다. */
export function paragraphizeV73(body) {
  const text = String(body ?? '');
  if (!text || text.includes('\n\n')) return text;
  if (text.includes(' The setting is ') && text.includes(' Her expression is ')) return splitAdultCard(text);
  if (text.includes('anime illustration of ') && text.includes('tasteful non-explicit framing')) return splitMigratedCard(text);
  throw new Error(`v73 문단 규칙에 없는 본문: ${text.slice(0, 70)}`);
}
