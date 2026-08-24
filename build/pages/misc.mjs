import { photo, sectionHead, ctaBand, estimateSection, estimateForm, faqList, faqSchema, icon, btn, ESTIMATE_HREF, SITE } from "../layout.mjs";
import { pageHero, areaStrip } from "./projects.mjs";
import { LOCATIONS, GALLERY, FAQS, WHY_US, TRUST } from "../data/site-data.mjs";

/* ------------------------------------------------------- HOW IT WORKS --- */
const hiwFaqs = [FAQS[3], FAQS[4], FAQS[9], FAQS[2]];

export const howItWorks = {
  path: "how-it-works.html",
  title: "How It Works | Outdoor Oasis Deck & Fence Matching",
  description:
    "Tell us about your project, we find the right fit, and you get connected with a local deck or fence professional in the Evansville area. Free, with no obligation.",
  heroImage: "how-it-works-hero",
  ogImage: "how-it-works-hero",
  head: faqSchema(hiwFaqs),
  body: `
  ${pageHero({
    image: "how-it-works-hero", imageAlt: "Backyard patio with a fence and outdoor dining set",
    crumb: "How It Works", h1: "How Outdoor Oasis Works",
    lead: "One short request instead of a morning of phone calls. Here's exactly what happens.",
  })}

  <section class="section">
    <div class="container">
      <div class="steps">
        <div class="step"><span class="step-num">1</span><h3>Tell Us About Your Project</h3><p>Deck or fence, material you're leaning toward, roughly the size, your city and your timing. It takes about a minute.</p></div>
        <div class="step"><span class="step-num">2</span><h3>We Find the Right Fit</h3><p>We look for a local professional who works on your project type, in your area, with availability in your timeframe.</p></div>
        <div class="step"><span class="step-num">3</span><h3>Connect With a Local Professional</h3><p>They follow up with you directly to talk through the project and put together a free estimate. You decide whether to move forward.</p></div>
      </div>
      <div class="btn-row btn-row--center" style="margin-top:34px">${btn("Get My Free Estimate", ESTIMATE_HREF, "btn--primary")}</div>
    </div>
  </section>

  <section class="section section--sand">
    <div class="container">
      <div class="split">
        <div class="split-media">${photo("about-split", "Homeowner and a professional looking over a backyard project", { w: 1200, h: 900 })}</div>
        <div>
          ${sectionHead("Before you send it", "What's helpful to have ready.")}
          <p class="measure" style="margin-top:-18px;color:var(--muted)">None of this is required &mdash; send the request either way. It just makes the first conversation faster.</p>
          <ul class="tick-list" style="margin-top:18px">
            <li>Roughly where the deck or fence goes, and roughly how big</li>
            <li>The material you're leaning toward, if you have one in mind</li>
            <li>Whether it's a new build or replacing something existing</li>
            <li>Photos of the space, or of projects you've saved and liked</li>
            <li>Your timing, even if the answer is "sometime this year"</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      ${sectionHead("Straight answers", "What Outdoor Oasis is, and isn't.", null, true)}
      <div class="feature-grid">
        <div class="feature"><span class="feature-icon">${icon("match")}</span><div><h3>We're a matching service</h3><p>Outdoor Oasis connects homeowners with independent local deck and fence professionals. That's the service.</p></div></div>
        <div class="feature"><span class="feature-icon">${icon("ruler")}</span><div><h3>We don't do the construction</h3><p>The estimate, the materials, the schedule and the work all come from the professional you choose to hire.</p></div></div>
        <div class="feature"><span class="feature-icon">${icon("tag")}</span><div><h3>It's free for homeowners</h3><p>Requesting an estimate costs nothing and doesn't obligate you to anything.</p></div></div>
        <div class="feature"><span class="feature-icon">${icon("list")}</span><div><h3>You make every call</h3><p>What gets built, who builds it and whether it happens at all is entirely your decision.</p></div></div>
      </div>
    </div>
  </section>

  ${estimateSection({ suffix: "-hiw" })}

  <section class="section section--tight">
    <div class="container container--narrow">
      ${sectionHead("Questions", "About the process.", null, true)}
      ${faqList(hiwFaqs)}
    </div>
  </section>

  ${ctaBand("Ready to Improve Your Backyard?", "Start with one short request. We'll take it from there.")}
`,
};

