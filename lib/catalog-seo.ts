import type { CatalogPageData } from "./catalog-server";
import { getModelProfile, modelDisplayName } from "./model-content";

export function catalogCopy(data: CatalogPageData) {
  const segments = data.routeKey.split("/").filter(Boolean);
  const category = segments[0] === "desktop" ? "desktop" : "laptop";
  const label = [data.brand?.name, data.selectedSeries?.name]
    .filter(Boolean).join(" ");
  const device = label ? `${label} ${category}` : category;
  if (!segments.length) return {
    heading: "Sell Your Laptop or Desktop Online",
    title: "Sell Laptop or Desktop: Choose Your Device | FindUsed",
    description: "Choose laptop or desktop to start selling online in Bangalore. Browse brands and models, or request help identifying your computer.",
    detail: "Select the category that matches your computer. Use laptop for a portable computer and desktop for a tower or all-in-one. Keep the charger or power cables ready and list separate monitors and accessories when describing the sale.",
  };
  if (data.model) return {
    heading: `Sell Your ${modelDisplayName(data)}`,
    title: `Sell ${modelDisplayName(data)} in Bangalore | FindUsed`,
    description: getModelProfile(data)
      ? `Sell your ${modelDisplayName(data)} in Bangalore. Check processor, RAM and SSD specifications, prepare your device and request a configuration-based assessment.`
      : `Request an assessment for your ${modelDisplayName(data)}. Share condition and pickup details, then confirm the inspected offer and payment terms.`,
    detail: "Check that this exact model matches your device before submitting a request. Describe faults and repairs and confirm the final assessed offer before handover.",
  };
  return {
    heading: `Sell Your Used ${device} Online`,
    title: `Sell Used ${device} Online in Bangalore | FindUsed`,
    description: data.selectedSeries
      ? `Choose your ${device} model for a resale assessment in Bangalore. Check processor, memory, storage, and condition before requesting pickup.`
      : data.brand
        ? `Browse ${data.brand.name} ${category} series to sell your used computer online in Bangalore. Select the exact range and request a configuration-based quote.`
        : category === "desktop"
          ? "Sell your used desktop computer online in Bangalore. Choose a brand, identify tower or all-in-one hardware, and list peripherals for assessment."
          : "Sell your old laptop online in Bangalore. Select your brand and model, share battery and screen condition, and request a quote and pickup details.",
    detail: data.selectedSeries
      ? `Match your ${device} to the complete model name shown in system information or on the device label. Models in the same series may have different processors, graphics, memory, and storage. Report upgrades and select the matching configuration rather than the closest-looking image.`
      : data.brand
        ? `Choose the ${data.brand.name} series printed on your ${category} or listed in system information. A brand name alone is not enough to assess resale value. If your range is missing, ask the team to identify it before selecting a different series.`
        : category === "desktop"
          ? "For a desktop sale, record the processor, RAM, storage, graphics, and form factor. State whether the offer includes only the tower or also a monitor, keyboard, and mouse. Mention power or cooling problems and remove workplace management restrictions before handover."
          : "Before selling a second-hand laptop, record its processor generation, RAM, SSD or hard drive capacity, and model number. Check the screen, keyboard, battery, and charging. Disclose damage and repairs so an initial estimate can be compared with the inspected condition.",
  };
}
