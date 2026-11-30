# Le Petit Bac

Le jeu du Petit Bac en solo contre un adversaire ou a plusieurs : une lettre,
six categories, un mot chacun. Validation hors ligne, records locaux et sons
synthetises.

## Commandes

```bash
npm install --legacy-peer-deps
npm run dev
npm run build
```

Le build statique est ecrit dans `out/` (`output: "export"`, `basePath`
`/petit-bac`). Il est servi sur https://games.hylst.fr/petit-bac/.

## Notes de conversion

La route `app/api/ai`, l interface de cle et `lib/ai-helper` ont ete retires.
La validation et l adversaire utilisent le dictionnaire local. Les sons sont
synthetises en Web Audio. Aucun appel reseau au runtime.

## Licence

AGPL-3.0-or-later. Voir `LICENSE`.
