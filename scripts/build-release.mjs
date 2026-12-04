import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const stage = await mkdtemp(join(tmpdir(), 'yorktown-release-'));
const digest = (bytes) => createHash('sha256').update(bytes).digest('hex').slice(0, 12);

try {
  const packedPath = join(stage, 'yorktown.js');
  const executable = process.env.YORKTOWN_ESBUILD || 'npx';
  const prefix = process.env.YORKTOWN_ESBUILD ? [] : ['--yes', 'esbuild@0.25.10'];
  const run = spawnSync(executable, [
    ...prefix, 'src/app.mjs', '--bundle', '--entry-names=yorktown', '--minify',
    '--format=esm', '--legal-comments=inline', `--outfile=${packedPath}`,
  ], { cwd: root, stdio: 'inherit' });
  if (run.error) throw run.error;
  if (run.status !== 0) throw Error('The release bundle could not be built');

  const script = await readFile(packedPath);
  const css = await readFile(join(root, 'src/style.css'));
  const asset = `assets/yorktown.${digest(script)}.js`;
  const version = digest(Buffer.concat([script, css]));
  const pagePath = join(root, 'index.html');
  const page = await readFile(pagePath, 'utf8');
  const loader = /<script type="module" src="\.\/(?:src\/app\.mjs|assets\/yorktown\.[0-9a-f]{12}\.js)"><\/script>/;
  const style = /href="\.\/src\/style\.css(?:\?v=[0-9a-f]{12})?"/;
  const build = /(<meta name="yorktown-build" content=")[^"]+(" \/>)/;
  if (!loader.test(page) || !style.test(page) || !build.test(page)) {
    throw Error('The Yorktown entry page is missing a release tag');
  }
  const formatted = page.replace(loader, `<script type="module" src="./${asset}"></script>`)
    .replace(style, `href="./src/style.css?v=${digest(css)}"`)
    .replace(build, (_, left, right) => left + version + right);
  await writeFile(join(root, asset), script);
  const nextPage = join(root, '.index.release.tmp');
  await writeFile(nextPage, formatted);
  await rename(nextPage, pagePath);
  console.log(JSON.stringify({ asset, version, scriptBytes: script.length }));
} finally {
  await rm(stage, { force: true, recursive: true });
}
