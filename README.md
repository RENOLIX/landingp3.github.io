# Landing Magigoût · التشكيلات

Page de commande en arabe pour les deux packs Magigoût :

- **التشكيلة الأولى · 1000 دج** : 3 boîtes de 30 sachets (poulet, mouton, bœuf) et 2 boîtes de 15 sachets (fromage, harira).
- **التشكيلة الثانية · 1500 دج** : 2 boîtes de 30 sachets (poulet, mouton), 3 boîtes de 15 sachets (fromage, légumes, poulet-légumes), 2 pots de 22 cubes (bœuf, poulet), 6 tablettes de cubes (harira, ail-persil, tomate, safran, smen, poulet) et 1 sachet de harira.

Le visiteur choisit son pack, remplit le formulaire (nom, téléphone, wilaya, commune, livraison à domicile ou au bureau), voit le total et paie à la livraison.

En ligne : https://magimixalgerie.com/magigout/

Copie sur GitHub Pages : https://renolix.github.io/landingp3.github.io/

## Recevoir les commandes

Tout se règle dans [`public/config.js`](public/config.js), sans toucher au code React. Tant que tous les champs sont vides, le formulaire n'envoie rien et prévient le visiteur que la commande n'est pas partie.

| Option | Ce qu'il faut mettre | Résultat |
|---|---|---|
| Hébergement cPanel | `orderEndpoint` : l'adresse de `commande.php` (déjà rempli) | une ligne par commande sur `/magigout/commandes/` et dans `commandes-magigout/commandes.csv` |
| Google Sheets | `googleSheetUrl` : l'URL `/exec` du script [`tools/google-apps-script.gs`](tools/google-apps-script.gs) (les étapes sont en haut du fichier) | une ligne par commande dans l'onglet « Commandes » |
| E-mail | `web3formsAccessKey` : une clé gratuite de https://web3forms.com | un e-mail par commande |
| WhatsApp | `whatsappNumber` : le numéro au format international, chiffres seulement (ex. `213550000000`) | après validation, un bouton ouvre WhatsApp avec la commande pré-remplie ; le client doit appuyer sur « envoyer » |

On peut en remplir plusieurs : la commande part partout où c'est configuré.

### Commandes sur l'hébergement cPanel

- [`hebergement/commande.php`](hebergement/commande.php) vérifie la commande et l'ajoute à `commandes-magigout/commandes.csv`, dans le dossier personnel du compte, hors de `public_html` : aucune adresse web n'ouvre ce fichier. PHP 7.4 ou plus récent.
- [`hebergement/commandes/`](hebergement/commandes/index.php) affiche la liste et la télécharge pour Excel. Elle s'ouvre avec un compte administrateur du WordPress du site ; sans connexion, elle renvoie vers la page de connexion WordPress.

## Pixel Meta

L'identifiant est dans [`index.html`](index.html), deux fois : dans le script et dans la balise `noscript`. Le pixel compte :

- `PageView` à chaque visite ;
- `Purchase` à chaque commande enregistrée, au prix du pack sans la livraison, en DZD ([`src/lib/pixel.js`](src/lib/pixel.js)).

La « correspondance avancée automatique » est activée dans les paramètres de ce pixel chez Meta : à chaque commande, son script envoie aussi le téléphone du client, haché. Elle se désactive dans le Gestionnaire d'évènements, sans toucher à la page.

## Travailler en local

```bash
npm install
npm run dev
```

`npm run build` produit le site dans `dist/`.

## Mise en ligne

Chaque push sur `main` relance le workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), qui construit la page et la publie sur GitHub Pages.

Pour l'hébergement cPanel, la mise à jour se fait à la main : `npm run hebergement` prépare `dist-hebergement/magigout.zip`, à extraire dans `public_html/`. Le fichier des commandes est ailleurs, il n'est pas touché.

## Prix de livraison

Les tarifs sont dans [`src/data/delivery.js`](src/data/delivery.js) : une ligne par wilaya, `[domicile, bureau]` en DA. Ils ont été relevés sur la boutique NutriGum le 22/12/2026 et ne se mettent pas à jour tout seuls : si tu changes un prix là-bas, change-le ici aussi. `null` = mode indisponible. Les wilayas 54 et 56 n'ont pas de tarif : la page affiche que le prix est confirmé par téléphone.

## Images

`public/logo.svg` est le logo redessiné en vectoriel à partir de la photo de profil Instagram, donc net à toutes les tailles. Si tu as le fichier original de la marque (SVG, AI ou PDF), remplace-le.

`public/packs/pack-1-v2.webp` et `pack-2.webp` sont les produits détourés à partir des visuels Instagram de @magigoutalgerie (fond bois, flèches, textes et icône Instagram retirés). Pour une meilleure netteté, remplace-les par des photos produit en haute définition sur fond transparent, sous un nouveau nom de fichier (à changer aussi dans `src/data/packs.js` et `index.html`), sinon les navigateurs gardent l’ancienne photo en mémoire. Les fichiers `.webp.json` placés à côté notent l'origine de chaque image : mets-les à jour si tu changes les photos.
