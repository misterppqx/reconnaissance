# Reconnaissance · prototype cliquable ORCA

Prototype HTML de la nouvelle plateforme ORCA (Open Recognition Community App, [orcapods.org](https://orcapods.org)). Il montre au développeur tous les écrans et les enchaînements d'actions.

**En ligne : https://misterppqx.github.io/reconnaissance/**

## Lancer

Ouvrir `index.html` dans un navigateur. Il n'y a ni dépendance ni build : un seul fichier HTML, CSS et JavaScript, avec la police Figtree chargée depuis Google Fonts.

- Chaque écran a sa propre adresse, par exemple `index.html#revendiquer`.
- Le bouton **Écrans**, en bas à gauche, ouvre un tiroir qui montre, pour l'écran courant, chaque action et l'écran où elle mène.
- Le même tiroir permet de simuler un rôle (Membre ou Animateur·rice) et de réinitialiser le prototype.
- L'écran `#index` présente tous les écrans et les parcours principaux.

Les noms, les chiffres et les badges de pratique sont des données d'exemple.

Un guide de présentation (plateforme, parcours par rôle, notes pour le développeur et l'UX designer) est dans [`docs/guide.md`](docs/guide.md).

Pour importer les écrans dans Figma (plugin html.to.design), la liste des URL par écran et la procédure sont dans [`docs/figma-urls.md`](docs/figma-urls.md) (version tableur : [`docs/figma-urls.csv`](docs/figma-urls.csv)).

## Écrans (52)

### Recevoir un premier badge (parcours court)

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 01 | 1. Invitation | `#invitation` | Écran 1 sur 3. Le badge Membre est montré d'abord, avec ce qu'il apporte ; raison d'être courte (dépliable) ; nom du pod une seule fois. Une seule action principale. Objectif du parcours : badge reçu en moins de 2 minutes et 3 à 4 actions. |
| 02 | Invitation déclinée | `#refus` | Confirmation après « Non merci ». Retour facultatif à la personne qui invite, option pour bloquer les invitations du pod, possibilité de changer d'avis. |

### Après le badge (facultatif)

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 03 | Compléter son profil | `#profil-init` | Proposé après la réception du badge, jamais avant : photo, structure, présentation, mots-clés, localisation, visibilité. |
| 04 | Se positionner | `#positionnement` | Proposé après la réception du badge : auto-déclaration par pratique du pod (intéressé·e, explore, pratique, soutiens). Ce ne sont pas des badges : aucune évaluation, rien n'est exporté en Open Badges. |

### Recevoir un premier badge (parcours court)

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 05 | 2. E-mail et consentement | `#connexion` | Écran 2 sur 3. E-mail et nom préremplis depuis l'invitation, consentement explicite. Un seul e-mail contient un lien magique et un code. |
| 06 | 3. Lien magique ou code | `#verif-email` | Écran 3 sur 3 avant le badge. Le plus simple : cliquer le lien magique reçu par e-mail. Sinon, un seul champ de code (autocomplete="one-time-code", rempli automatiquement sur mobile). |
| 07 | Badge reçu | `#bienvenue` | Fin du parcours court : délivrance animée et sobre du badge Membre. Une action principale : une prochaine étape concrète (premier badge de pratique, avec trois exemples de membres). Portefeuille et pod en liens secondaires ; profil, positionnement et mots-clés proposés en facultatif. |

### Espace membre

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 08 | Mon espace | `#accueil` | Tableau de bord personnel : mes pods, actions en attente, activité récente. |
| 09 | Page du pod | `#pod` | Onglets Badges (4 catégories de départ), Membres, Mission & règles, Activité. Les actions d'animation n'apparaissent qu'avec un badge de rôle. |

### Revendication

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 10 | Fiche badge | `#badge` | Description, critères, conditions d'accès (libre / invitation / badge préalable) et de revue (aucune / pairs / évaluateurs reconnus), droits conférés pour les rôles, détenteurs. |
| 11 | Revendiquer un badge | `#revendiquer` | Un seul écran : récit, preuves par URL (page, document, image, audio, vidéo) ou en texte, choix des pairs habilités, envoi. Aucun fichier n'est stocké par ORCA (PoC). États d'erreur : lien invalide, preuve vide, erreur réseau (brouillon conservé, Réessayer). |
| 12 | Suivi de la revendication | `#revendication-envoyee` | Statut en direct : envoyée, en revue (n / N validations), délivrée. Un bouton de démo simule la validation. |

### Portefeuille et partage

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 13 | Mon profil et mes badges | `#mes-badges` | Profil public ou restreint, badges obtenus, en revue et positionnements. Chaque badge ouvre son écran de partage. |
| 14 | Partager et exporter un badge | `#partage` | Export Open Badges 3.0 vers un portefeuille externe, URL publique, partage LinkedIn, demande d'endossement. |
| 15 | Documenter mon badge | `#documenter` | Après la délivrance, le ou la titulaire raconte et illustre son badge, à son rythme : récit guidé par 3 questions, journal daté de preuves par URL (page, document, image, audio, vidéo) ou en texte, sans stockage de fichier, visibilité par élément (privé, membres du pod, public). Les éléments publics s'affichent sur la page publique et dans l'export Open Badges. Depuis une preuve, on peut demander un endossement. |
| 16 | Page publique du badge (visiteur : 1/2) | `#badge-public` | Page accessible sans compte par URL : vérification, critères, preuves, validations et endossements (deux actes distincts). Deux vues : titulaire (peut demander un endossement, jamais s'endosser) et visiteur (peut endosser). |
| 17 | Endosser un badge (visiteur : 2/2) | `#endosser` | Sans compte, en 2 écrans : page publique puis ce formulaire (nom, e-mail de confirmation, lien, témoignage) ; retour sur la page publique avec l'endossement affiché. Une personne, membre ou non, ajoute son témoignage après la délivrance. Pas de validation. Interdit au titulaire du badge (message de blocage). |

### Espace membre

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 18 | Carte des membres | `#carte` | Carte du pod ou des détenteurs d'un badge. Points regroupés par commune, département ou région selon la précision la plus large entre le choix du membre et celui du pod ; zones sous le seuil d'anonymat sans nom. Réglages pour l'animation. |
| 19 | Ma localisation | `#ma-localisation` | Commune choisie dans une liste (jamais d'adresse), précision affichée (commune, département, région), consentement explicite décoché par défaut, visibilité par pod et par badge, retrait à tout moment. |

### Se relier par mots-clés

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 20 | Choisir mes mots-clés | `#mes-mots-cles` | Le membre choisit, parmi la liste définie par l'animation du pod, les mots-clés qui le représentent (centres d'intérêt et qualités), dans la limite fixée par le pod. |
| 21 | Membres qui partagent un mot-clé | `#mot-cle` | Vue ouverte par un clic sur un mot-clé (profil, liste des membres, autre vue) : membres du pod qui l'ont choisi, mots-clés partagés avec moi, mots-clés voisins. |
| 22 | Gérer les mots-clés du pod (rôle requis) | `#mots-cles-gestion` | Réservé à l'animation ou à l'administration du pod : liste des mots-clés par type (centres d'intérêt, qualités), ajout, renommage, suppression, nombre maximal par membre, nombre de membres par mot-clé. |

### Animation (rôle requis)

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 23 | Badge d'événement : QR code | `#evenement-qr` | Pour un atelier ou un séminaire : l'animation choisit un badge, une période de validité et un nombre maximal, puis projette un QR code (ou partage un lien) qui délivre le badge directement, sans onboarding. |

### Recevoir un premier badge (parcours court)

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 24 | Badge d'événement : participant·e | `#evenement` | Écran unique ouvert en scannant le QR code : le badge d'abord, puis e-mail, nom et consentement. Délivrance immédiate, sans compte ni onboarding. |
| 25 | Badge d'événement reçu | `#evenement-recu` | Confirmation : badge délivré et envoyé par e-mail. Une action principale (l'ajouter à son portefeuille), puis en lien secondaire découvrir le pod. |

### Aide

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 26 | Glossaire | `#glossaire` | Définitions des termes conservés (Pod, MetaPod, revendiquer, endosser, positionnement…). Chaque terme souligné en pointillé dans la plateforme ouvre une info-bulle qui renvoie ici. |

### Espace membre

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 27 | Notifications | `#notifications` | Invitations, décisions de revue, endossements, nouvelles demandes d'examen. |
| 28 | Paramètres et données | `#parametres` | Profil, langue, notifications, localisation, export des données (RGPD), quitter un pod, supprimer son compte. |

### Revue (rôle requis)

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 29 | File des revues | `#revues` | Revendications que l'utilisateur est habilité·e à examiner grâce à ses badges. À examiner / Traitées. |
| 30 | Examiner une revendication | `#revue` | Tout sur un écran : récit et preuves à gauche, critères à cocher et décision à droite. Après la décision, confirmation sur place et demande suivante chargée sans changer d'écran. Commentaire obligatoire si on ne valide pas. |

### Animation (rôle requis)

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 31 | Créer un pod | `#creer-pod` | Assistant en 6 étapes, « un pod fonctionnel en moins d'une heure » : nom, mission, 4 catégories, positionnement, rôles, invitations. |

### Créer et gérer un badge (rôle requis)

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 32 | Bibliothèque des badges du pod | `#badges-bibliotheque` | Tous les badges du pod par catégorie, avec statut (publié, brouillon, archivé), accès, revue, détenteurs. Le bouton « Créer un badge » n'apparaît qu'avec un badge donnant le droit de créer. |
| 33 | Créer un badge : mode rapide | `#badge-rapide` | Mode par défaut pour l'animation : nom, catégorie, critères, publier. Réglages par défaut (revendication libre, 1 pair habilité, preuve facultative) modifiables ensuite ; lien vers l'assistant complet. Sert aussi à dupliquer un badge existant. |
| 34 | Créer un badge · 1. Identité | `#creer-badge` | Nom, catégorie (Engagement, Rôles, Pratiques, Projets), description, critères et lien facultatif vers la documentation des critères sur une plateforme externe (YesWiki…), exporté en criteria.id. Aperçu en direct à droite, présent à chaque étape. |
| 35 | Créer un badge · 2. Visuel | `#cb-visuel` | Visuel généré (pictogramme, textes de l'anneau) ou image importée. L'aperçu se met à jour en direct. |
| 36 | Créer un badge · 3. Positionnements | `#cb-positionnements` | Proposer ou non aux membres de se positionner sur cette pratique (intéressé·e, explore, pratique, soutiens). Auto-déclaration, sans revue : un positionnement n'est pas un badge et n'est pas exporté en Open Badges. |
| 37 | Créer un badge · 4. Accès à la revendication | `#cb-acces` | Libre, sur invitation, ou réservé aux détenteurs d'un badge prérequis. |
| 38 | Créer un badge · 5. Revue | `#cb-revue` | Aucune revue, revue par des pairs habilités, ou par les détenteurs d'un badge précis, avec le nombre de validations requis. |
| 39 | Créer un badge · 6. Preuves | `#cb-preuves` | Preuve par lien obligatoire, facultative ou non demandée ; nombre minimal de liens ; consignes affichées au demandeur. |
| 40 | Créer un badge · 7. Droits liés | `#cb-droits` | Seulement pour un badge de la catégorie Rôles : créer des badges, inviter, examiner. Étape sautée pour les autres catégories. |
| 41 | Créer un badge · 8. Récapitulatif et publication | `#cb-recap` | Résumé de chaque étape (modifiable), aperçu du credential Open Badges 3.0, enregistrement en brouillon ou publication. |
| 42 | Gérer un badge publié | `#badge-gere` | Après publication : modifier, archiver ou restaurer, inviter des personnes à revendiquer, voir les détenteurs et les revendications en cours, lien de documentation des critères. |

### Animation (rôle requis)

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 43 | Inviter des membres | `#inviter` | Invitation personnelle (avec badge à revendiquer facultatif) ou campagne CSV jusqu'à 500 destinataires par lot. |
| 44 | Campagne CSV : vérifier et envoyer | `#campagne` | Aperçu de l'import : lignes valides, doublons, adresses invalides ; message ; envoi puis suivi (envoyées, ouvertes, rejoint). |
| 45 | Membres et rôles | `#membres` | Liste des membres, rôles détenus, attribution d'un rôle par invitation à revendiquer un badge de rôle. |

### Espace membre

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 46 | MetaPods | `#metapods` | Un pod peut appartenir à plusieurs MetaPods (territorial, thématique, réseau de pratique) : aucune arborescence unique. |

### États d'erreur

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 47 | Invitation expirée | `#err-invitation` | Le lien d'invitation a dépassé sa date de validité (ou a été révoqué par l'animation). On propose de demander une nouvelle invitation, sans perdre le contexte du pod. |
| 48 | Lien magique expiré | `#err-lien` | Le lien de connexion n'est valable que 15 minutes et une seule fois. Un bouton renvoie un nouveau lien à la même adresse. |
| 49 | Page introuvable | `#introuvable` | Affiché pour toute adresse inconnue (lien mal copié, page supprimée). Essayez une adresse invalide comme #xyz. |
| 50 | Badge révoqué (page publique) | `#badge-revoque` | Ce que voit un visiteur qui ouvre le lien public d'un badge révoqué : la révocation est affichée clairement (date, motif court) et le badge ne vérifie plus. |
| 51 | Catalogue des états d'erreur | `#erreurs` | Tous les cas d'erreur prévus, avec l'écran ou le message correspondant. Les erreurs de formulaire s'affichent sous le champ concerné, avec un texte qui dit comment corriger. |

### Index

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 52 | Index des écrans | `#index` | Vue d'ensemble pour le développeur : tous les écrans, leurs actions et leurs destinations. |

## Licence

EUPL 1.2 (à confirmer).
