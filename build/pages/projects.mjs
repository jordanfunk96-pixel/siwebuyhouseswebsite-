import { photo, sectionHead, ctaBand, estimateSection, faqList, faqSchema, icon, btn, ESTIMATE_HREF } from "../layout.mjs";
import { DECK_OPTIONS, FENCE_OPTIONS, GALLERY, FAQS, LOCATIONS } from "../data/site-data.mjs";

function pageHero(o) {
  return `<section class="page-hero">
    <div class="hero-media">${photo(o.image, o.imageAlt, { eager: true, w: 1920, h: 900 })}</div>
    <div class="container page-hero-inner">
      <p class="crumbs"><a href="index.html">Home</a> &nbsp;/&nbsp; ${o.crumb}</p>
      <h1>${o.h1}</h1>
      <p class="lead">${o.lead}</p>
      <div class="btn-row">
        ${btn("Get My Free Estimate", ESTIMATE_HREF, "btn--primary")}
        ${o.secondary || ""}
      </div>
    </div>
  </section>`;
}
export { pageHero };

function detailOption(o, i) {
  return `<section class="section${i % 2 ? " section--sand" : ""}" id="${o.slug}">
    <div class="container">
      <div class="split${i % 2 ? " split--flip" : ""}">
        <div class="split-media">${photo(o.photo, o.name + " example project", { w: 1200, h: 900 })}</div>
        <div>
          <span class="eyebrow">${o.eyebrow}</span>
          <h2>${o.name}</h2>
          <p class="lead" style="margin-top:14px">${o.body}</p>
          <ul class="tick-list">${o.points.map((p) => `<li>${p}</li>`).join("")}</ul>
          <div class="btn-row" style="margin-top:26px">
            ${btn("Get My Free Estimate", ESTIMATE_HREF, "btn--primary")}
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function galleryStrip(tag, title, body) {
  const shots = GALLERY.filter((g) => g.tags.indexOf(tag) > -1).slice(0, 4);
  return `<section class="section section--tight">
    <div class="container">
      ${sectionHead("Inspiration", title, body)}
      <div class="gallery-grid">
        ${shots.map((g) => `<figure class="shot">${photo(g.photo, g.caption, { w: 1200, h: 900 })}<figcaption>${g.caption}</figcaption></figure>`).join("\n        ")}
      </div>
      <div class="btn-row" style="margin-top:26px"><a class="link-arrow" href="gallery.html">See the full gallery ${icon("arrow")}</a></div>
    </div>
  </section>`;
}

function areaStrip() {
  return `<section class="section section--sand section--tight">
    <div class="container center">
      <span class="eyebrow">Where we serve</span>
      <h2 style="font-size:clamp(1.4rem,2.6vw,1.9rem)">Evansville, Newburgh, Henderson and Owensboro</h2>
      <p class="lead" style="margin-top:12px;max-width:60ch;margin-inline:auto">Outdoor Oasis works with local professionals across the Evansville tri-state area.</p>
      <div class="pill-row" style="justify-content:center;margin-top:20px">
        ${LOCATIONS.map((l) => `<a class="pill" href="service-areas.html#${l.id}" style="text-decoration:none">${l.city}, ${l.state}</a>`).join("")}
      </div>
    </div>
  </section>`;
}
export { galleryStrip, areaStrip };

/* --------------------------------------------------------------- DECKS --- */
const deckFaqs = [FAQS[5], FAQS[7], FAQS[0], FAQS[3]];

export const decks = {
  path: "decks.html",
  title: "Deck Builders in the Evansville, IN Area | Outdoor Oasis",
  description:
    "Composite, pressure-treated wood, PVC, replacement and new construction decks. Get connected with a local deck professional serving Evansville and the tri-state area.",
  heroImage: "decks-hero",
  ogImage: "decks-hero",
  head: faqSchema(deckFaqs),
  body: `
  ${pageHero({
    image: "decks-hero", imageAlt: "Large composite deck with lighting at dusk",
    crumb: "Decks", h1: "Build a Deck",
    lead: "Composite, wood or PVC. New build or replacement. Tell us what you have in mind and get connected with a local deck professional serving the Evansville area.",
    secondary: '<a class="btn btn--ghost-light" href="fences.html">Build a Fence Instead</a>',
  })}

  <section class="section">
    <div class="container">
      <div class="split">
        <div>
          ${sectionHead("Start here", "A deck changes how you use the whole yard.")}
          <p class="lead measure" style="margin-top:-18px">Most deck projects start with the same three questions: how big, what material, and what will it cost. The fastest way to real answers is a local professional standing in your yard.</p>
          <p class="measure" style="margin-top:16px;color:var(--muted)">Send one request and we'll work on connecting you with someone who builds the kind of deck you're describing &mdash; in your area, in your timeframe.</p>
          <div class="btn-row" style="margin-top:26px">
            ${btn("Get My Free Estimate", ESTIMATE_HREF, "btn--primary")}
            <a class="btn btn--outline" href="how-it-works.html">How it works</a>
          </div>
        </div>
        <div class="split-media">${photo("family-deck-evening", "Family on a deck in the evening with string lights", { w: 1600, h: 1000 })}</div>
      </div>
    </div>
  </section>

  <section class="section section--sand section--tight">
    <div class="container">
      ${sectionHead("Deck options", "Five ways homeowners get a deck built.", null, true)}
      <div class="option-grid option-grid--3">
        ${DECK_OPTIONS.map((o) => `<article class="option">
          ${photo(o.photo, o.name, { w: 1200, h: 900 })}
          <div class="option-body">
            <h3>${o.name}</h3>
            <p>${o.short}</p>
            <a class="link-arrow" href="#${o.slug}">More on ${o.name.toLowerCase()} ${icon("arrow")}</a>
          </div>
        </article>`).join("\n        ")}
      </div>
    </div>
  </section>

  ${DECK_OPTIONS.map((o, i) => detailOption(Object.assign({ eyebrow: "Deck material" }, o), i)).join("\n")}

  ${estimateSection({ suffix: "-decks", title: "Get a free estimate on your deck.", body: "Tell us the material you're leaning toward, roughly how big, and when you'd like it done. We'll work on connecting you with a local deck professional." })}

  ${galleryStrip("decks", "Deck projects for inspiration.", "Composite, wood and PVC decks in the kind of backyards you'll recognize.")}

  <section class="section section--tight">
    <div class="container container--narrow">
      ${sectionHead("Deck FAQ", "Deck questions, answered.", null, true)}
      ${faqList(deckFaqs)}
      <div class="btn-row btn-row--center" style="margin-top:26px"><a class="link-arrow" href="faq.html">All FAQs ${icon("arrow")}</a></div>
    </div>
  </section>

  ${areaStrip()}
  ${ctaBand("Ready to Improve Your Backyard?", "Get connected with a local deck professional serving the Evansville tri-state area.", { hideSecondary: true })}
`,
};

/* -------------------------------------------------------------- FENCES --- */
const fenceFaqs = [FAQS[6], FAQS[7], FAQS[8], FAQS[0]];

export const fences = {
  path: "fences.html",
  title: "Fence Companies in the Evansville, IN Area | Outdoor Oasis",
  description:
    "Privacy, wood, vinyl, aluminum and chain link fencing, replacement and new installation. Get connected with a local fence professional serving Evansville and the tri-state area.",
  heroImage: "fences-hero",
  ogImage: "fences-hero",
  head: faqSchema(fenceFaqs),
  body: `
  ${pageHero({
    image: "fences-hero", imageAlt: "Cedar privacy fence running along a backyard at golden hour",
    crumb: "Fences", h1: "Build a Fence",
    lead: "Privacy, wood, vinyl, aluminum or chain link. Replacing an old fence or starting fresh. Get connected with a local fence professional serving the Evansville area.",
    secondary: '<a class="btn btn--ghost-light" href="decks.html">Build a Deck Instead</a>',
  })}

  <section class="section">
    <div class="container">
      <div class="split split--flip">
        <div>
          ${sectionHead("Start here", "The right fence depends on what it's for.")}
          <p class="lead measure" style="margin-top:-18px">Privacy from the neighbors, a safe yard for the dog, a boundary that finally looks finished &mdash; each one points to a different material and height.</p>
          <p class="measure" style="margin-top:16px;color:var(--muted)">Tell us what the fence needs to do. We'll work on connecting you with a local professional who installs that kind of fence.</p>
          <div class="btn-row" style="margin-top:26px">
            ${btn("Get My Free Estimate", ESTIMATE_HREF, "btn--primary")}
            <a class="btn btn--outline" href="how-it-works.html">How it works</a>
          </div>
        </div>
        <div class="split-media">${photo("wood-fence-gate", "Wood privacy fence with a matching gate", { w: 1200, h: 900 })}</div>
      </div>
    </div>
  </section>

  <section class="section section--sand section--tight">
    <div class="container">
      ${sectionHead("Fence options", "Seven fencing paths, one request.", null, true)}
      <div class="option-grid option-grid--3">
        ${FENCE_OPTIONS.map((o) => `<article class="option">
          ${photo(o.photo, o.name, { w: 1200, h: 900 })}
          <div class="option-body">
            <h3>${o.name}</h3>
            <p>${o.short}</p>
            <a class="link-arrow" href="#${o.slug}">More on ${o.name.toLowerCase()} ${icon("arrow")}</a>
          </div>
        </article>`).join("\n        ")}
      </div>
    </div>
  </section>

  ${FENCE_OPTIONS.map((o, i) => detailOption(Object.assign({ eyebrow: "Fence type" }, o), i)).join("\n")}

  ${estimateSection({ suffix: "-fences", title: "Get a free estimate on your fence.", body: "Tell us the material, roughly how much fence line, and whether it's a replacement. We'll work on connecting you with a local fence professional." })}

  ${galleryStrip("fences", "Fence projects for inspiration.", "Privacy, ornamental and practical fencing across the tri-state.")}

  <section class="section section--tight">
    <div class="container container--narrow">
      ${sectionHead("Fence FAQ", "Fence questions, answered.", null, true)}
      ${faqList(fenceFaqs)}
      <div class="btn-row btn-row--center" style="margin-top:26px"><a class="link-arrow" href="faq.html">All FAQs ${icon("arrow")}</a></div>
    </div>
  </section>

  ${areaStrip()}
  ${ctaBand("Ready to Improve Your Backyard?", "Get connected with a local fence professional serving the Evansville tri-state area.", { hideSecondary: true })}
`,
};
