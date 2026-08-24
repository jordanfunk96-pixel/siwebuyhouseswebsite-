/* ===========================================================================
   Outdoor Oasis static site build.
     node build/build.mjs              -> builds the 9 public pages
     node build/build.mjs --locations  -> ALSO builds the local SEO pages
                                          (intentionally off: see LOCAL-SEO-PLAN.md)
   Output: /outdoor-oasis
   =========================================================================== */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { page, SITE } from "./layout.mjs";
import { scene } from "./photos.mjs";
import { PHOTOS } from "./data/photos-manifest.mjs";
import { LOCATIONS } from "./data/site-data.mjs";
import { home } from "./pages/home.mjs";
import { decks, fences } from "./pages/projects.mjs";
import { howItWorks, gallery, serviceAreas, about, faq, contact } from "./pages/misc.mjs";
import { SERVICES, locationPage, locationSlug } from "./pages/location.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "outdoor-oasis");
const write = (rel, content) => {
  const file = join(OUT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
  return content.length;
};

const PAGES = [home, decks, fences, howItWorks, gallery, serviceAreas, about, faq, contact];

/* --- images -------------------------------------------------------------- */
let imgBytes = 0;
for (const p of PHOTOS) {
  imgBytes += write(
    "assets/img/photos/" + p.slug + ".svg",
    scene(Object.assign({ w: p.w, h: p.h }, p.scene))
  );
}

write("assets/img/favicon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="7" fill="#21402F"/>
  <path d="M16 5.5c4.2 3.3 6.4 7.2 6.4 11.3 0 4.2-2.9 7.3-6.4 7.3s-6.4-3.1-6.4-7.3c0-4.1 2.2-8 6.4-11.3Z" fill="#EFE7D8"/>
  <path d="M16 11v16" stroke="#B96A3C" stroke-width="2" stroke-linecap="round"/>
</svg>`);

/* --- pages --------------------------------------------------------------- */
let pageBytes = 0;
for (const p of PAGES) pageBytes += write(p.path, page(p));

/* --- optional local SEO pages (off by default) --------------------------- */
const buildLocations = process.argv.indexOf("--locations") > -1;
const locationPaths = [];
for (const loc of LOCATIONS) {
  for (const key of ["deck", "fence"]) {
    const slug = locationSlug(SERVICES[key], loc);
    locationPaths.push(slug + ".html");
    if (buildLocations) {
      const p = locationPage(SERVICES[key], loc, {});
      write(p.path, page(p));
    }
  }
}

/* --- sitemap + robots ---------------------------------------------------- */
const urls = PAGES.map((p) => (p.path === "index.html" ? "" : p.path))
  .concat(buildLocations ? locationPaths : []);
write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>
    <loc>${SITE.url}/${u}</loc>
    <changefreq>monthly</changefreq>
    <priority>${u === "" ? "1.0" : u.indexOf("contact") > -1 || u.indexOf("decks") > -1 || u.indexOf("fences") > -1 ? "0.9" : "0.7"}</priority>
  </url>`).join("\n")}
${buildLocations ? "" : `  <!-- Local landing pages are planned but not published yet:
${locationPaths.map((p) => "       " + SITE.url + "/" + p).join("\n")}
       Build them with: node build/build.mjs --locations  (read LOCAL-SEO-PLAN.md first) -->`}
</urlset>
`
);
write("robots.txt", `User-agent: *
Allow: /

Sitemap: ${SITE.url}/sitemap.xml
`);

/* --- image brief --------------------------------------------------------- */
write(
  "../IMAGE-BRIEF.md",
  `# Image brief — Outdoor Oasis

Every image on the site is a generated illustration standing in for real
photography. They exist so the layout, colour and hierarchy can be reviewed
now; they are **not** meant to ship as-is.

## How to swap in real photos

1. Buy or shoot the shot described below.
2. Export at the listed pixel size, then a web-optimised \`.webp\` (quality ~72)
   and a \`.jpg\` fallback. Target under 250 KB for heroes, under 120 KB for
   grid images.
3. Drop it in \`outdoor-oasis/assets/img/photos/\` using the same slug.
4. Update the extension in one place — \`photo()\` in \`build/layout.mjs\` — and
   rebuild, or run:
   \`\`\`
   grep -rl 'photos/SLUG.svg' outdoor-oasis | xargs sed -i 's|photos/SLUG.svg|photos/SLUG.webp|g'
   \`\`\`

Licensing note: use photography you have the rights to (licensed stock or
photos shot for the business). Do not use images pulled from other companies'
websites.

## Shot list

| Slug | Size | Used for | Shot description |
| --- | --- | --- | --- |
${PHOTOS.map((p) => `| \`${p.slug}\` | ${p.w}&times;${p.h} | ${p.tags} | ${p.brief} |`).join("\n")}
`
);

console.log(
  "Built " + PAGES.length + " pages (" + Math.round(pageBytes / 1024) + " KB) and " +
  PHOTOS.length + " images (" + Math.round(imgBytes / 1024) + " KB)" +
  (buildLocations ? " + " + locationPaths.length + " location pages" : "")
);
