const fs = require('node:fs');
const assert = require('node:assert/strict');
const research = JSON.parse(fs.readFileSync('.next-verify/apple-spec-research.json', 'utf8'));
const unique = values => [...new Set(values)];
const normal = text => text.replace(/[\u2010-\u2015\u2212]/g, '-').replace(/&ndash;/g, '-');
const matches = (text, regex) => unique([...normal(text).matchAll(regex)].map(match => match[1] || match[0]));
const section = (document, name) => Object.entries(document.sections).filter(([key]) => key === name || key.startsWith(name + ' ')).flatMap(([, lines]) => lines).join(' ');
const profiles = {};
for (const [slug, ids] of Object.entries(research.sources)) {
  const documents = ids.map(id => research.collected[id]);
  if (documents.some(document => !document)) continue;
  const chip = documents.map(document => section(document, 'Chip')).join(' ');
  const processor = documents.map(document => section(document, 'Processor')).join(' ');
  const memory = documents.map(document => section(document, 'Memory')).join(' ');
  const storage = documents.map(document => section(document, 'Storage')).join(' ');
  const display = documents.map(document => (document.sections.Display || []).join(' ')).join(' ');
  const graphics = documents.map(document => section(document, 'Graphics')).join(' ');
  const chips = matches(chip, /\b(M\d+(?: Pro| Max)?)\b/g);
  const intelTypes = matches(processor, /Intel Core (i[3579]|m[357]|M)\b/g);
  const cpuCores = matches(chip, /(\d+)-core CPU/g).sort((a, b) => +a - +b);
  const gpuCores = matches(chip, /(\d+)-core GPU/g).sort((a, b) => +a - +b);
  const capacities = text => matches(text, /(\d+(?:\.\d+)?\s?(?:GB|TB))\b/g).map(value => value.replace(/\s/g, ''));
  const ram = capacities(memory).sort((a, b) => parseInt(a) - parseInt(b));
  const drives = capacities(storage).sort((a, b) => (parseInt(a) * (a.endsWith('TB') ? 1000 : 1)) - (parseInt(b) * (b.endsWith('TB') ? 1000 : 1)));
  const memoryType = matches(memory, /\b(LPDDR\dX?|DDR\d|unified)\b/g);
  const screens = matches(display, /(\d+(?:\.\d+)?)-inch/g);
  const resolutions = unique([...normal(display).matchAll(/(\d{4})\s*(?:-by-|by|x)\s*(\d{3,4})/g)].map(match => `${match[1]} x ${match[2]}`));
  const gpus = matches(graphics, /((?:Intel )?(?:HD Graphics|UHD Graphics|Iris Pro Graphics|Iris Plus Graphics|Iris Graphics)\s*\d*|(?:AMD )?Radeon R9 M\d+X|(?:AMD )?Radeon Pro (?:Vega )?[\dA-Z]+)/g);
  const displayType = /Liquid Retina XDR/.test(display) ? 'Liquid Retina XDR' : /Liquid Retina/.test(display) ? 'Liquid Retina' : /Retina/.test(display) ? 'Retina' : 'LED';
  const name = documents[0].title.replace(/ - (?:Tech Specs|Technical Specifications).*$/, '');
  const specs = {
    Processor: chips.length ? `Apple ${chips.join(' / ')}; ${cpuCores.join(' / ')}-core CPU options` : `Intel Core ${intelTypes.join(' / ')}; ${/quad-core|4-core/.test(normal(processor)) ? 'quad-core' : /6-core|8-core/.test(normal(processor)) ? '6 / 8-core options' : 'dual-core'} configurations`,
    Generation: chips.length ? `Apple silicon ${chips.join(' / ')}` : matches(processor, /(\d+(?:th|nd|rd|st))-generation/g).length ? `${matches(processor, /(\d+(?:th|nd|rd|st))-generation/g).join(' / ')} generation Intel Core` : 'Intel Core platform (Intel-based Mac)',
    RAM: `${ram.join(' / ')} ${memoryType.join(' / ')} memory; options depend on configuration`,
    Storage: `${drives.join(' / ')} SSD options`,
    Graphics: chips.length ? `Integrated Apple GPU; ${gpuCores.join(' / ')}-core options, depending on chip` : gpus.join(' / '),
    Display: `${screens[0]}-inch ${displayType}; ${resolutions[0]}${/ProMotion/.test(display) ? '; ProMotion up to 120Hz' : ''}`,
  };
  // These must be reviewed rather than silently producing plausible-looking blanks.
  assert.ok(chips.length || intelTypes.length, `${slug}: processor parser failed`);
  assert.ok(ram.length && drives.length && screens.length && resolutions.length, `${slug}: incomplete source data`);
  assert.ok(specs.Graphics, `${slug}: graphics parser failed`);
  profiles[`apple/${slug}`] = {
    overview: `${name} is offered with the hardware configurations below. Apple's technical specifications describe the available options; match the installed chip, memory and SSD when comparing versions or requesting an assessment.`,
    specs,
    highlights: [
      { label: 'Processor', value: chips.length ? `Apple ${chips.join(' / ')}` : `Intel Core ${intelTypes.join(' / ')}`, detail: chips.length ? `${cpuCores.join(' / ')}-core CPU options` : 'Intel-based Mac configuration' },
      { label: 'Generation', value: specs.Generation, detail: 'Processor family from the technical specification' },
      { label: 'Memory', value: ram.join(' / '), detail: memoryType.join(' / ') + ' memory options' },
      { label: 'Storage', value: drives.join(' / '), detail: 'SSD capacity options' },
      { label: 'Graphics card', value: chips.length ? `${gpuCores.join(' / ')}-core GPU` : specs.Graphics, detail: 'Graphics depend on the configuration' },
      { label: 'Display', value: `${screens[0]}-inch ${displayType}`, detail: `${resolutions[0]}${/ProMotion/.test(display) ? ' · up to 120Hz' : ''}` },
    ],
    strengths: ['Published chip, memory and screen configuration choices'],
    considerations: ['Record installed hardware; available options differ between configurations'],
    source: documents[0].url,
    ...(documents.length > 1 ? { additionalSources: documents.slice(1).map(document => ({ label: document.title, url: document.url })) } : {}),
  };
}
fs.writeFileSync('lib/model-research-apple.json', JSON.stringify(profiles, null, 2) + '\n');
console.log(`Built ${Object.keys(profiles).length} Apple model profiles. Review before use.`);
