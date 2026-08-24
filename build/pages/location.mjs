/* ===========================================================================
   Local SEO page factory — NOT BUILT YET, ON PURPOSE.
   ---------------------------------------------------------------------------
   This module can generate the eight planned city + service landing pages:

     deck-builder-evansville-in.html     fence-company-evansville-in.html
     deck-builder-newburgh-in.html       fence-company-newburgh-in.html
     deck-builder-henderson-ky.html      fence-company-henderson-ky.html
     deck-builder-owensboro-ky.html      fence-company-owensboro-ky.html

   It is wired into the build behind a flag (node build/build.mjs --locations)
   and is intentionally left OFF. Before switching it on, each page needs
   genuinely local content written for it: neighborhoods, local material and
   weather considerations, permit notes, and real project photos from that
   market. Generating all eight from the same paragraphs would be a thin
   doorway-page set and would hurt the domain rather than help it.

   See LOCAL-SEO-PLAN.md at the repo root.
   =========================================================================== */
import { photo, sectionHead, ctaBand, estimateSection, faqList, faqSchema, icon, btn, ESTIMATE_HREF } from "../layout.mjs";
import { pageHero } from "./projects.mjs";
import { DECK_OPTIONS, FENCE_OPTIONS, FAQS, LOCATIONS, GALLERY } from "../data/site-data.mjs";

export const SERVICES = {
  deck: {
    key: "deck", slugPrefix: "deck-builder", label: "Deck Builder", noun: "deck",
    options: DECK_OPTIONS, hero: "decks-hero", tag: "decks", hub: "decks.html",
  },
  fence: {
    key: "fence", slugPrefix: "fence-company", label: "Fence Company", noun: "fence",
    options: FENCE_OPTIONS, hero: "fences-hero", tag: "fences", hub: "fences.html",
  },
};

export function locationSlug(service, location) {
  return service.slugPrefix + "-" + location.city.toLowerCase().replace(/\s+/g, "-") + "-" + location.state.toLowerCase();
}

/* `local` is the market-specific copy that must be written before a page ships:
   { intro, neighborhoods, considerations: [..], faqs: [{q,a:[]}] } */
export function locationPage(service, location, local) {
  local = local || {};
  const slug = locationSlug(service, location);
  const where = location.city + ", " + location.state;
  const faqs = (local.faqs || []).concat([FAQS[0], FAQS[3], FAQS[2]]);
  const shots = GALLERY.filter((g) => g.tags.indexOf(service.tag) > -1).slice(0, 4);

  return {
    path: slug + ".html",
    title: service.label + " in " + where + " | Outdoor Oasis",
    description:
      "Looking for a " + service.noun + " in " + where + "? Outdoor Oasis connects local homeowners with " +
      service.noun + " professionals serving " + location.city + ". Free estimate requests, no obligation.",
    heroImage: service.hero,
    ogImage: service.hero,
    head: faqSchema(faqs),
    body: `
  ${pageHero({
    image: service.hero, imageAlt: service.noun + " project in the " + location.city + " area",
    crumb: '<a href="service-areas.html">Service Areas</a> &nbsp;/&nbsp; ' + where,
    h1: service.label + " in " + where,
    lead: local.intro || "Get connected with a local " + service.noun + " professional serving " + where + ".",
  })}

  <section class="section">
    <div class="container">
      <div class="split">
        <div>
          ${sectionHead(where, "Building a " + service.noun + " in " + location.city + "?")}
          <p class="lead measure" style="margin-top:-18px">${local.body || ""}</p>
          <ul class="tick-list" style="margin-top:18px">${(local.considerations || []).map((c) => "<li>" + c + "</li>").join("")}</ul>
          <div class="btn-row" style="margin-top:26px">${btn("Get My Free Estimate", ESTIMATE_HREF, "btn--primary")}</div>
        </div>
        <div class="split-media">${photo("evansville-yard", service.noun + " project near " + location.city, { w: 1200, h: 900 })}</div>
      </div>
    </div>
  </section>

  <section class="section section--sand section--tight">
    <div class="container">
      ${sectionHead("Options", service.label + " options in " + location.city, null, true)}
      <div class="option-grid option-grid--3">
        ${service.options.map((o) => `<article class="option">
          ${photo(o.photo, o.name, { w: 1200, h: 900 })}
          <div class="option-body"><h3>${o.name}</h3><p>${o.short}</p>
          <a class="link-arrow" href="${service.hub}#${o.slug}">Learn more ${icon("arrow")}</a></div>
        </article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="section section--tight">
    <div class="container">
      ${sectionHead("Inspiration", service.label + " projects", null, true)}
      <div class="gallery-grid">
        ${shots.map((g) => `<figure class="shot">${photo(g.photo, g.caption, { w: 1200, h: 900 })}<figcaption>${g.caption}</figcaption></figure>`).join("")}
      </div>
    </div>
  </section>

  ${estimateSection({ suffix: "-" + slug, title: "Free " + service.noun + " estimate in " + where + ".", body: "Tell us about the project and we'll work on connecting you with a local professional covering " + location.city + "." })}

  <section class="section section--tight">
    <div class="container container--narrow">
      ${sectionHead("FAQ", service.label + " questions in " + location.city, null, true)}
      ${faqList(faqs)}
    </div>
  </section>

  <section class="section section--sand section--tight">
    <div class="container center">
      <h2 style="font-size:clamp(1.4rem,2.6vw,1.9rem)">Nearby areas we serve</h2>
      <div class="pill-row" style="justify-content:center;margin-top:18px">
        ${LOCATIONS.filter((l) => l.id !== location.id).map((l) => `<a class="pill" style="text-decoration:none" href="service-areas.html#${l.id}">${l.city}, ${l.state}</a>`).join("")}
      </div>
    </div>
  </section>

  ${ctaBand("Ready to Improve Your Backyard?", "Get connected with a local " + service.noun + " professional serving " + where + ".", { hideSecondary: true })}
`,
  };
}
