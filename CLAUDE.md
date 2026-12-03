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

## Recette globale (obligatoire avant tout commit ou push)

Quand l'utilisateur demande une « recette globale », et **systématiquement avant de proposer ou demander un commit ou un push**, faire la recette complète ci-dessous, sans en sauter un volet, puis produire un rapport et une synthèse. Ne jamais demander le commit tant que la synthèse n'a pas été présentée.

### Outils

- Skill `webapp-testing` (`.claude/skills/webapp-testing`) et scripts Playwright dans `recettes/scripts/` (dossier **ignoré par git** : le déploiement publie tout le dépôt, rien de la recette ne doit être committé ni mis en ligne).
- Lancer tout d'un coup : `recettes/scripts/lancer.sh` (serveur local sur le port 8765 démarré et arrêté automatiquement ; captures dans `recettes/captures/`). Prérequis une seule fois : `python3 -m venv recettes/.venv && recettes/.venv/bin/pip install playwright pillow && recettes/.venv/bin/playwright install chromium webkit` (télécharger demande l'accord de l'utilisateur).
- Si un contrôle nouveau est nécessaire (nouvelle fonctionnalité, nouvelle user story), l'ajouter aux scripts de `recettes/scripts/` pour qu'il serve aux recettes suivantes.
- Moteurs : Chromium **et** WebKit (proche de Safari, mais ce n'est pas Safari). Le simulateur iOS demande Xcode complet (non installé) ; Magic OS n'est pas testable : toujours le lister en « non vérifié ».

### Volets à exécuter

1. **User story** : reprendre un à un les critères d'acceptation (`USER_STORY_*.md` ou `user-story-*.md`) : OK, KO ou non vérifié, avec la preuve.
2. **Contrôles généraux** (`site.py`), à 1280, 768, 375 et 320 px, dans les deux moteurs : aucune erreur console, aucune ressource en erreur HTTP, aucune image cassée, pas de débordement horizontal, toutes les sections révélées, bouton du hero en `inline-block`.
   - Piège : les sections `.reveal` et les images `lazy` ne se chargent que si le défilement est **lent** (environ 200 px toutes les 200 ms). Un défilement rapide donne de faux « sections vides » ou « images cassées ».
3. **Contrôle visuel** : ouvrir les captures (tranches de la page) sur toutes les sections et toutes les largeurs : texte coupé, chevauchements, contrastes (texte sombre sur l'or). Une capture non regardée est « non vérifiée ». La barre de navigation `fixed` n'apparaît pas à sa vraie place sur une capture pleine page : la contrôler sur une capture de l'écran visible (`*_haut.png`).
4. **Iframes** (`iframes.py`) : la vidéo Facebook et la carte Google se chargent (réponse 200, contenu présent, capture). Regarder aussi si la carte montre bien le repère du gymnase.
5. **Formulaire « Rejoindre le Dojo »** (`formulaire.py`), requêtes Web3Forms **interceptées : ne jamais envoyer de vraie demande** (données de test fictives uniquement) :
   - ouverture depuis les deux boutons, focus sur le premier champ ;
   - envoi vide, 3 champs invalides, aucune requête ;
   - téléphones refusés et acceptés (formats 06 / +33 / 0033, séparateurs espace point tiret) ; nom d'espaces refusé ;
   - erreur serveur (500) et coupure réseau : message de repli avec liens `tel:` et `mailto:`, bouton réactivé, données conservées ;
   - double envoi (Entrée deux fois) : une seule requête ;
   - succès : message avec le prénom, formulaire vidé, charge utile complète, case anti-spam non cochée ;
   - fermeture (Fermer, ×, Échap, clic sur le fond), retour du focus, réouverture à vide ;
   - modale dans l'écran et sans débordement à 1280, 768, 375 et 320 px.
6. **Non-régression** : tout élément existant que le changement ne devait pas toucher (autres sections, boutons, liens) est revérifié et listé.
7. **Dépôt** : `git status` et `git diff --stat` : seuls les fichiers attendus sont modifiés, aucun fichier de test, aucun `.DS_Store`, rien de `recettes/`.
8. Remettre le navigateur intégré en vue ordinateur et arrêter tout serveur local.

Un contrôle qui échoue est d'abord vérifié : faux KO du script (ex. texte en majuscules via CSS, 500 simulé qui apparaît en console) ou vrai défaut ? Corriger le script dans le premier cas, le signaler dans la synthèse dans le second.

### Rapport et synthèse

Écrire le rapport dans `recettes/RECETTE_AAAA-MM-JJ_<sujet>.md` (ignoré par git), en français, avec :

1. **Synthèse en tête** (c'est ce que l'utilisateur lit en premier), explicite :
   - le verdict en une phrase : **PRÊT À COMMITER**, **PRÊT SOUS RÉSERVE** (points listés) ou **NON PRÊT** ;
   - **Régressions : oui / non**, avec la liste précise si oui (quoi, où, depuis quelle modification) ;
   - **Problèmes trouvés** (bloquants / non bloquants) ;
   - **Non vérifié** (ce qui exige un appareil, un compte ou un envoi réel) ;
   - ce que l'utilisateur doit contrôler lui-même avant le push.
2. **Périmètre** : ce qui a changé (fichiers, fonctionnalité), moteurs et largeurs testés.
3. **Tableau des résultats** par volet : contrôle, résultat (OK / KO / non vérifié), preuve ou valeur mesurée.
4. **Détail des KO et des faux KO** et ce qui a été fait.
5. **Fichiers touchés** (`git status`) et chemin des captures.

Présenter ensuite la synthèse dans la conversation (sans recopier tout le rapport) avec le lien vers le fichier, puis seulement demander le commit. Ne pousser que si l'utilisateur le demande.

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
