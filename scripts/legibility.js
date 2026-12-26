/**
 * Safety net for systems without their own file in styles/systems: a sheet with a hard-coded text colour
 * can end up dark on dark. This finds such text and gives it a readable colour.
 */

const MIN_CONTRAST = 3;
const pen = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
const cache = new Map();

/** Any CSS colour to [r, g, b, a], 0 to 255. The browser does the conversion. */
function rgba(color) {
  if (!cache.has(color)) {
    pen.clearRect(0, 0, 1, 1);
    pen.fillStyle = color;
    pen.fillRect(0, 0, 1, 1);
    cache.set(color, [...pen.getImageData(0, 0, 1, 1).data]);
  }
  return cache.get(color);
}

function luminance([r, g, b]) {
  const f = v => ((v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
  return .2126 * f(r) + .7152 * f(g) + .0722 * f(b);
}

export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + .05) / (lo + .05);
}

/** Colour behind an element, or null when a picture is behind it and nobody can tell. */
function backdrop(element, content, paper) {
  for (let e = element; e && e !== content; e = e.parentElement) {
    const style = getComputedStyle(e);
    if (style.backgroundImage !== "none") return null;
    const color = rgba(style.backgroundColor);
    if (color[3] > 127) return color;
  }
  return paper;
}

/**
 * @param {HTMLElement} root   The sheet, already carrying its data-ornatus attribute.
 * @returns {number}           How many elements were corrected.
 */
export function ensureLegible(root) {
  for (const e of root.querySelectorAll("[data-ornatus-fixed]")) {
    e.style.removeProperty("color");
    delete e.dataset.ornatusFixed;
  }
  const content = root.querySelector(":scope > .window-content");
  if (!content) return 0;
  const style = getComputedStyle(root);
  const paper = rgba(style.getPropertyValue("--or-paper").trim());
  const ink = rgba(style.getPropertyValue("--or-ink").trim());

  const toFix = [];
  for (const e of content.querySelectorAll("*")) {
    if (e.closest("svg")) continue;
    const hasText = e.matches("input, select, textarea") || [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim());
    if (!hasText) continue;
    const behind = backdrop(e, content, paper);
    if (!behind || contrast(rgba(getComputedStyle(e).color), behind) >= MIN_CONTRAST) continue;
    const best = [ink, [20, 16, 16], [245, 240, 232]].find(c => contrast(c, behind) >= 4.5) ?? ink;
    toFix.push([e, best]);
  }
  // Writes after reads, so the browser computes styles once.
  for (const [e, [r, g, b]] of toFix) {
    e.style.setProperty("color", `rgb(${r} ${g} ${b})`);
    e.dataset.ornatusFixed = "";
  }
  return toFix.length;
}
