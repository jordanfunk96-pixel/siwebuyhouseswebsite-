# Build order — deliberately gated

The point of this order is to avoid building a whole system (forms, CRM, automations,
routing, SEO pages) around a first-generation website that hasn't been reviewed yet.

## Now — stage 1, done and awaiting review

- [x] Nine pages built: Home, Decks, Fences, How It Works, Project Gallery,
      Service Areas, About, FAQ, Contact
- [x] Homepage in the required section order
- [x] Design system, mobile-first layout, CTA above the fold and repeated throughout
- [x] Local SEO architecture prepared (see `LOCAL-SEO-PLAN.md`)
- [x] Estimate form UI, validation and states — **not connected to anything**

**What to review first: the homepage, visually.** Scroll it on a phone and on a
desktop and mark up anything that's off — hero, imagery, headline hierarchy,
section order, tone of the copy, button wording. Design and copy get fixed here,
before anything is built on top of the site.

## Blocked until the homepage is approved

- [ ] **Real photography.** Every image is an illustrated stand-in. `IMAGE-BRIEF.md`
      lists the exact shot needed for each of the 33 slots. This is the single
      biggest visual upgrade available and is worth doing right after the layout
      is signed off.
- [ ] **Forms.** Connect the estimate form to a real endpoint, add spam protection
      beyond the honeypot, thank-you page, and conversion tracking.
- [ ] **CRM.** Contact records, pipeline stages, lead source and project-type fields.
- [ ] **Automations.** Instant confirmation to the homeowner, internal alert,
      follow-up sequence for unmatched or "just planning" requests.
- [ ] **Contractor routing.** How a request reaches the right professional, what
      happens when nobody is available, and how the homeowner gets told either way.
- [ ] **Local SEO pages.** Eight city + service pages, one market at a time, with
      real local content (`LOCAL-SEO-PLAN.md`).
- [ ] **Launch items.** Real domain, real email address, phone number if there is
      one, analytics, privacy policy and terms.

## Content decisions still open

- No phone number was provided, so the site does not show one. A visible phone
  number usually lifts conversion for home-improvement leads — worth adding.
- No claims about ratings, reviews, years in business, licensing, insurance or
  warranties appear anywhere, because none were provided. If any become
  documented and true, the trust section is where they belong.