/* ------------------------------------------------------------ GALLERY --- */
const FILTERS = [
  { label: "Everything", value: "all" },
  { label: "Decks", value: "decks" },
  { label: "Fences", value: "fences" },
  { label: "Backyards", value: "backyards" },
];

export const gallery = {
  path: "gallery.html",
  title: "Project Gallery | Decks & Fences in the Evansville Area | Outdoor Oasis",
  description:
    "Deck and fence inspiration: composite and wood decking, privacy, vinyl and aluminum fencing, and finished backyard spaces around the Evansville tri-state area.",
  heroImage: "gallery-hero",
  ogImage: "gallery-hero",
  body: `
  ${pageHero({
    image: "gallery-hero", imageAlt: "Backyard fire pit and patio at dusk",
    crumb: "Project Gallery", h1: "Project Gallery",
    lead: "Decks, fences and finished backyards to help you figure out what you want before anyone measures anything.",
  })}

  <section class="section">
    <div class="container">
      <div class="filters" role="group" aria-label="Filter gallery">
        ${FILTERS.map((f, i) => `<button class="filter" type="button" data-filter="${f.value}" aria-pressed="${i === 0}">${f.label}</button>`).join("\n        ")}
      </div>
      <div class="gallery-grid">
        ${GALLERY.map((g) => `<figure class="shot" data-tags="${g.tags}">
          ${photo(g.photo, g.caption, { w: 1200, h: 900 })}
          <figcaption>${g.caption}</figcaption>
        </figure>`).join("\n        ")}
      </div>
      <p class="small muted" style="margin-top:22px;max-width:70ch">Images are shown for design inspiration. Materials, colors and layouts vary by project and by the professional you work with.</p>
    </div>
  </section>

  ${estimateSection({ suffix: "-gallery", title: "See something you want in your backyard?", body: "Save the look, then tell us about it. We'll work on connecting you with a local professional who builds it." })}

  ${ctaBand("Ready to Improve Your Backyard?", "Free to request. No obligation. Serving Evansville and the surrounding tri-state area.")}
`,
};

/* ------------------------------------------------------ SERVICE AREAS --- */
export const serviceAreas = {
  path: "service-areas.html",
  title: "Service Areas | Evansville, Newburgh, Henderson & Owensboro | Outdoor Oasis",
  description:
    "Outdoor Oasis serves Evansville, Indiana and the surrounding tri-state area, including Newburgh, IN, Henderson, KY and Owensboro, KY.",
  heroImage: "service-areas-hero",
  ogImage: "service-areas-hero",
  body: `
  ${pageHero({
    image: "service-areas-hero", imageAlt: "Neighborhood backyard with a new vinyl privacy fence",
    crumb: "Service Areas", h1: "Serving Evansville & the Tri-State",
    lead: "Evansville, Indiana is our primary market. We also work with local professionals across the surrounding Indiana and Kentucky communities.",
  })}

  <section class="section section--tight">
    <div class="container">
      <div class="area-grid">
        ${LOCATIONS.map((l) => `<article class="area">
          <span class="badge${l.primary ? " badge--primary" : ""}">${l.primary ? "Primary market" : "Also serving"}</span>
          <span class="state">${l.stateName}</span>
          <h3>${l.city}, ${l.state}</h3>
          <p>${l.blurb}</p>
          <a class="link-arrow" href="#${l.id}">Details ${icon("arrow")}</a>
        </article>`).join("\n        ")}
      </div>
    </div>
  </section>

  ${LOCATIONS.map((l, i) => `
  <!-- Local landing pages planned for this market (not yet built):
       ${l.seoSlugs.map((s) => "/" + s + ".html").join("  ")} -->
  <section class="section${i % 2 === 0 ? " section--sand" : ""}" id="${l.id}">
    <div class="container">
      <div class="split${i % 2 ? " split--flip" : ""}">
        <div class="split-media">${photo(i % 2 ? "privacy-fence-cedar" : "evansville-yard", "Backyard project in the " + l.city + " area", { w: 1200, h: 900 })}</div>
        <div>
          <span class="eyebrow">${l.stateName}</span>
          <h2>Decks &amp; Fences in ${l.city}, ${l.state}</h2>
          <p class="lead" style="margin-top:14px">${l.blurb}</p>
          <p style="margin-top:14px;color:var(--muted)">${l.note}</p>
          <ul class="town-list">${l.towns.map((t) => `<li>${t}</li>`).join("")}</ul>
          <div class="btn-row" style="margin-top:24px">
            ${btn("Get My Free Estimate", ESTIMATE_HREF, "btn--primary")}
            <a class="btn btn--outline btn--sm" href="decks.html">Build a Deck</a>
            <a class="btn btn--outline btn--sm" href="fences.html">Build a Fence</a>
          </div>
        </div>
      </div>
    </div>
  </section>`).join("\n")}

  <section class="section section--tight">
    <div class="container container--narrow center">
      <h2 style="font-size:clamp(1.4rem,2.6vw,1.9rem)">Not sure if you're in the area?</h2>
      <p class="lead" style="margin-top:12px">Send the request with your city or ZIP and we'll tell you either way.</p>
      <div class="btn-row btn-row--center" style="margin-top:22px">${btn("Get My Free Estimate", ESTIMATE_HREF, "btn--primary")}</div>
    </div>
  </section>

  ${ctaBand("Ready to Improve Your Backyard?", "Serving Evansville, Newburgh, Henderson, Owensboro and the surrounding tri-state area.")}
`,
};

