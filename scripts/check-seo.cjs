const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const ts = require('typescript');
const cache = new Map();
function load(file) {
  file = path.resolve(file);
  if (cache.has(file)) return cache.get(file);
  const source = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const module = { exports: {} };
  cache.set(file, module.exports);
  new Function('require', 'module', 'exports', source)(name => {
    if (name.startsWith('.')) return load(path.resolve(path.dirname(file), name + '.ts'));
    return require(name);
  }, module, module.exports);
  return module.exports;
}
const { sellingLandings, landingDetails } = load('lib/selling-landings.ts');
const { landingMetadata } = load('lib/landing-seo.ts');
const { catalogCopy } = load('lib/catalog-seo.ts');
const { rebrandContent } = load('lib/branding.ts');
assert.equal(rebrandContent('Hulumart | https://www.hulumart.com/blog/test?ref=old#guide'), 'FindUsed | https://findused.in/blog/test?ref=old#guide');
assert.equal(rebrandContent('Laptap | https://laptap.in/sell | www.hulumart.com'), 'FindUsed | https://findused.in/sell | findused.in');
assert.equal(rebrandContent('hulumart.com@gmail.com'), 'findusedstore@gmail.com');
const routes = Object.keys(sellingLandings);
for (const field of ['title', 'description', 'canonical', 'detail']) {
  const values = routes.map(route => {
    const meta = landingMetadata(route);
    if (field === 'title') return meta.title.absolute;
    if (field === 'canonical') return meta.alternates.canonical;
    if (field === 'detail') return landingDetails[route].paragraphs.join(' ');
    return meta.description;
  });
  assert.equal(new Set(values).size, routes.length, `Duplicate landing ${field}`);
}
for (const route of routes) {
  const meta = landingMetadata(route);
  assert.equal(meta.alternates.canonical, `https://findused.in/${route}`);
  assert.equal(meta.description, sellingLandings[route].intro);
  assert.match(meta.title.absolute, /Bangalore/);
}
const base = { routeKey: '', brands: [], series: [], models: [], brand: null, selectedSeries: null, model: null };
const cases = [base, { ...base, routeKey: 'laptop' }, { ...base, routeKey: 'desktop' },
  { ...base, routeKey: 'laptop/dell', brand: { name: 'Dell' } },
  { ...base, routeKey: 'laptop/dell/xps', brand: { name: 'Dell' }, selectedSeries: { name: 'XPS' } },
  { ...base, routeKey: 'laptop/dell/xps/13', model: { name: 'Dell XPS 13' } }];
for (const field of ['title', 'description', 'heading', 'detail']) {
  assert.equal(new Set(cases.map(data => catalogCopy(data)[field])).size, cases.length, `Duplicate catalog ${field}`);
}
console.log(`SEO checks passed: ${routes.length} distinct landing pages and ${cases.length} catalog intents.`);

// Validate what crawlers receive after a production build, not just source strings.
const buildRoot = path.join(process.env.NEXT_BUILD_DIR || '.next', 'server', 'app');
if (fs.existsSync(buildRoot + '/index.html')) {
  const titles = new Set();
  let checked = 0;
  function walk(dir) {
    for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
      const file = path.join(dir, item.name);
      if (item.isDirectory()) { walk(file); continue; }
      if (!file.endsWith('.html')) continue;
      const html = fs.readFileSync(file, 'utf8');
      if (/<meta name="robots" content="[^"]*noindex/.test(html)) continue;
      if (file.includes('sell-used-laptop-bangalore-guide')) continue; // permanent redirect
      assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, file + ': H1 count');
      const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
      assert.ok(title && !titles.has(title), file + ': missing/duplicate title');
      assert.ok(!/Hulumart|Laptap/i.test(title), file + ': legacy brand in title');
      assert.ok((title.match(/FindUsed/g) || []).length <= 1, file + ': duplicate brand suffix');
      titles.add(title);
      assert.equal((html.match(/rel="canonical"/g) || []).length, 1, file + ': canonical count');
      const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
      assert.equal(new URL(canonical).origin, 'https://findused.in', file + ': canonical domain');
      for (const match of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
        JSON.parse(match[1]);
      }
      assert.ok(!html.includes('10,000+ sellers') && !html.includes('reviewCount":"10000'), file);
      checked++;
    }
  }
  walk(buildRoot);
  const home = fs.readFileSync(path.join(buildRoot, 'index.html'), 'utf8');
  const entities = [...home.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    .flatMap(match => { const data = JSON.parse(match[1]); return data['@graph'] || [data]; });
  const website = entities.find(entity => entity['@type'] === 'WebSite');
  const webpage = entities.find(entity => entity['@type'] === 'WebPage');
  const organization = entities.find(entity => entity['@type'] === 'Organization');
  const faq = entities.find(entity => entity['@type'] === 'FAQPage');
  assert.equal(website.publisher['@id'], organization['@id'], 'Website publisher identity');
  assert.equal(webpage.isPartOf['@id'], website['@id'], 'Homepage website identity');
  assert.equal(webpage.hasPart['@id'], faq['@id'], 'Homepage FAQ identity');
  const { homeFaqs } = load('lib/home-content.ts');
  assert.deepEqual(faq.mainEntity.map(item => ({ question: item.name, answer: item.acceptedAnswer.text })), homeFaqs, 'FAQ schema must match the UI content source');
  assert.ok(home.includes('findused-studio-hero-480.webp'), 'Responsive hero source missing');
  const xml = fs.readFileSync(buildRoot + '/sitemap.xml.body', 'utf8');
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
  assert.ok(urls.length > 30);
  assert.equal(new Set(urls).size, urls.length, 'Duplicate sitemap URLs');
  assert.ok(urls.every(url => new URL(url).origin === 'https://findused.in'), 'Legacy sitemap domain');
  assert.ok(!urls.some(url => /thank-you|\/admin/.test(url)));
  console.log(`Rendered SEO checks passed: ${checked} indexable HTML pages and ${urls.length} sitemap URLs.`);
}
