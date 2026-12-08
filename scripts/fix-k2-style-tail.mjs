// v74 1회성: 카라 애니메(v73) 카드에 남아 있는 옛 화풍 꼬리 문장을 지운다.
//
// v73은 `top-tier 2D anime illustration, crisp delicate thin lineart, refined soft cel and
// airbrush shading, subtle film grain, slight chromatic aberration.` 규격 테일을 카드 끝에
// 덧붙이면서, 이미 꼬리로 갖고 있던 옛 문장
// `Clean cel-shaded anime rendering with crisp thin linework and soft airbrush shading,
// subtle film grain.` 을 지우지 않았다. 두 문장이 같은 렌더링(부드러운 셀 + 에어브러시 +
// 필름 그레인)을 두 번 말해 프롬프트가 중복된다.
//
// 이 스크립트는 그 옛 문장만 지운다. 잠금 문구·목선 가드·규격 테일·`-tag` 제외 태그는
// 한 글자도 바꾸지 않는다(카드 끝은 그대로 `-signature`).
import { readFileSync, writeFileSync } from 'node:fs';

const OLD = 'Clean cel-shaded anime rendering with crisp thin linework and soft airbrush shading, subtle film grain. ';

for (const file of ['prompts.js', 'prompts-adult.js']) {
  const path = new URL(`../src/${file}`, import.meta.url);
  const source = readFileSync(path, 'utf8');
  const removed = source.split(OLD).length - 1;
  writeFileSync(path, source.replaceAll(OLD, ''));
  console.log(`${file}: 옛 꼬리 문장 ${removed}곳 제거`);
}
