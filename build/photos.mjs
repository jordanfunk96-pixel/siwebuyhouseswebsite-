/* ===========================================================================
   Outdoor Oasis — scene generator
   ---------------------------------------------------------------------------
   Generates the illustrated "photo plates" used across the site so the layout,
   colour and hierarchy can be reviewed before licensed photography is bought.
   Every plate is written to /assets/img/photos/<slug>.svg and is referenced by
   exactly one path, so swapping in a real photo is a one-line change per slot.
   See IMAGE-BRIEF.md for the shot list.
   =========================================================================== */

/* --- deterministic randomness ------------------------------------------- */
function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const n = (v) => Math.round(v * 100) / 100;
const lerp = (a, b, t) => a + (b - a) * t;

/* --- palettes ------------------------------------------------------------ */
const SKIES = {
  golden: { top: "#8FB7D6", mid: "#DCC49B", low: "#F6DCB4", sun: "#FFE9BC", sunA: 0.55, haze: "#F3D9AE" },
  dusk:   { top: "#2E4A6B", mid: "#6E6E8E", low: "#E0A277", sun: "#FFD9A0", sunA: 0.45, haze: "#8C7E92" },
  day:    { top: "#7FAFDA", mid: "#B7D4EA", low: "#E4EEF3", sun: "#FFFFFF", sunA: 0.30, haze: "#D8E7EF" },
  morning:{ top: "#93B9CE", mid: "#CBDCE0", low: "#F1E4CE", sun: "#FFF4D8", sunA: 0.40, haze: "#E3E0CE" },
};

const MATERIALS = {
  cedar:      { a: "#C08A57", b: "#A5713F", edge: "#8B5C31", dark: "#6F4826" },
  redwood:    { a: "#B4714F", b: "#9A5B3D", edge: "#7E4830", dark: "#653825" },
  greyComp:   { a: "#9AA0A0", b: "#818889", edge: "#6B7273", dark: "#555B5C" },
  brownComp:  { a: "#8E7256", b: "#775E45", edge: "#634E38", dark: "#4E3D2C" },
  pressure:   { a: "#C6B489", b: "#AE9C72", edge: "#93835E", dark: "#786A4C" },
  pvcWhite:   { a: "#F1EFE9", b: "#DEDBD2", edge: "#C6C2B7", dark: "#A9A59A" },
  vinyl:      { a: "#F5F4EF", b: "#E6E4DC", edge: "#CFCCC2", dark: "#B3AFA4" },
  aluminum:   { a: "#3A403E", b: "#2C3230", edge: "#222725", dark: "#1A1E1D" },
  galv:       { a: "#B9BFBF", b: "#9EA5A5", edge: "#878E8E", dark: "#6F7676" },
};

/* --- primitives ---------------------------------------------------------- */
function sky(w, h, p, id) {
  return `
  <linearGradient id="sky${id}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="${p.top}"/>
    <stop offset="52%" stop-color="${p.mid}"/>
    <stop offset="100%" stop-color="${p.low}"/>
  </linearGradient>
  <radialGradient id="sun${id}" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0%" stop-color="${p.sun}" stop-opacity="${p.sunA}"/>
    <stop offset="100%" stop-color="${p.sun}" stop-opacity="0"/>
  </radialGradient>`;
}

function clouds(w, h, r, opacity) {
  let out = "";
  const count = 3 + Math.floor(r() * 3);
  for (let i = 0; i < count; i++) {
    const cx = r() * w;
    const cy = h * (0.08 + r() * 0.3);
    const rx = w * (0.12 + r() * 0.18);
    const ry = rx * (0.16 + r() * 0.1);
    out += `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="#ffffff" opacity="${n(opacity * (0.5 + r() * 0.5))}"/>`;
  }
  return `<g filter="url(#soft)">${out}</g>`;
}

/* A rolling silhouette of trees along a horizon line. */
function treeline(w, horizon, r, fill, scale, opacity) {
  let d = `M -20 ${n(horizon + 40)} L -20 ${n(horizon)}`;
  let x = -20;
  while (x < w + 20) {
    const step = w * (0.05 + r() * 0.07) * scale;
    const peak = horizon - (18 + r() * 46) * scale;
    d += ` Q ${n(x + step * 0.5)} ${n(peak)} ${n(x + step)} ${n(horizon - r() * 8 * scale)}`;
    x += step;
  }
  d += ` L ${n(w + 20)} ${n(horizon + 40)} Z`;
  return `<path d="${d}" fill="${fill}" opacity="${opacity}"/>`;
}

function lawn(w, h, horizon, id, tone) {
  const t = tone || ["#7E9A5C", "#5E7C46", "#3F5C31"];
  return `
  <linearGradient id="lawn${id}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="${t[0]}"/>
    <stop offset="45%" stop-color="${t[1]}"/>
    <stop offset="100%" stop-color="${t[2]}"/>
  </linearGradient>`;
}

