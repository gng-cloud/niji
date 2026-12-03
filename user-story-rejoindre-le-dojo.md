# User story : formulaire « Rejoindre le Dojo » (nijikendoka.fr)

## Contexte

Le site nijikendoka.fr est une landing page statique (HTML/CSS/JS), hébergée chez OVH derrière Nginx. Il n'y a pas d'envoi de mail côté serveur.
Le bouton « Rejoindre le Dojo » de l'accueil existe déjà, mais il ne fait que descendre jusqu'à la section « Esprit ». Certains visiteurs hésitent à téléphoner ou à écrire un mail. On veut donc leur proposer un petit formulaire qui arrive directement dans la boîte du club.

## User story

**En tant que** visiteur curieux de découvrir le kendo,
**je veux** cliquer sur « Rejoindre le Dojo » et laisser mon nom, mon téléphone et le créneau qui m'intéresse,
**afin qu'** un membre du club me rappelle pour organiser mon cours d'essai, sans que j'aie à appeler ou à écrire un mail.

**En tant que** membre du bureau du club,
**je veux** recevoir chaque demande par mail sur nijikendoka@outlook.fr,
**afin de** rappeler rapidement la personne.

## Critères d'acceptation

1. **Bouton** : le bouton « Rejoindre le Dojo » de l'accueil garde son libellé et son style actuels. Au clic, il ouvre le formulaire, dans une modale ou dans une section dédiée avec un défilement vers celle-ci. Il ne mène plus à la section « Esprit ».
2. **Champs** (tous obligatoires) :
   - Nom
   - Téléphone : format français accepté (06 12 34 56 78, 0612345678, +33 6…)
   - Créneau souhaité : une liste déroulante construite à partir des créneaux réels de la section « Horaires » du site, plus une option « Je ne sais pas encore »
3. **Envoi** : le formulaire est envoyé à Web3Forms (`https://api.web3forms.com/submit`) avec la clé d'accès dans un champ caché `access_key`. L'objet du mail est « Demande de cours d'essai » et l'expéditeur affiché est « Formulaire du site ».
4. **Anti-spam** : un champ honeypot caché (`botcheck`) est présent. Le hCaptcha de Web3Forms est optionnel et ne doit être ajouté que s'il reste simple.
5. **Confirmation** : après un envoi réussi, un message s'affiche sans quitter la page (envoi en `fetch`, réponse JSON) : « Merci [Prénom], c'est bien reçu ! Un membre du club vous appelle très vite pour confirmer votre venue. »
6. **Erreur** : si l'envoi échoue (réseau, limite mensuelle atteinte…), un message propose les autres moyens de contact : le téléphone et le mail du club déjà présents en bas de page.
7. **Pendant l'envoi** : le bouton « J'envoie ma demande » est désactivé pour éviter les doubles envois.
8. **Mobile** : le formulaire est confortable à utiliser sur téléphone. Le champ téléphone utilise `type="tel"`.
9. **Accessibilité** : chaque champ a un `<label>`, la modale peut se fermer avec Échap et le focus clavier est géré correctement.
10. **RGPD** : une courte mention sous le bouton indique que les données servent uniquement à recontacter la personne pour le cours d'essai.
11. **Contact** : le bouton ou la section « Nous contacter » reste en bas de page, sans changement.

## Hors périmètre

- Pas de back-end, pas de base de données, aucune modification côté OVH.
- Pas de refonte visuelle du site : le formulaire reprend la charte existante (couleurs, polices).

## Notes techniques

- Service : Web3Forms, offre gratuite (250 envois par mois, largement suffisant pour le club). La clé `access_key` est publique par conception, elle peut être mise dans le HTML.
- La clé sera créée par Gilbert sur web3forms.com avec l'adresse nijikendoka@outlook.fr. En attendant, mettre `VOTRE_CLE_WEB3FORMS` comme valeur et le signaler clairement dans le code.
- Si Nginx envoie une en-tête Content-Security-Policy, il faut autoriser `https://api.web3forms.com` dans `connect-src` et `form-action`, et les domaines hCaptcha si celui-ci est activé. Si c'est le cas, le signaler plutôt que modifier la config serveur.
- Garder du JavaScript vanilla, sans framework ni dépendance de build.

## Définition de « terminé »

- Un envoi de test arrive bien dans la boîte nijikendoka@outlook.fr avec le nom, le téléphone et le créneau.
- Le parcours a été testé sur ordinateur et sur mobile.
- Les autres sections du site ne sont pas modifiées.
