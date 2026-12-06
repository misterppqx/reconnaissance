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

## Écrans (41)

### Accueil d'un·e invité·e

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 01 | Invitation à rejoindre un pod | `#invitation` | Première page reçue par lien d'invitation personnelle ou de campagne CSV. Présente la raison d'être du pod et le badge Membre. |
| 02 | Invitation déclinée | `#refus` | Confirmation après « Non merci ». Retour facultatif à la personne qui invite, option pour bloquer les invitations du pod, possibilité de changer d'avis. |
| 03 | Créer son compte | `#connexion` | Création de compte sans mot de passe, liée à l'adresse de l'invitation. Consentement RGPD explicite. |
| 04 | Vérifier son e-mail | `#verif-email` | Saisie du code à 6 chiffres reçu par e-mail. Renvoi possible. |

### Onboarding

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 05 | Compléter son profil | `#profil-init` | Étape 2 : nom affiché, photo, structure, présentation, visibilité du profil. |
| 06 | Se positionner | `#positionnement` | Étape 3 : badges de positionnement auto-déclarés (intéressé·e, explore, pratique, soutiens) par pratique du pod. Aucune évaluation. |
| 07 | Bienvenue, badge Membre reçu | `#bienvenue` | Fin d'onboarding : animation de délivrance du badge Membre, liste des badges de positionnement reçus. |

### Espace membre

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 08 | Mon espace | `#accueil` | Tableau de bord personnel : mes pods, actions en attente, activité récente. |
| 09 | Page du pod | `#pod` | Onglets Badges (4 catégories de départ), Membres, Mission & règles, Activité. Les actions d'animation n'apparaissent qu'avec un badge de rôle. |

### Revendication

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 10 | Fiche badge | `#badge` | Description, critères, conditions d'accès (libre / invitation / badge préalable) et de revue (aucune / pairs / évaluateurs reconnus), droits conférés pour les rôles, détenteurs. |
| 11 | Revendiquer un badge | `#revendiquer` | Récit, preuves reliées par URL (pas de stockage imposé), choix des pairs habilités pour la revue. |
| 12 | Suivi de la revendication | `#revendication-envoyee` | Statut en direct : envoyée, en revue (n / N validations), délivrée. Un bouton de démo simule la validation. |

