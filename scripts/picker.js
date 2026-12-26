import { MODULE_ID, NO_SKIN, listSkins } from "./skins.js";

const { ApplicationV2 } = foundry.applications.api;

/** Small window opened from a sheet's header: one card per skin, applied on click. */
export class SkinPicker extends ApplicationV2 {
  static DEFAULT_OPTIONS = {
    classes: ["ornatus-picker"],
    window: { title: "ORNATUS.Picker.Title", icon: "fa-solid fa-shirt" },
    position: { width: 460, height: "auto" },
    actions: { pick: SkinPicker.#onPick, everyone: SkinPicker.#onEveryone }
  };

  constructor({ actor, ...options }) {
    super({ ...options, id: `ornatus-picker-${actor.uuid.replaceAll(".", "-")}` });
    this.actor = actor;
  }

  async _renderHTML() {
    const chosen = this.actor.getFlag(MODULE_ID, "skin") ?? "";
    const t = key => game.i18n.localize(key);
    const cards = [
      { id: "", label: "ORNATUS.Picker.Default" },
      ...listSkins(),
      { id: NO_SKIN, label: "ORNATUS.Picker.None" }
    ].map(({ id, label }) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "ornatus-card";
      card.dataset.action = "pick";
      card.dataset.skin = id;
      card.setAttribute("aria-pressed", String(id === chosen));
      const look = id || game.settings.get(MODULE_ID, "defaultSkin");
      const sample = document.createElement("span");
      sample.className = "ornatus-sample";
      if (look !== NO_SKIN) sample.dataset.ornatus = look;
      sample.textContent = "Aa";
      const name = document.createElement("span");
      name.textContent = t(label);
      card.append(sample, name);
      return card;
    });
    if (!game.user.isGM) return cards;
    const everyone = document.createElement("button");
    everyone.type = "button";
    everyone.dataset.action = "everyone";
    everyone.className = "ornatus-everyone";
    everyone.disabled = !chosen;
    everyone.textContent = t("ORNATUS.Picker.Everyone");
    return [...cards, everyone];
  }

  _replaceHTML(result, content) {
    content.replaceChildren(...result);
  }

  static async #onPick(event, target) {
    const { skin } = target.dataset;
    if (skin) await this.actor.setFlag(MODULE_ID, "skin", skin);
    else await this.actor.unsetFlag(MODULE_ID, "skin");
    this.render();
  }

  static async #onEveryone() {
    await game.settings.set(MODULE_ID, "defaultSkin", this.actor.getFlag(MODULE_ID, "skin"));
    this.render();
  }
}
