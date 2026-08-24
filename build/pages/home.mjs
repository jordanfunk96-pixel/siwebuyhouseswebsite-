import { photo, sectionHead, ctaBand, estimateSection, faqList, faqSchema, icon, btn, ESTIMATE_HREF } from "../layout.mjs";
import { TRUST, DECK_OPTIONS, FENCE_OPTIONS, WHY_US, LOCATIONS, GALLERY, FAQS, HOME_FAQ_SLUGS } from "../data/site-data.mjs";

const homeFaqs = HOME_FAQ_SLUGS.map((i) => FAQS[i]);

function optionCard(o) {
  return `<article class="option">
        ${photo(o.photo, o.name + " project example", { w: 1200, h: 900 })}
        <div class="option-body">
          <h3>${o.name}</h3>
          <p>${o.short}</p>
        </div>
      </article>`;
}

export const home = {
  path: "index.html",
  title: "Outdoor Oasis | Deck & Fence Professionals in the Evansville, IN Area",
  description:
    "Your backyard could be better. Outdoor Oasis connects Evansville-area homeowners with local deck and fence professionals. Free estimate requests, no obligation.",
  heroImage: "hero-backyard-deck-dusk",
  head: faqSchema(homeFaqs),
  body: `

  <!-- 1. HERO -->
  <section class="hero">
    <div class="hero-media">${photo("hero-backyard-deck-dusk", "Composite deck with a pergola and string lights in a landscaped backyard at dusk", { eager: true, w: 1920, h: 1200 })}</div>
    <div class="container hero-inner">
      <div class="hero-copy">
        <h1>Your Backyard Could Be Better.</h1>
        <p class="lead">Get connected with a local deck or fence professional serving the Evansville area.</p>
        <div class="btn-row">
          <a class="btn btn--ghost-light" href="decks.html">Build a Deck</a>
          <a class="btn btn--ghost-light" href="fences.html">Build a Fence</a>
          ${btn("Get My Free Estimate", ESTIMATE_HREF, "btn--primary")}
        </div>
        <p class="hero-note">
          <span>${icon("check")} Free to request</span>
          <span>${icon("check")} No obligation</span>
          <span>${icon("check")} Local professionals</span>
        </p>
      </div>
    </div>
  </section>

  <!-- 2. TRUST -->
  <section class="trust">
    <div class="container">
      <div class="trust-grid">
        ${TRUST.map((t) => `<div class="trust-item">${icon(t.icon)}<div><h3>${t.title}</h3><p>${t.body}</p></div></div>`).join("\n        ")}
      </div>
    </div>
  </section>

  <!-- 3. CHOOSE YOUR PROJECT -->
  <section class="section">
    <div class="container">
      ${sectionHead("Choose your project", "What are you building?", "Pick the project you have in mind and we'll take it from there.", true)}
      <div class="choice-grid">
        <a class="choice-card" href="decks.html">
          ${photo("choose-decks", "Composite deck with black railing off the back of a home", { w: 1200, h: 1400 })}
          <div class="choice-body">
            <h3>Decks</h3>
            <p>Somewhere to eat dinner, watch the kids and end the day.</p>
            <ul class="choice-tags"><li>Composite</li><li>Wood</li><li>PVC</li><li>Replacement</li><li>New build</li></ul>
            <span class="choice-go">Build a Deck ${icon("arrow")}</span>
          </div>
        </a>
        <a class="choice-card" href="fences.html">
          ${photo("choose-fences", "Cedar privacy fence enclosing a green backyard", { w: 1200, h: 1400 })}
          <div class="choice-body">
            <h3>Fences</h3>
            <p>Privacy, a safe yard for the dog, and a line that looks sharp.</p>
            <ul class="choice-tags"><li>Privacy</li><li>Wood</li><li>Vinyl</li><li>Aluminum</li><li>Chain link</li></ul>
            <span class="choice-go">Build a Fence ${icon("arrow")}</span>
          </div>
        </a>
      </div>
    </div>
  </section>

  <!-- 4. INSPIRATION -->
  <section class="section section--sand">
    <div class="container">
      ${sectionHead("Outdoor inspiration", "Backyards worth spending time in.", "Deck and fence projects like the ones homeowners around the tri-state are asking for.")}
      <div class="gallery-grid">
        ${GALLERY.slice(0, 6).map((g) => `<figure class="shot">
          ${photo(g.photo, g.caption, { w: 1200, h: 900 })}
          <figcaption>${g.caption}</figcaption>
        </figure>`).join("\n        ")}
      </div>
      <div class="btn-row btn-row--center" style="margin-top:32px">
        <a class="link-arrow" href="gallery.html">See the full project gallery ${icon("arrow")}</a>
      </div>
    </div>
  </section>

  <!-- 5. HOW IT WORKS -->
  <section class="section">
    <div class="container">
      ${sectionHead("How it works", "Three steps. That's the whole thing.", null, true)}
      <div class="steps">
        <div class="step"><span class="step-num">1</span><h3>Tell Us About Your Project</h3><p>A couple of details about what you want built, where you are and when you'd like it done.</p></div>
        <div class="step"><span class="step-num">2</span><h3>We Find the Right Fit</h3><p>We look for a local professional suited to your project type, materials, area and timing.</p></div>
        <div class="step"><span class="step-num">3</span><h3>Connect With a Local Professional</h3><p>They follow up with you directly about a free estimate. You decide whether to move forward.</p></div>
      </div>
      <div class="btn-row btn-row--center" style="margin-top:34px">
        ${btn("Get My Free Estimate", ESTIMATE_HREF, "btn--primary")}
        <a class="btn btn--outline" href="how-it-works.html">See how it works</a>
      </div>
    </div>
  </section>

  <!-- 6. FREE ESTIMATE -->
  ${estimateSection({ suffix: "-home" })}

  <!-- 7. DECK OPTIONS -->
  <section class="section">
    <div class="container">
      ${sectionHead("Deck options", "Decks, in the materials people actually ask for.", "Composite, pressure-treated wood, PVC, replacement decks and new construction.")}
      <div class="option-grid option-grid--3">
        ${DECK_OPTIONS.map(optionCard).join("\n        ")}
      </div>
      <div class="btn-row" style="margin-top:30px">
        <a class="btn btn--forest" href="decks.html">Build a Deck</a>
        ${btn("Get My Free Estimate", ESTIMATE_HREF, "btn--primary")}
      </div>
    </div>
  </section>

  <!-- 8. FENCE OPTIONS -->
  <section class="section section--sand">
    <div class="container">
      ${sectionHead("Fence options", "Fencing for privacy, pets and curb appeal.", "Privacy, wood, vinyl, aluminum, chain link, replacement and new installation.")}
      <div class="option-grid option-grid--3">
        ${FENCE_OPTIONS.map(optionCard).join("\n        ")}
      </div>
      <div class="btn-row" style="margin-top:30px">
        <a class="btn btn--forest" href="fences.html">Build a Fence</a>
        ${btn("Get My Free Estimate", ESTIMATE_HREF, "btn--primary")}
      </div>
    </div>
  </section>

  <!-- 9. WHY OUTDOOR OASIS -->
  <section class="section">
    <div class="container">
      <div class="split split--wide-media">
        <div>
          ${sectionHead("Why Outdoor Oasis", "Finding the right professional shouldn't be the hard part.")}
          <p class="lead measure" style="margin-top:-18px">Most homeowners start by calling four or five companies, leaving messages and waiting. Outdoor Oasis exists so you can skip that: tell us what you want built once, and we work on connecting you with a local professional who fits the project and has room for it.</p>
          <div class="btn-row" style="margin-top:26px">
            ${btn("Get My Free Estimate", ESTIMATE_HREF, "btn--primary")}
          </div>
        </div>
        <div class="feature-grid" style="grid-template-columns:1fr">
          ${WHY_US.slice(0, 4).map((f) => `<div class="feature"><span class="feature-icon">${icon(f.icon)}</span><div><h3>${f.title}</h3><p>${f.body}</p></div></div>`).join("\n          ")}
        </div>
      </div>
    </div>
  </section>

  <!-- 10. SERVICE AREA -->
  <section class="section section--sand">
    <div class="container">
      ${sectionHead("Service areas", "Serving Evansville and the tri-state area.", "Evansville, Indiana is our primary market, with coverage across the surrounding Indiana and Kentucky communities.")}
      <div class="area-grid">
        ${LOCATIONS.map((l) => `<article class="area" id="${l.id}-home">
          <span class="badge${l.primary ? " badge--primary" : ""}">${l.primary ? "Primary market" : "Also serving"}</span>
          <span class="state">${l.stateName}</span>
          <h3>${l.city}, ${l.state}</h3>
          <p>${l.blurb}</p>
          <a class="link-arrow" href="service-areas.html#${l.id}">${l.city} details ${icon("arrow")}</a>
        </article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <!-- 11. FAQ -->
  <section class="section">
    <div class="container container--narrow">
      ${sectionHead("FAQ", "Questions homeowners ask first.", null, true)}
      ${faqList(homeFaqs)}
      <div class="btn-row btn-row--center" style="margin-top:28px">
        <a class="link-arrow" href="faq.html">Read all frequently asked questions ${icon("arrow")}</a>
      </div>
    </div>
  </section>

  <!-- 12. FINAL CTA -->
  ${ctaBand("Ready to Improve Your Backyard?", "Tell us what you want built and get connected with a local deck or fence professional. Free to request, no obligation.")}
`,
};
