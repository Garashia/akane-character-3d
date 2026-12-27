// 公開用ファイルを docs/ へ書き出す: node web/build.mjs
import { build } from 'esbuild';
import { cpSync, mkdirSync, rmSync, readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const web = dirname(fileURLToPath(import.meta.url)), out = join(web, '..', 'docs');
mkdirSync(out, { recursive: true });
for (const f of ['index.html', 'app.css', 'icon.svg']) cpSync(join(web, f), join(out, f));
for (const d of ['model']) { rmSync(join(out, d), { recursive: true, force: true }); cpSync(join(web, 'public', d), join(out, d), { recursive: true }); }
for (const d of ['lab', 'gallery']) if (existsSync(join(web, d))) { mkdirSync(join(out, d), { recursive: true }); for (const f of readdirSync(join(web, d))) if (!f.endsWith('.js')) cpSync(join(web, d, f), join(out, d, f), { recursive: true }); }
// 顔の試作一覧。設定画との重ね図 (private/) は載せない
{ const src = join(web, '..', 'facelab'), dst = join(out, 'facelab'); rmSync(dst, { recursive: true, force: true }); mkdirSync(dst, { recursive: true }); cpSync(join(src, 'index.html'), join(dst, 'index.html')); if (existsSync(join(src, 'ref'))) cpSync(join(src, 'ref'), join(dst, 'ref'), { recursive: true }); for (const r of readdirSync(join(src, 'runs'))) for (const f of readdirSync(join(src, 'runs', r))) if (f.endsWith('.jpg')) cpSync(join(src, 'runs', r, f), join(dst, 'runs', r, f)); }
// 版の印。中身が変わると変わる。ブラウザに古いファイルが残っても、違う印なら読み直される
const all = (d) => readdirSync(d, { withFileTypes: true, recursive: true }).filter((f) => f.isFile()).map((f) => join(f.parentPath, f.name)).sort(), h = createHash('sha256');
for (const f of [join(web, 'index.html'), join(web, 'app.css'), join(web, 'package.json'), ...all(join(web, 'src')), ...all(join(web, 'public', 'model')), ...(existsSync(join(web, 'lab')) ? all(join(web, 'lab')) : [])]) h.update(readFileSync(f));
const mark = h.digest('hex').slice(0, 8), { version } = JSON.parse(readFileSync(join(web, 'package.json'), 'utf8'));
for (const f of ['index.html', 'lab/index.html']) if (existsSync(join(out, f))) writeFileSync(join(out, f), readFileSync(join(out, f), 'utf8').replace(/((?:src|href)="[\w./-]+\.(?:js|css))"/g, `$1?v=${mark}"`));
writeFileSync(join(out, 'version.json'), JSON.stringify({ version, mark }) + '\n');
const entryPoints = { app: join(web, 'src', 'main.js') }; if (existsSync(join(web, 'lab', 'lab.js'))) entryPoints['lab/lab'] = join(web, 'lab', 'lab.js');
const r = await build({ entryPoints, outdir: out, bundle: true, minify: true, format: 'esm', target: 'es2022', legalComments: 'none', define: { __MARK__: JSON.stringify(mark), __VERSION__: JSON.stringify(version) }, metafile: true, nodePaths: [join(web, 'node_modules')] });
writeFileSync(join(out, '.nojekyll'), '');
for (const [k, v] of Object.entries(r.metafile.outputs)) console.log(k.split('/').slice(-2).join('/'), (v.bytes / 1024).toFixed(0) + ' KB');
