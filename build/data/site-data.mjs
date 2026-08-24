/* ===========================================================================
   Outdoor Oasis — content data.
   Copy lives here so wording changes never touch layout code.
   LANGUAGE RULE: Outdoor Oasis is a matching service, not a contractor.
   Never write "we build", "our crews", "our installers" or "our warranty".
   Never claim ratings, review counts, years in business, licensing,
   insurance, certifications or warranties that have not been provided.
   =========================================================================== */

/* --- service areas -------------------------------------------------------
   `seoSlugs` documents the local landing pages planned for each market.
   The pages are NOT generated yet — see locations/README.md. */
export const LOCATIONS = [
  {
    id: "evansville", city: "Evansville", state: "IN", stateName: "Indiana", primary: true,
    blurb: "Our primary market. Requests from Evansville homeowners go to local deck and fence professionals working in and around Vanderburgh County.",
    note: "Established neighborhoods, mature trees and a lot of older decks that have reached the end of their run &mdash; replacement and rebuild requests are common here.",
    towns: ["Downtown", "East Side", "West Side", "North Side", "Darmstadt", "McCutchanville"],
    seoSlugs: ["deck-builder-evansville-in", "fence-company-evansville-in"],
  },
  {
    id: "newburgh", city: "Newburgh", state: "IN", stateName: "Indiana", primary: false,
    blurb: "Just east of Evansville along the river, covering Newburgh and the surrounding Warrick County neighborhoods.",
    note: "Newer subdivisions and river-view lots, where composite decks and full-yard privacy fencing come up most often.",
    towns: ["Newburgh", "Chandler", "Boonville", "Yankeetown"],
    seoSlugs: ["deck-builder-newburgh-in", "fence-company-newburgh-in"],
  },
  {
    id: "henderson", city: "Henderson", state: "KY", stateName: "Kentucky", primary: false,
    blurb: "Across the river in Kentucky, covering Henderson and nearby Henderson County communities.",
    note: "A short drive across the bridge, with a mix of older in-town homes and open county lots that call for very different fence lines.",
    towns: ["Henderson", "Corydon", "Robards", "Spottsville"],
    seoSlugs: ["deck-builder-henderson-ky", "fence-company-henderson-ky"],
  },
  {
    id: "owensboro", city: "Owensboro", state: "KY", stateName: "Kentucky", primary: false,
    blurb: "The eastern edge of the tri-state, covering Owensboro and the surrounding Daviess County area.",
    note: "The eastern end of our coverage. Send your request with the address and we will confirm the fit before connecting you with anyone.",
    towns: ["Owensboro", "Whitesville", "Philpot", "Masonville"],
    seoSlugs: ["deck-builder-owensboro-ky", "fence-company-owensboro-ky"],
  },
];

/* --- deck options -------------------------------------------------------- */
export const DECK_OPTIONS = [
  { slug: "composite", name: "Composite decking", photo: "composite-deck-gray",
    short: "Low-maintenance boards in a wide range of colors and grain patterns.",
    body: "Composite boards are made to hold their color and finish without staining or sealing every season. Popular with homeowners who want the look of wood and less upkeep.",
    points: ["No annual staining or sealing", "Wide color and grain selection", "Pairs well with black metal railing"] },
  { slug: "pressure-treated-wood", name: "Pressure-treated wood", photo: "pressure-treated-deck",
    short: "The traditional, budget-friendly way to get a solid deck built.",
    body: "Pressure-treated lumber is the most common decking material in the tri-state. It keeps the up-front number down and can be stained to the color you want.",
    points: ["Lowest up-front material cost", "Stain or seal to your color", "Easy to repair board by board"] },
  { slug: "pvc", name: "PVC decking", photo: "pvc-deck-white-rail",
    short: "Fully synthetic boards built for moisture and heavy weather.",
    body: "PVC decking contains no wood fiber, so it stands up well to moisture, spills and shaded areas that stay damp. Typically the lightest-maintenance option available.",
    points: ["No wood fiber to absorb moisture", "Very low maintenance", "Good fit for shaded or damp yards"] },
  { slug: "replacement-decks", name: "Replacement decks", photo: "replacement-deck-composite",
    short: "Rebuild or resurface a deck that's past its good years.",
    body: "If the framing is still sound, a resurface may be all you need. If it isn't, a full rebuild on the same footprint is usually the straightforward path. A local professional can tell you which one your deck is.",
    points: ["Resurface or full rebuild", "Keep your existing footprint or expand", "Upgrade railing and stairs at the same time"] },
  { slug: "new-construction", name: "New construction decks", photo: "new-deck-framing",
    short: "Starting from nothing? Start with the layout, then the material.",
    body: "New decks get planned around how you actually use the yard: where the sun lands, where the grill goes, how the stairs meet the lawn. Size, height and permits get worked out with the professional you're connected with.",
    points: ["Single or multi-level layouts", "Stairs, landings and built-in seating", "Railing, lighting and screening options"] },
];

