import type { CatalogPageData } from "./catalog-server";

export interface ModelProfile {
  overview: string;
  specs: Record<string, string>;
  strengths: string[];
  considerations: string[];
  source: string;
  additionalSources?: { label: string; url: string }[];
  highlights?: { label: string; value: string; detail: string }[];
  configurations?: { model: string; processor: string; ram: string; storage: string }[];
}

// Exact brand/slug identities only: nearby names can describe different hardware.
export const modelProfiles: Record<string, ModelProfile> = {
  "dell/g15-5530-2023": {
    overview: "The Dell G15 5530 is a 15.6-inch gaming laptop with 13th generation Intel HX processors and dedicated NVIDIA GeForce RTX graphics. Dell lists Core i5, Core i7 and Core i9 options, DDR5 memory and PCIe Gen4 NVMe SSD storage. The CPU, graphics card and display configuration distinguish different versions of this model.",
    specs: {
      Processor: "Intel Core i5-13450HX (10 cores / 16 threads); i7-13650HX (14 / 20); i7-13700HX (16 / 24); i9-13900HX (24 / 32)",
      Generation: "13th generation Intel Core HX series",
      RAM: "8GB, 16GB or 32GB DDR5-4800; two SO-DIMM slots; Dell specifies a 32GB maximum",
      Storage: "One or two M.2 PCIe NVMe Gen4 x4 SSDs. Dell lists up to 1TB per M.2 2230 drive or 2TB per M.2 2280 drive",
      Graphics: "NVIDIA GeForce RTX 3050 6GB, RTX 4050 6GB or RTX 4060 8GB dedicated graphics; Intel UHD integrated graphics",
      Display: "15.6-inch anti-glare, non-touch: Full HD 1920 × 1080 at 120Hz / 165Hz / 360Hz, or QHD 2560 × 1440 at 240Hz",
    },
    highlights: [
      { label: "Processor", value: "Intel Core HX", detail: "Core i5 / i7 / i9 options" },
      { label: "Generation", value: "13th Gen Intel", detail: "HX-series processors" },
      { label: "Memory", value: "8GB–32GB DDR5", detail: "4800 MT/s · two slots" },
      { label: "Storage", value: "PCIe Gen4 SSD", detail: "M.2 NVMe · up to two drives" },
      { label: "Graphics card", value: "GeForce RTX", detail: "3050 / 4050 / 4060 options" },
      { label: "Display", value: "15.6-inch screen", detail: "FHD 120–360Hz / QHD 240Hz options" },
    ],
    strengths: ["Dedicated NVIDIA RTX graphics options", "Two memory slots and support for two NVMe SSDs", "High-refresh-rate display options"],
    considerations: ["Match the exact CPU, GPU and screen when comparing versions", "Describe fan, thermal or charging issues and any hardware upgrades"],
    source: "https://www.dell.com/support/manuals/en-us/g-series-15-5530-laptop/dell-g15-5530-owners-manual/processor?guid=guid-44e8114f-cf39-4d53-ab93-a873c4a6ab0a&lang=en-us",
    additionalSources: [
      { label: "Dell G15 5530 · Memory", url: "https://www.dell.com/support/manuals/en-us/g-series-15-5530-laptop/dell-g15-5530-owners-manual/memory?guid=guid-e9d2ea83-38a4-431d-803c-96d63c1dbc34&lang=en-us" },
      { label: "Dell G15 5530 · SSD storage", url: "https://www.dell.com/support/manuals/en-us/g-series-15-5530-laptop/dell-g15-5530-owners-manual/storage?guid=guid-a00459e0-2a64-449c-9f02-581bf2e3c2cf&lang=en-us" },
      { label: "Dell G15 5530 · Graphics cards", url: "https://www.dell.com/support/manuals/en-us/g-series-15-5530-laptop/dell-g15-5530-owners-manual/gpudiscrete?guid=guid-e2fe761c-386b-4115-8b4e-034eb55fbd37&lang=en-us" },
      { label: "Dell G15 5530 · Display options", url: "https://www.dell.com/support/manuals/en-us/g-series-15-5530-laptop/dell-g15-5530-owners-manual/display?guid=guid-26c53099-b0c1-4576-8a59-ed18f006f455&lang=en-us" },
    ],
  },
  "acer/aspire-a315-53-2018": {
    overview: "The Aspire 3 A315-53 is a 15.6-inch Intel laptop. Acer's A315-53-52N1 listing documents an 8th generation Core i5-8250U, 8GB DDR4 and a 256GB SATA SSD. These specifications describe that published variant; use your complete product number to identify other configurations and upgrades.",
    specs: { Processor: "Published 52N1 configuration: Intel Core i5-8250U, quad-core, 1.60 GHz", Generation: "8th generation Intel Core for the cited i5-8250U configuration", RAM: "8GB DDR4 in 52N1; Acer lists up to 12GB", Storage: "256GB SATA SSD in the cited 52N1 configuration", Display: "15.6-inch LED LCD, 1366 × 768 in 52N1", Graphics: "Intel UHD Graphics 620", Ports: "One USB 3.0, two USB 2.0, HDMI and Ethernet", Weight: "2.10 kg in the cited configuration" },
    highlights: [{ label: "Processor", value: "Core i5-8250U", detail: "Published 52N1 variant" }, { label: "Generation", value: "8th Gen Intel", detail: "Quad-core processor" }, { label: "Memory", value: "8GB DDR4", detail: "52N1 configuration" }, { label: "Storage", value: "256GB SSD", detail: "SATA · 52N1 configuration" }],
    configurations: [{ model: "A315-53-52N1", processor: "Core i5-8250U", ram: "8GB DDR4", storage: "256GB SATA SSD" }],
    strengths: ["Quad-core CPU in the cited configuration", "SATA SSD and built-in Ethernet"],
    considerations: ["Other A315-53 variants can differ", "Record installed hardware and any replacement parts"],
    source: "https://www.acer.com/ch-de/laptops/aspire/aspire-3-intel/pdp/NX.H38EZ.012",
  },
  "acer/aspire-a315-54-2019": {
    overview: "The Aspire 3 A315-54 spans more than one Intel processor generation. Acer lists a Core i3-8145U version with a 128GB SSD and a Core i5-10210U version with a 256GB SSD. Both cited variants have 8GB DDR4 and a 15.6-inch HD display. The suffix is essential when comparing specifications or resale offers.",
    specs: { Processor: "Core i3-8145U, dual-core, 2.10 GHz (34PS); Core i5-10210U, quad-core, 1.60 GHz (54L5)", Generation: "8th generation Core i3 (34PS); 10th generation Core i5 (54L5)", RAM: "8GB DDR4 in both cited variants; up to 12GB per Acer", Storage: "128GB SSD (34PS); 256GB SSD (54L5)", Display: "15.6-inch HD LED LCD, 1366 × 768 in both examples", Graphics: "Intel UHD Graphics 620 (34PS); Intel UHD Graphics (54L5)", Weight: "Approximately 1.90 kg", Charger: "45W" },
    highlights: [{ label: "Processor", value: "Intel Core i3 / i5", detail: "8145U / 10210U examples" }, { label: "Generation", value: "8th / 10th Gen", detail: "Depends on exact variant" }, { label: "Memory", value: "8GB DDR4", detail: "Both cited configurations" }, { label: "Storage", value: "128GB / 256GB", detail: "SSD configurations" }],
    configurations: [{ model: "A315-54-34PS", processor: "Core i3-8145U · 8th Gen", ram: "8GB DDR4", storage: "128GB SSD" }, { model: "A315-54-54L5", processor: "Core i5-10210U · 10th Gen", ram: "8GB DDR4", storage: "256GB SSD" }],
    strengths: ["SSD storage in both published examples", "15.6-inch screen for everyday use"],
    considerations: ["Model year does not establish the CPU generation", "Check the full suffix when comparing configurations"],
    source: "https://store.acer.com/en-us/aspire-3-laptop-a315-54-34ps",
    additionalSources: [{ label: "A315-54-54L5 · Acer US", url: "https://store.acer.com/en-us/aspire-3-laptop-a315-54-54l5" }],
  },
  "acer/aspire-a315-21-2017": {
    overview: "The Acer Aspire 3 A315-21 is a 15.6-inch laptop built around AMD A-Series processors. Acer's published configurations include the A4-9120 and A6-9220e, with DDR4 memory and SATA hard drives. The exact suffix identifies the configuration: a 418F and a 61P2 do not have the same processor or drive capacity. An SSD in a used unit may be a later upgrade.",
    specs: { Processor: "Published examples: AMD A4-9120 (2 cores, 2.20 GHz); AMD A6-9220e (2 cores, 1.60 GHz, up to 2.40 GHz)", Generation: "AMD A-Series; Intel Core generation labels do not apply", RAM: "4GB DDR4 in the cited configurations; Acer lists up to 12GB for the A315-21-418F", Storage: "500GB SATA HDD (61P2); 1TB SATA HDD (418F). SSD capacity depends on any installed upgrade", Display: "15.6-inch LED-backlit LCD, 1366 × 768 in the cited configurations", Graphics: "Radeon R3 with A4-9120; Radeon R4 with A6-9220e", Ports: "One USB 3.0, two USB 2.0, HDMI and RJ-45 Ethernet", Weight: "Approximately 2.10 kg", Charger: "45W" },
    highlights: [{ label: "Processor", value: "AMD A-Series", detail: "Dual-core A4 / A6 examples" }, { label: "Platform", value: "AMD A-Series", detail: "Not an Intel Core generation" }, { label: "Memory", value: "DDR4 RAM", detail: "4GB in cited configurations" }, { label: "Storage", value: "500GB / 1TB HDD", detail: "Published SATA configurations" }],
    configurations: [{ model: "A315-21-418F", processor: "AMD A4-9120", ram: "4GB DDR4", storage: "1TB HDD" }, { model: "A315-21-61P2", processor: "AMD A6-9220e", ram: "4GB DDR4", storage: "500GB HDD" }],
    strengths: ["15.6-inch display", "Built-in HDMI and Ethernet connections"],
    considerations: ["Published examples have mechanical hard drives", "Check the complete suffix and disclose SSD or RAM upgrades"],
    source: "https://www.acer.com/fr-fr/laptops/aspire/aspire-3-amd/pdp/NX.GNVEF.001",
    additionalSources: [{ label: "A315-21-61P2 · Acer Canada", url: "https://store.acer.com/en-ca/aspire-3-laptop-a315-21-61p2" }],
  },
  "acer/aspire-a315-41-2018": {
    overview: "The Aspire 3 A315-41 uses AMD Ryzen 2000-series mobile processors and a 15.6-inch screen. Acer's India product sheet lists Ryzen 3, Ryzen 5 and Ryzen 7 choices, with both SSD and hard-drive configurations. Screen resolution also varies, so the full part number helps distinguish otherwise similar-looking laptops.",
    specs: { Processor: "Ryzen 3 2200U / 2300U; Ryzen 5 2500U; Ryzen 7 2700U", Generation: "AMD Ryzen 2000-series mobile", RAM: "DDR4; up to 32GB per Acer product sheet", Storage: "128GB / 256GB SATA SSD; 500GB / 1TB 2.5-inch HDD options", Display: "15.6-inch HD (1366 × 768) or Full HD (1920 × 1080)", Graphics: "Radeon Vega graphics; Acer's sheet also lists optional Radeon 535", Ports: "USB 3.0, two USB 2.0, HDMI, Ethernet and SD card slot" },
    highlights: [{ label: "Processor", value: "AMD Ryzen", detail: "Ryzen 3 / 5 / 7 options" }, { label: "Generation", value: "2000 series", detail: "Ryzen mobile platform" }, { label: "Memory", value: "Up to 32GB", detail: "DDR4 manufacturer limit" }, { label: "Storage", value: "SSD / HDD", detail: "128–256GB SSD options" }],
    strengths: ["SSD and HDD configurations available", "HD and Full HD display choices"],
    considerations: ["Processor, display and storage vary by part number", "Record the installed drive and any memory upgrades"],
    source: "https://static.acer.com/up/Resource/Acer/Docs/IN/20190321/A315-41%20Brochure%20v7.0.pdf",
  },
  "apple/macbook-air-13-inch-m1-2020": {
    highlights: [{ label: "Processor", value: "Apple M1", detail: "8-core CPU" }, { label: "Generation", value: "M1 · 2020", detail: "Apple silicon" }, { label: "Memory", value: "8GB / 16GB", detail: "Unified memory" }, { label: "Storage", value: "Up to 2TB SSD", detail: "Capacity varies by configuration" }],
    overview: "The 2020 M1 MacBook Air pairs Apple's 8-core processor with a 13.3-inch Retina screen. Identify the installed unified memory and SSD in About This Mac before requesting a resale assessment. This is the Apple silicon model, distinct from the Intel Air released in the same year.",
    specs: { Processor: "Apple M1, 8-core CPU", Generation: "M1 Apple silicon (2020)", RAM: "8GB or 16GB unified memory", Storage: "SSD; Apple lists 128GB, 256GB, 512GB, 1TB and 2TB options; confirm installed capacity", Display: "13.3-inch IPS, 2560 × 1600", Graphics: "Integrated 7-core or 8-core GPU", Ports: "Two Thunderbolt / USB 4 ports; headphone jack", Weight: "1.29 kg" },
    strengths: ["High-resolution Retina display", "USB 4 connectivity"],
    considerations: ["One external display supported natively", "Verify battery health and remove Activation Lock before sale"],
    source: "https://support.apple.com/en-us/111883",
  },
  "apple/macbook-air-15-inch-m2-2023": {
    highlights: [{ label: "Processor", value: "Apple M2", detail: "8-core CPU · 10-core GPU" }, { label: "Generation", value: "M2 · 2023", detail: "15-inch Apple silicon model" }, { label: "Memory", value: "Up to 24GB", detail: "8GB / 16GB / 24GB unified" }, { label: "Storage", value: "256GB–2TB SSD", detail: "Manufacturer options" }],
    overview: "The 15-inch MacBook Air introduced in 2023 combines the M2 chip with a larger 15.3-inch Liquid Retina display. Its 8-core CPU and 10-core GPU identify this version. Memory and SSD choices affect the configuration, so record both before selling.",
    specs: { Processor: "Apple M2, 8-core CPU", Generation: "M2 Apple silicon (2023 15-inch model)", RAM: "8GB, 16GB or 24GB unified memory", Storage: "256GB SSD; configurable to 512GB, 1TB or 2TB", Display: "15.3-inch IPS, 2880 × 1864", Graphics: "Integrated 10-core GPU", Ports: "MagSafe 3; two Thunderbolt / USB 4 ports; headphone jack", Weight: "1.51 kg" },
    strengths: ["Large Liquid Retina screen", "Separate MagSafe charging connection"],
    considerations: ["One external display supported natively", "Check display condition and confirm the supplied charger"],
    source: "https://support.apple.com/en-us/111346",
  },
  "lenovo/thinkpad-t480-2018": {
    highlights: [{ label: "Processor", value: "Intel Core", detail: "i3 / i5 / i7 options" }, { label: "Generation", value: "7th / 8th Gen", detail: "Depends on exact CPU" }, { label: "Memory", value: "Up to 32GB", detail: "Two DDR4 SO-DIMM slots" }, { label: "Storage", value: "SSD / HDD", detail: "SATA or M.2 configurations" }],
    overview: "The ThinkPad T480 is a 14-inch business laptop offered with both 7th and 8th generation Intel processors. The full CPU number matters: an i5-7200U configuration differs from an i5-8250U version. Check the installed drive and screen rather than assuming every T480 has an SSD or Full HD panel.",
    specs: { Processor: "Core i5-7200U / i5-7300U; i3-8130U; i5-8250U / i5-8350U; i7-8550U / i7-8650U", Generation: "7th or 8th generation Intel Core, configuration dependent", RAM: "Two DDR4 SO-DIMM slots; up to 32GB manufacturer specification", Storage: "2.5-inch SATA HDD/SSD or M.2 SSD configuration; installed capacity varies", Display: "14-inch; HD, Full HD or WQHD options", Graphics: "Intel HD/UHD 620; optional GeForce MX150", Ports: "USB-A, USB-C, Thunderbolt 3, HDMI and Ethernet" },
    strengths: ["Replaceable memory modules", "Built-in Ethernet and varied ports"],
    considerations: ["CPU generation and panel resolution vary", "Check both battery condition and USB-C charging"],
    source: "https://psref.lenovo.com/syspool/Sys/PDF/ThinkPad/ThinkPad_T480/ThinkPad_T480_Spec.PDF",
  },
};