/* --- furniture + people silhouettes -------------------------------------- */
function loungeChair(x, y, s, fill) {
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s)})" fill="${fill}" opacity=".93">
    <path d="M2 -13 L30 -17 L32 -8 L4 -4 Z"/>
    <path d="M27 -16 L36 -42 L43 -40 L34 -14 Z"/>
    <rect x="4" y="-6" width="3.4" height="6"/><rect x="28" y="-10" width="3.4" height="10"/>
    <rect x="1" y="-16" width="3" height="9"/>
  </g>`;
}
function diningSet(x, y, s, fill) {
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s)})" fill="${fill}" opacity=".93">
    <rect x="9" y="-41" width="13" height="19" rx="2"/>
    <rect x="60" y="-41" width="13" height="19" rx="2"/>
    <rect x="-3" y="-27" width="88" height="6.5" rx="3"/>
    <rect x="9" y="-21" width="4.6" height="21"/><rect x="68" y="-21" width="4.6" height="21"/>
    <path d="M15 0 L15 -13 L28 -13 L28 -31 L32.5 -31 L32.5 0 Z"/>
    <path d="M52 0 L52 -13 L65 -13 L65 -31 L69.5 -31 L69.5 0 Z"/>
  </g>`;
}
function umbrella(x, y, s, fill, accent) {
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s)})">
    <rect x="-2" y="-78" width="4" height="78" fill="${fill}"/>
    <path d="M-44 -66 Q 0 -104 44 -66 Q 22 -58 0 -66 Q -22 -58 -44 -66 Z" fill="${accent}"/>
  </g>`;
}
function planter(x, y, s, fill, leaf) {
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s)})">
    <path d="M0 0 L24 0 L21 -20 L3 -20 Z" fill="${fill}"/>
    <ellipse cx="12" cy="-31" rx="15" ry="13" fill="${leaf}"/>
    <ellipse cx="3" cy="-25" rx="9" ry="8" fill="${leaf}"/>
    <ellipse cx="21" cy="-25" rx="9" ry="8" fill="${leaf}"/>
    <ellipse cx="13" cy="-40" rx="8" ry="7" fill="${leaf}" opacity=".9"/>
  </g>`;
}
function person(x, y, s, fill, pose) {
  if (pose === "child") {
    return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s)})" fill="${fill}">
      <circle cx="0" cy="-30" r="6"/>
      <path d="M-5 -23 L5 -23 L7 -8 L4 -8 L2 -22 L-2 -22 L-4 -8 L-7 -8 Z"/>
    </g>`;
  }
  if (pose === "seated") {
    return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s)})" fill="${fill}">
      <circle cx="0" cy="-40" r="7"/>
      <path d="M-7 -32 L7 -32 L9 -14 L20 -12 L20 -7 L2 -8 L2 -14 L-8 -14 Z"/>
    </g>`;
  }
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s)})" fill="${fill}">
    <circle cx="0" cy="-44" r="7.5"/>
    <path d="M-7 -36 L7 -36 L9 -18 L5 -18 L3 -34 L-3 -34 L-5 -18 L-9 -18 Z"/>
    <path d="M-5 -18 L-3 0 L-7 0 L-10 -18 Z"/><path d="M5 -18 L8 0 L4 0 L2 -18 Z"/>
  </g>`;
}
function stringLights(x1, y1, x2, y2, sag, r) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + sag;
  let bulbs = "";
  for (let i = 1; i < 14; i++) {
    const t = i / 14;
    const bx = lerp(lerp(x1, mx, t), lerp(mx, x2, t), t);
    const by = lerp(lerp(y1, my, t), lerp(my, y2, t), t);
    bulbs += `<circle cx="${n(bx)}" cy="${n(by + 6)}" r="3.2" fill="#FFE6A8"/>`;
    bulbs += `<circle cx="${n(bx)}" cy="${n(by + 6)}" r="8" fill="#FFD98C" opacity="0.3"/>`;
  }
  return `<g><path d="M${n(x1)} ${n(y1)} Q ${n(mx)} ${n(my + 14)} ${n(x2)} ${n(y2)}" stroke="#2A2A28" stroke-width="1.6" fill="none" opacity=".7"/>${bulbs}</g>`;
}

/* --- house (grounds a deck scene as a real backyard) --------------------- */
function house(w, h, o) {
  const wallTop = h * (o.wallTop || 0.1);
  const base = h * (o.deckTop || 0.72);
  const x0 = -w * 0.02;
  const x1 = w * (o.houseW || 0.3);
  const wall = o.wallTone || ["#E7E0D2", "#D8D0BF", "#C4BAA6"];
  let out = "";
  out += `<rect x="${n(x0)}" y="${n(wallTop)}" width="${n(x1 - x0)}" height="${n(base - wallTop + 6)}" fill="${wall[1]}"/>`;
  for (let y = wallTop + 10; y < base; y += h * 0.028) {
    out += `<rect x="${n(x0)}" y="${n(y)}" width="${n(x1 - x0)}" height="2" fill="${wall[2]}" opacity=".55"/>`;
  }
  /* roof overhang */
  out += `<path d="M${n(x0)} ${n(wallTop)} L${n(x1 + w * 0.03)} ${n(wallTop)} L${n(x1 + w * 0.03)} ${n(wallTop + h * 0.022)} L${n(x0)} ${n(wallTop + h * 0.022)} Z" fill="#4B463D"/>`;
  /* sliding glass door with warm interior light */
  const dW = (x1 - x0) * 0.44, dH = (base - wallTop) * 0.62;
  const dx = x0 + (x1 - x0) * 0.34, dy = base - dH;
  out += `<rect x="${n(dx)}" y="${n(dy)}" width="${n(dW)}" height="${n(dH)}" fill="${o.lit ? "#F6D89B" : "#8FA3A6"}"/>`;
  out += `<rect x="${n(dx)}" y="${n(dy)}" width="${n(dW)}" height="${n(dH)}" fill="none" stroke="${wall[2]}" stroke-width="5"/>`;
  out += `<rect x="${n(dx + dW / 2 - 2.5)}" y="${n(dy)}" width="5" height="${n(dH)}" fill="${wall[2]}"/>`;
  /* window */
  const wx = x0 + (x1 - x0) * 0.05, wy = wallTop + (base - wallTop) * 0.16;
  out += `<rect x="${n(wx)}" y="${n(wy)}" width="${n((x1 - x0) * 0.2)}" height="${n((base - wallTop) * 0.22)}" fill="${o.lit ? "#F2CE8E" : "#93A6A8"}" stroke="${wall[2]}" stroke-width="4"/>`;
  return out;
}