/* -------------------------------------------------------------- ABOUT --- */
export const about = {
  path: "about.html",
  title: "About Outdoor Oasis | Deck & Fence Matching in the Evansville Area",
  description:
    "Outdoor Oasis is a local matching service that connects Evansville-area homeowners with deck and fence professionals. Free to use, with no obligation.",
  heroImage: "about-hero",
  ogImage: "about-hero",
  body: `
  ${pageHero({
    image: "about-hero", imageAlt: "Deck with a pergola and warm lighting at golden hour",
    crumb: "About", h1: "About Outdoor Oasis",
    lead: "We help homeowners in the Evansville tri-state area get connected with local deck and fence professionals &mdash; without working down a list of phone numbers.",
  })}

  <section class="section">
    <div class="container">
      <div class="split">
        <div>
          ${sectionHead("What we do", "One request. The right local professional.")}
          <p class="lead measure" style="margin-top:-18px">Wanting a new deck or fence is easy. Finding a local professional who does that specific kind of work, covers your area and has room in the schedule is the part that stalls projects for months.</p>
          <p class="measure" style="margin-top:16px;color:var(--muted)">Outdoor Oasis takes that piece off your plate. You tell us what you want built. We work on connecting you with a local professional who fits the project, and they take it from there with a free estimate.</p>
          <div class="btn-row" style="margin-top:26px">${btn("Get My Free Estimate", ESTIMATE_HREF, "btn--primary")}</div>
        </div>
        <div class="split-media">${photo("about-split", "Homeowner and a professional talking through a backyard project", { w: 1200, h: 900 })}</div>
      </div>
    </div>
  </section>

  <section class="section section--sand">
    <div class="container">
      ${sectionHead("Being clear about it", "Outdoor Oasis is not the contractor.", "We think you should know exactly what you're getting before you fill anything out.", true)}
      <div class="feature-grid">
        <div class="feature"><span class="feature-icon">${icon("match")}</span><div><h3>We connect, we don't construct</h3><p>Outdoor Oasis is a matching service. The deck or fence is built by an independent local professional you choose to hire.</p></div></div>
        <div class="feature"><span class="feature-icon">${icon("ruler")}</span><div><h3>Estimates come from them</h3><p>Pricing, materials, scheduling and any warranty are between you and the professional you hire.</p></div></div>
        <div class="feature"><span class="feature-icon">${icon("tag")}</span><div><h3>Free for homeowners</h3><p>There's no cost to request an estimate and no obligation to move forward.</p></div></div>
        <div class="feature"><span class="feature-icon">${icon("pin")}</span><div><h3>Local, on purpose</h3><p>Requests go to professionals working in the Evansville tri-state area.</p></div></div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      ${sectionHead("Why homeowners use us", "The reason this exists.", null, true)}
      <div class="feature-grid">
        ${WHY_US.map((f) => `<div class="feature"><span class="feature-icon">${icon(f.icon)}</span><div><h3>${f.title}</h3><p>${f.body}</p></div></div>`).join("\n        ")}
      </div>
    </div>
  </section>

  ${areaStrip()}
  ${estimateSection({ suffix: "-about" })}
  ${ctaBand("Ready to Improve Your Backyard?", "Tell us about your project and get connected with a local professional.")}
`,
};

