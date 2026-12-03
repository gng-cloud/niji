# User story : bloc « 3 freins levés » sur la landing page de Niji Kendoka

## Contexte

Niji Kendoka est un club de kendo (Villiers-le-Bel). Le site a déjà un bouton « Rejoindre le Dojo » qui ouvre le formulaire de cours d'essai : **ne pas y toucher**. Cette story concerne uniquement l'ajout d'un bloc qui rassure les débutants, placé sous le bouton existant, dans le hero.

**Avant de commencer :** lire le code existant (`index.html`, `styles_v2.css`, `script_v2.js`) et s'y adapter. Reprendre les couleurs, polices et boutons déjà en place. Aucune dépendance ni service payant. Les icônes viennent de Font Awesome, déjà chargé sur le site.

## User story

**En tant que** visiteur débutant qui hésite à essayer le kendo,
**je veux** lire, juste après le titre et le bouton de réservation, que je n'ai besoin ni d'expérience, ni de matériel, ni de tenue spéciale,
**afin de** ne plus avoir peur de venir et de cliquer sur le bouton de réservation.

## Contenu du bloc (textes validés par le club)

| # | Titre | Phrase d'explication |
|---|---|---|
| 1 | Aucune expérience requise | Vous n'avez jamais fait d'art martial ? C'est le cas de la plupart de nos membres au départ. On vous guide pas à pas. |
| 2 | Équipement prêté, rien à acheter | Shinai, armure : tout est prêté par le club. Vous investissez plus tard, si ça vous plaît. |
| 3 | Venez en jogging, c'est tout | Une tenue de sport confortable suffit pour le premier cours. Pas de kimono à acheter avant de savoir si vous aimez. |

**Points confirmés par le bureau** (tous réglés) :

1. ~~Qu'est-ce qui est prêté ?~~ Confirmé : shinai et armure, et le prêt peut durer plusieurs années. Confirmé aussi pour toutes les tailles, enfants compris.
2. ~~« La plupart de nos membres débutent sans expérience » est-elle exacte ?~~ Confirmé, la phrase est remise dans la carte 1.
3. ~~La tenue de sport suffit-elle ?~~ Confirmé : on peut venir en jogging, rien d'autre à prévoir pour le premier cours.
4. ~~Ces règles valent-elles aussi pour les enfants et l'éveil ?~~ Confirmé.

## Critères d'acceptation

- Le bloc est placé **dans le hero, sous le bouton « Rejoindre le Dojo »**, avant la section « Notre Esprit ».
- Il contient 3 cartes, chacune avec une icône, un titre court et une phrase d'explication.
- **Ordinateur** : les 3 cartes sont sur une ligne. **Téléphone** : elles passent les unes sous les autres, sans déborder du hero ni masquer le titre ou le bouton (vérifier à 375 px et 320 px).
- Sur un écran d'ordinateur portable (1280×720), les 3 cartes sont entièrement visibles sans faire défiler la page.
- Le hero peut s'agrandir si nécessaire : passer `.hero` de `height: 100vh` à `min-height: 100vh` (et retirer le `overflow: hidden` qui couperait les cartes). Sur ordinateur, l'aspect du hero reste identique à l'actuel.
- Les cartes ont un fond sombre semi-transparent (voile) derrière le texte clair, pour rester lisibles sur la photo du hero.
- Les textes sont du vrai texte HTML (pas une image), pour être lus par Google et par les lecteurs d'écran.
- Les icônes sont décoratives (`aria-hidden="true"`), sans emoji.
- Le contraste du texte respecte au moins 4,5:1 (texte sombre sur fond or, jamais blanc sur or).
- Le bloc utilise l'animation `.reveal` comme le reste de la page.
- Le bouton de réservation existant, le formulaire et leur fonctionnement ne changent pas.
- Si le CSS est modifié, incrémenter le paramètre de version `styles_v2.css?v=...`.
- Aucun changement du reste de la page, hormis l'ajustement de hauteur du hero ci-dessus.

## Hors périmètre

Réservation, formulaire, horaires, tarifs, contact, référencement et statistiques : déjà traités ou à faire dans d'autres stories.
