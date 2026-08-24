# Outdoor Oasis — website (first version, for review)

A modern, conversion-focused marketing site for **Outdoor Oasis**, a home-improvement
matching service that connects homeowners in the Evansville, Indiana tri-state area
with local deck and fence professionals.

> **Not published.** This is the first version, built for visual review. Nothing is
> deployed, no forms are connected, and no CRM/automation exists yet. See
> `NEXT-STEPS.md` for the build order.

## Look at it

```bash
npx --yes http-server outdoor-oasis -p 8080     # then open http://localhost:8080
```

Opening `outdoor-oasis/index.html` directly in a browser also works — every internal
link and asset path is relative.

## What's here

```
outdoor-oasis/            the site (plain static HTML/CSS/JS — no framework, no build needed to view)
  index.html              Home
  decks.html              Decks
  fences.html             Fences
  how-it-works.html       How It Works
  gallery.html            Project Gallery
  service-areas.html      Service Areas
  about.html              About
  faq.html                FAQ
  contact.html            Contact  (primary estimate form, #estimate)
  assets/css/styles.css   the whole design system, one file
  assets/js/site.js       mobile nav, gallery filter, form preview handler
  assets/img/photos/      generated placeholder imagery (see IMAGE-BRIEF.md)
  robots.txt, sitemap.xml

build/                    generator that produces the site
  build.mjs               entry point
  layout.mjs              header, footer, CTA blocks, estimate form, schema markup
  photos.mjs              scene generator for the placeholder imagery
  data/site-data.mjs      ALL page copy (materials, FAQs, service areas, trust points)
  data/photos-manifest.mjs  image slots + the real-photo brief for each
  pages/*.mjs             one module per page
```

Rebuild after any edit to `build/`:

```bash
node build/build.mjs
```

Editing the generated HTML directly works too, but the header, footer and CTA blocks
repeat across nine pages — changing them in `build/layout.mjs` and rebuilding keeps
them consistent.

## Conversion structure

- "Get My Free Estimate" is above the fold on every page, in the sticky header on
  desktop, and in a fixed bottom bar on mobile.
- The CTA repeats after every two to three sections; the estimate form itself appears
  on Home, Decks, Fences, How It Works, Gallery, About and Contact.
- "Build a Deck" and "Build a Fence" run as the secondary path throughout.
- Sections are short, mobile-first, and use no scroll animations.
- Total page weight is small: no framework, no JS libraries, SVG imagery
  (~10 KB per image), one stylesheet, one 2 KB script.

## Language rules baked into the copy

Outdoor Oasis is a **matching service**, not a contractor. The copy never says
"we build", "our crews", "our installers" or "our warranty", and never claims
ratings, review counts, years in business, licensing, insurance, certifications or
warranties. It uses "local professionals", "participating contractors",
"get connected" and "request a free estimate". The footer carries a plain-language
disclaimer on every page. Keep this rule when editing `build/data/site-data.mjs`.

## Placeholders to replace before launch

| What | Where | Note |
| --- | --- | --- |
| Domain `https://www.example.com` | `build/layout.mjs` → `SITE.url` | canonical tags, Open Graph, sitemap |
| Email `hello@example.com` | `build/layout.mjs` → `SITE.email` | shown on the Contact page |
| Phone number | not present anywhere | none was provided — add to `SITE` and the header/contact page when there is one |
| Imagery | `outdoor-oasis/assets/img/photos/` | all 33 images are illustrated stand-ins — see `IMAGE-BRIEF.md` |
| Form delivery | `outdoor-oasis/assets/js/site.js` | the form is deliberately not connected |
