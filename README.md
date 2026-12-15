# Reconnaissance · prototype cliquable

Prototype HTML de **Reconnaissance**, la plateforme de reconnaissance ouverte qui repose sur ORCA (Open Recognition Community App, [orcapods.org](https://orcapods.org)). Il montre au développeur et à l'UX designer tous les écrans et les enchaînements d'actions.

**En ligne : https://misterppqx.github.io/reconnaissance/**

## Lancer

Ouvrir `index.html` dans un navigateur. Il n'y a ni dépendance ni build : un seul fichier HTML, CSS et JavaScript, avec la police Figtree chargée depuis Google Fonts.

- Chaque écran a sa propre adresse, par exemple `index.html#revendiquer`. Une adresse inconnue mène à la page introuvable.
- Le bouton **Écrans**, en bas à gauche, ouvre un tiroir qui montre, pour l'écran courant, chaque action et l'écran où elle mène. Il permet aussi de simuler une erreur réseau à l'envoi et de réinitialiser le prototype.
- Le même tiroir simule six rôles, chacun incarné par une personne :

  | Rôle | Personne | Parcours type |
  |---|---|---|
  | Invité·e | Sacha Bernard | Recevoir un premier badge en 3 écrans |
  | Membre | Camille Martin | Revendiquer un badge avec des preuves, le documenter, le partager |
  | Évaluateur·rice | Dominique Roux | Examiner les revendications à la suite |
  | Animateur·rice | Alix Lambert | Inviter, créer ou dupliquer un badge, animer le pod |
  | Gardien·ne du badge | Noé Fontaine | Faire vivre son badge (Couverts végétaux) : le mettre à jour, l'animer, gérer son cycle de vie, écrire aux personnes concernées |
  | Visiteur·se sans compte | Claude Petit | Endosser un badge en 2 écrans |

- L'écran `#index` présente tous les écrans, les parcours par rôle (avec un bouton pour les jouer) et les parcours principaux.

### Paramètres d'URL

Ajoutés après l'identifiant de l'écran, ils servent aux captures et à l'import dans Figma : `#ecran?role=…&badge=…&claim=1&capture=1`.

| Paramètre | Valeurs | Effet |
|---|---|---|
| `role` | `invite`, `membre`, `eval`, `anim`, `gard`, `visiteur` | Rôle simulé et personne affichée |
| `badge` | identifiant d'un badge (`couverts`, `membre`, `compost`…) | Badge affiché sur la fiche, la revendication, le partage, la page publique |
| `claim` | `1` | Crée une revendication en cours pour le badge choisi |
| `capture` | `1` | Masque le tiroir « Écrans », les messages flottants et les animations |

Exemple : https://misterppqx.github.io/reconnaissance/#revue?role=eval&capture=1

### Documentation

- Guide de présentation (plateforme, parcours par rôle, notes pour le développeur et l'UX designer) : [`docs/guide.md`](docs/guide.md), avec des captures dans [`docs/captures/`](docs/captures/).
- Périmètre du MVP (36 briques fonctionnelles, écrans existants et branches à ajouter) : [`docs/mvp-perimetre.md`](docs/mvp-perimetre.md). Carte des parcours par profil, avec les schémas : [`docs/parcours-mvp.md`](docs/parcours-mvp.md).
- Logigrammes des écrans par profil, organisés par briques, avec miniatures cliquables : [version interactive](https://misterppqx.github.io/reconnaissance/docs/logigrammes/) et [`docs/logigrammes.md`](docs/logigrammes.md).
- Import des écrans dans Figma (plugin html.to.design) : liste des URL par écran et procédure dans [`docs/figma-urls.md`](docs/figma-urls.md), version tableur [`docs/figma-urls.csv`](docs/figma-urls.csv).

### Principes du PoC

- Les preuves sont des liens (page, document, image, audio, vidéo) ou du texte : aucun fichier n'est stocké.
- Pas de positionnement (« intéressé·e, j'explore, je pratique, je soutiens ») : pour ne pas brouiller la compréhension des badges. Les membres se situent par des **attributs** : un libellé, une catégorie (centres d'intérêt, CPS et soft skills, outils), un statut (officiel, défini par la communauté, ou proposé par un·e membre), une description courte et un lien vers la définition longue. L'animation crée, modifie, supprime et rend officiels les attributs proposés ; chaque membre choisit dans la liste officielle et ajoute librement les siens ; les gardien·nes ajoutent des attributs officiels à leur badge. Les attributs s'affichent en nuage sur la page d'accueil du pod (pas sur l'accueil de la plateforme), sur le profil d'un membre et sur la fiche d'un badge ; un clic sur un attribut montre les membres et les badges associés. Ajouter ou retirer des attributs sur une classe de badge est réservé à l'animateur·rice et aux gardien·nes de ce badge (droit « Gérer les attributs du pod et des badges » du badge de rôle Animateur·rice). Les attributs ne sont pas des badges et ne sont jamais exportés en Open Badges.
- À la création d'un pod, les attributs sont saisis juste après la mission par la personne qui crée le pod : aucune suggestion automatique.
- Les critères d'un badge peuvent pointer vers une documentation externe (YesWiki ou autre), exportée en `criteria.id`.
- La ou le titulaire d'un badge ne peut pas l'endosser soi-même : elle ou il peut seulement demander un endossement.

Les noms, les chiffres, les adresses et les badges de pratique sont des données d'exemple.

## Écrans (57)

Le numéro est celui du tiroir « Écrans » et de l'index du prototype.

### Recevoir un premier badge (parcours court)

| # | Écran | Adresse | Description |
|---|---|---|---|
| 01 | 1. Invitation | `#invitation` | Écran 1 sur 3. Le badge Membre est montré d'abord, avec ce qu'il apporte ; raison d'être courte (dépliable) ; nom du pod une seule fois. Une seule action principale. Objectif du parcours : badge reçu en moins de 2 minutes et 3 à 4 actions. |
| 02 | Invitation déclinée | `#refus` | Confirmation après « Non merci ». Retour facultatif à la personne qui invite, option pour bloquer les invitations du pod, possibilité de changer d'avis. |
| 04 | 2. E-mail et consentement | `#connexion` | Écran 2 sur 3 du parcours d'invitation (pas la page de connexion des comptes existants, qui est `#se-connecter`). E-mail et nom préremplis depuis l'invitation, consentement explicite. Un seul e-mail contient un lien magique et un code. « Déjà un compte ? Se connecter » mène à `#se-connecter`, puis au badge reçu. |
| 05 | 3. Lien magique ou code | `#verif-email` | Écran 3 sur 3 avant le badge. Le plus simple : cliquer le lien magique reçu par e-mail. Sinon, un seul champ de code (autocomplete="one-time-code", rempli automatiquement sur mobile). |
| 06 | Badge reçu | `#bienvenue` | Fin du parcours court : délivrance animée et sobre du badge Membre. Une action principale : une prochaine étape concrète (premier badge de pratique, avec trois exemples de membres). Portefeuille et pod en liens secondaires ; profil et attributs proposés en facultatif. |
| 24 | Badge d'événement : participant·e | `#evenement` | Écran unique ouvert en scannant le QR code : le badge d'abord, puis e-mail, nom et consentement. Délivrance immédiate, sans compte ni onboarding. |
| 25 | Badge d'événement reçu | `#evenement-recu` | Confirmation : badge délivré et envoyé par e-mail. Une action principale (l'ajouter à son portefeuille), puis en lien secondaire découvrir le pod. |

### Après le badge (facultatif)

| # | Écran | Adresse | Description |
|---|---|---|---|
| 03 | Compléter son profil | `#profil-init` | Proposé après la réception du badge, jamais avant : photo, structure, présentation, attributs, localisation, visibilité. |

### Espace membre

| # | Écran | Adresse | Description |
|---|---|---|---|
| 07 | Mon espace | `#accueil` | Tableau de bord personnel : mes pods, actions en attente, activité récente. |
| 08 | Page du pod | `#pod` | Accessible sans compte : une personne non connectée voit la page publique du pod (mission, nuage des attributs, badges publiés, règles) avec « Se connecter » et « Demander une invitation » ; membres, carte et activité restent réservés aux membres. Connecté·e : nuage des attributs des membres en tête de page (cliquable, filtre par catégorie), puis onglets Badges (4 catégories de départ), Membres, Mission & règles, Carte, Activité. Les actions d'animation n'apparaissent qu'avec un badge de rôle. |
| 17 | Carte des membres | `#carte` | Carte du pod ou des détenteurs d'un badge. Points regroupés par commune, département ou région selon la précision la plus large entre le choix du membre et celui du pod ; zones sous le seuil d'anonymat sans nom. Réglages pour l'animation. |
| 18 | Ma localisation | `#ma-localisation` | Commune choisie dans une liste (jamais d'adresse), précision affichée (commune, département, région), consentement explicite décoché par défaut, visibilité par pod et par badge, retrait à tout moment. |
| 27 | Notifications | `#notifications` | Invitations, décisions de revue, endossements, nouvelles demandes d'examen. |
| 28 | Paramètres et données | `#parametres` | Profil, langue, notifications, localisation, export des données (RGPD), quitter un pod, supprimer son compte. |
| 46 | MetaPods | `#metapods` | Un pod peut appartenir à plusieurs MetaPods (territorial, thématique, réseau de pratique) : aucune arborescence unique. |

### Revendication

| # | Écran | Adresse | Description |
|---|---|---|---|
| 09 | Fiche badge | `#badge` | Description, critères, conditions d'accès (libre / invitation / badge préalable) et de revue (aucune / pairs / évaluateurs reconnus), droits conférés pour les rôles, détenteurs. |
| 10 | Revendiquer un badge | `#revendiquer` | Un seul écran : récit, preuves par URL (page, document, image, audio, vidéo) ou en texte, choix des pairs habilités, envoi. Aucun fichier n'est stocké par Reconnaissance (PoC). États d'erreur : lien invalide, preuve vide, erreur réseau (brouillon conservé, Réessayer). |
| 11 | Suivi de la revendication | `#revendication-envoyee` | Statut en direct : envoyée, en revue (n / N validations), délivrée. Un bouton de démo simule la validation. |

### Portefeuille et partage

| # | Écran | Adresse | Description |
|---|---|---|---|
| 12 | Mon profil et mes badges | `#mes-badges` | Profil public ou restreint, badges reçus et en revue, badges validés (revues), endossements reçus et donnés, attributs. Chaque badge ouvre son écran de partage. |
| 13 | Partager et exporter un badge | `#partage` | Export Open Badges 3.0 vers un portefeuille externe, URL publique, partage LinkedIn, demande d'endossement. |
| 14 | Documenter mon badge | `#documenter` | Après la délivrance, le ou la titulaire raconte et illustre son badge, à son rythme : récit guidé par 3 questions, journal daté de preuves par URL (page, document, image, audio, vidéo) ou en texte, sans stockage de fichier, visibilité par élément (privé, membres du pod, public). Les éléments publics s'affichent sur la page publique et dans l'export Open Badges. Depuis une preuve, on peut demander un endossement. |
| 15 | Page publique du badge (visiteur : 1/2) | `#badge-public` | Page accessible sans compte par URL : vérification, critères, preuves, validations et endossements (deux actes distincts). Deux vues : titulaire (peut demander un endossement, jamais s'endosser) et visiteur (peut endosser). |
| 16 | Endosser un badge (visiteur : 2/2) | `#endosser` | Sans compte, en 2 écrans : page publique puis ce formulaire (nom, e-mail de confirmation, structure, lien avec la personne, témoignage) ; retour sur la page publique avec l'endossement affiché. Une personne, membre ou non, ajoute son témoignage après la délivrance. Pas de validation. Interdit au titulaire du badge (message de blocage). |

### Se relier par attributs

| # | Écran | Adresse | Description |
|---|---|---|---|
| 19 | Choisir mes attributs | `#mes-mots-cles` | Le membre se situe dans la communauté : il choisit des attributs dans la liste officielle du pod (centres d'intérêt, CPS et soft skills, outils) et en ajoute librement de nouveaux, qui apparaissent comme « proposés ». En bas, les badges proches de ses attributs. |
| 20 | Un attribut : personnes et badges | `#mot-cle` | Vue ouverte par un clic sur un attribut (profil, nuage, fiche badge, liste des membres) : catégorie, statut officiel ou proposé, description courte et lien vers la définition, membres qui l'ont choisi, badges qui le mobilisent, attributs souvent associés. |
| 21 | Profil d'un membre | `#membre` | Ce que voit un membre du pod en ouvrant le profil d'une autre personne (depuis la liste des membres ou une page d'attribut) : présentation, badges reçus, badges qu'elle ou il a validés (revues), endossements reçus et donnés, attributs par catégorie (en commun avec moi mis en avant), badges proches de ses attributs. Chaque attribut ouvre ses membres et ses badges. |
| 22 | Gérer les attributs du pod (rôle requis) | `#mots-cles-gestion` | Réservé à l'animation du pod : liste officielle par catégorie (centres d'intérêt, CPS et soft skills, outils) avec description courte et lien vers la définition longue ; créer, modifier, supprimer ; rendre officiel un attribut proposé par un·e membre ; nombre de membres et de badges par attribut. |

### Animation (rôle requis)

| # | Écran | Adresse | Description |
|---|---|---|---|
| 23 | Badge d'événement : QR code | `#evenement-qr` | Pour un atelier ou un séminaire : l'animation choisit un badge, une période de validité et un nombre maximal, puis projette un QR code (ou partage un lien) qui délivre le badge directement, sans onboarding. |
| 31 | Créer un pod | `#creer-pod` | Assistant en 6 étapes, « un pod fonctionnel en moins d'une heure » : nom, mission, attributs (saisis par la personne qui crée le pod, sans suggestion automatique), 4 catégories, rôles, invitations. |
| 43 | Inviter des membres | `#inviter` | Invitation personnelle (avec badge à revendiquer facultatif) ou campagne CSV jusqu'à 500 destinataires par lot. |
| 44 | Campagne CSV : vérifier et envoyer | `#campagne` | Aperçu de l'import : lignes valides, doublons, adresses invalides ; message ; envoi puis suivi (envoyées, ouvertes, rejoint). |
| 45 | Membres et rôles | `#membres` | Liste des membres, rôles détenus, attribution d'un rôle par invitation à revendiquer un badge de rôle, tableau des droits sur les attributs (animateur·rice, gardien·ne, membre). |

### Aide

| # | Écran | Adresse | Description |
|---|---|---|---|
| 26 | Glossaire | `#glossaire` | Définitions des termes conservés (Pod, MetaPod, revendiquer, endosser, attribut…). Chaque terme souligné en pointillé dans la plateforme ouvre une info-bulle qui renvoie ici. |

### Revue (rôle requis)

| # | Écran | Adresse | Description |
|---|---|---|---|
| 29 | File des revues | `#revues` | Revendications que l'utilisateur est habilité·e à examiner grâce à ses badges. À examiner / Traitées. |
| 30 | Examiner une revendication | `#revue` | Tout sur un écran : récit et preuves à gauche, critères à cocher et décision à droite. Après la décision, confirmation sur place et demande suivante chargée sans changer d'écran. Commentaire obligatoire si on ne valide pas. |

### Créer et gérer un badge (rôle requis)

| # | Écran | Adresse | Description |
|---|---|---|---|
| 32 | Bibliothèque des badges du pod | `#badges-bibliotheque` | Tous les badges du pod par catégorie, avec statut (publié, brouillon, archivé), accès, revue, détenteurs. Le bouton « Créer un badge » n'apparaît qu'avec un badge donnant le droit de créer. |
| 33 | Créer un badge : mode rapide | `#badge-rapide` | Mode par défaut pour l'animation : nom, catégorie, critères, publier. Réglages par défaut (revendication libre, 1 pair habilité, preuve facultative) modifiables ensuite ; lien vers l'assistant complet. Sert aussi à dupliquer un badge existant. |
| 34 | Créer un badge · 1. Identité | `#creer-badge` | Nom, catégorie (Engagement, Rôles, Pratiques, Projets), description, critères, lien facultatif vers la documentation des critères sur une plateforme externe (YesWiki…), exporté en criteria.id, et attributs officiels du pod mobilisés par le badge. Aperçu en direct à droite, présent à chaque étape. |
| 35 | Créer un badge · 2. Visuel | `#cb-visuel` | Visuel généré (pictogramme, textes de l'anneau) ou image importée. L'aperçu se met à jour en direct. |
| 36 | Créer un badge · 3. Accès à la revendication | `#cb-acces` | Libre, sur invitation, ou réservé aux détenteurs d'un badge prérequis. |
| 37 | Créer un badge · 4. Revue | `#cb-revue` | Aucune revue, revue par des pairs habilités, ou par les détenteurs d'un badge précis, avec le nombre de validations requis. |
| 38 | Créer un badge · 5. Preuves | `#cb-preuves` | Preuve par lien obligatoire, facultative ou non demandée ; nombre minimal de liens ; consignes affichées au demandeur. |
| 39 | Créer un badge · 6. Droits liés | `#cb-droits` | Seulement pour un badge de la catégorie Rôles : créer des badges, inviter, examiner, gérer les attributs du pod et des badges. Étape sautée pour les autres catégories. |
| 40 | Créer un badge · 7. Récapitulatif et publication | `#cb-recap` | Résumé de chaque étape (modifiable), aperçu du credential Open Badges 3.0, enregistrement en brouillon ou publication. |
| 41 | Gérer un badge publié | `#badge-gere` | Réservé à l'animation du pod et aux gardien·nes de ce badge. Modifier, archiver ou restaurer, inviter à revendiquer, écrire aux personnes concernées, désigner les gardien·nes (animation), attributs officiels du badge, cycle de vie, détenteurs, revendications en cours, lien de documentation des critères. |
| 42 | Écrire aux personnes concernées par un badge | `#badge-annonce` | Communication du ou de la gardien·ne (ou de l'animation) : destinataires par groupe (détenteurs, revendications en cours, co-gardien·nes), objet, message, envoi par notification et e-mail selon les préférences de chacun·e. Aperçu à droite. Erreur si aucun destinataire. |

### États d'erreur

| # | Écran | Adresse | Description |
|---|---|---|---|
| 47 | Invitation expirée | `#err-invitation` | Le lien d'invitation a dépassé sa date de validité (ou a été révoqué par l'animation). On propose de demander une nouvelle invitation, sans perdre le contexte du pod. |
| 48 | Lien magique expiré | `#err-lien` | Le lien de connexion n'est valable que 15 minutes et une seule fois. Un bouton renvoie un nouveau lien à la même adresse. |
| 49 | Page introuvable | `#introuvable` | Affiché pour toute adresse inconnue (lien mal copié, page supprimée). Essayez une adresse invalide comme #xyz. |
| 50 | Badge révoqué (page publique) | `#badge-revoque` | Ce que voit un visiteur qui ouvre le lien public d'un badge révoqué : la révocation est affichée clairement (date, motif court) et le badge ne vérifie plus. |
| 51 | Catalogue des états d'erreur | `#erreurs` | Tous les cas d'erreur prévus, avec l'écran ou le message correspondant. Les erreurs de formulaire s'affichent sous le champ concerné, avec un texte qui dit comment corriger. |

### Accueil public

| # | Écran | Adresse | Description |
|---|---|---|---|
| 52 | Page d'accueil (sans compte) | `#accueil-public` | Brique A1, page par défaut du prototype. Ce que voit une personne non connectée : raison d'être, chiffres de la plateforme en bandeau (membres, pods, badges délivrés, revendications en cours, endossements), activité récente, carte des pods publics, réalisations (badges de projets), pods à découvrir, fonctionnement en 4 étapes. Seuls les badges et endossements rendus publics apparaissent. Une personne connectée est renvoyée vers Mon espace. |
| 57 | Page publique du pod (sans compte) | `#pod-public` | Brique A1. Ce que voit une personne non connectée qui ouvre le lien d'un pod (depuis l'accueil public ou un lien partagé) : mission, nombre de membres et de badges, nuage des attributs (un clic invite à se connecter), badges publiés et règles, avec « Se connecter » et « Demander une invitation ». Membres, carte et activité restent réservés aux membres. Toujours en vue publique, même connecté·e (un lien mène alors à la page membre `#pod`). |

### Se connecter (compte existant)

| # | Écran | Adresse | Description |
|---|---|---|---|
| 53 | Se connecter | `#se-connecter` | Brique A2. Pour les personnes qui ont déjà un compte : adresse e-mail, puis lien de connexion par e-mail (par défaut) ou mot de passe. Erreur « Adresse e-mail ou mot de passe incorrect » sans dire lequel (démo : moins de 8 caractères). Lien « Mot de passe oublié ». Encart « Pas encore de compte ? » : demander une invitation, j'ai reçu une invitation, créer un pod. Tous les boutons « Se connecter » génériques y mènent (accueil public, page publique du pod, en-tête) ; depuis `#connexion`, « Déjà un compte ? » y mène aussi et l'invitation est acceptée après la connexion. |
| 54 | Lien de connexion envoyé | `#se-connecter-lien` | Même e-mail que pour l'invitation (lien magique valable 15 minutes et une seule fois, ou code à 6 chiffres), sans étapes ni consentement. Le message ne dit pas si un compte existe pour l'adresse. Mène à Mon espace. |
| 55 | Mot de passe oublié | `#mot-de-passe-oublie` | Saisie de l'adresse, puis confirmation neutre (même message que l'adresse ait un compte ou non), lien valable 1 heure. Rappelle qu'on peut se connecter sans mot de passe, par lien. |
| 56 | Nouveau mot de passe | `#nouveau-mot-de-passe` | Ouvert depuis le lien de réinitialisation : deux champs (au moins 8 caractères, identiques), erreurs sous le formulaire. Une fois enregistré, la personne est connectée et ses autres sessions sont fermées. |

### Index

| # | Écran | Adresse | Description |
|---|---|---|---|
| 58 | Index des écrans | `#index` | Vue d'ensemble pour le développeur : tous les écrans, leurs actions et leurs destinations. |

## Licence

EUPL 1.2 (à confirmer).
