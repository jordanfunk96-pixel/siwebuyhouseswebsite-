# Image brief — Outdoor Oasis

Every image on the site is a generated illustration standing in for real
photography. They exist so the layout, colour and hierarchy can be reviewed
now; they are **not** meant to ship as-is.

## How to swap in real photos

1. Buy or shoot the shot described below.
2. Export at the listed pixel size, then a web-optimised `.webp` (quality ~72)
   and a `.jpg` fallback. Target under 250 KB for heroes, under 120 KB for
   grid images.
3. Drop it in `outdoor-oasis/assets/img/photos/` using the same slug.
4. Update the extension in one place — `photo()` in `build/layout.mjs` — and
   rebuild, or run:
   ```
   grep -rl 'photos/SLUG.svg' outdoor-oasis | xargs sed -i 's|photos/SLUG.svg|photos/SLUG.webp|g'
   ```

Licensing note: use photography you have the rights to (licensed stock or
photos shot for the business). Do not use images pulled from other companies'
websites.

## Shot list

| Slug | Size | Used for | Shot description |
| --- | --- | --- | --- |
| `hero-backyard-deck-dusk` | 1920&times;1080 | deck | Wide hero: large composite deck with pergola and warm string lights at golden hour, family relaxing, mature trees behind. Landscape, room for headline on the left third. |
| `choose-decks` | 1200&times;1400 | deck | Portrait: handsome composite deck with black aluminum railing off the back of a home, furnished, late-afternoon light. |
| `choose-fences` | 1200&times;1400 | fence | Portrait: tall cedar privacy fence enclosing a green backyard, clean lines, warm light. |
| `composite-deck-gray` | 1200&times;900 | deck composite | Grey composite deck boards with black metal railing, furnished corner, bright day. |
| `cedar-deck-railing` | 1200&times;900 | deck wood | Close view of cedar deck boards and wood railing detail, warm grain visible. |
| `multi-level-deck` | 1200&times;900 | deck composite | Two-level deck with steps between tiers, seating on the upper level. |
| `covered-deck-porch` | 1200&times;900 | deck | Covered deck / roofed porch with ceiling fan and outdoor furniture. |
| `privacy-fence-cedar` | 1200&times;900 | fence privacy wood | Six-foot cedar privacy fence with dog-ear pickets and cap rail along a mowed yard. |
| `vinyl-privacy-fence` | 1200&times;900 | fence privacy vinyl | White vinyl privacy fence, crisp and bright, green lawn foreground. |
| `aluminum-fence-yard` | 1200&times;900 | fence aluminum | Black aluminum ornamental fence around a backyard, open sight lines, pool or garden behind. |
| `chain-link-fence` | 1200&times;900 | fence chainlink | Clean galvanized chain link fence line with posts, tidy yard. |
| `wood-picket-fence` | 1200&times;900 | fence wood | Classic wood picket fence in front of a home with flower beds. |
| `horizontal-slat-fence` | 1200&times;900 | fence privacy wood | Modern horizontal slat fence in stained cedar, minimal landscaping. |
| `wood-fence-gate` | 1200&times;900 | fence wood privacy | Wood privacy fence with a matching gate and black hardware. |
| `replacement-fence-cedar` | 1200&times;900 | fence replacement wood | Newly replaced cedar privacy fence next to established landscaping — clearly new boards. |
| `new-fence-install` | 1200&times;900 | fence new | Fence line going in on a new property: posts set, first sections hung. |
| `backyard-firepit-patio` | 1200&times;900 | backyard | Evening fire pit on a paver patio with two chairs and a fenced yard behind. |
| `paver-patio-dining` | 1200&times;900 | backyard | Outdoor dining set with umbrella on a patio, string lights overhead, privacy fence behind. |
| `pvc-deck-white-rail` | 1200&times;900 | deck pvc | PVC deck with white railing and light boards, bright and clean, waterfront or open yard. |
| `pressure-treated-deck` | 1200&times;900 | deck wood | Straightforward pressure-treated wood deck with steps, freshly built. |
| `new-deck-framing` | 1200&times;900 | deck new | New deck under construction: joists and posts framed, boards partially laid. |
| `replacement-deck-composite` | 1200&times;900 | deck replacement composite | Replacement deck: new composite surface on an existing footprint, older home behind. |
| `family-deck-evening` | 1600&times;1000 | deck backyard | Family enjoying a deck in the evening, string lights on, warm and lived-in. |
| `decks-hero` | 1920&times;900 | deck | Wide: expansive composite deck with railing lighting at dusk. |
| `fences-hero` | 1920&times;900 | fence | Wide: long privacy fence line running along a deep backyard at golden hour. |
| `how-it-works-hero` | 1920&times;900 | backyard | Wide: homeowner looking out over a backyard that's ready for a project. |
| `gallery-hero` | 1920&times;900 | backyard | Wide: finished backyard at dusk — deck, fence and fire pit all visible. |
| `service-areas-hero` | 1920&times;900 | backyard | Wide: recognizable tri-state neighborhood backyard with a new fence. |
| `about-hero` | 1920&times;900 | backyard | Wide: warm, calm backyard scene at golden hour — the feeling the brand is selling. |
| `faq-hero` | 1920&times;900 | backyard | Wide: simple, uncluttered backyard with a wood fence — calm background for text. |
| `contact-hero` | 1920&times;900 | backyard | Wide: inviting deck at dusk, lights on, ready-to-book feeling. |
| `about-split` | 1200&times;900 | backyard | Homeowner and a contractor talking in a backyard, tape measure out, informal. |
| `evansville-yard` | 1200&times;900 | backyard | Established Evansville-area backyard with mature trees and a new deck. |
