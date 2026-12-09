# Besty Pro — Blog & modèle d'article

Copie de référence du design en ligne sur besty-pro.com (8 décembre 2026).

## Où est le code sur le site
- **Réglages › WP Headers and Footers**
  - *Header* : le CSS (`bp-blog.css`), entre `<!-- BP-BLOG-START -->` et `<!-- BP-BLOG-END -->`. Le tag Google Analytics au-dessus n'a pas changé.
  - *Footer* : le JS (`bp-blog.js`), entre les mêmes repères.
- Le design s'applique à la page **La veille** (`/la-veille/`), aux pages de **catégorie**, à la **recherche** et à **tous les articles**.
- Pour revenir à l'ancien affichage, supprime les blocs entre les repères `BP-BLOG` puis vide le cache.

## Catégories (couleurs reprises du calendrier Notion)
| Catégorie | Slug | Couleur |
|---|---|---|
| Marketing digital & acquisition | `marketing-digital-acquisition` | bleu |
| CRM & Marketing Automation | `crm-marketing-automation` | vert |
| Data & performance | `data-performance` | violet |
| IA & automatisation | `ia-automatisation` | rose |
| Sites web & SEO/GEO | `sites-web-seo-geo` | orange |
| Innovation & réglementation | `innovation-reglementation` | jaune |

## Écrire un nouvel article
1. Articles › Ajouter : clique sur **+ › Compositions › Mes compositions › « Besty Pro — Modèle d'article »**.
2. Remplace les textes. Choisis **une catégorie** parmi les 6 et ajoute une **image mise en avant**. L'image apparaît dans la carte du blog et en haut de l'article.
3. Le sommaire, le temps de lecture, la barre de progression, les boutons de partage, l'encadré auteur et la section « À lire aussi » s'ajoutent automatiquement.

## Classes CSS des composants
À saisir dans le bloc, sous Avancé › Classe(s) CSS additionnelle(s).

| Classe | Bloc | Rendu |
|---|---|---|
| `bp-lead` | Paragraphe | Chapô avec lettrine |
| `bp-keypoints` + titre `bp-box-title` | Groupe | Encadré « En bref » |
| `bp-callout` / `bp-callout bp-callout--warn` | Paragraphe | Info (bleu) / Vigilance (ambre) |
| `bp-compare` + `bp-tag` | Colonnes | Comparatif en cartes |
| `bp-checklist` | Liste | Cases cochées en grille |
| `bp-steps` > `bp-step` | Groupe > Groupe | Étapes numérotées 01, 02… |
| `bp-flow` | Liste numérotée | Schéma de processus avec flèches |
| `bp-quote` | Citation | Citation sur fond sombre |
| `bp-example` + `bp-tag` | Groupe | Cas pratique |
| `bp-takeaways` | Liste numérotée | « L'essentiel à retenir » |
| `bp-cta` + titre `bp-cta__title` | Groupe | Appel à l'action animé |
| Bloc FAQ Yoast | — | Accordéon automatique |

`article-prospection-telephonique-2026.html` : contenu (blocs) de l'article refondu. L'ancienne version reste dans les révisions WordPress de l'article.
