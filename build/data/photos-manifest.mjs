/* Photo slots used across the site.
   `scene` drives the generated placeholder plate; `brief` describes the real
   photograph that should replace it (see IMAGE-BRIEF.md). */
export const PHOTOS = [
  { slug: "hero-backyard-deck-dusk", w: 1920, h: 1080, tags: "deck",
    brief: "Wide hero: large composite deck with pergola and warm string lights at golden hour, family relaxing, mature trees behind. Landscape, room for headline on the left third.",
    scene: { kind: "deck", material: "greyComp", sky: "golden", pergola: true, lights: true, people: true, stairs: true, blackBalusters: true, lit: true, seed: 11, horizon: 0.46, deckTop: 0.7 } },

  { slug: "choose-decks", w: 1200, h: 1400, tags: "deck",
    brief: "Portrait: handsome composite deck with black aluminum railing off the back of a home, furnished, late-afternoon light.", 
    scene: { kind: "deck", material: "brownComp", sky: "golden", stairs: true, umbrella: true, lit: true, seed: 4, horizon: 0.3, deckTop: 0.46, houseW: 0.3, wallTop: 0.02, railH: 0.32 } },

  { slug: "choose-fences", w: 1200, h: 1400, tags: "fence",
    brief: "Portrait: tall cedar privacy fence enclosing a green backyard, clean lines, warm light.",
    scene: { kind: "fence", style: "privacy", material: "cedar", sky: "golden", dogEar: true, seed: 9, horizon: 0.4, fenceTop: 0.36, fenceBase: 0.88 } },

  { slug: "composite-deck-gray", w: 1200, h: 900, tags: "deck composite",
    brief: "Grey composite deck boards with black metal railing, furnished corner, bright day.",
    scene: { kind: "deck", material: "greyComp", sky: "day", blackBalusters: true, multilevel: true, seed: 21, deckTop: 0.7, houseW: 0.34 } },

  { slug: "cedar-deck-railing", w: 1200, h: 900, tags: "deck wood",
    brief: "Close view of cedar deck boards and wood railing detail, warm grain visible.",
    scene: { kind: "deck", material: "cedar", sky: "morning", deckTop: 0.68, balusters: 34, seed: 33, flip: true, houseW: 0.24 } },

  { slug: "multi-level-deck", w: 1200, h: 900, tags: "deck composite",
    brief: "Two-level deck with steps between tiers, seating on the upper level.",
    scene: { kind: "deck", material: "brownComp", sky: "golden", multilevel: true, stairs: true, blackBalusters: true, seed: 5, deckTop: 0.66, houseW: 0.26 } },

  { slug: "covered-deck-porch", w: 1200, h: 900, tags: "deck",
    brief: "Covered deck / roofed porch with ceiling fan and outdoor furniture.",
    scene: { kind: "deck", material: "cedar", sky: "morning", roof: true, seed: 15, deckTop: 0.74 } },

  { slug: "privacy-fence-cedar", w: 1200, h: 900, tags: "fence privacy wood",
    brief: "Six-foot cedar privacy fence with dog-ear pickets and cap rail along a mowed yard.",
    scene: { kind: "fence", style: "privacy", material: "cedar", sky: "day", dogEar: true, seed: 8 } },

  { slug: "vinyl-privacy-fence", w: 1200, h: 900, tags: "fence privacy vinyl",
    brief: "White vinyl privacy fence, crisp and bright, green lawn foreground.",
    scene: { kind: "fence", style: "privacy", material: "vinyl", sky: "day", seed: 12 } },

  { slug: "aluminum-fence-yard", w: 1200, h: 900, tags: "fence aluminum",
    brief: "Black aluminum ornamental fence around a backyard, open sight lines, pool or garden behind.",
    scene: { kind: "fence", style: "aluminum", sky: "golden", seed: 17, fenceTop: 0.46, fenceBase: 0.82 } },

  { slug: "chain-link-fence", w: 1200, h: 900, tags: "fence chainlink",
    brief: "Clean galvanized chain link fence line with posts, tidy yard.",
    scene: { kind: "fence", style: "chainlink", sky: "day", seed: 23 } },

  { slug: "wood-picket-fence", w: 1200, h: 900, tags: "fence wood",
    brief: "Classic wood picket fence in front of a home with flower beds.",
    scene: { kind: "fence", style: "picket", material: "cedar", sky: "morning", seed: 31 } },

  { slug: "horizontal-slat-fence", w: 1200, h: 900, tags: "fence privacy wood",
    brief: "Modern horizontal slat fence in stained cedar, minimal landscaping.",
    scene: { kind: "fence", style: "horizontal", material: "cedar", sky: "golden", seed: 27, fenceTop: 0.34, fenceBase: 0.84 } },

  { slug: "wood-fence-gate", w: 1200, h: 900, tags: "fence wood privacy",
    brief: "Wood privacy fence with a matching gate and black hardware.",
    scene: { kind: "fence", style: "privacy", material: "cedar", sky: "day", gate: true, dogEar: true, seed: 41 } },

  { slug: "replacement-fence-cedar", w: 1200, h: 900, tags: "fence replacement wood",
    brief: "Newly replaced cedar privacy fence next to established landscaping — clearly new boards.",
    scene: { kind: "fence", style: "privacy", material: "redwood", sky: "morning", dogEar: true, seed: 47 } },

  { slug: "new-fence-install", w: 1200, h: 900, tags: "fence new",
    brief: "Fence line going in on a new property: posts set, first sections hung.",
    scene: { kind: "fence", style: "horizontal", material: "pressure", sky: "day", seed: 53, fenceTop: 0.34, fenceBase: 0.8 } },

  { slug: "backyard-firepit-patio", w: 1200, h: 900, tags: "backyard",
    brief: "Evening fire pit on a paver patio with two chairs and a fenced yard behind.",
    scene: { kind: "firepit", sky: "dusk", seed: 19, horizon: 0.44 } },

  { slug: "paver-patio-dining", w: 1200, h: 900, tags: "backyard",
    brief: "Outdoor dining set with umbrella on a patio, string lights overhead, privacy fence behind.",
    scene: { kind: "patio", material: "cedar", sky: "golden", lights: true, seed: 25, horizon: 0.4 } },

  { slug: "pvc-deck-white-rail", w: 1200, h: 900, tags: "deck pvc",
    brief: "PVC deck with white railing and light boards, bright and clean, waterfront or open yard.",
    scene: { kind: "deck", material: "pvcWhite", railMaterial: "pvcWhite", sky: "day", seed: 29, deckTop: 0.76, houseW: 0.4, horizon: 0.54 } },

  { slug: "pressure-treated-deck", w: 1200, h: 900, tags: "deck wood",
    brief: "Straightforward pressure-treated wood deck with steps, freshly built.",
    scene: { kind: "deck", material: "pressure", sky: "morning", stairs: true, umbrella: true, flip: true, seed: 37, deckTop: 0.68, houseW: 0.22 } },

  { slug: "new-deck-framing", w: 1200, h: 900, tags: "deck new",
    brief: "New deck under construction: joists and posts framed, boards partially laid.",
    scene: { kind: "deck", material: "pressure", sky: "day", framing: true, furniture: false, railing: false, seed: 43, deckTop: 0.74, landscaping: false } },

  { slug: "replacement-deck-composite", w: 1200, h: 900, tags: "deck replacement composite",
    brief: "Replacement deck: new composite surface on an existing footprint, older home behind.",
    scene: { kind: "deck", material: "greyComp", sky: "golden", blackBalusters: true, stairs: true, flip: true, seed: 51, deckTop: 0.7, houseW: 0.28 } },

  { slug: "family-deck-evening", w: 1600, h: 1000, tags: "deck backyard",
    brief: "Family enjoying a deck in the evening, string lights on, warm and lived-in.",
    scene: { kind: "deck", material: "brownComp", sky: "dusk", pergola: true, lights: true, people: true, lit: true, seed: 61, horizon: 0.44 } },

  { slug: "decks-hero", w: 1920, h: 900, tags: "deck",
    brief: "Wide: expansive composite deck with railing lighting at dusk.",
    scene: { kind: "deck", material: "greyComp", sky: "dusk", pergola: true, lights: true, blackBalusters: true, lit: true, seed: 71, horizon: 0.5, deckTop: 0.74 } },

  { slug: "fences-hero", w: 1920, h: 900, tags: "fence",
    brief: "Wide: long privacy fence line running along a deep backyard at golden hour.",
    scene: { kind: "fence", style: "privacy", material: "cedar", sky: "golden", dogEar: true, seed: 73, horizon: 0.5, fenceTop: 0.36, fenceBase: 0.86 } },

  { slug: "how-it-works-hero", w: 1920, h: 900, tags: "backyard",
    brief: "Wide: homeowner looking out over a backyard that's ready for a project.",
    scene: { kind: "patio", material: "cedar", sky: "morning", lights: false, seed: 77, horizon: 0.48 } },

  { slug: "gallery-hero", w: 1920, h: 900, tags: "backyard",
    brief: "Wide: finished backyard at dusk — deck, fence and fire pit all visible.",
    scene: { kind: "firepit", sky: "dusk", seed: 79, horizon: 0.46 } },

  { slug: "service-areas-hero", w: 1920, h: 900, tags: "backyard",
    brief: "Wide: recognizable tri-state neighborhood backyard with a new fence.",
    scene: { kind: "fence", style: "privacy", material: "cedar", sky: "golden", dogEar: true, gate: true, flip: true, seed: 83, horizon: 0.5, fenceTop: 0.4, fenceBase: 0.86 } },

  { slug: "about-hero", w: 1920, h: 900, tags: "backyard",
    brief: "Wide: warm, calm backyard scene at golden hour — the feeling the brand is selling.",
    scene: { kind: "deck", material: "cedar", sky: "golden", pergola: true, lights: true, lit: true, seed: 89, horizon: 0.5, deckTop: 0.74 } },

  { slug: "faq-hero", w: 1920, h: 900, tags: "backyard",
    brief: "Wide: simple, uncluttered backyard with a wood fence — calm background for text.",
    scene: { kind: "fence", style: "horizontal", material: "cedar", sky: "morning", seed: 97, horizon: 0.52, fenceTop: 0.4, fenceBase: 0.86 } },

  { slug: "contact-hero", w: 1920, h: 900, tags: "backyard",
    brief: "Wide: inviting deck at dusk, lights on, ready-to-book feeling.",
    scene: { kind: "deck", material: "brownComp", sky: "dusk", lights: true, pergola: true, blackBalusters: true, lit: true, seed: 101, horizon: 0.5, deckTop: 0.74 } },

  { slug: "about-split", w: 1200, h: 900, tags: "backyard",
    brief: "Homeowner and a contractor talking in a backyard, tape measure out, informal.",
    scene: { kind: "deck", material: "cedar", sky: "morning", people: true, furniture: false, stairs: true, seed: 103, deckTop: 0.7, houseW: 0.32 } },

  { slug: "evansville-yard", w: 1200, h: 900, tags: "backyard",
    brief: "Established Evansville-area backyard with mature trees and a new deck.",
    scene: { kind: "deck", material: "cedar", sky: "golden", stairs: true, seed: 107, flip: true, deckTop: 0.7, houseW: 0.3 } },
];
