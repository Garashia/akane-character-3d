// 公開用ファイルを docs/ へ書き出す: node web/build.mjs
import { build } from 'esbuild';
import { cpSync, mkdirSync, rmSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const web = dirname(fileURLToPath(import.meta.url)), out = join(web, '..', 'docs');
mkdirSync(out, { recursive: true });
for (const f of ['index.html', 'app.css', 'icon.svg']) cpSync(join(web, f), join(out, f));
for (const d of ['model']) { rmSync(join(out, d), { recursive: true, force: true }); cpSync(join(web, 'public', d), join(out, d), { recursive: true }); }
for (const d of ['lab', 'gallery']) if (existsSync(join(web, d))) { mkdirSync(join(out, d), { recursive: true }); for (const f of readdirSync(join(web, d))) if (!f.endsWith('.js')) cpSync(join(web, d, f), join(out, d, f), { recursive: true }); }
// 顔の試作一覧。設定画との重ね図 (private/) は載せない
{ const src = join(web, '..', 'facelab'), dst = join(out, 'facelab'); rmSync(dst, { recursive: true, force: true }); mkdirSync(dst, { recursive: true }); cpSync(join(src, 'index.html'), join(dst, 'index.html')); for (const r of readdirSync(join(src, 'runs'))) for (const f of readdirSync(join(src, 'runs', r))) if (f.endsWith('.jpg')) cpSync(join(src, 'runs', r, f), join(dst, 'runs', r, f)); }
const entryPoints = { app: join(web, 'src', 'main.js') }; if (existsSync(join(web, 'lab', 'lab.js'))) entryPoints['lab/lab'] = join(web, 'lab', 'lab.js');
const r = await build({ entryPoints, outdir: out, bundle: true, minify: true, format: 'esm', target: 'es2022', legalComments: 'none', metafile: true, nodePaths: [join(web, 'node_modules')] });
writeFileSync(join(out, '.nojekyll'), '');
for (const [k, v] of Object.entries(r.metafile.outputs)) console.log(k.split('/').slice(-2).join('/'), (v.bytes / 1024).toFixed(0) + ' KB');
