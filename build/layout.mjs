/* ===========================================================================
   Outdoor Oasis — layout, shared components and copy fragments.
   Single source of truth for the header, footer, CTAs and schema markup.
   =========================================================================== */

export const SITE = {
  name: "Outdoor Oasis",
  tagline: "Decks & Fences",
  /* Placeholder domain — replace with the live domain before launch.
     Used for canonical tags, Open Graph URLs and sitemap.xml. */
  url: "https://www.example.com",
  phoneDisplay: "",           /* left blank on purpose — no number provided yet */
  email: "hello@example.com", /* placeholder — replace before launch */
  primaryCity: "Evansville, Indiana",
};

export const NAV = [
  { label: "Decks", href: "decks.html" },
  { label: "Fences", href: "fences.html" },
  { label: "How It Works", href: "how-it-works.html" },
  { label: "Gallery", href: "gallery.html" },
  { label: "Service Areas", href: "service-areas.html" },
];

export const NAV_SECONDARY = [
  { label: "About", href: "about.html" },
  { label: "FAQ", href: "faq.html" },
  { label: "Contact", href: "contact.html" },
];

export const ESTIMATE_HREF = "contact.html#estimate";

/* --- icons --------------------------------------------------------------- */
const I = {
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  arrow: '<svg class="arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.6 13.4 12 22l-9-9V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.6"/></svg>',
  match: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h6l2 3 2-3h6"/><path d="M4 17h6l2-3 2 3h6"/><circle cx="12" cy="12" r="1.4"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v2.6a2 2 0 0 1-2.2 2 19.5 19.5 0 0 1-8.5-3 19.2 19.2 0 0 1-5.9-5.9 19.5 19.5 0 0 1-3-8.6A2 2 0 0 1 4.4 2H7a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.8a16 16 0 0 0 6 6l1.2-1.1a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2Z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7.5 3v6c0 4.6-3.2 8.2-7.5 9.6C7.7 20.2 4.5 16.6 4.5 12V6Z"/></svg>',
  ruler: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="8" width="20" height="8" rx="1.6"/><path d="M6 8v3M10 8v4M14 8v3M18 8v4"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
};
export const icon = (name) => I[name] || "";

const LOGO = `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
  <path d="M16 2.5c4.7 3.6 7.2 8 7.2 12.6 0 4.7-3.2 8.2-7.2 8.2s-7.2-3.5-7.2-8.2C8.8 10.5 11.3 6.1 16 2.5Z" fill="#2C5540"/>
  <path d="M16 8.4v21.1" stroke="#B96A3C" stroke-width="2.1" stroke-linecap="round"/>
  <path d="M4 27.5c3.6-2.4 7.6-3.6 12-3.6s8.4 1.2 12 3.6" stroke="#B96A3C" stroke-width="2.1" stroke-linecap="round"/>
</svg>`;

/* --- small helpers ------------------------------------------------------- */
export function photo(slug, alt, opts) {
  opts = opts || {};
  const cls = opts.class ? ` class="${opts.class}"` : "";
  const loading = opts.eager ? ' loading="eager" fetchpriority="high"' : ' loading="lazy"';
  const size = opts.w ? ` width="${opts.w}" height="${opts.h}"` : "";
  return `<img src="assets/img/photos/${slug}.svg" alt="${alt}"${cls}${size}${loading} decoding="async">`;
}

export function sectionHead(eyebrow, title, body, center) {
  return `<div class="section-head${center ? " center" : ""}">
        ${eyebrow ? `<span class="eyebrow">${eyebrow}</span>` : ""}
        <h2>${title}</h2>
        ${body ? `<p class="lead">${body}</p>` : ""}
      </div>`;
}

export function btn(label, href, variant, extra) {
  return `<a class="btn ${variant}" href="${href}"${extra || ""}>${label}${variant.indexOf("primary") > -1 ? " " + I.arrow : ""}</a>`;
}

export function ctaBand(title, body, opts) {
  opts = opts || {};
  return `<section class="band" id="${opts.id || "final-cta"}">
    <div class="band-inner container center">
      <div class="section-head center" style="margin-bottom:26px">
        <span class="eyebrow eyebrow--light">${opts.eyebrow || "Free & no obligation"}</span>
        <h2>${title}</h2>
        <p class="lead">${body}</p>
      </div>
      <div class="btn-row btn-row--center">
        ${btn("Get My Free Estimate", ESTIMATE_HREF, "btn--primary")}
        ${opts.hideSecondary ? "" : `<a class="btn btn--ghost-light" href="decks.html">Build a Deck</a><a class="btn btn--ghost-light" href="fences.html">Build a Fence</a>`}
      </div>
    </div>
  </section>`;
}

