const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const sharp = require('sharp');

async function main() {
  const report = JSON.parse(fs.readFileSync('docs/image-optimization.json', 'utf8'));
  for (const asset of report.assets) {
    assert.ok(fs.existsSync(asset.output), `Missing ${asset.output}`);
    const meta = await sharp(asset.output).metadata();
    assert.equal(meta.format, 'webp', asset.output);
    if (asset.alpha) assert.ok(meta.hasAlpha, `Transparency lost: ${asset.output}`);
    if (asset.beforeBytes) assert.ok(fs.statSync(asset.output).size <= asset.beforeBytes, `Asset grew: ${asset.output}`);
  }
  function walk(dir) {
    return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)]);
  }
  for (const file of ['app', 'components', 'lib', 'utils'].flatMap(walk).filter(file => /\.(tsx?|css)$/.test(file))) {
    const text = fs.readFileSync(file, 'utf8');
    assert.ok(!/\/assets\/[^\s"'`{}]+\.(?:png|jpe?g)(?=["'`?#])/i.test(text), `Unconverted local image in ${file}`);
  }
  assert.ok(fs.existsSync('public/favicon.ico'), 'ICO favicon must be retained');
  console.log(`Image checks passed: ${report.assets.length} WebP assets, transparency preserved, no active local PNG/JPEG references.`);
}

main().catch(error => { console.error(error); process.exitCode = 1; });