function shrub(x, y, rx, ry, fill) {
  return `<g fill="${fill}"><ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}"/><ellipse cx="${n(x - rx * 0.6)}" cy="${n(y + ry * 0.2)}" rx="${n(rx * 0.6)}" ry="${n(ry * 0.7)}"/><ellipse cx="${n(x + rx * 0.62)}" cy="${n(y + ry * 0.18)}" rx="${n(rx * 0.58)}" ry="${n(ry * 0.72)}"/></g>`;
}

/* --- deck ---------------------------------------------------------------- */
function deck(w, h, o, r) {
  const m = MATERIALS[o.material] || MATERIALS.cedar;
  const deckTop = h * (o.deckTop || 0.72);
  const depth = h - deckTop;
  const frontL = -w * 0.14, frontR = w * 1.14;
  const backL = w * 0.1, backR = w * 0.9;
  const px = w / 1200;                       /* scale strokes with frame width */
  let out = "";

  if (o.house !== false) out += house(w, h, Object.assign({ deckTop: o.deckTop || 0.72 }, o));

  /* shrubs behind the deck line */
  if (o.landscaping !== false) {
    out += shrub(w * 0.94, deckTop - h * 0.01, w * 0.07, h * 0.045, "#41613B");
    out += shrub(w * 0.36, deckTop - h * 0.008, w * 0.05, h * 0.03, "#3B5836");
  }

  /* skirting under the deck */
  out += `<rect x="${n(backL)}" y="${n(deckTop - 2)}" width="${n(backR - backL)}" height="${n(depth * 0.2)}" fill="${m.dark}" opacity=".9"/>`;

  /* deck surface, boards converging toward the back edge */
  out += `<path d="M${n(frontL)} ${h} L${n(frontR)} ${h} L${n(backR)} ${n(deckTop)} L${n(backL)} ${n(deckTop)} Z" fill="${m.b}"/>`;
  const boards = o.boards || 18;
  for (let i = 0; i < boards; i += 2) {
    const t0 = i / boards, t1 = (i + 1) / boards;
    out += `<path d="M${n(lerp(frontL, frontR, t0))} ${h} L${n(lerp(frontL, frontR, t1))} ${h} L${n(lerp(backL, backR, t1))} ${n(deckTop)} L${n(lerp(backL, backR, t0))} ${n(deckTop)} Z" fill="${m.a}"/>`;
  }
  for (let i = 0; i <= boards; i++) {
    const t = i / boards;
    out += `<line x1="${n(lerp(frontL, frontR, t))}" y1="${h}" x2="${n(lerp(backL, backR, t))}" y2="${n(deckTop)}" stroke="${m.edge}" stroke-width="${n(1.2 * px)}" opacity=".45"/>`;
  }
  out += `<path d="M${n(frontL)} ${h} L${n(frontR)} ${h} L${n(backR)} ${n(deckTop)} L${n(backL)} ${n(deckTop)} Z" fill="url(#deckShade)"/>`;

  if (o.multilevel) {
    const y = deckTop + depth * 0.46;
    const l = lerp(frontL, backL, 0.45), rr = lerp(frontR, backR, 0.45);
    out += `<path d="M${n(l)} ${n(y)} L${n(rr)} ${n(y)} L${n(rr - w * 0.05)} ${n(y - depth * 0.06)} L${n(l + w * 0.05)} ${n(y - depth * 0.06)} Z" fill="${m.dark}" opacity=".5"/>`;
    out += `<path d="M${n(l)} ${n(y)} L${n(rr)} ${n(y)} L${n(rr)} ${n(y + depth * 0.05)} L${n(l)} ${n(y + depth * 0.05)} Z" fill="${m.edge}"/>`;
  }

  if (o.framing) {
    const t0 = 0.42;
    const xTopL = lerp(backL, backR, t0), xBotL = lerp(frontL, frontR, t0);
    out += `<path d="M${n(xBotL)} ${h} L${n(frontR)} ${h} L${n(backR)} ${n(deckTop)} L${n(xTopL)} ${n(deckTop)} Z" fill="#241F1B"/>`;
    const pm = MATERIALS.pressure;
    for (let i = 1; i <= 8; i++) {
      const u = Math.pow(i / 8, 1.7);
      const y = lerp(deckTop, h, u);
      const xl = lerp(xTopL, xBotL, u), xr = lerp(backR, frontR, u);
      const th = lerp(4 * px, 16 * px, u);
      out += `<rect x="${n(xl)}" y="${n(y)}" width="${n(xr - xl)}" height="${n(th)}" fill="${i % 2 ? pm.a : pm.b}"/>`;
      out += `<rect x="${n(xl)}" y="${n(y + th)}" width="${n(xr - xl)}" height="${n(th * 0.35)}" fill="${pm.dark}" opacity=".8"/>`;
    }
    out += `<rect x="${n(xTopL - 3 * px)}" y="${n(deckTop - 6 * px)}" width="${n(backR - xTopL + 6 * px)}" height="${n(10 * px)}" fill="${pm.edge}"/>`;
  }

  /* railing — sits on the back edge, short enough to keep the view open */
  if (o.railing !== false) {
    const rm = o.railMaterial ? MATERIALS[o.railMaterial] : m;
    const bal = o.blackBalusters ? MATERIALS.aluminum : rm;
    const railH = depth * (o.railH || 0.55);
    const railTop = deckTop - railH;
    const postW = 10 * px;
    out += `<rect x="${n(backL)}" y="${n(railTop)}" width="${n(backR - backL)}" height="${n(9 * px)}" rx="${n(2 * px)}" fill="${rm.a}"/>`;
    out += `<rect x="${n(backL)}" y="${n(railTop + 9 * px)}" width="${n(backR - backL)}" height="${n(3 * px)}" fill="${rm.edge}" opacity=".65"/>`;
    out += `<rect x="${n(backL)}" y="${n(deckTop - 13 * px)}" width="${n(backR - backL)}" height="${n(6 * px)}" fill="${rm.b}"/>`;
    const count = o.balusters || Math.round((backR - backL) / (26 * px));
    for (let i = 0; i <= count; i++) {
      const x = lerp(backL + 8 * px, backR - 8 * px, i / count);
      out += `<rect x="${n(x)}" y="${n(railTop + 9 * px)}" width="${n((o.balusterW || 3.4) * px)}" height="${n(deckTop - railTop - 20 * px)}" fill="${bal.b}" opacity=".95"/>`;
    }
    [backL, (backL + backR) / 2 - postW / 2, backR - postW].forEach(function (x) {
      out += `<rect x="${n(x)}" y="${n(railTop - 9 * px)}" width="${n(postW)}" height="${n(deckTop - railTop + 12 * px)}" fill="${rm.edge}"/>`;
      out += `<rect x="${n(x - 3 * px)}" y="${n(railTop - 15 * px)}" width="${n(postW + 6 * px)}" height="${n(6 * px)}" rx="${n(1.5 * px)}" fill="${rm.a}"/>`;
    });
  }

  /* pergola over the deck */
  if (o.pergola) {
    const py = deckTop - h * 0.42;
    const px1 = w * 0.3, px2 = w * 0.86;
    const postW2 = 13 * px;
    out += `<rect x="${n(px1)}" y="${n(py)}" width="${n(postW2)}" height="${n(deckTop + depth * 0.35 - py)}" fill="${m.dark}"/>`;
    out += `<rect x="${n(px2)}" y="${n(py)}" width="${n(postW2)}" height="${n(deckTop + depth * 0.35 - py)}" fill="${m.dark}"/>`;
    out += `<rect x="${n(px1 - 16 * px)}" y="${n(py)}" width="${n(px2 - px1 + 46 * px)}" height="${n(12 * px)}" fill="${m.edge}"/>`;
    for (let i = 0; i <= 13; i++) {
      const x = lerp(px1 - 10 * px, px2 + 26 * px, i / 13);
      out += `<rect x="${n(x)}" y="${n(py - 10 * px)}" width="${n(7 * px)}" height="${n(11 * px)}" fill="${m.a}" opacity=".92"/>`;
    }
    if (o.lights) out += stringLights(px1, py + 20 * px, px2 + 13 * px, py + 20 * px, depth * 0.16, r);
  } else if (o.lights) {
    out += stringLights(w * 0.04, deckTop - h * 0.26, w * 0.96, deckTop - h * 0.3, h * 0.05, r);
  }

  if (o.roof) {
    const py = deckTop - h * 0.38;
    out += `<path d="M${n(w * 0.02)} ${n(py - h * 0.06)} L${n(w * 1.04)} ${n(py + h * 0.02)} L${n(w * 1.04)} ${n(py + h * 0.055)} L${n(w * 0.02)} ${n(py - h * 0.025)} Z" fill="#4B463D"/>`;
    out += `<path d="M${n(w * 0.04)} ${n(py - h * 0.022)} L${n(w * 1.04)} ${n(py + h * 0.058)} L${n(w * 1.04)} ${n(py + h * 0.09)} L${n(w * 0.04)} ${n(py + h * 0.012)} Z" fill="${m.dark}" opacity=".92"/>`;
    out += `<rect x="${n(w * 0.3)}" y="${n(py + h * 0.008)}" width="${n(14 * px)}" height="${n(deckTop + depth * 0.42 - py - h * 0.008)}" fill="${m.dark}"/>`;
    out += `<rect x="${n(w * 0.93)}" y="${n(py + h * 0.062)}" width="${n(14 * px)}" height="${n(deckTop + depth * 0.42 - py - h * 0.062)}" fill="${m.dark}"/>`;
  }

  /* stairs down to the lawn on the right */
  if (o.stairs) {
    const sx = w * 0.74, sw = w * 0.2;
    for (let i = 0; i < 4; i++) {
      const y = h - (i + 1) * (depth * 0.2);
      out += `<rect x="${n(sx - i * 8 * px)}" y="${n(y)}" width="${n(sw + i * 16 * px)}" height="${n(depth * 0.09)}" fill="${i % 2 ? m.a : m.b}"/>`;
      out += `<rect x="${n(sx - i * 8 * px)}" y="${n(y + depth * 0.09)}" width="${n(sw + i * 16 * px)}" height="${n(depth * 0.035)}" fill="${m.dark}" opacity=".7"/>`;
    }
  }

  /* furniture + figures, sized to the deck depth */
  const s = (depth / 78) * (o.furnScale || 1);
  if (o.furniture !== false) {
    out += diningSet(w * 0.12, deckTop + depth * 0.72, s * 0.62, "#4A4038");
    if (o.umbrella) out += umbrella(w * 0.12 + s * 0.62 * 41, deckTop + depth * 0.72, s * 0.62, "#4A4038", "#8E9C81");
    out += loungeChair(w * 0.66, deckTop + depth * 0.95, s * 0.72, "#4A4038");
    out += planter(w * 0.93, deckTop + depth * 0.46, s * 0.5, "#5B4A3A", "#5D7A46");
  }
  if (o.people) {
    out += person(w * 0.42, deckTop + depth * 0.5, s * 0.6, "#33302A", "stand");
    out += person(w * 0.49, deckTop + depth * 0.54, s * 0.58, "#33302A", "stand");
    out += person(w * 0.55, deckTop + depth * 0.58, s * 0.44, "#33302A", "child");
  }
  return out;
}