/* --- fence options ------------------------------------------------------- */
export const FENCE_OPTIONS = [
  { slug: "privacy-fence", name: "Privacy fencing", photo: "privacy-fence-cedar",
    short: "Full-height fencing that closes the yard in.",
    body: "The most requested fence in the area. Typically six feet tall with boards set tight, in wood or vinyl, with the option of a cap rail and a matching gate.",
    points: ["Common heights of 6 ft", "Wood or vinyl", "Matching gates and hardware"] },
  { slug: "wood-fence", name: "Wood fencing", photo: "wood-picket-fence",
    short: "Cedar, pine and treated lumber in privacy, picket or horizontal styles.",
    body: "Wood is flexible: dog-ear privacy, classic picket, board-on-board, or a modern horizontal slat run. It can be stained now or left to weather.",
    points: ["Privacy, picket, board-on-board, horizontal", "Stain or leave natural", "Repairable section by section"] },
  { slug: "vinyl-fence", name: "Vinyl fencing", photo: "vinyl-privacy-fence",
    short: "Clean white or tan panels with very little upkeep.",
    body: "Vinyl fencing doesn't need staining and washes clean. It's a common pick for homeowners who want a bright, uniform look that stays that way.",
    points: ["No staining or sealing", "White, tan and wood-look finishes", "Privacy and semi-privacy panels"] },
  { slug: "aluminum-fence", name: "Aluminum fencing", photo: "aluminum-fence-yard",
    short: "Ornamental fencing that encloses the yard without closing off the view.",
    body: "Powder-coated aluminum gives you a defined boundary while keeping sight lines open. Often chosen for pools, gardens and front yards.",
    points: ["Open sight lines", "Powder-coated finishes", "Pool-height options available"] },
  { slug: "chain-link-fence", name: "Chain link fencing", photo: "chain-link-fence",
    short: "Practical, durable containment for pets and play areas.",
    body: "Chain link is still the efficient answer for keeping dogs and kids in the yard. Galvanized or black vinyl-coated, in a range of heights.",
    points: ["Galvanized or black coated", "Good for pets and play areas", "Typically the lowest cost per foot"] },
  { slug: "replacement-fence", name: "Fence replacement", photo: "replacement-fence-cedar",
    short: "Take down what's leaning and put up something that lasts.",
    body: "Replacement usually means removing and hauling the old fence, resetting posts and running new material. Sometimes only a few sections need attention — worth having someone look before you replace the whole run.",
    points: ["Removal and haul-away", "New posts and footings", "Partial runs or the whole property"] },
  { slug: "new-fence-installation", name: "New fence installation", photo: "new-fence-install",
    short: "First fence on the property? Start with the line and the layout.",
    body: "New installs start with property lines, gates, slope and any HOA or local requirements. The professional you're connected with handles the layout and the permits their work requires.",
    points: ["Property line and layout planning", "Gate placement and swing", "Sloped and uneven yards"] },
];

/* --- why Outdoor Oasis --------------------------------------------------- */
export const WHY_US = [
  { icon: "phone", title: "One request, not ten phone calls",
    body: "Instead of working down a list of companies and leaving voicemails, you send one short request and we take it from there." },
  { icon: "match", title: "Matched to your actual project",
    body: "A composite deck rebuild and a chain link fence line are different jobs. We look at what you want built before we look for who to connect you with." },
  { icon: "pin", title: "Local to the tri-state",
    body: "Requests go to professionals working in the Evansville area — not to a national call center." },
  { icon: "clock", title: "Availability matters",
    body: "The best professional for your project is one who can actually take it on in your timeframe. We factor that in." },
  { icon: "tag", title: "Free to use, no obligation",
    body: "Requesting an estimate costs nothing and doesn't commit you to anything. If the fit isn't right, you walk away." },
  { icon: "list", title: "You stay in control",
    body: "You choose whether to move forward, what to build and who to hire. We're the introduction, not the contract." },
];

/* --- trust bar ----------------------------------------------------------- */
export const TRUST = [
  { icon: "pin", title: "Local professionals", body: "Requests go to deck and fence professionals working in the Evansville tri-state area." },
  { icon: "tag", title: "Free estimates", body: "Requesting an estimate is free, with no obligation to move forward." },
  { icon: "match", title: "Project matching", body: "Tell us what you want built and we look for a professional who fits it." },
  { icon: "spark", title: "Simple from the start", body: "One short request instead of calling company after company." },
];

