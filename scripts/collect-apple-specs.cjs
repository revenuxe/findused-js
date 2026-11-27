// Collect source facts for review; never assign a neighbouring model's specifications.
const fs = require('node:fs');
const sources = {
  'macbook-air-11-inch-early-2015': ['112441'],
  'macbook-air-13-inch-early-2015': ['111956'],
  'macbook-air-13-inch-2017': ['111924'],
  'macbook-air-retina-13-inch-2018': ['111933'],
  'macbook-air-retina-13-inch-2019': ['111948'],
  'macbook-air-retina-13-inch-2020-intel': ['111991'],
  'macbook-air-13-inch-m2-2022': ['111867'],
  'macbook-air-13-inch-m3-2024': ['118551'],
  'macbook-air-15-inch-m3-2024': ['118552'],
  'macbook-air-13-inch-m4-2025': ['122209'],
  'macbook-air-15-inch-m4-2025': ['122210'],
  'macbook-air-13-inch-m5-2026': ['126320'],
  'macbook-air-15-inch-m5-2026': ['126321'],
  'macbook-pro-retina-13-inch-early-2015': ['111959'],
  'macbook-pro-retina-15-inch-mid-2015': ['111955'],
  'macbook-pro-13-inch-2016': ['111999', '112003'],
  'macbook-pro-15-inch-2016': ['111975'],
  'macbook-pro-13-inch-2017': ['111951', '111972'],
  'macbook-pro-15-inch-2017': ['111947'],
  'macbook-pro-13-inch-2018': ['111925'],
  'macbook-pro-15-inch-2018': ['111949'],
  'macbook-pro-13-inch-2019': ['111945', '111997'],
  'macbook-pro-15-inch-2019': ['111941'],
  'macbook-pro-16-inch-intel-2019': ['111932'],
  'macbook-pro-13-inch-intel-2020': ['111981', '111339'],
  'macbook-pro-13-inch-m1-2020': ['111893'],
  'macbook-pro-14-inch-m1-pro-max-2021': ['111902'],
  'macbook-pro-16-inch-m1-pro-max-2021': ['111901'],
  'macbook-pro-13-inch-m2-2022': ['111869'],
  'macbook-pro-14-inch-m2-pro-max-2023': ['111340'],
  'macbook-pro-16-inch-m2-pro-max-2023': ['111838'],
  'macbook-pro-14-inch-m3-2023': ['117735'],
  'macbook-pro-14-inch-m3-pro-max-2023': ['117736'],
  'macbook-pro-16-inch-m3-pro-max-2023': ['117737'],
  'macbook-pro-14-inch-m4-2024': ['121552'],
  'macbook-pro-14-inch-m4-pro-max-2024': ['121553'],
  'macbook-pro-16-inch-m4-pro-max-2024': ['121554'],
  'macbook-pro-14-inch-m5-2025': ['125405'],
  'macbook-pro-14-inch-m5-pro-max-2026': ['126318'],
  'macbook-pro-16-inch-m5-pro-max-2026': ['126319'],
};
function text(html) {
  return html.replace(/<sup\b[^>]*>[\s\S]*?<\/sup>/gi, '')
    .replace(/<[^>]*>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/\s+/g, ' ').trim();
}
async function collect(id) {
  const url = `https://support.apple.com/en-us/${id}`;
  const response = await fetch(url, { signal: AbortSignal.timeout(25000) });
  if (!response.ok) throw new Error(`${id}: HTTP ${response.status}`);
  const html = await response.text();
  const headings = [...html.matchAll(/<h[23]\b[^>]*>([\s\S]*?)<\/h[23]>/gi)];
  const sections = {};
  headings.forEach((heading, index) => {
    const name = text(heading[1]);
    if (!/^(Chip|Processor|Memory|Storage|Display|Graphics|Graphics and Video Support)/i.test(name)) return;
    const body = html.slice(heading.index + heading[0].length, headings[index + 1]?.index ?? html.length);
    const lines = [...body.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map(match => text(match[1])).filter(Boolean);
    sections[name] = lines;
  });
  return { url, title: text(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || ''), sections };
}
async function main() {
  const ids = [...new Set(Object.values(sources).flat())];
  const collected = {};
  for (let index = 0; index < ids.length; index += 3) {
    const batch = await Promise.allSettled(ids.slice(index, index + 3).map(async id => { collected[id] = await collect(id); }));
    for (const result of batch) if (result.status === 'rejected') console.error(result.reason.message);
  }
  fs.mkdirSync('.next-verify', { recursive: true });
  fs.writeFileSync('.next-verify/apple-spec-research.json', JSON.stringify({ sources, collected }, null, 2));
  console.log(`Collected ${Object.keys(collected).length}/${ids.length} official technical specification documents for ${Object.keys(sources).length} models.`);
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
