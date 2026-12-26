/**
 * Ornatus: skins for character sheets, for Foundry VTT v14, whatever the game system.
 * The module sets one attribute (data-ornatus) on the sheet's window and CSS does the rest;
 * some skins also add a read-only decor (portrait.js). It never touches the sheet's data, its template or its rolls.
 */

import { MODULE_ID, NO_SKIN, hasSkin, listSkins, registerSkin } from "./skins.js";
import { ensureLegible } from "./legibility.js";
import { decorate, undecorate } from "./portrait.js";
import { SkinPicker } from "./picker.js";

/** Systems with their own file in styles/systems: checked by hand, no correction needed. */
const TUNED_SYSTEMS = new Set(["worldofdarkness"]);

/** The skin an actor wears: its own, else the world's. A skin that no longer exists counts as none. */
export function skinFor(actor) {
  const id = actor.getFlag(MODULE_ID, "skin") || game.settings.get(MODULE_ID, "defaultSkin");
  return hasSkin(id) ? id : NO_SKIN;
}

function dress(app, element) {
  if (!element || !app.actor) return;
  const skin = skinFor(app.actor);
  if (skin === NO_SKIN) {
    delete element.dataset.ornatus;
    undecorate(element);
    for (const e of element.querySelectorAll("[data-ornatus-fixed]")) {
      e.style.removeProperty("color");
      delete e.dataset.ornatusFixed;
    }
    return;
  }
  element.dataset.ornatus = skin;
  decorate(element, app.actor, skin);
  if (!TUNED_SYSTEMS.has(game.system.id)) ensureLegible(element);
}

const elementOf = app => app.element instanceof HTMLElement ? app.element : app.element?.[0];

function dressOpenSheets() {
  const apps = [...foundry.applications.instances.values(), ...Object.values(ui.windows)];
  for (const app of apps) if (app.document?.documentName === "Actor") dress(app, elementOf(app));
}

const canChoose = actor => actor.isOwner && (game.user.isGM || game.settings.get(MODULE_ID, "playersChoose"));
const openPicker = actor => new SkinPicker({ actor }).render({ force: true });

Hooks.once("init", () => {
  game.modules.get(MODULE_ID).api = { registerSkin, skinFor };
});

// After init, so that skins registered by other modules during init are in the list.
Hooks.once("setup", () => {
  game.settings.register(MODULE_ID, "defaultSkin", {
    name: "ORNATUS.Settings.Default.Name",
    hint: "ORNATUS.Settings.Default.Hint",
    scope: "world",
    config: true,
    type: String,
    choices: Object.fromEntries([{ id: NO_SKIN, label: "ORNATUS.Picker.None" }, ...listSkins()].map(s => [s.id, s.label])),
    default: "nocturne",
    onChange: dressOpenSheets
  });
  game.settings.register(MODULE_ID, "playersChoose", {
    name: "ORNATUS.Settings.Players.Name",
    hint: "ORNATUS.Settings.Players.Hint",
    scope: "world",
    config: true,
    type: Boolean,
    default: true
  });
});

// Current sheets (ApplicationV2)
Hooks.on("renderActorSheetV2", (app, element) => dress(app, element));
Hooks.on("getHeaderControlsActorSheetV2", (app, controls) => {
  if (!canChoose(app.actor)) return;
  app.options.actions.ornatusPick ??= () => openPicker(app.actor);
  controls.push({ icon: "fa-solid fa-shirt", label: "ORNATUS.Picker.Open", action: "ornatusPick" });
});

// Older sheets (Application V1)
Hooks.on("renderActorSheet", app => dress(app, elementOf(app)));
Hooks.on("getActorSheetHeaderButtons", (app, buttons) => {
  if (!canChoose(app.actor)) return;
  buttons.unshift({ icon: "fa-solid fa-shirt", label: "ORNATUS.Picker.Open", class: "ornatus-pick", onclick: () => openPicker(app.actor) });
});
