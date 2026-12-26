/**
 * The decor of the skins that show the whole character at a glance: the actor's portrait beside the sheet,
 * and a read-only reminder of who they are. Nothing here is a form field, so nothing here is ever saved.
 */

import { MODULE_ID } from "./skins.js";

/** Skin ids that want this decor, by system. Everywhere else, a skin is colours and fonts only. */
const DECOR = { worldofdarkness: new Set(["elysium"]) };

const DEFAULT_IMAGES = new Set(["icons/svg/mystery-man.svg", ""]);
const VIDEO = /\.(webm|mp4|m4v|ogv)(\?|$)/i;

/** WoD powers that hold a rating, one per line of the game. */
const RATED_POWERS = new Set(["discipline", "art", "lore", "edge", "arcanoi", "hekau", "numina"].map(t => `wod.types.${t}`));

/** The bio field written under the name on the portrait: clan, tribe, tradition... */
const LINE_FIELDS = ["wod.bio.vampire.clan", "wod.bio.clan", "wod.bio.tribe", "wod.bio.mage.tradition", "wod.bio.changeling.kith", "wod.bio.hunter.creed", "wod.bio.demon.house", "wod.bio.wraith.guild"];

const make = (tag, className, text) => {
  const e = document.createElement(tag);
  e.className = className;
  if (text) e.textContent = text;
  return e;
};

export function undecorate(element) {
  for (const e of element.querySelectorAll(".ornatus-decor")) e.remove();
  element.classList.remove("ornatus-portrait-sheet");
}

export function decorate(element, actor, skin) {
  undecorate(element);
  // Only the current PC sheet: the older ones have another layout.
  if (!DECOR[game.system.id]?.has(skin) || !element.classList.contains("pc-actor")) return;
  element.classList.add("ornatus-portrait-sheet");
  element.append(portrait(actor, element));
  const stats = element.querySelector('section[data-tab="stats"] .sheet-inner-area');
  stats?.prepend(identity(element));
  stats?.append(...ratings(element, actor));
}

function portrait(actor, element) {
  const aside = make("aside", "ornatus-decor ornatus-portrait");
  const src = actor.img ?? "";
  if (!DEFAULT_IMAGES.has(src)) {
    const media = make(VIDEO.test(src) ? "video" : "img", "ornatus-portrait-media");
    if (media instanceof HTMLVideoElement) Object.assign(media, { autoplay: true, loop: true, muted: true });
    else media.alt = "";
    media.src = foundry.utils.getRoute?.(src) ?? src;
    aside.append(media);
  }
  const plate = make("div", "ornatus-nameplate");
  plate.append(make("div", "ornatus-name", actor.name));
  const labels = LINE_FIELDS.map(k => game.i18n.localize(k));
  const line = bioFields(element).find(f => labels.includes(f.label))?.value;
  if (line) plate.append(make("div", "ornatus-line", line));
  aside.append(plate);
  return aside;
}

/**
 * What the sheet's own bio tab shows this user, and nothing more: the system already hid what they may not see.
 */
function bioFields(element) {
  return [...element.querySelectorAll('section[data-tab="bio"] .bioInformationArea')].map(area => {
    const field = area.querySelector("input, select");
    const value = field instanceof HTMLSelectElement ? field.selectedOptions[0]?.textContent : field?.value;
    return {
      label: area.querySelector(".floating-label")?.textContent.trim(),
      value: value?.trim()
    };
  }).filter(f => f.label);
}

function identity(element) {
  const aside = make("aside", "ornatus-decor ornatus-identity");
  const nameLabel = game.i18n.localize("wod.bio.name"); // already on the portrait
  const fields = bioFields(element).filter(f => f.label !== nameLabel);
  aside.append(make("div", "ornatus-heading", game.i18n.localize("ORNATUS.Decor.Identity")));
  const list = make("dl", fields.length > 9 ? "ornatus-fields two" : "ornatus-fields");
  for (const { label, value } of fields) {
    const row = make("div", "");
    row.append(make("dt", "", label), make("dd", "", value || "\u2014"));
    list.append(row);
  }
  aside.append(list);
  return aside;
}

function ratings(element, actor) {
  const block = (tab, name, items) => {
    if (!items.length || !element.querySelector(`nav [data-tab="${tab}"]`)) return null;
    const aside = make("aside", `ornatus-decor ornatus-ratings ornatus-ratings-${tab}`);
    aside.append(make("div", "ornatus-heading", name));
    for (const { name, value, max } of items.sort((a, b) => a.name.localeCompare(b.name))) {
      const row = make("div", "ornatus-rating");
      const dots = make("span", "ornatus-dots");
      dots.setAttribute("aria-label", `${value}/${max}`);
      for (let i = 0; i < max; i++) dots.append(make("i", i < value ? "on" : ""));
      row.append(make("span", "ornatus-rating-name", name), dots);
      aside.append(row);
    }
    return aside;
  };
  const rated = (item, value) => ({ name: item.name, type: item.system.type, value: Number(value) || 0, max: Math.min(10, Math.max(5, Number(value) || 0)) });
  const all = [...actor.items];
  const powers = all.filter(i => i.type === "Power" && RATED_POWERS.has(i.system.type)).map(i => rated(i, i.system.value));
  const spheres = all.filter(i => i.type === "Sphere" && i.system.value > 0).map(i => rated(i, i.system.value));
  const backgrounds = all.filter(i => i.type === "Feature" && i.system.type === "wod.types.background").map(i => rated(i, i.system.level));
  const tabTitle = tab => element.querySelector(`nav [data-tab="${tab}"]`)?.title ?? "";
  return [
    block("powers", powers.every(p => p.type === "wod.types.discipline") && powers.length ? game.i18n.localize("wod.tab.disciplines") : tabTitle("powers"), [...powers, ...spheres]),
    block("feature", game.i18n.localize("wod.types.background"), backgrounds)
  ].filter(Boolean);
}