/* --- estimate form ------------------------------------------------------- */
export function estimateForm(opts) {
  opts = opts || {};
  return `<div class="form-card" id="estimate-form">
        <h3>Request your free estimate</h3>
        <p>Tell us about your project and we'll work on connecting you with a local professional who fits it. Takes about a minute.</p>
        <form class="form" data-lead-form method="post" action="#" novalidate>
          <div class="field">
            <span class="label" id="project-label" style="font-size:.875rem;font-weight:600">What are you looking to build?</span>
            <div class="choice-pills" role="group" aria-labelledby="project-label">
              <input type="radio" id="p-deck${opts.suffix || ""}" name="project_type" value="deck" checked>
              <label for="p-deck${opts.suffix || ""}">Deck</label>
              <input type="radio" id="p-fence${opts.suffix || ""}" name="project_type" value="fence">
              <label for="p-fence${opts.suffix || ""}">Fence</label>
              <input type="radio" id="p-both${opts.suffix || ""}" name="project_type" value="both">
              <label for="p-both${opts.suffix || ""}">Both</label>
              <input type="radio" id="p-unsure${opts.suffix || ""}" name="project_type" value="unsure">
              <label for="p-unsure${opts.suffix || ""}">Not sure yet</label>
            </div>
          </div>
          <div class="field-row">
            <div class="field">
              <label for="scope${opts.suffix || ""}">Project type</label>
              <select id="scope${opts.suffix || ""}" name="scope">
                <option>New build</option>
                <option>Replacing something existing</option>
                <option>Repair or add-on</option>
                <option>Not sure yet</option>
              </select>
            </div>
            <div class="field">
              <label for="timeline${opts.suffix || ""}">Timing</label>
              <select id="timeline${opts.suffix || ""}" name="timeline">
                <option>As soon as possible</option>
                <option>Within 1&ndash;3 months</option>
                <option>3&ndash;6 months</option>
                <option>Just planning for now</option>
              </select>
            </div>
          </div>
          <div class="field-row">
            <div class="field">
              <label for="name${opts.suffix || ""}">Name</label>
              <input id="name${opts.suffix || ""}" name="name" type="text" autocomplete="name" required>
            </div>
            <div class="field">
              <label for="city${opts.suffix || ""}">City or ZIP <span class="hint">(project address)</span></label>
              <input id="city${opts.suffix || ""}" name="city" type="text" autocomplete="postal-code" placeholder="Evansville, IN" required>
            </div>
          </div>
          <div class="field-row">
            <div class="field">
              <label for="phone${opts.suffix || ""}">Phone</label>
              <input id="phone${opts.suffix || ""}" name="phone" type="tel" autocomplete="tel" required>
            </div>
            <div class="field">
              <label for="email${opts.suffix || ""}">Email</label>
              <input id="email${opts.suffix || ""}" name="email" type="email" autocomplete="email" required>
            </div>
          </div>
          <div class="field">
            <label for="details${opts.suffix || ""}">Anything else? <span class="hint">(size, materials, photos you've saved, questions)</span></label>
            <textarea id="details${opts.suffix || ""}" name="details" rows="3" placeholder="Roughly 16x20 composite deck off the back door, would like railing lighting."></textarea>
          </div>
          <div class="hp" aria-hidden="true"><label for="company${opts.suffix || ""}">Company</label><input id="company${opts.suffix || ""}" name="company" type="text" tabindex="-1" autocomplete="off"></div>
          <button class="btn btn--primary btn--block" type="submit">Get My Free Estimate ${I.arrow}</button>
          <p class="form-legal">By submitting this request you agree to be contacted about your project by Outdoor Oasis and by a participating local professional. Requesting an estimate is free and there is no obligation to move forward.</p>
          <p class="form-status" data-form-status tabindex="-1" role="status"></p>
        </form>
      </div>`;
}

export function estimateSection(opts) {
  opts = opts || {};
  return `<section class="band" id="estimate">
    <div class="band-inner container">
      <div class="band-split">
        <div>
          <span class="eyebrow eyebrow--light">Free estimate</span>
          <h2>${opts.title || "Tell us about your backyard project."}</h2>
          <p class="lead" style="margin-top:16px">${opts.body || "Share a few details and we'll work on connecting you with a local deck or fence professional serving your area. Free to request, and there's no obligation."}</p>
          <ul class="band-points">
            <li>${I.check}<span>One request instead of calling company after company.</span></li>
            <li>${I.check}<span>Matched on project type, materials, location and timing.</span></li>
            <li>${I.check}<span>You decide whether to move forward &mdash; nothing is committed.</span></li>
            <li>${I.check}<span>Serving Evansville, IN and the surrounding tri-state area.</span></li>
          </ul>
        </div>
        ${estimateForm(opts)}
      </div>
    </div>
  </section>`;
}

/* --- FAQ ----------------------------------------------------------------- */
export function faqList(items) {
  return `<div class="faq">
      ${items.map((f) => `<details>
        <summary>${f.q}</summary>
        <div class="faq-body">${f.a.map((p) => `<p>${p}</p>`).join("")}</div>
      </details>`).join("\n      ")}
    </div>`;
}

export function faqSchema(items) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q.replace(/<[^>]+>/g, ""),
      acceptedAnswer: { "@type": "Answer", text: f.a.join(" ").replace(/<[^>]+>/g, "") },
    })),
  };
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

