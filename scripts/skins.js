/** The skins the module knows. Their looks live in styles/skins.css, under the same id. */

export const MODULE_ID = "ornatus";

/** Chosen on purpose: this sheet keeps the look its system gives it. */
export const NO_SKIN = "none";

const skins = new Map();

/**
 * Add a skin. Another module can call this through game.modules.get("ornatus").api.
 * @param {string} id      Value of the data-ornatus attribute its CSS targets.
 * @param {string} label   Name shown to players, or a localization key.
 */
export function registerSkin(id, label) {
  if (!/^[a-z][a-z0-9-]*$/.test(id) || id === NO_SKIN) throw new Error(`${MODULE_ID} | invalid skin id "${id}"`);
  skins.set(id, { id, label });
}

export const hasSkin = id => skins.has(id);
export const listSkins = () => [...skins.values()];

for (const id of ["nocturne", "velin", "dossier", "elysium"]) registerSkin(id, `ORNATUS.Skin.${id}`);