/* --- fences -------------------------------------------------------------- */
function fence(w, h, o, r) {
  const style = o.style || "privacy";
  const m = MATERIALS[o.material] || MATERIALS.cedar;
  const top = h * (o.fenceTop || 0.3);
  const base = h * (o.fenceBase || 0.86);
  let out = "";

  if (style === "chainlink") {
    const g = MATERIALS.galv;
    out += `<rect x="0" y="${n(top)}" width="${w}" height="${n(base - top)}" fill="url(#mesh)"/>`;
    out += `<rect x="0" y="${n(top - 6)}" width="${w}" height="7" fill="${g.a}"/>`;
    out += `<rect x="0" y="${n(base - 6)}" width="${w}" height="6" fill="${g.b}"/>`;
    for (let i = 0; i <= 5; i++) {
      const x = lerp(w * 0.02, w * 0.98, i / 5);
      out += `<rect x="${n(x)}" y="${n(top - 14)}" width="9" height="${n(base - top + 14)}" fill="${g.b}"/>`;
      out += `<rect x="${n(x - 2)}" y="${n(top - 18)}" width="13" height="6" rx="2" fill="${g.a}"/>`;
    }
    return out;
  }

  if (style === "aluminum") {
    const a = MATERIALS.aluminum;
    out += `<rect x="0" y="${n(top)}" width="${w}" height="8" fill="${a.a}"/>`;
    out += `<rect x="0" y="${n(base - 34)}" width="${w}" height="8" fill="${a.a}"/>`;
    const count = Math.round(w / 34);
    for (let i = 0; i <= count; i++) {
      const x = lerp(4, w - 8, i / count);
      out += `<rect x="${n(x)}" y="${n(top - 14)}" width="5" height="${n(base - top + 14)}" fill="${a.b}"/>`;
      out += `<path d="M${n(x - 1)} ${n(top - 14)} L${n(x + 2.5)} ${n(top - 24)} L${n(x + 6)} ${n(top - 14)} Z" fill="${a.a}"/>`;
    }
    for (let i = 0; i <= 4; i++) {
      const x = lerp(w * 0.03, w * 0.95, i / 4);
      out += `<rect x="${n(x)}" y="${n(top - 30)}" width="12" height="${n(base - top + 30)}" fill="${a.edge}"/>`;
      out += `<rect x="${n(x - 3)}" y="${n(top - 38)}" width="18" height="9" rx="2" fill="${a.b}"/>`;
    }
    return out;
  }

  /* solid board styles: privacy / vinyl / pvc / horizontal / picket */
  if (style === "horizontal") {
    const rows = 9;
    for (let i = 0; i < rows; i++) {
      const y = lerp(top, base - 12, i / rows);
      out += `<rect x="0" y="${n(y)}" width="${w}" height="${n((base - top) / rows - 4)}" fill="${i % 2 ? m.a : m.b}"/>`;
    }
    for (let i = 0; i <= 4; i++) {
      const x = lerp(w * 0.04, w * 0.94, i / 4);
      out += `<rect x="${n(x)}" y="${n(top - 16)}" width="14" height="${n(base - top + 16)}" fill="${m.dark}"/>`;
    }
    return out;
  }

  const picket = style === "picket";
  const boardW = picket ? w / 26 : w / 21;
  const gap = picket ? boardW * 0.7 : boardW * 0.08;
  const pitch = boardW + gap;
  const count = Math.ceil(w / pitch) + 1;
  const boardTop = picket ? top + 14 : top;

  out += `<rect x="0" y="${n(boardTop + (base - boardTop) * 0.22)}" width="${w}" height="9" fill="${m.dark}" opacity=".9"/>`;
  out += `<rect x="0" y="${n(boardTop + (base - boardTop) * 0.72)}" width="${w}" height="9" fill="${m.dark}" opacity=".9"/>`;

  for (let i = 0; i < count; i++) {
    const x = i * pitch;
    const shade = r();
    const fill = shade > 0.72 ? m.a : shade > 0.4 ? m.b : m.edge;
    out += `<rect x="${n(x)}" y="${n(boardTop)}" width="${n(boardW)}" height="${n(base - boardTop)}" fill="${fill}"/>`;
    if (picket) {
      out += `<path d="M${n(x)} ${n(boardTop)} L${n(x + boardW / 2)} ${n(boardTop - 13)} L${n(x + boardW)} ${n(boardTop)} Z" fill="${fill}"/>`;
    } else if (o.dogEar) {
      out += `<path d="M${n(x)} ${n(boardTop)} L${n(x + boardW * 0.35)} ${n(boardTop - 9)} L${n(x + boardW * 0.65)} ${n(boardTop - 9)} L${n(x + boardW)} ${n(boardTop)} Z" fill="${fill}"/>`;
    }
    out += `<line x1="${n(x + boardW - 1)}" y1="${n(boardTop)}" x2="${n(x + boardW - 1)}" y2="${n(base)}" stroke="${m.dark}" stroke-width="1.2" opacity=".55"/>`;
  }

  if (o.capRail !== false) {
    out += `<rect x="0" y="${n(boardTop - (picket ? 0 : 16))}" width="${w}" height="${picket ? 0 : 13}" rx="2" fill="${m.edge}"/>`;
  }
  for (let i = 0; i <= 4; i++) {
    const x = lerp(w * 0.02, w * 0.95, i / 4);
    out += `<rect x="${n(x)}" y="${n(boardTop - 26)}" width="17" height="${n(base - boardTop + 26)}" fill="${m.dark}"/>`;
    out += `<path d="M${n(x - 4)} ${n(boardTop - 26)} L${n(x + 8.5)} ${n(boardTop - 38)} L${n(x + 21)} ${n(boardTop - 26)} Z" fill="${m.edge}"/>`;
  }
  if (o.gate) {
    const gx = w * 0.42, gw = w * 0.18;
    out += `<rect x="${n(gx)}" y="${n(boardTop - 6)}" width="${n(gw)}" height="${n(base - boardTop + 6)}" fill="${m.b}" stroke="${m.dark}" stroke-width="2"/>`;
    out += `<rect x="${n(gx + 4)}" y="${n(boardTop + (base - boardTop) * 0.2)}" width="${n(gw - 8)}" height="8" fill="${m.dark}"/>`;
    out += `<rect x="${n(gx + 4)}" y="${n(boardTop + (base - boardTop) * 0.7)}" width="${n(gw - 8)}" height="8" fill="${m.dark}"/>`;
    out += `<circle cx="${n(gx + gw - 14)}" cy="${n(boardTop + (base - boardTop) * 0.48)}" r="5" fill="#2E3330"/>`;
  }
  return out;
}

