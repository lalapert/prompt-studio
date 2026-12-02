import { copyFileSync, mkdirSync, rmSync } from 'node:fs';

const output = new URL('../dist/', import.meta.url);
rmSync(output, { recursive: true, force: true });
mkdirSync(output);

for (const source of ['index.html', 'src/app.js', 'src/prompts.js']) {
  copyFileSync(new URL(`../${source}`, import.meta.url), new URL(source.split('/').at(-1), output));
}