/* ---------------------------------------------------------------- FAQ --- */
export const faq = {
  path: "faq.html",
  title: "FAQ | Deck & Fence Estimates in the Evansville Area | Outdoor Oasis",
  description:
    "Answers about free estimates, service areas, deck materials, fence materials, project timing, contractor matching and what happens after you submit a request.",
  heroImage: "faq-hero",
  ogImage: "faq-hero",
  head: faqSchema(FAQS),
  body: `
  ${pageHero({
    image: "faq-hero", imageAlt: "Horizontal slat cedar fence in a quiet backyard",
    crumb: "FAQ", h1: "Frequently Asked Questions",
    lead: "Estimates, service areas, materials, timing and what happens after you send a request.",
  })}

  <section class="section">
    <div class="container container--narrow">
      ${faqList(FAQS)}
      <div class="note" style="margin-top:28px">Still have a question? Send it with your estimate request and we'll answer it directly.</div>
      <div class="btn-row" style="margin-top:22px">
        ${btn("Get My Free Estimate", ESTIMATE_HREF, "btn--primary")}
        <a class="btn btn--outline" href="contact.html">Contact us</a>
      </div>
    </div>
  </section>

  ${ctaBand("Ready to Improve Your Backyard?", "Free to request, no obligation, serving the Evansville tri-state area.")}
`,
};

/* ------------------------------------------------------------ CONTACT --- */
export const contact = {
  path: "contact.html",
  title: "Get My Free Estimate | Contact Outdoor Oasis | Evansville, IN Area",
  description:
    "Request a free deck or fence estimate. Tell us about your project and get connected with a local professional serving Evansville and the surrounding tri-state area.",
  heroImage: "contact-hero",
  ogImage: "contact-hero",
  body: `
  ${pageHero({
    image: "contact-hero", imageAlt: "Deck at dusk with lighting on",
    crumb: "Contact", h1: "Get My Free Estimate",
    lead: "Tell us about your deck or fence project. We'll work on connecting you with a local professional serving your area.",
  })}

  <section class="section" id="estimate">
    <div class="container">
      <div class="contact-grid">
        <div>
          <span class="eyebrow">Contact</span>
          <h2>Start with the project.</h2>
          <p class="lead" style="margin-top:14px">The more you can tell us about what you want built, the better the match. If you're early in the process and still deciding, that's fine too &mdash; say so in the notes.</p>
          <ul class="info-list">
            <li>${icon("pin")}<div><h4>Service area</h4><p>Evansville, IN &mdash; plus Newburgh, IN; Henderson, KY; and Owensboro, KY and the surrounding tri-state communities.</p></div></li>
            <li>${icon("mail")}<div><h4>Email</h4><a href="mailto:${SITE.email}">${SITE.email}</a></div></li>
            <li>${icon("clock")}<div><h4>Response</h4><p>Requests are reviewed in the order they come in. Spring and early summer are the busiest stretch of the year.</p></div></li>
            <li>${icon("tag")}<div><h4>Cost</h4><p>Free to request, with no obligation. You pay only the professional you choose to hire, for the work you agree to.</p></div></li>
          </ul>
          <div class="note" style="margin-top:26px">Outdoor Oasis is a matching service and does not perform construction work. Estimates and pricing come from the independent local professional you're connected with.</div>
        </div>
        ${estimateForm({ suffix: "-contact" })}
      </div>
    </div>
  </section>

  <section class="section section--sand section--tight">
    <div class="container">
      <div class="trust-grid">
        ${TRUST.map((t) => `<div class="trust-item">${icon(t.icon)}<div><h3>${t.title}</h3><p>${t.body}</p></div></div>`).join("\n        ")}
      </div>
    </div>
  </section>

  ${ctaBand("Ready to Improve Your Backyard?", "Prefer to browse first? Take a look at deck and fence options, then send your request.", { hideSecondary: false })}
`,
};
