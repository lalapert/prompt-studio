import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const output = new URL('dist/', root);
const tailwind = fileURLToPath(import.meta.resolve('tailwindcss/lib/cli.js'));
const css = execFileSync(process.execPath, [tailwind, '-i', './src/styles.css', '--minify'], {
  cwd: root,
  stdio: ['ignore', 'pipe', 'inherit']
});

let html = readFileSync(new URL('index.html', root), 'utf8');
const assets = [
  ['styles.css', css],
  ['prompts.js', readFileSync(new URL('src/prompts.js', root))],
  ['prompts-adult.js', readFileSync(new URL('src/prompts-adult.js', root))],
  ['prompts-wallpaper.js', readFileSync(new URL('src/prompts-wallpaper.js', root))],
  ['prompts-upload.js', readFileSync(new URL('src/prompts-upload.js', root))],
  ['prompts-anime-v73.js', readFileSync(new URL('src/prompts-anime-v73.js', root))],
  ['prompts-anime-v75.js', readFileSync(new URL('src/prompts-anime-v75.js', root))],
  ['prompts-anime-v92.js', readFileSync(new URL('src/prompts-anime-v92.js', root))],
  ['prompts-anime-v93.js', readFileSync(new URL('src/prompts-anime-v93.js', root))],
  ['prompts-anime-v94.js', readFileSync(new URL('src/prompts-anime-v94.js', root))],
  ['prompts-anime-v95.js', readFileSync(new URL('src/prompts-anime-v95.js', root))],
  ['prompts-anime-v96.js', readFileSync(new URL('src/prompts-anime-v96.js', root))],
  ['prompts-anime-v102.js', readFileSync(new URL('src/prompts-anime-v102.js', root))],
  ['prompts-anime-v103.js', readFileSync(new URL('src/prompts-anime-v103.js', root))],
  ['prompts-anime-v104.js', readFileSync(new URL('src/prompts-anime-v104.js', root))],
  ['prompts-anime-v105.js', readFileSync(new URL('src/prompts-anime-v105.js', root))],
  ['prompts-anime-v106.js', readFileSync(new URL('src/prompts-anime-v106.js', root))],
  ['prompts-anime-v108.js', readFileSync(new URL('src/prompts-anime-v108.js', root))],
  ['prompts-anime-v109.js', readFileSync(new URL('src/prompts-anime-v109.js', root))],
  ['prompts-anime-v110.js', readFileSync(new URL('src/prompts-anime-v110.js', root))],
  ['prompts-anime-v111.js', readFileSync(new URL('src/prompts-anime-v111.js', root))],
  ['prompts-anime-v112.js', readFileSync(new URL('src/prompts-anime-v112.js', root))],
  ['prompts-anime-v113.js', readFileSync(new URL('src/prompts-anime-v113.js', root))],
  ['prompts-anime-v114.js', readFileSync(new URL('src/prompts-anime-v114.js', root))],
  ['prompts-anime-v115.js', readFileSync(new URL('src/prompts-anime-v115.js', root))],
  ['prompts-anime-v116.js', readFileSync(new URL('src/prompts-anime-v116.js', root))],
  ['prompts-anime-v117.js', readFileSync(new URL('src/prompts-anime-v117.js', root))],
  ['prompts-oc-v76.js', readFileSync(new URL('src/prompts-oc-v76.js', root))],
  ['prompts-comic.js', readFileSync(new URL('src/prompts-comic.js', root))],
  ['prompts-format.js', readFileSync(new URL('src/prompts-format.js', root))],
  ['work-index.js', readFileSync(new URL('src/work-index.js', root))],
  ['studio-reference.js', readFileSync(new URL('src/studio-reference.js', root))],
  ['app.js', readFileSync(new URL('src/app.js', root))]
];

rmSync(output, { recursive: true, force: true });
mkdirSync(output);

for (const [name, content] of assets) {
  const extension = extname(name);
  const hash = createHash('sha256').update(content).digest('hex').slice(0, 12);
  const filename = `${name.slice(0, -extension.length)}.${hash}${extension}`;
  const reference = `"./${name}"`;
  if (!html.includes(reference)) throw new Error(`Missing asset reference for ${name}`);
  html = html.replace(reference, `"./${filename}"`);
  writeFileSync(new URL(filename, output), content);
}
writeFileSync(new URL('index.html', output), html);
