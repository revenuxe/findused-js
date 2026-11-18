# SEO audit and implementation — 18 November 2026

## Evidence and limits

The supplied Search Console screenshots show 54 impressions, 13 clicks, 24.1% CTR,
and average position 40.4 over 28 days. Visible queries include “sell laptop online”,
“sell used laptop online”, “sell laptop online bangalore”, “sell desktop”, and
“sell macbook bangalore”. These establish relevant search intent, not market-wide
keyword volume. At least some URLs appear in Google; page-level indexing status
cannot be determined from the performance chart. No direct Search Console account
access or complete crawl logs were available.

## Page intent map

| Pages | Purpose and target |
| --- | --- |
| `/` | Sell used laptop online in Bangalore; introduction to the service |
| `/bangalore` | Laptop and desktop buyers in Bangalore; device/location guide hub |
| `/bangalore/{brand}` | Sell the named brand in Bangalore; identify product families |
| `/models/*`, `/gaming/*` | Sell the exact device range; configuration and condition advice |
| `/sell` | Choose laptop or desktop |
| `/sell/laptop`, `/sell/desktop` | Select a category, start assessment, browse brands |
| `/sell/{category}/{brand}/{series}` | Select the exact model in a catalog series |
| `/bangalore/areas/*` | Local pickup enquiry, with an individual locality tip |
| `/repair` | Laptop and desktop repair in Bangalore; symptoms and diagnosis |
| `/blog/*` | Informational questions, preparation, resale value, and buying checks |
| `/about`, `/contact` | Business identity, contact details, and trust |

## Implemented

- Central metadata for 20 selling guides, with unique titles, descriptions,
  self-referencing canonicals, and consistent social metadata.
- Device-specific introductions and existing distinct configuration advice retained.
  Brand headings retain “laptop” or “desktop”; model names are not shortened away.
- Bangalore hub targets buyer/guide discovery separately from the homepage.
- Catalog headings, descriptions, and explanatory copy match category, brand,
  series, or model intent. Removed unsupported guaranteed-price, safe-wipe,
  and India-wide service promises from catalog metadata.
- Local area headings use used-laptop selling intent; local tips appear in FAQs.
- Repair service has a descriptive local heading, symptoms guidance, and questions
  about diagnosis/cost. Repair booking and completion steps use noindex/follow.
- Customer claims are consistently 500+. Removed unsupported 10,000-review markup,
  sample reviews, duplicate homepage business markup, unused SearchAction, and
  FAQ markup that differed from visible answers. Homepage FAQ no longer promises
  30% higher offers, universal acceptance, mobile-phone buying, or all-India pickup.
- Removed the layout-level homepage canonical to avoid inheritance on unrelated pages.
- Sitemap blog lookup has an eight-second timeout and static/editorial fallback;
  invalid modification dates are omitted and duplicate URLs removed.
- Analytics loads only with a valid `NEXT_PUBLIC_GA_MEASUREMENT_ID`; the placeholder
  ID is no longer sent. Configure the real ID in hosting and rebuild to collect GA data.

Shared navigation, preparation steps, and legitimate business instructions remain
consistent. No claim is made that every sentence is unique or that a template is
itself an indexing violation. Published database blog content was not rewritten.

## Validation and follow-up

Run `node scripts/check-seo.cjs`, `npx tsc --noEmit --incremental false`, and
`npm run build`. The SEO check rejects duplicate guide metadata and advice and
checks distinct catalog copy across category, brand, series, and booking intents.

After deployment, inspect the homepage, one brand guide, one model guide, and a
catalog category in Search Console. Check the Google-selected canonical, rendered
content, crawl status, and sitemap success. Compare branded and non-branded queries
and page-level impressions over time. Do not treat an H1 edit as a ranking guarantee.

Sources: [Google Search Essentials](https://developers.google.com/search/docs/essentials),
[canonical URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls),
[helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content),
and [title links](https://developers.google.com/search/docs/appearance/title-link).