export const modelProfileAliases: Record<string, string> = {
  "apple/macbook-air-m1-2020---8gb256gb": "apple/macbook-air-13-inch-m1-2020",
};

export function modelProfileKey(brandSlug: string, modelSlug: string) {
  const key = `${brandSlug}/${modelSlug}`;
  // Explicit alias for the same hardware; do not fuzzy-match different generations.
  return modelProfileAliases[key] ?? key;
}

export function getModelProfile(data: CatalogPageData): ModelProfile | null {
  if (data.routeKey.split('/')[0] !== 'laptop' || !data.brand?.slug || !data.model?.slug) return null;
  return modelProfiles[modelProfileKey(data.brand.slug, data.model.slug)] ?? null;
}

/** Keep the same six specification cards across all model detail pages. */
export function modelSpecificationCards(profile: ModelProfile | null) {
  const fields = [
    { label: "Processor", field: "Processor", help: "Exact CPU model and supported options" },
    { label: "Generation", field: "Generation", help: "Processor generation or chip family" },
    { label: "Memory", field: "RAM", help: "RAM capacity and memory type" },
    { label: "Storage", field: "Storage", help: "SSD or HDD type and capacity" },
    { label: "Graphics card", field: "Graphics", help: "Integrated or dedicated GPU" },
    { label: "Display", field: "Display", help: "Screen size, resolution and refresh rate" },
  ];
  return fields.map(({ label, field, help }) => {
    const highlight = profile?.highlights?.find(item => item.label === label);
    return highlight ?? {
      label,
      value: profile?.specs[field] ?? "Not yet documented",
      detail: profile?.specs[field] ? "Manufacturer configuration options" : help,
    };
  });
}

export function modelDisplayName(data: CatalogPageData) {
  const name = data.model?.name ?? "computer";
  const brand = data.brand?.name;
  return brand && !name.toLowerCase().startsWith(brand.toLowerCase()) ? `${brand} ${name}` : name;
}
