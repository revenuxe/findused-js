const fs = require('node:fs');
const ts = require('typescript');
const assert = require('node:assert/strict');
const compiled = ts.transpileModule(fs.readFileSync('lib/model-content.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS },
}).outputText;
const mod = { exports: {} };
new Function('exports', compiled)(mod.exports);
const { modelProfiles, getModelProfile, modelSpecificationCards } = mod.exports;
const cardLabels = ['Processor', 'Generation', 'Memory', 'Storage', 'Graphics card', 'Display'];
assert.deepEqual(modelSpecificationCards(null).map(card => card.label), cardLabels);
assert.ok(modelSpecificationCards(null).every(card => card.value === 'Not yet documented'));
const plan = JSON.parse(fs.readFileSync('docs/catalog/import-plan-2026-10-12.json', 'utf8'));
const rows = plan.decisions.map(row => {
  const key = `${row.brand.toLowerCase()}/${row.slug}`;
  const profile = modelProfiles[key];
  return { brand: row.brand, model: row.existingName || row.model, slug: row.slug, status: profile ? 'verified' : 'needs-manufacturer-research', source: profile?.source || '' };
});
for (const [key, profile] of Object.entries(modelProfiles)) {
  const cards = modelSpecificationCards(profile);
  assert.deepEqual(cards.map(card => card.label), cardLabels);
  assert.ok(cards.every(card => card.value && card.detail), `${key}: incomplete specification cards`);
  assert.ok(rows.some(row => `${row.brand.toLowerCase()}/${row.slug}` === key), `Unknown catalog identity: ${key}`);
  assert.ok(profile.overview.length > 100);
  assert.ok(profile.strengths.length && profile.considerations.length);
  for (const field of ['Processor', 'Generation', 'RAM', 'Storage', 'Display']) assert.ok(profile.specs[field], `${key}: missing ${field}`);
  const url = new URL(profile.source);
  assert.ok(['support.apple.com', 'psref.lenovo.com', 'www.dell.com', 'support.hp.com', 'www.acer.com', 'store.acer.com', 'static.acer.com'].includes(url.hostname));
  const [brand, slug] = key.split('/');
  const data = { routeKey: `laptop/${brand}/series/${slug}`, brand: { slug: brand }, model: { slug } };
  assert.equal(getModelProfile(data), profile);
  assert.equal(getModelProfile({ ...data, routeKey: `desktop/${brand}/series/${slug}` }), null);
  assert.equal(getModelProfile({ ...data, model: { slug: slug + '-other' } }), null);
}
if (process.argv.includes('--report')) {
  const csv = [Object.keys(rows[0]), ...rows.map(row => Object.values(row))]
    .map(row => row.map(value => '"' + String(value).replaceAll('"', '""') + '"').join(',')).join('\n');
  fs.writeFileSync('docs/catalog/model-content-coverage.csv', csv + '\n');
}
console.log(`${Object.keys(modelProfiles).length} verified profiles passed. Imported catalog coverage: ${rows.filter(row => row.status === 'verified').length}/${rows.length}. Original models outside the import require a live catalog audit.`);
