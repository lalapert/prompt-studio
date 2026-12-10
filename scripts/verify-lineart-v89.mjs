// 카라선화 970장 검수기 (v89) — 8블록·확정 톤·카메라 3층·시그니처 1색·옛 톤 0건.
//
//   node scripts/verify-lineart-v89.mjs           # 검사 (위반 있으면 exit 1)
//   node scripts/verify-lineart-v89.mjs --sample 3 # 카드 3장 본문 미리보기
import { readFileSync } from 'node:fs';

const ROOT = new URL('..', import.meta.url);
const read = file => readFileSync(new URL(`src/${file}`, ROOT), 'utf8');

const TONE = 'crisp clean black ink lineart with sharp delicate contours and detailed eyelashes, clean flat cel shading with crisp sunlit diagonal shadows and subtle hair tone gradations';
const HEAD = 'masterpiece, very aesthetic, zidiusArt, modern Japanese pop-street anime illustration, ';
const LOCK = 'Tasteful non-explicit framing, every garment stays fully in place and opaque.';
const OLD = /bold black ink|hard black ink|desaturated grey|limited pop-art palette|Modest neckline|sharp white highlights/i;
const SIGNATURE = { ao: 'cobalt-blue', sion: 'ice-cyan', minty: 'seafoam-mint' };
const DNA = {
  ao: 'Ao, a confident early-20s fashion model, dark-navy hair in a high ponytail with blunt bangs',
  sion: 'Sion, a calm reserved early-20s woman, mature female, chin-length silver-white layered bob',
  minty: 'Minty, a playful mischievous early-20s adult woman, mature female, ash-mint hair in twin low buns'
};

const load = (file, name) => new Function(`${read(file)}; return { ${name} };`)()[name];
const sets = [
  { label: '일반', groups: load('prompts.js', 'PROMPT_CATALOG').lineart, isAdult: false },
  { label: '성인', groups: load('prompts-adult.js', 'ADULT_PROMPT_CATALOG').lineart, isAdult: true },
  { label: '배경화면', groups: load('prompts-wallpaper.js', 'WALLPAPER_CATALOG').lineart, isAdult: false }
];

const problems = [];
const samples = [];
const sampleArg = process.argv.indexOf('--sample');
const wantSample = sampleArg > 0 ? Number(process.argv[sampleArg + 1] || 1) : 0;

for (const { label, groups, isAdult } of sets) {
  for (const [key, list] of Object.entries(groups)) {
    for (const card of list) {
      const push = reason => problems.push({ id: card.id, label, reason });
      const blocks = card.body.split('\n\n');
      if (blocks.length !== 8) push(`8블록 아님(${blocks.length})`);
      if (!blocks[0].startsWith(`${HEAD}${TONE}, `)) push('확정 톤 헤더 아님');
      if (!/, (?:vertical|horizontal|square) \d+:\d+ frame\.$/.test(blocks[0])) push('프레임 문장 없음');
      if (!/\d+\s?mm\b|\bthe lens\b|\bthe camera\b|frame runs|from [a-z’ ]+ to /i.test(blocks[1] ?? '')) push('카메라 3층 없음');
      if (blocks.some(block => !block.trim())) push('빈 블록');
      if (isAdult) {
        if (/tasteful non-explicit/i.test(card.body)) push('성인 카드 잠금 문구');
      } else {
        if ((card.body.match(/tasteful non-explicit framing/gi) ?? []).length !== 1) push('잠금 문구 1회 아님');
        if (!card.body.includes(LOCK)) push('잠금 문구 원문 아님');
      }
      if (!card.body.trimEnd().endsWith('-text, -watermark')) push('-text, -watermark 아님');
      if (OLD.test(card.body)) push('옛 톤 잔재');
      if (DNA[key]) {
        if (card.body.split(DNA[key]).length - 1 !== 1) push('DNA 1회 아님');
        if (!card.body.toLowerCase().includes(`quiet low-saturation pale cool-grey and soft ivory palette with one vivid crystal-clear ${SIGNATURE[key]} accent`)) push('시그니처 팔레트 아님');
        if (!/(?:large heavy bust|slender build)/.test(card.body)) push('볼륨 DNA 누락');
      }
      if (wantSample && samples.length < wantSample && card.id.endsWith('07')) samples.push({ id: card.id, label, key, body: card.body });
    }
  }
}

const total = sets.reduce((sum, set) => sum + Object.values(set.groups).flat().length, 0);
console.log(JSON.stringify({ ok: problems.length === 0, total, problems: problems.length, first: problems.slice(0, 20) }, null, 2));
for (const sample of samples) {
  console.log(`\n===== ${sample.id} (${sample.label}/${sample.key})\n${sample.body}`);
}
if (problems.length) process.exitCode = 1;