### Portefeuille et partage

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 13 | Mon profil et mes badges | `#mes-badges` | Profil public ou restreint, badges obtenus, en revue et positionnements. Chaque badge ouvre son écran de partage. |
| 14 | Partager et exporter un badge | `#partage` | Export Open Badges 3.0 vers un portefeuille externe, URL publique, partage LinkedIn, demande d'endossement. |
| 15 | Page publique du badge | `#badge-public` | Page accessible sans compte par URL : vérification, critères, preuves, validations et endossements (deux actes distincts). Deux vues : titulaire (peut demander un endossement, jamais s'endosser) et visiteur (peut endosser). |
| 16 | Endosser un badge | `#endosser` | Une personne, membre ou non, ajoute son témoignage après la délivrance. Pas de validation. Interdit au titulaire du badge (message de blocage). |

### Espace membre

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 17 | Carte des membres | `#carte` | Carte du pod ou des détenteurs d'un badge. Points regroupés par commune, département ou région selon la précision la plus large entre le choix du membre et celui du pod ; zones sous le seuil d'anonymat sans nom. Réglages pour l'animation. |
| 18 | Ma localisation | `#ma-localisation` | Commune choisie dans une liste (jamais d'adresse), précision affichée (commune, département, région), consentement explicite décoché par défaut, visibilité par pod et par badge, retrait à tout moment. |

### Se relier par mots-clés

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 19 | Choisir mes mots-clés | `#mes-mots-cles` | Le membre choisit, parmi la liste définie par l'animation du pod, les mots-clés qui le représentent (centres d'intérêt et qualités), dans la limite fixée par le pod. |
| 20 | Membres qui partagent un mot-clé | `#mot-cle` | Vue ouverte par un clic sur un mot-clé (profil, liste des membres, autre vue) : membres du pod qui l'ont choisi, mots-clés partagés avec moi, mots-clés voisins. |
| 21 | Gérer les mots-clés du pod (rôle requis) | `#mots-cles-gestion` | Réservé à l'animation ou à l'administration du pod : liste des mots-clés par type (centres d'intérêt, qualités), ajout, renommage, suppression, nombre maximal par membre, nombre de membres par mot-clé. |

### Espace membre

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 22 | Notifications | `#notifications` | Invitations, décisions de revue, endossements, nouvelles demandes d'examen. |
| 23 | Paramètres et données | `#parametres` | Profil, langue, notifications, localisation, export des données (RGPD), quitter un pod, supprimer son compte. |

### Revue (rôle requis)

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 24 | File des revues | `#revues` | Revendications que l'utilisateur est habilité·e à examiner grâce à ses badges. À examiner / Traitées. |
| 25 | Examiner une revendication | `#revue` | Récit, preuves, critères à cocher, décision : valider, demander un complément, ne pas valider (commentaire obligatoire). Endosser reste un acte séparé. |

### Animation (rôle requis)

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 26 | Créer un pod | `#creer-pod` | Assistant en 6 étapes, « un pod fonctionnel en moins d'une heure » : nom, mission, 4 catégories, positionnement, rôles, invitations. |

### Créer et gérer un badge (rôle requis)

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 27 | Bibliothèque des badges du pod | `#badges-bibliotheque` | Tous les badges du pod par catégorie, avec statut (publié, brouillon, archivé), accès, revue, détenteurs. Le bouton « Créer un badge » n'apparaît qu'avec un badge donnant le droit de créer. |
| 28 | Créer un badge · 1. Identité | `#creer-badge` | Nom, catégorie (Engagement, Rôles, Pratiques, Projets), description et critères. Aperçu en direct à droite, présent à chaque étape. |
| 29 | Créer un badge · 2. Visuel | `#cb-visuel` | Visuel généré (pictogramme, textes de l'anneau) ou image importée. L'aperçu se met à jour en direct. |
| 30 | Créer un badge · 3. Positionnements | `#cb-positionnements` | Activer ou non les badges de positionnement associés (intéressé·e, explore, pratique, soutiens). Auto-déclarés, sans revue. |
| 31 | Créer un badge · 4. Accès à la revendication | `#cb-acces` | Libre, sur invitation, ou réservé aux détenteurs d'un badge prérequis. |
| 32 | Créer un badge · 5. Revue | `#cb-revue` | Aucune revue, revue par des pairs habilités, ou par les détenteurs d'un badge précis, avec le nombre de validations requis. |
| 33 | Créer un badge · 6. Preuves | `#cb-preuves` | Preuve par lien obligatoire, facultative ou non demandée ; nombre minimal de liens ; consignes affichées au demandeur. |
| 34 | Créer un badge · 7. Droits liés | `#cb-droits` | Seulement pour un badge de la catégorie Rôles : créer des badges, inviter, examiner. Étape sautée pour les autres catégories. |
| 35 | Créer un badge · 8. Récapitulatif et publication | `#cb-recap` | Résumé de chaque étape (modifiable), aperçu du credential Open Badges 3.0, enregistrement en brouillon ou publication. |
| 36 | Gérer un badge publié | `#badge-gere` | Après publication : modifier, archiver ou restaurer, inviter des personnes à revendiquer, voir les détenteurs et les revendications en cours. |

### Animation (rôle requis)

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 37 | Inviter des membres | `#inviter` | Invitation personnelle (avec badge à revendiquer facultatif) ou campagne CSV jusqu'à 500 destinataires par lot. |
| 38 | Campagne CSV : vérifier et envoyer | `#campagne` | Aperçu de l'import : lignes valides, doublons, adresses invalides ; message ; envoi puis suivi (envoyées, ouvertes, rejoint). |
| 39 | Membres et rôles | `#membres` | Liste des membres, rôles détenus, attribution d'un rôle par invitation à revendiquer un badge de rôle. |

### Espace membre

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 40 | MetaPods | `#metapods` | Un pod peut appartenir à plusieurs MetaPods (territorial, thématique, réseau de pratique) : aucune arborescence unique. |

### Index

| # | Écran | Adresse | Rôle |
|---|---|---|---|
| 41 | Index des écrans | `#index` | Vue d'ensemble pour le développeur : tous les écrans, leurs actions et leurs destinations. |

## Licence

EUPL 1.2 (à confirmer).