/* --- page shell ---------------------------------------------------------- */
function headerHtml(current) {
  const link = (item) =>
    `<a href="${item.href}"${current === item.href ? ' aria-current="page"' : ""}>${item.label}</a>`;
  return `<header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="index.html" aria-label="Outdoor Oasis home">
        ${LOGO}
        <span class="brand-name">Outdoor Oasis<span>${SITE.tagline}</span></span>
      </a>
      <nav class="nav" aria-label="Primary">
        ${NAV.map(link).join("\n        ")}
      </nav>
      <a class="btn btn--primary btn--sm header-cta" href="${ESTIMATE_HREF}">Get My Free Estimate</a>
      <button class="nav-toggle" type="button" data-nav-toggle aria-expanded="false" aria-controls="mobile-nav">${I.menu} Menu</button>
    </div>
    <div class="mobile-nav hide container" id="mobile-nav">
      <ul>
        ${NAV.concat(NAV_SECONDARY).map((i) => `<li>${link(i)}</li>`).join("\n        ")}
      </ul>
      <a class="btn btn--primary btn--block" href="${ESTIMATE_HREF}">Get My Free Estimate</a>
    </div>
  </header>`;
}

function footerHtml() {
  return `<footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="brand" href="index.html" aria-label="Outdoor Oasis home">
            ${LOGO}
            <span class="brand-name">Outdoor Oasis<span>${SITE.tagline}</span></span>
          </a>
          <p class="footer-about">Outdoor Oasis helps homeowners in the Evansville tri-state area get connected with local deck and fence professionals &mdash; without calling company after company.</p>
          <a class="btn btn--primary btn--sm" href="${ESTIMATE_HREF}" style="margin-top:20px">Get My Free Estimate</a>
        </div>
        <div>
          <h4>Projects</h4>
          <ul>
            <li><a href="decks.html">Decks</a></li>
            <li><a href="fences.html">Fences</a></li>
            <li><a href="gallery.html">Project Gallery</a></li>
            <li><a href="how-it-works.html">How It Works</a></li>
          </ul>
        </div>
        <div>
          <h4>Service areas</h4>
          <ul>
            <li><a href="service-areas.html#evansville">Evansville, IN</a></li>
            <li><a href="service-areas.html#newburgh">Newburgh, IN</a></li>
            <li><a href="service-areas.html#henderson">Henderson, KY</a></li>
            <li><a href="service-areas.html#owensboro">Owensboro, KY</a></li>
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><a href="about.html">About</a></li>
            <li><a href="faq.html">FAQ</a></li>
            <li><a href="contact.html">Contact</a></li>
            <li><a href="service-areas.html">Service Areas</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p class="footer-disclaimer">Outdoor Oasis is a project matching service. Outdoor Oasis does not perform construction work. Estimates, pricing, scheduling, materials, workmanship and any warranties are provided by the independent local professional you choose to work with.</p>
        <p>&copy; <span>2026</span> Outdoor Oasis</p>
      </div>
    </div>
  </footer>`;
}

function mobileCta() {
  return `<div class="mobile-cta">
    <a class="btn btn--primary" href="${ESTIMATE_HREF}">Get My Free Estimate</a>
    <a class="btn btn--outline" href="decks.html" aria-label="Build a deck">Deck</a>
    <a class="btn btn--outline" href="fences.html" aria-label="Build a fence">Fence</a>
  </div>`;
}

export function organizationSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Outdoor Oasis",
    url: SITE.url + "/",
    description:
      "Outdoor Oasis connects homeowners in the Evansville, Indiana tri-state area with local deck and fence professionals. Free estimate requests, no obligation.",
    areaServed: [
      { "@type": "City", name: "Evansville", address: { "@type": "PostalAddress", addressRegion: "IN", addressCountry: "US" } },
      { "@type": "City", name: "Newburgh", address: { "@type": "PostalAddress", addressRegion: "IN", addressCountry: "US" } },
      { "@type": "City", name: "Henderson", address: { "@type": "PostalAddress", addressRegion: "KY", addressCountry: "US" } },
      { "@type": "City", name: "Owensboro", address: { "@type": "PostalAddress", addressRegion: "KY", addressCountry: "US" } },
    ],
  };
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

export function page(opts) {
  const canonical = SITE.url + "/" + (opts.path === "index.html" ? "" : opts.path);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${opts.title}</title>
<meta name="description" content="${opts.description}">
<link rel="canonical" href="${canonical}">
<meta name="robots" content="index, follow">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Outdoor Oasis">
<meta property="og:title" content="${opts.title}">
<meta property="og:description" content="${opts.description}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE.url}/assets/img/photos/${opts.ogImage || "hero-backyard-deck-dusk"}.svg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#21402F">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="image" href="assets/img/photos/${opts.heroImage || "hero-backyard-deck-dusk"}.svg">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;500;600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/styles.css">
${opts.head || ""}
${organizationSchema()}
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
${headerHtml(opts.path)}
<main id="main">
${opts.body}
</main>
${footerHtml()}
${mobileCta()}
<script src="assets/js/site.js" defer></script>
</body>
</html>
`;
}