/* --- gallery ------------------------------------------------------------- */
export const GALLERY = [
  { photo: "composite-deck-gray", caption: "Composite decking", tags: "decks composite", feature: true },
  { photo: "privacy-fence-cedar", caption: "Cedar privacy fence", tags: "fences wood" },
  { photo: "multi-level-deck", caption: "Multi-level deck", tags: "decks composite" },
  { photo: "vinyl-privacy-fence", caption: "Vinyl privacy fence", tags: "fences vinyl" },
  { photo: "backyard-firepit-patio", caption: "Fire pit evenings", tags: "backyards" },
  { photo: "aluminum-fence-yard", caption: "Aluminum fencing", tags: "fences aluminum" },
  { photo: "cedar-deck-railing", caption: "Wood deck and railing", tags: "decks wood" },
  { photo: "horizontal-slat-fence", caption: "Horizontal slat fence", tags: "fences wood" },
  { photo: "covered-deck-porch", caption: "Covered deck", tags: "decks" },
  { photo: "paver-patio-dining", caption: "Outdoor dining space", tags: "backyards" },
  { photo: "pvc-deck-white-rail", caption: "PVC decking", tags: "decks pvc" },
  { photo: "wood-fence-gate", caption: "Privacy fence and gate", tags: "fences wood" },
  { photo: "family-deck-evening", caption: "Evenings outside", tags: "backyards decks" },
  { photo: "chain-link-fence", caption: "Chain link fencing", tags: "fences chainlink" },
  { photo: "pressure-treated-deck", caption: "Pressure-treated deck", tags: "decks wood" },
  { photo: "replacement-fence-cedar", caption: "Fence replacement", tags: "fences wood" },
  { photo: "new-deck-framing", caption: "New deck construction", tags: "decks" },
  { photo: "evansville-yard", caption: "Backyard in the tri-state", tags: "backyards decks" },
];

/* --- FAQ ----------------------------------------------------------------- */
export const FAQS = [
  { q: "Is the estimate really free?",
    tags: "estimates",
    a: ["Yes. Requesting an estimate through Outdoor Oasis is free, and you're not obligated to move forward with anything.",
        "Pricing for the work itself comes from the local professional you're connected with, after they've looked at your project."] },
  { q: "What areas do you serve?",
    tags: "areas",
    a: ["Evansville, Indiana is our primary market, and we work across the surrounding tri-state area including Newburgh, Indiana; Henderson, Kentucky; and Owensboro, Kentucky.",
        "If you're just outside those areas, send the request anyway and include your city — we'll tell you if we can help."] },
  { q: "Does Outdoor Oasis build the deck or fence?",
    tags: "matching",
    a: ["No. Outdoor Oasis is a matching service. We connect homeowners with independent local deck and fence professionals.",
        "The estimate, the pricing, the schedule and the work itself all come from the professional you choose to hire."] },
  { q: "What happens after I submit a request?",
    tags: "process",
    a: ["We review what you've told us about the project — what you want built, where you are and your timing.",
        "From there we work on connecting you with a local professional who fits that project, and they follow up with you directly about an estimate. You decide whether to move forward."] },
  { q: "How are professionals matched to my project?",
    tags: "matching",
    a: ["We look at the type of project (deck or fence), the material you're interested in, whether it's new or a replacement, where the property is, and when you'd like the work done.",
        "Availability matters too — the right fit is someone who can actually take on your project in your timeframe."] },
  { q: "Which decking material should I choose?",
    tags: "decks",
    a: ["It usually comes down to maintenance versus up-front cost. Pressure-treated wood is the most affordable to build with but wants staining or sealing to stay looking good.",
        "Composite and PVC cost more up front and skip the annual upkeep. If your deck sits in shade or stays damp, that's worth raising when you talk to a professional."] },
  { q: "Which fence material should I choose?",
    tags: "fences",
    a: ["Start with what the fence is for. Privacy usually points to a 6 ft wood or vinyl fence. Containing a dog often points to chain link or a solid wood fence.",
        "If you want the yard defined without losing the view, aluminum is the usual answer. Cost, upkeep and how long you plan to stay in the home all factor in."] },
  { q: "How long does a deck or fence project take?",
    tags: "timing",
    a: ["It depends on size, material, permits and weather. A straightforward fence line can move quickly; a large multi-level deck takes longer.",
        "Spring and early summer are the busiest stretch in the tri-state, so requesting earlier generally gives you more scheduling options. The professional you're connected with gives you the real timeline for your project."] },
  { q: "Do I need a permit?",
    tags: "process",
    a: ["That depends on your city or county, the size and height of what's being built, and in some cases your HOA.",
        "Permitting requirements are handled by the professional doing the work — ask them directly when you're going over the estimate."] },
  { q: "How many professionals will contact me?",
    tags: "process",
    a: ["The goal is a fit, not a pile of phone calls. We work on connecting you with a local professional suited to your project rather than blasting your request out.",
        "If the first connection isn't a good fit, tell us and we'll look at other options."] },
  { q: "What if I'm only in the planning stage?",
    tags: "estimates",
    a: ["That's fine, and it's common. Choose “Just planning for now” on the request form and say so in the notes.",
        "Knowing a realistic number early is often the thing that makes the project real."] },
  { q: "What does it cost to use Outdoor Oasis?",
    tags: "estimates",
    a: ["Nothing. Homeowners use Outdoor Oasis at no cost.",
        "You pay the professional you hire for the work you agree to, and nothing to us."] },
];

/* Shorter set used on the homepage. */
export const HOME_FAQ_SLUGS = [0, 1, 3, 4, 5, 6, 7, 11];