/* --- fire pit / patio ---------------------------------------------------- */
function firepit(w, h, o, r) {
  const cy = h * 0.74, cx = w * 0.5;
  let out = "";
  const R = w * 0.16, RY = h * 0.055, fx = h * 0.14;
  out += `<g filter="url(#soft)"><ellipse cx="${n(cx)}" cy="${n(cy - fx * 0.4)}" rx="${n(R * 1.5)}" ry="${n(fx * 1.4)}" fill="#FF9C3C" opacity=".38"/></g>`;
  out += `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(R)}" ry="${n(RY)}" fill="#6A665D"/>`;
  out += `<path d="M${n(cx - R)} ${n(cy)} L${n(cx - R)} ${n(cy + h * 0.055)} A ${n(R)} ${n(RY)} 0 0 0 ${n(cx + R)} ${n(cy + h * 0.055)} L${n(cx + R)} ${n(cy)} Z" fill="#57534B"/>`;
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI;
    out += `<rect x="${n(cx - R + (i * 2 * R) / 9)}" y="${n(cy + Math.sin(a) * RY * 0.7)}" width="${n((2 * R) / 9 - 2)}" height="${n(h * 0.05)}" rx="2" fill="${i % 2 ? "#635E56" : "#514D46"}"/>`;
  }
  out += `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(R * 0.72)}" ry="${n(RY * 0.72)}" fill="#241F1C"/>`;
  out += `<path d="M${n(cx - fx * 0.42)} ${n(cy)} Q ${n(cx - fx * 0.12)} ${n(cy - fx * 0.8)} ${n(cx)} ${n(cy - fx * 1.5)} Q ${n(cx + fx * 0.2)} ${n(cy - fx * 0.7)} ${n(cx + fx * 0.42)} ${n(cy)} Z" fill="#FFA83A"/>`;
  out += `<path d="M${n(cx - fx * 0.2)} ${n(cy)} Q ${n(cx - fx * 0.04)} ${n(cy - fx * 0.55)} ${n(cx + fx * 0.03)} ${n(cy - fx * 0.95)} Q ${n(cx + fx * 0.14)} ${n(cy - fx * 0.5)} ${n(cx + fx * 0.22)} ${n(cy)} Z" fill="#FFE3A6"/>`;
  const s = h / 240;
  out += loungeChair(w * 0.08, cy + h * 0.06, s, "#4A4038");
  out += loungeChair(w * 0.74, cy + h * 0.06, s, "#4A4038");
  out += person(w * 0.15, cy + h * 0.05, s * 0.8, "#33302A", "seated");
  out += person(w * 0.82, cy + h * 0.05, s * 0.8, "#33302A", "seated");
  return out;
}

