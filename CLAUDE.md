# Site Niji Kendoka

Landing page de l'association **Niji Kendoka** (club de kendo à Villiers-le-Bel, Val d'Oise, fondé en 1988).
Site en production : https://nijikendoka.fr/ — dépôt GitHub : `gng-cloud/niji`.

Langue du site et des échanges : **français**.

## Structure

Site statique, sans build ni framework.

- `index.html` : toute la page (hero, esprit, kendo, enseignants, horaires, tarifs, contact).
- `styles_v2.css` : styles. Variables de couleurs en tête de fichier (or du logo `--color-primary`, cyan `--color-secondary`).
- `script_v2.js` : animation au scroll (`.reveal`), barre de navigation, défilement vers les ancres.
- `images/` : photos du site, au format WebP.
- `logo.png`, `favicon.ico`, `favicon.png`, `apple-touch-icon.png`, `og-image.jpg` (image de partage 1200x630).
- `.github/workflows/deploy.yml` : déploiement GitHub Pages à chaque push sur `main`.

## Conventions

- **Images** : toujours en WebP, redimensionnées avant ajout (environ 900 px de large pour les portraits, 1600 px maximum pour les grandes photos). Ne jamais ajouter de PNG ou JPG de plusieurs Mo. Ajouter `loading="lazy"` sauf sur l'image du hero.
- **Cache** : après une modification du CSS, incrémenter le paramètre de version dans `index.html` (`styles_v2.css?v=...`).
- **Contraste** : texte sombre sur fond or (`--color-primary`). Le texte blanc sur l'or est illisible.
- **Mobile** : vérifier l'affichage sur petit écran (Chrome sous Magic OS a déjà montré un bug sur le bouton du hero). Les boutons `.btn-premium` doivent rester en `inline-block`.
- **Pas de fichiers de test** ni de `.DS_Store` dans le dépôt.
- Le style est en partie écrit en ligne dans le HTML ; ne pas tout réorganiser sans demande.

## Vérification après chaque modification

Après toute modification de `index.html`, `script_v2.js` ou `styles_v2.css`, vérifier avant de conclure :

1. Servir le site en local (`python3 -m http.server 8765` dans le dossier, à arrêter ensuite) et l'ouvrir dans le navigateur intégré. L'aperçu `file://` ne charge pas les images : ne pas l'utiliser pour tester.
2. Console : aucune erreur JavaScript, aucune ressource en 404.
3. Images : aucune image cassée (parcourir la page, beaucoup sont en `loading="lazy"`).
4. Affichage par captures sur chaque section, en ordinateur (1280 px), tablette (768 px) et mobile (375 px, et 320 px pour les tableaux) : pas de débordement horizontal, de texte coupé ni d'éléments qui se chevauchent.
5. Remettre le navigateur en vue ordinateur à la fin et annoncer ce qui a été vérifié et les problèmes trouvés.

Le navigateur intégré est basé sur Chromium ; Safari (WebKit) peut différer légèrement (CSS, polices).

## Mises à jour courantes

- **Chaque saison** : changer le libellé « Saison XXXX/XXXX » dans la section Tarifs (`#pricing`) et vérifier les prix avec l'association. Ne pas inventer de prix.
- **Horaires, enseignants, contact** : modifier uniquement sur demande explicite de l'utilisateur.
- Les données personnelles (téléphone, noms complets des enseignants) sont publiques sur le site : ne pas en ajouter sans accord.
- L'adresse du site (`https://nijikendoka.fr/`) est utilisée dans les balises Open Graph et `canonical` de `index.html`.

## Git et déploiement

- Branche : `main`. Un push déclenche le déploiement.
- Messages de commit en français, courts et descriptifs.
- Ne pas pousser sans que l'utilisateur l'ait demandé.

## Idées en attente

- Menu hamburger sur mobile (le menu actuel occupe un tiers de l'écran).
- Ajouter `sitemap.xml`, `robots.txt` et des données structurées (`SportsClub`).
- Remplacer l'`@import` Google Fonts par des balises `<link>` dans le `<head>`.
- Afficher le numéro de téléphone avec un lien `tel:`.
