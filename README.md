# Formation numérique – Athénée Royal de Nivelles

Site support du cours de formation numérique (1re secondaire) – M. François.
Site statique (HTML/CSS/JS), sans outil de compilation : il fonctionne tel quel sur GitHub Pages.

## Voir le site en local

```bash
python3 -m http.server 8420
```
puis ouvrir http://localhost:8420

## Organisation

| Dossier / fichier | Rôle |
|---|---|
| `index.html` | Page d'accueil |
| `site.webmanifest`, `assets/img/icones/` | Icône de l'onglet et des raccourcis (iPad, Mac, PC) |
| `pages/` | Une page HTML par page du cours |
| `apps/` | Activités interactives intégrées (test de mot de passe, Teams, raccourcis clavier…) |
| `assets/css/style.css` | Design (couleur d'accent : `--accent`) |
| `assets/js/nav.js` | **Menu du site** : ajouter / retirer / renommer une page ici |
| `assets/js/liens.js` | **Liens utiles** : adresse du Google Sheet publié + liste de secours |
| `assets/js/site.js` | En-tête, menu, pied de page, recherche des liens |

## Ajouter une page

1. Copier une page existante de `pages/` (ex. `aide-numerique.html`) et la renommer.
2. Modifier le titre (`<title>` et `<h1>`) et le contenu dans `<main>`.
3. Ajouter `{ "t": "Titre", "h": "nom-du-fichier" }` au bon endroit dans `assets/js/nav.js`.

## Publier sur GitHub Pages

Dépôt GitHub → **Settings → Pages** → Source : *Deploy from a branch* → branche `main`, dossier `/ (root)`.

## Icônes

Deux possibilités seulement :

1. **L'icône officielle de l'app** (Teams, Canva, Word…) :
   `<span class="band-img app" style="background-image:url('../assets/img/fichier.webp')" aria-hidden="true"></span>`
2. **Le carré fuchsia avec un symbole [Lucide](https://lucide.dev/icons)** en lien avec le thème :
   `<span class="band-img sym" aria-hidden="true"><svg …>…</svg></span>`
   → sur lucide.dev, choisir un symbole, « Copy SVG », et coller le `<svg>` dans le `<span>`.

## Tableau périodique des applications

Le tableau s’affiche directement (sans iframe) en haut de la page `pages/gerer-mes-applications.html`, suivi des consignes Student. L’ancienne adresse `guide-des-apps.html` redirige vers `gerer-mes-applications.html#tableau`.
- Données et logique : `assets/js/tableau-apps.js` (liste `APPS`, catégories, disposition `PERIODIC_LAYOUT`).
- Style : `assets/css/tableau-apps.css`.
- Icônes : `assets/img/apps/*.webp`.

Pour ajouter une application : ajouter un objet dans `APPS` (id unique, catégorie de 0 à 6, icône dans `assets/img/apps/`), puis ajouter une case de cette catégorie dans `PERIODIC_LAYOUT`.

## Liens utiles

La page lit en direct le Google Sheet publié en CSV (adresse dans `window.LIENS_CSV`, fichier `assets/js/liens.js`).
Pour ajouter ou modifier un lien, il suffit de modifier la feuille : colonnes **Nom**, **Thématiques**, **URL**, **Description**
(plusieurs thématiques dans une case : séparées par `;` ou `,`). Google peut mettre quelques minutes à publier les changements.
Si la feuille est injoignable, la page affiche la liste de secours `window.LIENS` du même fichier.
