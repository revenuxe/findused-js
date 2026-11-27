const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');

async function main() {
  const directory = 'public/assets';
  const report = [];
  const previous = JSON.parse(await fs.readFile('docs/image-optimization.json', 'utf8').catch(() => '{"assets":[]}')).assets;
  for (const name of await fs.readdir(directory)) {
    if (!/\.(png|jpe?g|webp)$/i.test(name) || /-(480|768)\.webp$/.test(name)) continue;
    const source = path.join(directory, name);
    const input = await fs.readFile(source);
    const meta = await sharp(input).metadata();
    const logo = /logo|icon/.test(name);
    const width = /cutout/.test(name) ? 768 : /hero/.test(name) ? 1122 : 1280;
    const outputName = name.replace(/\.(png|jpe?g)$/i, '.webp');
    const output = path.join(directory, outputName);
    const candidate = await sharp(input).rotate().resize({ width, withoutEnlargement: true })
      .webp({ quality: logo ? 92 : 82, effort: 6, alphaQuality: 100 }).toBuffer();
    // Existing WebP assets should never grow or undergo repeated lossy encoding.
    const changed = output !== source || (meta.width > width && candidate.length < input.length);
    if (changed) await fs.writeFile(output, candidate);
    report.push({ source, output, beforeBytes: input.length, afterBytes: changed ? candidate.length : input.length, alpha: meta.hasAlpha, width: Math.min(meta.width, width) });
    if (/hero/.test(name)) {
      for (const size of [480, 768]) {
        const variant = output.replace(/\.webp$/, `-${size}.webp`);
        let data = await fs.readFile(variant).catch(() => null);
        if (!data || (await fs.stat(source)).mtimeMs > (await fs.stat(variant)).mtimeMs) {
          data = await sharp(input).resize({ width: size, withoutEnlargement: true }).webp({ quality: 82, effort: 6 }).toBuffer();
          await fs.writeFile(variant, data);
        }
        report.push({ output: variant, afterBytes: data.length, width: size, variant: true });
      }
    }
  }
  const logoVariant = path.join(directory, 'findused-logo-480.webp');
  if (!await fs.stat(logoVariant).catch(() => null)) {
    await sharp(path.join(directory, 'findused-logo.webp')).resize({ width: 480 }).webp({ quality: 95, effort: 6, alphaQuality: 100 }).toFile(logoVariant);
  }
  report.push({ output: logoVariant, afterBytes: (await fs.stat(logoVariant)).size, width: 480, variant: true });
  for (const item of report) {
    const baseline = previous.find(row => row.output === item.output && row.source);
    if (baseline && baseline.beforeBytes > item.beforeBytes) {
      item.source = baseline.source;
      item.beforeBytes = baseline.beforeBytes;
    }
  }
  await fs.mkdir('docs', { recursive: true });
  const notes = {
    svg: 'Kept as vectors for sharp rendering and smaller files.',
    ico: 'The supplied favicon is retained in its browser-compatible format.',
    avif: 'The unused legacy AVIF logo is already small and is retained for compatibility.',
    externalImages: 'Supported public hosts use responsive Next.js WebP delivery. Custom external hosts render their original format.',
  };
  await fs.writeFile('docs/image-optimization.json', JSON.stringify({ assets: report, notes }, null, 2) + '\n');
  for (const item of report.filter(row => row.source)) {
    console.log(`${path.basename(item.source)}: ${(item.beforeBytes / 1024).toFixed(1)} -> ${(item.afterBytes / 1024).toFixed(1)} KiB`);
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