function patioSurface(w, h, y) {
  let out = `<path d="M${-w * 0.1} ${h} L${w * 1.1} ${h} L${n(w * 0.84)} ${n(y)} L${n(w * 0.16)} ${n(y)} Z" fill="#C9BFAE"/>`;
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    out += `<line x1="${n(lerp(-w * 0.1, w * 1.1, t))}" y1="${h}" x2="${n(lerp(w * 0.16, w * 0.84, t))}" y2="${n(y)}" stroke="#B0A594" stroke-width="1.4"/>`;
  }
  for (let i = 1; i < 5; i++) {
    const t = i / 5;
    const yy = lerp(y, h, t * t);
    out += `<line x1="${n(lerp(w * 0.16, -w * 0.1, t * t))}" y1="${n(yy)}" x2="${n(lerp(w * 0.84, w * 1.1, t * t))}" y2="${n(yy)}" stroke="#B0A594" stroke-width="1.4"/>`;
  }
  return out;
}

/* --- scene composer ------------------------------------------------------ */
export function scene(opts) {
  const w = opts.w, h = opts.h;
  const r = rng(opts.seed || 7);
  const p = SKIES[opts.sky || "golden"];
  const id = "x";
  const horizon = h * (opts.horizon || 0.5);
  let body = "";

  body += `<rect width="${w}" height="${h}" fill="url(#sky${id})"/>`;
  const sunX = w * (opts.sunX || 0.72), sunY = h * (opts.sunY || 0.26), sunR = h * 0.55;
  body += `<circle cx="${n(sunX)}" cy="${n(sunY)}" r="${n(sunR)}" fill="url(#sun${id})"/>`;
  body += clouds(w, h, r, opts.cloud === undefined ? 0.28 : opts.cloud);
  body += treeline(w, horizon + h * 0.02, r, "#4C6B55", 1, 0.55);
  body += treeline(w, horizon + h * 0.06, r, "#31513E", 0.8, 0.9);
  body += `<rect x="0" y="${n(horizon + h * 0.045)}" width="${w}" height="${n(h - horizon)}" fill="url(#lawn${id})"/>`;

  if (opts.kind === "fence") {
    body += fence(w, h, opts, r);
    if (opts.foreground !== false) {
      body += `<path d="M0 ${h} L0 ${n(h * 0.9)} Q ${n(w * 0.5)} ${n(h * 0.84)} ${w} ${n(h * 0.9)} L${w} ${h} Z" fill="#3E5C33" opacity=".9"/>`;
    }
  } else if (opts.kind === "firepit") {
    body += fence(w, h, Object.assign({ style: "privacy", material: "cedar", fenceTop: 0.4, fenceBase: 0.62, dogEar: true }, opts, { gate: false }), r);
    body += patioSurface(w, h, h * 0.62);
    body += firepit(w, h, opts, r);
  } else if (opts.kind === "patio") {
    body += fence(w, h, Object.assign({ style: "horizontal", fenceTop: 0.36, fenceBase: 0.6 }, opts), r);
    body += patioSurface(w, h, h * 0.6);
    const s = h / 260;
    body += diningSet(w * 0.3, h * 0.92, s, "#4A4038");
    body += umbrella(w * 0.3 + s * 41, h * 0.92, s, "#4A4038", "#8E9C81");
    body += planter(w * 0.85, h * 0.88, s * 0.8, "#6A5745", "#5D7A46");
    if (opts.lights) body += stringLights(w * 0.04, h * 0.3, w * 0.96, h * 0.26, 40, r);
  } else {
    body += deck(w, h, opts, r);
  }

  /* mirror the whole scene for compositional variety */
  if (opts.flip) body = `<g transform="translate(${w} 0) scale(-1 1)">${body}</g>`;

  /* atmosphere */
  body += `<rect width="${w}" height="${h}" fill="url(#warm)" style="mix-blend-mode:soft-light"/>`;
  body += `<rect width="${w}" height="${h}" fill="url(#vig)"/>`;
  body += `<rect width="${w}" height="${h}" filter="url(#grain)" opacity="${opts.grain || 0.09}" style="mix-blend-mode:overlay"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" preserveAspectRatio="xMidYMid slice">
<defs>
${sky(w, h, p, id)}
${lawn(w, h, horizon, id, opts.lawnTone)}
<linearGradient id="deckShade" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0%" stop-color="#000000" stop-opacity="0.24"/>
  <stop offset="55%" stop-color="#000000" stop-opacity="0.04"/>
  <stop offset="100%" stop-color="#000000" stop-opacity="0.20"/>
</linearGradient>
<linearGradient id="warm" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0%" stop-color="${p.haze}" stop-opacity="0.55"/>
  <stop offset="100%" stop-color="${p.haze}" stop-opacity="0.05"/>
</linearGradient>
<radialGradient id="vig" cx="0.5" cy="0.45" r="0.78">
  <stop offset="55%" stop-color="#000000" stop-opacity="0"/>
  <stop offset="100%" stop-color="#0B1410" stop-opacity="0.34"/>
</radialGradient>
<pattern id="mesh" width="18" height="18" patternUnits="userSpaceOnUse">
  <path d="M0 0 L18 18 M18 0 L0 18" stroke="#A7AEAE" stroke-width="2" fill="none" opacity=".85"/>
</pattern>
<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${n(h * 0.02)}"/></filter>
<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
</defs>
${body}
</svg>`;
}
