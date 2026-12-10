# Besty Pro — design éditorial du blog « La veille »

Le design du blog de [besty-pro.com](https://besty-pro.com/la-veille/), conçu par [Emrik BIENDOU](https://github.com/ebiendou-bit), consultant marketing digital, CRM, data et IA.
Il tient en une feuille de styles et un script injectés dans WordPress : aucun thème enfant, aucune extension supplémentaire.

**En ligne :** [la page du blog](https://besty-pro.com/la-veille/) · [un exemple d'article](https://besty-pro.com/prospection-telephonique-2026-les-regles-pour-votre-crm/)

## Ce que fait le code

**Sur la page du blog, les catégories et la recherche**
- Les articles s'affichent en cartes, et chaque catégorie a sa couleur. Les 6 couleurs sont les mêmes que dans le calendrier éditorial.
- Chaque catégorie affiche son nombre d'articles. La recherche filtre les articles pendant la frappe, et le temps de lecture apparaît sur chaque carte.

**Dans chaque article, ajouté automatiquement**
- Un sommaire qui suit la lecture, une barre de progression et le temps de lecture.
- En fin d'article : les boutons de partage, l'encadré auteur et une sélection « À lire aussi ».
- La FAQ s'affiche en accordéon (données structurées Yoast), avec des animations d'apparition et un bouton de retour en haut.

**Des composants d'article à poser sans code**
- 11 composants, chacun activé par une simple classe CSS dans l'éditeur WordPress : chapô avec lettrine, encadré « En bref », encadrés info et vigilance, comparatif, liste de contrôle, étapes numérotées, schéma de processus, citation, cas pratique, « L'essentiel à retenir », appel à l'action.

## Choix techniques
- **Réversible :** le code est injecté par l'extension *WP Headers and Footers*, entre deux repères. Le supprimer rend l'affichage d'origine, et aucun fichier du thème (Astra) n'est modifié.
- **Léger :** JavaScript natif, sans jQuery ni autre bibliothèque (29 Ko), et une seule feuille de styles (38 Ko) qui ne s'applique qu'aux pages du blog.
- **Cohérent :** les couleurs et le style sont définis par des variables CSS, ce qui permet de changer la charte en un seul endroit.

## Fichiers
| Fichier | Rôle |
|---|---|
| `bp-blog.css` | Styles du blog, des cartes et des composants d'article |
| `bp-blog.js` | Sommaire, temps de lecture, recherche, partage, encadré auteur, « À lire aussi », animations |
| `article-prospection-telephonique-2026.html` | Contenu de l'article d'exemple (blocs de l'éditeur WordPress) |

---

# Mode d'emploi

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

## Droits
© 2026 Besty Pro — Emrik BIENDOU. Ce code est publié pour montrer le travail réalisé ; tous droits réservés.
