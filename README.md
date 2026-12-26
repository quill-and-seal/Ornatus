# Ornatus

Des skins pour les fiches de personnage, pour **Foundry VTT v14**, quel que soit le système.

*Ornatus*, c'est la parure en latin. Le module change l'apparence de la fiche, jamais son contenu : vos données et vos jets restent ceux du système.

![Élysée](docs/elysee.jpg)

Un module de l'atelier [Quill & Seal](https://github.com/quill-and-seal).

## Installation

Dans Foundry, **Modules complémentaires → Installer un module**, puis colle ce lien de manifeste :

```
https://github.com/quill-and-seal/Ornatus/releases/latest/download/module.json
```

## Les skins

| Skin | Style |
| --- | --- |
| **Nocturne** | Velours sombre, lettres gothiques, losanges rougeoyants |
| **Vélin** | Vieux parchemin, encre et titres rouges |
| **Dossier** | Fiche tapée à la machine dans une chemise en carton |
| **Élysée** | Parchemin clair et dorures, portrait du personnage fondu dans la page |

## Utilisation

- **Changer le skin d'une fiche** : dans l'en-tête de la fiche, **Changer de skin**, puis un clic sur une carte. *Fiche d'origine* rend son apparence au système.
- **Changer celui de toute la table** (MJ) : le bouton du bas de la même fenêtre, ou le réglage *Skin de la table*.
- **Réserver le choix au MJ** : le réglage *Les joueurs choisissent leur skin*.

## Systèmes

**World of Darkness 20th** (`worldofdarkness`) est réglé en détail : la couleur suit la lignée (vampire, garou, mage…).

Les fiches **PC** et les anciennes fiches « deprecated » sont prises en charge. Pour un nouveau personnage, choisis le type **PC**.

Sur ce système, Élysée montre aussi le portrait de l'acteur, son identité, ses disciplines ou sphères et ses historiques à côté des attributs. Ces rappels sont en lecture seule. Il faut une fenêtre de navigateur d'au moins 1250 px de large ; en dessous, la fiche garde le style sans le portrait.

**Les autres systèmes** reçoivent les couleurs, les polices et les fonds. Le module corrige les textes qui deviendraient illisibles, mais le résultat n'est pas réglé à la main.

## Ajouter un skin depuis un autre module

```js
Hooks.once("init", () => {
  game.modules.get("ornatus")?.api.registerSkin("mon-skin", "Mon skin");
});
```

Ornatus doit être chargé avant : déclare-le dans `relationships.requires`. Le skin est ensuite une liste de valeurs CSS sous `[data-ornatus="mon-skin"]`, sur le modèle de `styles/skins.css`.

## Crédits

Polices sous licences libres, jointes dans `fonts/`. Le portrait de l'aperçu est *Madame X* de John Singer Sargent (The Met, domaine public) ; il n'est pas livré avec le module.
