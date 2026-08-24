# Local SEO architecture

The site is structured so city + service landing pages can be added later without
reworking anything. **None of them are generated yet, on purpose.**

## Planned URLs

| Market | Deck page | Fence page |
| --- | --- | --- |
| Evansville, IN (primary) | `/deck-builder-evansville-in.html` | `/fence-company-evansville-in.html` |
| Newburgh, IN | `/deck-builder-newburgh-in.html` | `/fence-company-newburgh-in.html` |
| Henderson, KY | `/deck-builder-henderson-ky.html` | `/fence-company-henderson-ky.html` |
| Owensboro, KY | `/deck-builder-owensboro-ky.html` | `/fence-company-owensboro-ky.html` |

## What already exists to support them

- **Market data** — `build/data/site-data.mjs` → `LOCATIONS`, with city, state,
  neighborhoods, and the `seoSlugs` for each market.
- **Page factory** — `build/pages/location.mjs` builds a full landing page (hero,
  local intro, material options, gallery, estimate form, FAQ, nearby areas,
  final CTA) from a market + service pair.
- **Build flag** — `node build/build.mjs --locations` generates all eight and adds
  them to `sitemap.xml`. It is off by default.
- **Hub page** — `service-areas.html` has a section and a stable anchor per market
  (`#evansville`, `#newburgh`, `#henderson`, `#owensboro`), ready to link down to
  the city pages.
- **Sitemap** — lists the nine live pages and carries the planned URLs as a comment.
- **Schema** — every page includes `Organization` markup with `areaServed` covering
  all four cities; FAQ pages include `FAQPage` markup.

## Before switching the flag on

Eight pages generated from the same paragraphs is a thin doorway-page set: it reads
as spam to search engines and to homeowners, and it can damage the domain. Each page
needs content written for that market first:

1. Real neighborhood and county references for that city.
2. Local specifics — permit and HOA notes, common lot and yard conditions, materials
   that suit the local weather.
3. At least two or three photos from projects in that market.
4. Its own FAQ entries (city-specific timing, permits, common requests).
5. A distinct title, meta description and H1 — not a find-and-replace of the city name.

Write the copy into a `local` object per page (`intro`, `body`, `considerations`,
`faqs`) and pass it to `locationPage()`. Start with Evansville only, confirm it reads
like a page a person wrote, then do the next market.
