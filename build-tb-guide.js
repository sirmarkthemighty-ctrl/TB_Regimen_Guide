#!/usr/bin/env node
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

process.env.BROWSERSLIST_IGNORE_OLD_DATA = '1';

const ROOT = __dirname;
const SRC = path.join(ROOT, 'tb-regimen-src');
const OUT = path.join(ROOT, 'tb-regimen-guide.html');
const TOOLS = path.join(process.env.LOCALAPPDATA || os.homedir(), 'med-apps-build');

const VENDOR = ['react/umd/react.production.min.js', 'react-dom/umd/react-dom.production.min.js'];

function buildCss() {
  const tmp = path.join(os.tmpdir(), `tb-regimen-${process.pid}.css`);
  const cli = path.join(TOOLS, 'node_modules', 'tailwindcss', 'lib', 'cli.js');
  execFileSync(process.execPath, [cli, '-c', path.join(SRC, 'tailwind.config.js'), '-i', path.join(SRC, 'styles.css'), '-o', tmp, '--minify'], { stdio: 'ignore', env: process.env });
  const css = fs.readFileSync(tmp, 'utf8');
  fs.unlinkSync(tmp);
  return css;
}

async function buildJs() {
  const Babel = require(path.join(TOOLS, 'node_modules', '@babel', 'standalone'));
  
  const files = ['icons.js', 'drugsData.js', 'regimensData.js', 'sourcesData.js', 'translations.js', 'app.jsx'];
  const fullJsx = files.map(f => fs.readFileSync(path.join(SRC, f), 'utf8')).join('\n\n');

  const plain = Babel.transform(fullJsx, { presets: ['react'], filename: 'app.jsx', compact: false }).code;
  if (process.argv.includes('--no-minify')) return plain;
  
  const { minify } = require(path.join(TOOLS, 'node_modules', 'terser'));
  const out = await minify(plain, { compress: { passes: 2 }, mangle: true, toplevel: false, format: { comments: false } });
  if (!out.code) throw new Error('terser produced no output');
  return out.code;
}

(async () => {
  const started = Date.now();
  console.log('Building CSS with Tailwind...');
  const css = buildCss();
  console.log(`CSS built (${(css.length / 1024).toFixed(1)} KB). Building JS with Babel & Terser...`);
  const js = await buildJs();
  console.log(`JS built (${(js.length / 1024).toFixed(1)} KB). Inlining vendor & shell...`);
  const shell = fs.readFileSync(path.join(SRC, 'shell.html'), 'utf8');
  const read = (v) => fs.readFileSync(path.join(TOOLS, 'node_modules', v), 'utf8').replace(/<\/script/gi, '<\\/script');
  const vendor = VENDOR.map(v => `<script>\n${read(v)}\n</script>`).join('\n');
  if (/<\/script/i.test(js)) throw new Error('app code contains a literal </script');
  const fill = (s) => s.replace('<!--__VENDOR__-->', () => vendor).replace('/*__CSS__*/', () => css).replace('/*__JS__*/', () => js);
  const html = fill(shell);
  fs.writeFileSync(OUT, html);
  const gz = require('zlib').gzipSync(html).length;
  console.log(`Successfully built ${OUT}: ${(html.length / 1024).toFixed(0)} KB (${(gz / 1024).toFixed(0)} KB gzipped) in ${Date.now() - started} ms`);
})().catch((e) => {
  console.error('Build failed:', e.message);
  process.exitCode = 1;
});
