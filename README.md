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

Ajoutés après l'identifiant de l'écran, ils servent aux captures et à l'import dans Figma : `#ecran?role=…&badge=…&etat=…&claim=1&capture=1`.

| Paramètre | Valeurs | Effet |
|---|---|---|
| `role` | `invite`, `membre`, `eval`, `anim`, `gard`, `visiteur` | Rôle simulé et personne affichée |
| `badge` | identifiant d'un badge (`couverts`, `membre`, `compost`…) | Badge affiché sur la fiche, la revendication, le partage, la page publique |
| `etat` | identifiant d'un état (`vide`, `erreur`…) | Ouvre un état de l'écran : voir « États des écrans » plus bas |
| `claim` | `1` | Crée une revendication en cours pour le badge choisi |
| `capture` | `1` | Masque le tiroir « Écrans », les messages flottants et les animations |

Exemple : https://misterppqx.github.io/reconnaissance/#revue?role=eval&capture=1

### Documentation

- Guide de présentation (plateforme, parcours par rôle, notes pour le développeur et l'UX designer) : [`docs/guide.md`](docs/guide.md), avec des captures dans [`docs/captures/`](docs/captures/).
- Périmètre du MVP (36 briques fonctionnelles et leurs écrans, branches comprises) : [`docs/mvp-perimetre.md`](docs/mvp-perimetre.md). Carte des parcours par profil, avec les schémas : [`docs/parcours-mvp.md`](docs/parcours-mvp.md).
- Logigrammes des écrans par profil, organisés par briques, avec miniatures cliquables : [version interactive](https://misterppqx.github.io/reconnaissance/docs/logigrammes/) et [`docs/logigrammes.md`](docs/logigrammes.md).
- Badge Pod Master (reconnaître qui sait créer un pod, accompagner les membres et transmettre) : [`docs/badge-pod-master.md`](docs/badge-pod-master.md).
- Import des écrans dans Figma (plugin html.to.design) : liste des URL par écran et procédure dans [`docs/figma-urls.md`](docs/figma-urls.md), version tableur [`docs/figma-urls.csv`](docs/figma-urls.csv).

### Principes du PoC

- Les preuves sont des liens (page, document, image, audio, vidéo) ou du texte : aucun fichier n'est stocké.
- Pas de positionnement (« intéressé·e, j'explore, je pratique, je soutiens ») : pour ne pas brouiller la compréhension des badges. Les membres se situent par des **attributs** : un libellé, une catégorie (centres d'intérêt, CPS et soft skills, outils), un statut (officiel, défini par la communauté, ou proposé par un·e membre), une description courte et un lien vers la définition longue. L'animation crée, modifie, supprime et rend officiels les attributs proposés ; chaque membre choisit dans la liste officielle et ajoute librement les siens ; les gardien·nes ajoutent des attributs officiels à leur badge. Les attributs s'affichent en nuage sur la page d'accueil du pod (pas sur l'accueil de la plateforme), sur le profil d'un membre et sur la fiche d'un badge ; un clic sur un attribut montre les membres et les badges associés. Ajouter ou retirer des attributs sur une classe de badge est réservé à l'animateur·rice et aux gardien·nes de ce badge (droit « Gérer les attributs du pod et des badges » du badge de rôle Animateur·rice). Les attributs ne sont pas des badges et ne sont jamais exportés en Open Badges.
- À la création d'un pod, les attributs sont saisis juste après la mission par la personne qui crée le pod : aucune suggestion automatique.
- Les critères d'un badge peuvent pointer vers une documentation externe (YesWiki ou autre), exportée en `criteria.id`.
- La ou le titulaire d'un badge ne peut pas l'endosser soi-même : elle ou il peut seulement demander un endossement.

Les noms, les chiffres, les adresses et les badges de pratique sont des données d'exemple.

## Écrans (80)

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
| 62 | Invitation : personne déjà connectée | `#invitation-acceptee` | Brique A4. La personne invitée a déjà un compte et elle est connectée (ici Sacha, inscrit·e par un autre pod). Pas d'e-mail ni de code : un clic pour rejoindre avec ce compte, ou « Ce n'est pas moi » pour se déconnecter. |
| 63 | Invitation : déjà membre du pod | `#deja-membre` | Brique A4. La personne ouvre une invitation alors qu'elle est déjà membre (ici Camille). Rien n'est créé en double. Si l'invitation proposait aussi un badge à revendiquer, on l'indique. |
| 64 | Invitation à revendiquer un badge précis | `#invitation-badge` | Brique A4. Variante de l'invitation : en plus du badge Membre, la personne est invitée à revendiquer un badge précis (ici Compostage à la ferme). Le badge Membre reste la première étape ; le badge proposé est la prochaine étape concrète après « Badge reçu ». |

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
| 71 | Revendication annulée | `#revendication-annulee` | Brique H5. Confirmation après « Annuler ma revendication » ou « Abandonner » une revendication non validée. Les évaluateurs sont prévenus, le brouillon est gardé. |
| 72 | Compléter une revendication | `#complement` | Brique H7. Après « Complément demandé » : le commentaire de l'évaluateur·rice en tête, puis le même formulaire que la revendication (récit modifiable, preuves existantes, nouvelles preuves par lien ou texte). Renvoyer relance la revue avec la même personne. |

### Portefeuille et partage

| # | Écran | Adresse | Description |
|---|---|---|---|
| 12 | Mon profil et mes badges | `#mes-badges` | Profil public ou restreint, badges reçus et en revue, badges validés (revues), endossements reçus et donnés, attributs. Chaque badge ouvre son écran de partage. |
| 13 | Partager et exporter un badge | `#partage` | Export Open Badges 3.0 vers un portefeuille externe, URL publique, partage LinkedIn, demande d'endossement. |
| 14 | Documenter mon badge | `#documenter` | Après la délivrance, le ou la titulaire raconte et illustre son badge, à son rythme : récit guidé par 3 questions, journal daté de preuves par URL (page, document, image, audio, vidéo) ou en texte, sans stockage de fichier, visibilité par élément (privé, membres du pod, public). Les éléments publics s'affichent sur la page publique et dans l'export Open Badges. Depuis une preuve, on peut demander un endossement. |
| 15 | Page publique du badge (visiteur : 1/2) | `#badge-public` | Page accessible sans compte par URL : vérification, critères, preuves, validations et endossements (deux actes distincts). Deux vues : titulaire (peut demander un endossement, jamais s'endosser) et visiteur (peut endosser). |
| 16 | Endosser un badge (visiteur : 2/2) | `#endosser` | Sans compte, en 2 écrans : page publique puis ce formulaire (nom, e-mail de confirmation, structure, lien avec la personne, témoignage) ; retour sur la page publique avec l'endossement affiché. Une personne, membre ou non, ajoute son témoignage après la délivrance. Pas de validation. Interdit au titulaire du badge (message de blocage). |
| 73 | Demander un endossement | `#demander-endossement` | Brique H11. Formulaire complet (remplace l'ancienne fenêtre) : destinataire, membre du pod ou non (nom, e-mail), lien avec la personne, message prérempli et modifiable, preuve à partager facultative (depuis le journal). Rappel : on ne s'endosse pas soi-même et l'endossement n'est pas une validation. |
| 74 | Demande d'endossement envoyée | `#endossement-demande` | Brique H11. Confirmation : à qui, quand la demande expire (30 jours), relance possible une fois. Lien vers le suivi des demandes. |
| 75 | Mes demandes d'endossement | `#endossements-demandes` | Brique H11. Suivi : en attente (relancer une fois, retirer), endossé (voir), expiré sans réponse (renvoyer). Accessible depuis Mes badges et après chaque demande. |
| 76 | Endosser : confirmer par e-mail | `#endossement-confirmer` | Brique H12. Après « Publier l'endossement » sans compte : le témoignage est publié seulement après un clic dans l'e-mail envoyé à l'endosseur (lien valable 48 h). Évite les témoignages au nom d'autrui. |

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
| 78 | Pod créé | `#pod-cree` | Brique C1. Fin de l'assistant : le pod est publié, la personne a reçu le badge Animateur·rice, les invitations sont parties. Prochaine étape concrète : créer le premier badge de pratique. |
| 79 | Paramètres du pod | `#pod-parametres` | Brique C2. Réservé à l'animation : nom, mission, règles de participation, catégories (renommer, ajouter, masquer une catégorie vide), visibilité (public ou privé), langue. Les changements de mission et de visibilité sont annoncés aux membres. Confirmation sur place (#pod-parametres?etat=ok). |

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
| 80 | Révoquer un badge délivré | `#revoquer` | Brique C10. Réservé à l'animation du pod et aux gardien·nes du badge. Choisir la personne, le motif (liste courte + précision), ce qui est public (motif court) et ce qui reste entre la personne et le pod. Puis confirmation (#revoquer?etat=confirmer), irréversible : il faudra une nouvelle revendication. |
| 81 | Badge révoqué : personne prévenue | `#revocation-faite` | Brique C10. Confirmation de la révocation et aperçu de ce que reçoit la personne (notification et e-mail, avec l'explication et la possibilité de répondre). La page publique affiche « révoqué » et la liste de révocation Open Badges est mise à jour. |

### États d'erreur

| # | Écran | Adresse | Description |
|---|---|---|---|
| 47 | Invitation expirée | `#err-invitation` | Le lien d'invitation a dépassé sa date de validité (ou a été révoqué par l'animation). On propose de demander une nouvelle invitation, sans perdre le contexte du pod. |
| 48 | Lien magique expiré | `#err-lien` | Le lien de connexion n'est valable que 15 minutes et une seule fois. Un bouton renvoie un nouveau lien à la même adresse. |
| 49 | Page introuvable | `#introuvable` | Affiché pour toute adresse inconnue (lien mal copié, page supprimée). Essayez une adresse invalide comme #xyz. |
| 50 | Badge révoqué (page publique) | `#badge-revoque` | Ce que voit un visiteur qui ouvre le lien public d'un badge révoqué : la révocation est affichée clairement (date, motif court) et le badge ne vérifie plus. |
| 51 | Catalogue des états d'erreur | `#erreurs` | Tous les cas d'erreur prévus, avec l'écran ou le message correspondant. Les erreurs de formulaire s'affichent sous le champ concerné, avec un texte qui dit comment corriger. |
| 61 | Trop de tentatives de connexion | `#trop-tentatives` | Brique A2. Après 5 codes ou mots de passe incorrects en 15 minutes, la connexion est bloquée pour cette adresse pendant 15 minutes. On propose d'attendre ou de recevoir un lien de connexion, sans dire si le compte existe. |
| 66 | Accès refusé | `#acces-refuse` | Brique A6. Écran unique quand on ouvre une page sans le droit requis. Il dit pourquoi et propose l'action possible : pod privé (demander une invitation), écran d'animation sans badge de rôle (#acces-refuse?etat=role : demander le rôle). Jamais de page blanche ni d'erreur technique. |
| 69 | Erreur serveur (500) | `#erreur-serveur` | Brique A9. Problème de notre côté. Message humain, référence de l'incident à donner au support, « Réessayer ». Les saisies en cours sont conservées. |
| 70 | Maintenance | `#maintenance` | Brique A9. Maintenance prévue : heure de retour, ce qui n'est pas affecté (les pages publiques et la vérification des badges restent accessibles), lien vers la page d'état du service. |
| 77 | Lien de confirmation d'endossement expiré | `#err-confirmation` | Brique H12. Le lien de confirmation a plus de 48 heures. Le témoignage est gardé 30 jours : un bouton renvoie un nouveau lien, sans tout ressaisir. |

### Accueil public

| # | Écran | Adresse | Description |
|---|---|---|---|
| 52 | Page d'accueil (sans compte) | `#accueil-public` | Brique A1, page par défaut du prototype. Ce que voit une personne non connectée : raison d'être, chiffres de la plateforme en bandeau (membres, pods, badges délivrés, revendications en cours, endossements), activité récente, carte des pods publics, réalisations (badges de projets), pods à découvrir, fonctionnement en 4 étapes. Seuls les badges et endossements rendus publics apparaissent. Une personne connectée est renvoyée vers Mon espace. |
| 57 | Page publique du pod (sans compte) | `#pod-public` | Brique A1. Ce que voit une personne non connectée qui ouvre le lien d'un pod (depuis l'accueil public ou un lien partagé) : mission, nombre de membres et de badges, nuage des attributs (un clic invite à se connecter), badges publiés et règles, avec « Se connecter » et « Demander une invitation ». Membres, carte et activité restent réservés aux membres. Toujours en vue publique, même connecté·e (un lien mène alors à la page membre `#pod`). |
| 65 | Demander une invitation | `#demander-invitation` | Brique A6 (et page d'un pod vue sans être membre). On ne rejoint pas un pod sans invitation : on écrit à son animation, qui décide. Nom et e-mail (préremplis si connecté·e), message. Confirmation sur place (#demander-invitation?etat=envoyee). |

### Se connecter (compte existant)

| # | Écran | Adresse | Description |
|---|---|---|---|
| 53 | Se connecter | `#se-connecter` | Brique A2. Pour les personnes qui ont déjà un compte : adresse e-mail, puis lien de connexion par e-mail (par défaut) ou mot de passe. Erreur « Adresse e-mail ou mot de passe incorrect » sans dire lequel (démo : moins de 8 caractères). Lien « Mot de passe oublié ». Encart « Pas encore de compte ? » : demander une invitation, j'ai reçu une invitation, créer un pod. Tous les boutons « Se connecter » génériques y mènent (accueil public, page publique du pod, en-tête) ; depuis `#connexion`, « Déjà un compte ? » y mène aussi et l'invitation est acceptée après la connexion. |
| 54 | Lien de connexion envoyé | `#se-connecter-lien` | Même e-mail que pour l'invitation (lien magique valable 15 minutes et une seule fois, ou code à 6 chiffres), sans étapes ni consentement. Le message ne dit pas si un compte existe pour l'adresse. Mène à Mon espace. |
| 55 | Mot de passe oublié | `#mot-de-passe-oublie` | Saisie de l'adresse, puis confirmation neutre (même message que l'adresse ait un compte ou non), lien valable 1 heure. Rappelle qu'on peut se connecter sans mot de passe, par lien. |
| 56 | Nouveau mot de passe | `#nouveau-mot-de-passe` | Ouvert depuis le lien de réinitialisation : deux champs (au moins 8 caractères, identiques), erreurs sous le formulaire. Une fois enregistré, la personne est connectée et ses autres sessions sont fermées. |

### Compte et session

| # | Écran | Adresse | Description |
|---|---|---|---|
| 59 | Créer un compte (sans invitation) | `#creer-compte` | Brique A3. Pour la personne qui veut créer le pod de sa communauté depuis la page d'accueil : nom, e-mail, consentement (conditions et politique de confidentialité, obligatoire), nouvelles facultatives. Pas de mot de passe à créer : un lien magique ou un code confirme l'adresse, puis l'assistant de création de pod s'ouvre. Rejoindre un pod existant reste sur invitation. Erreur si l'adresse a déjà un compte (#creer-compte?etat=pris). |
| 60 | E-mail « pas de compte » (adresse inconnue) | `#mail-sans-compte` | Brique A2. À l'écran, le message reste neutre (« si un compte existe… ») pour ne pas révéler qui est inscrit. C'est l'e-mail qui explique : aucun compte pour cette adresse, puis trois issues : ouvrir l'invitation reçue, demander une invitation, créer un pod. |
| 67 | Déconnexion | `#deconnexion` | Brique A7. Après « Se déconnecter » (paramètres, profil). Confirmation simple, retour à la page d'accueil ou reconnexion. |
| 68 | Session expirée (brouillon conservé) | `#session-expiree` | Brique A7. La session a expiré pendant une saisie (ici une revendication). Le brouillon est conservé sur l'appareil et sur le serveur ; après reconnexion, la personne revient exactement où elle était. |

### Index

| # | Écran | Adresse | Description |
|---|---|---|---|
| 58 | Index des écrans | `#index` | Vue d'ensemble pour le développeur : tous les écrans, leurs actions et leurs destinations. |

## États des écrans (58)

Un état est une variante d'un écran existant : cas vide, erreur, confirmation, droit insuffisant. Il s'ouvre avec `#ecran?etat=…` ; le tiroir « Écrans » liste les états de l'écran courant et l'index les regroupe tous. Les liens fixent aussi le rôle simulé.

| # | Écran | État | Adresse | Description |
|---|---|---|---|---|
| E01 | Créer un compte (sans invitation) | Adresse déjà utilisée | [`#creer-compte?etat=pris`](https://misterppqx.github.io/reconnaissance/#creer-compte?etat=pris) | L'adresse saisie a déjà un compte : on propose de se connecter (lien ou mot de passe oublié) sans rien perdre de la saisie. |
| E02 | Badge reçu | Badge reçu, puis badge proposé | [`#bienvenue?etat=badge`](https://misterppqx.github.io/reconnaissance/#bienvenue?role=invite&etat=badge) | Après une invitation à revendiquer un badge précis : la prochaine étape concrète est ce badge. |
| E03 | Demander une invitation | Demande envoyée | [`#demander-invitation?etat=envoyee`](https://misterppqx.github.io/reconnaissance/#demander-invitation?role=visiteur&etat=envoyee) | Confirmation : la demande part à l'animation du pod, qui décide. Aucune adhésion automatique. |
| E04 | Accès refusé | Écran réservé à un rôle | [`#acces-refuse?etat=role`](https://misterppqx.github.io/reconnaissance/#acces-refuse?role=membre&etat=role) | Écran d'animation ouvert sans le badge de rôle qui en donne le droit (ici « Inviter » pour Camille, membre). |
| E05 | Accès refusé | Demande de rôle envoyée | [`#acces-refuse?etat=role-demande`](https://misterppqx.github.io/reconnaissance/#acces-refuse?role=membre&etat=role-demande) | Confirmation : l'animation reçoit la demande et peut inviter la personne à revendiquer le badge de rôle. |
| E06 | Mon espace | Mon espace d'un nouveau membre | [`#accueil?etat=vide`](https://misterppqx.github.io/reconnaissance/#accueil?role=invite&etat=vide) | Juste après le badge Membre : pas encore d'activité ni de revendication. Trois premiers pas concrets plutôt qu'un tableau vide. |
| E07 | Mon espace | Mon espace : membre de plusieurs pods | [`#accueil?etat=multi`](https://misterppqx.github.io/reconnaissance/#accueil?role=membre&etat=multi) | Une personne membre de plusieurs pods : chaque pod a sa carte, les actions à faire sont regroupées et indiquent leur pod. Un sélecteur filtre l'activité. |
| E08 | Page du pod | Pod sans badge ni activité | [`#pod?etat=vide`](https://misterppqx.github.io/reconnaissance/#pod?role=membre&etat=vide) | Un pod qui vient d'être créé : chaque onglet explique ce qui apparaîtra et propose l'action utile selon le rôle (créer le premier badge, inviter, ou attendre). |
| E09 | Page du pod | Pod vu sans être membre (connecté·e) | [`#pod?etat=non-membre`](https://misterppqx.github.io/reconnaissance/#pod?role=membre&etat=non-membre) | Une personne connectée ouvre un pod dont elle n'est pas membre. Pod public : la page publique, avec « Demander une invitation » (rejoindre sans invitation est hors MVP). Pod privé : écran Accès refusé. |
| E10 | Choisir mes attributs | Pod sans attribut officiel | [`#mes-mots-cles?etat=sans-officiel`](https://misterppqx.github.io/reconnaissance/#mes-mots-cles?role=membre&etat=sans-officiel) | L'animation n'a pas encore défini d'attributs officiels : le membre peut proposer les siens, l'animation pourra les rendre officiels. |
| E11 | Choisir mes attributs | Attribut proposé qui existe déjà | [`#mes-mots-cles?etat=doublon`](https://misterppqx.github.io/reconnaissance/#mes-mots-cles?role=membre&etat=doublon) | Le membre propose un attribut qui existe déjà (même libellé) : pas de doublon, l'attribut officiel est ajouté à ses attributs. |
| E12 | Fiche badge | Badge déjà détenu | [`#badge?etat=detenu`](https://misterppqx.github.io/reconnaissance/#badge?role=membre&etat=detenu) | La fiche d'un badge que l'on détient : plus de bouton Revendiquer, mais Voir et partager, Documenter. |
| E13 | Fiche badge | Revendication en cours | [`#badge?etat=en-cours`](https://misterppqx.github.io/reconnaissance/#badge?role=membre&etat=en-cours) | La fiche d'un badge déjà revendiqué : on suit la revendication au lieu d'en envoyer une seconde. |
| E14 | Fiche badge | Badge archivé | [`#badge?etat=archive`](https://misterppqx.github.io/reconnaissance/#badge?role=membre&etat=archive) | Un badge archivé ne peut plus être revendiqué. Les détenteurs le gardent et sa vérification reste valide. |
| E15 | Revendiquer un badge | Brouillon repris | [`#revendiquer?etat=brouillon`](https://misterppqx.github.io/reconnaissance/#revendiquer?role=membre&badge=couverts&etat=brouillon) | La revendication commencée est enregistrée automatiquement ; en revenant, la personne reprend où elle en était. |
| E16 | Revendiquer un badge | Aucun pair habilité disponible | [`#revendiquer?etat=aucun-pair`](https://misterppqx.github.io/reconnaissance/#revendiquer?role=membre&badge=couverts&etat=aucun-pair) | Personne ne peut examiner ce badge pour le moment : on le dit avant l'envoi, on peut envoyer quand même (la revendication attend) et l'animation est prévenue. |
| E17 | Revendiquer un badge | Pas assez de preuves | [`#revendiquer?etat=preuves-min`](https://misterppqx.github.io/reconnaissance/#revendiquer?role=membre&badge=couverts&etat=preuves-min) | Le badge demande un nombre minimal de preuves : message au-dessus du bouton d'ajout, envoi bloqué tant qu'il en manque. |
| E18 | Documenter mon badge | Modifier ou retirer une preuve | [`#documenter?etat=modifier`](https://misterppqx.github.io/reconnaissance/#documenter?role=membre&etat=modifier) | Chaque preuve déposée peut être modifiée (type, adresse, note, visibilité) ou retirée. Une preuve déjà examinée garde sa trace dans la revue. |
| E19 | Documenter mon badge | Lien devenu inaccessible | [`#documenter?etat=lien-mort`](https://misterppqx.github.io/reconnaissance/#documenter?role=membre&etat=lien-mort) | Reconnaissance vérifie les liens de preuve de temps en temps. Un lien qui ne répond plus est signalé à sa ou son titulaire, qui peut le remplacer ; il est masqué de la page publique en attendant. |
| E20 | Documenter mon badge | Aucun élément public | [`#documenter?etat=prive`](https://misterppqx.github.io/reconnaissance/#documenter?role=membre&etat=prive) | Rien n'est encore public : la page publique montre seulement le badge, ses critères et sa vérification. On le dit, sans pousser à tout publier. |
| E21 | Suivi de la revendication | Complément demandé | [`#revendication-envoyee?etat=complement`](https://misterppqx.github.io/reconnaissance/#revendication-envoyee?role=membre&etat=complement) | La revue demande un complément : le commentaire de l'évaluateur·rice, ce qu'il faut ajouter, un bouton pour compléter. La revendication reste ouverte. |
| E22 | Suivi de la revendication | Revendication non validée | [`#revendication-envoyee?etat=refus`](https://misterppqx.github.io/reconnaissance/#revendication-envoyee?role=membre&etat=refus) | La revue ne valide pas : le commentaire explique pourquoi. Deux issues : réviser et renvoyer (le brouillon est repris), ou abandonner. Rien n'est visible publiquement. |
| E23 | Suivi de la revendication | Revue en attente depuis longtemps | [`#revendication-envoyee?etat=attente`](https://misterppqx.github.io/reconnaissance/#revendication-envoyee?role=membre&etat=attente) | Après 14 jours sans décision, on propose de relancer les évaluateurs (une relance par semaine au plus) ou d'écrire à l'animation. |
| E24 | Suivi de la revendication | Annuler une revendication | [`#revendication-envoyee?etat=annuler`](https://misterppqx.github.io/reconnaissance/#revendication-envoyee?role=membre&etat=annuler) | Confirmation avant d'annuler : les évaluateurs sont prévenus, récit et preuves restent en brouillon. |
| E25 | Mon profil et mes badges | Aucun badge (état vide) | [`#mes-badges?etat=vide`](https://misterppqx.github.io/reconnaissance/#mes-badges?role=membre&etat=vide) | Profil sans aucun badge (cas d'un compte créé pour lancer un pod, ou d'une personne qui a quitté son pod) : on explique et on propose un pas. |
| E26 | Mon profil et mes badges | Badge révoqué ou expiré (vu par la ou le titulaire) | [`#mes-badges?etat=revoque`](https://misterppqx.github.io/reconnaissance/#mes-badges?role=membre&etat=revoque) | La ou le titulaire voit ses badges révoqués ou expirés barrés, avec la date, le motif et l'action possible (contacter l'animation, renouveler). Ils ne vérifient plus. |
| E27 | Partager et exporter un badge | Export vers le portefeuille échoué | [`#partage?etat=export-echoue`](https://misterppqx.github.io/reconnaissance/#partage?role=membre&badge=membre&etat=export-echoue) | Le portefeuille choisi ne répond pas : rien n'est perdu, on propose de réessayer ou de télécharger le fichier pour l'importer à la main. |
| E28 | Partager et exporter un badge | Rendre le badge privé | [`#partage?etat=prive`](https://misterppqx.github.io/reconnaissance/#partage?role=membre&badge=membre&etat=prive) | La ou le titulaire masque la page publique de son badge. Le lien public affiche alors « badge non public » ; un export déjà fait reste valable dans le portefeuille. |
| E29 | Page publique du badge (visiteur : 1/2) | Badge expiré (page publique) | [`#badge-public?etat=expire`](https://misterppqx.github.io/reconnaissance/#badge-public?role=visiteur&etat=expire) | Badge à durée de validité dépassée : la page le dit (dates), il ne vérifie plus comme valide, et indique que la ou le titulaire peut le renouveler. |
| E30 | Page publique du badge (visiteur : 1/2) | Badge rendu privé (page publique) | [`#badge-public?etat=prive`](https://misterppqx.github.io/reconnaissance/#badge-public?role=visiteur&etat=prive) | La ou le titulaire a masqué la page publique : on ne montre rien du badge ni de la personne, et on explique comment vérifier un fichier reçu. |
| E31 | Page publique du badge (visiteur : 1/2) | Vérification échouée | [`#badge-public?etat=verif-echouee`](https://misterppqx.github.io/reconnaissance/#badge-public?role=visiteur&etat=verif-echouee) | La signature du badge ne correspond pas (fichier modifié, émetteur inconnu) : message clair, sans accuser la personne, et contact de l'émetteur. |
| E32 | Page publique du badge (visiteur : 1/2) | Masquer un endossement (titulaire) | [`#badge-public?etat=masquer`](https://misterppqx.github.io/reconnaissance/#badge-public?role=membre&badge=membre&etat=masquer) | La ou le titulaire peut masquer un endossement qu'il ou elle ne souhaite pas afficher. L'endosseur n'est pas prévenu ; on peut l'afficher à nouveau. |
| E33 | Endosser un badge (visiteur : 2/2) | Endosser en étant connecté·e (formulaire prérempli) | [`#endosser?etat=membre`](https://misterppqx.github.io/reconnaissance/#endosser?role=eval&badge=membre&etat=membre) | Une personne membre connectée (ici Dominique) endosse le badge de Camille : nom, structure et e-mail viennent du compte, pas de confirmation par e-mail. Publication immédiate. |
| E34 | Notifications | Aucune notification | [`#notifications?etat=vide`](https://misterppqx.github.io/reconnaissance/#notifications?role=membre&etat=vide) | État vide : on explique ce qui arrivera ici et on renvoie vers les préférences. |
| E35 | Paramètres et données | Quitter un pod (confirmation) | [`#parametres?etat=quitter`](https://misterppqx.github.io/reconnaissance/#parametres?role=membre&etat=quitter) | Confirmation avant de quitter un pod : les badges obtenus restent, les revendications en cours sont annulées. |
| E36 | Paramètres et données | Supprimer son compte (confirmation) | [`#parametres?etat=supprimer`](https://misterppqx.github.io/reconnaissance/#parametres?role=membre&etat=supprimer) | Confirmation avant suppression du compte, avec rappel d'exporter ses badges. |
| E37 | Paramètres et données | Export des données prêt | [`#parametres?etat=export`](https://misterppqx.github.io/reconnaissance/#parametres?role=membre&etat=export) | L'archive RGPD est prête : lien de téléchargement valable 7 jours, contenu de l'archive. |
| E38 | Créer un pod | Nom de pod déjà pris | [`#creer-pod?etat=nom-pris`](https://misterppqx.github.io/reconnaissance/#creer-pod?role=anim&etat=nom-pris) | Le nom choisi est déjà utilisé par un autre pod : message sous le champ, suggestion, on ne passe pas à l'étape suivante. |
| E39 | Créer un pod | Brouillon de pod repris | [`#creer-pod?etat=brouillon`](https://misterppqx.github.io/reconnaissance/#creer-pod?role=anim&etat=brouillon) | L'assistant enregistre chaque étape : en revenant, on reprend à l'étape où on s'était arrêté·e, ou on repart de zéro. |
| E40 | Paramètres du pod | Paramètres enregistrés | [`#pod-parametres?etat=ok`](https://misterppqx.github.io/reconnaissance/#pod-parametres?role=anim&etat=ok) | Confirmation après enregistrement ; si la mission ou la visibilité a changé, les membres reçoivent une notification. |
| E41 | Inviter des membres | Adresse déjà membre | [`#inviter?etat=deja-membre`](https://misterppqx.github.io/reconnaissance/#inviter?role=anim&etat=deja-membre) | Une adresse saisie est déjà membre du pod : rien n'est envoyé pour elle, on propose plutôt de l'inviter à revendiquer un badge. |
| E42 | Inviter des membres | Invitation déjà en attente | [`#inviter?etat=en-attente`](https://misterppqx.github.io/reconnaissance/#inviter?role=anim&etat=en-attente) | L'adresse a déjà une invitation en attente : on ne l'envoie pas deux fois. On peut la relancer ou la révoquer. La liste des invitations en attente est visible. |
| E43 | Campagne CSV : vérifier et envoyer | Fichier illisible ou colonnes manquantes | [`#campagne?etat=illisible`](https://misterppqx.github.io/reconnaissance/#campagne?role=anim&etat=illisible) | Le fichier n'est pas un CSV lisible, ou la colonne email manque : on dit laquelle, et on propose le modèle. |
| E44 | Campagne CSV : vérifier et envoyer | Plus de 500 lignes | [`#campagne?etat=trop-de-lignes`](https://misterppqx.github.io/reconnaissance/#campagne?role=anim&etat=trop-de-lignes) | Au-delà de 500 destinataires par lot, on demande de découper le fichier (limite anti-spam et lisibilité du suivi). |
| E45 | Campagne CSV : vérifier et envoyer | Aucune ligne valide | [`#campagne?etat=aucune-ligne`](https://misterppqx.github.io/reconnaissance/#campagne?role=anim&etat=aucune-ligne) | Toutes les lignes sont invalides ou déjà membres : rien à envoyer. On montre les premières erreurs pour corriger. |
| E46 | Membres et rôles | Retirer un rôle (confirmation) | [`#membres?etat=retirer-role`](https://misterppqx.github.io/reconnaissance/#membres?role=anim&etat=retirer-role) | Retirer un rôle revient à révoquer le badge de rôle : les droits liés disparaissent, la personne reste membre et est prévenue avec le motif. |
| E47 | Membres et rôles | Retirer un membre (confirmation) | [`#membres?etat=retirer-membre`](https://misterppqx.github.io/reconnaissance/#membres?role=anim&etat=retirer-membre) | Retirer une personne du pod : ses badges déjà délivrés restent à elle et vérifiables ; ses revendications en cours sont annulées ; elle est prévenue. |
| E48 | Membres et rôles | Dernier·e animateur·rice qui veut partir | [`#membres?etat=dernier-anim`](https://misterppqx.github.io/reconnaissance/#membres?role=anim&etat=dernier-anim) | La dernière personne qui détient le badge Animateur·rice ne peut pas quitter le pod sans désigner quelqu'un : le pod ne reste jamais sans animation. |
| E49 | Bibliothèque des badges du pod | Pod sans badge | [`#badges-bibliotheque?etat=vide`](https://misterppqx.github.io/reconnaissance/#badges-bibliotheque?role=anim&etat=vide) | Bibliothèque d'un pod neuf : seul le badge Membre existe. Une action principale : créer le premier badge, en mode rapide. |
| E50 | Créer un badge : mode rapide | Champ manquant ou nom en doublon | [`#badge-rapide?etat=erreur`](https://misterppqx.github.io/reconnaissance/#badge-rapide?role=anim&etat=erreur) | Erreurs à la publication rapide : critères vides, nom déjà utilisé par un badge du pod. Messages sous les champs, rien n'est perdu. |
| E51 | Créer un badge · 1. Identité | Erreur de validation dans l'assistant | [`#creer-badge?etat=erreur`](https://misterppqx.github.io/reconnaissance/#creer-badge?role=anim&etat=erreur) | À chaque étape, les champs obligatoires sont vérifiés avant de passer à la suivante : message sous le champ, focus dessus. |
| E52 | Créer un badge · 1. Identité | Quitter l'assistant sans enregistrer | [`#creer-badge?etat=quitter`](https://misterppqx.github.io/reconnaissance/#creer-badge?role=anim&etat=quitter) | Confirmation quand on quitte l'assistant avec des modifications : enregistrer en brouillon, quitter sans enregistrer, ou continuer. |
| E53 | Créer un badge · 4. Revue | Revue impossible : aucun pair habilité | [`#cb-revue?etat=aucun-pair`](https://misterppqx.github.io/reconnaissance/#cb-revue?role=anim&etat=aucun-pair) | La règle de revue choisie ne laisse personne pour examiner (badge requis sans détenteur) : on le dit avant la publication et on propose des solutions. |
| E54 | Gérer un badge publié | Modifier un badge déjà délivré | [`#badge-gere?etat=modifier`](https://misterppqx.github.io/reconnaissance/#badge-gere?role=anim&badge=couverts&etat=modifier) | Avertissement avant de modifier un badge qui a des détenteurs : nouvelle version, les badges délivrés gardent la leur, possibilité de prévenir les détenteurs. |
| E55 | Gérer un badge publié | Archiver un badge (confirmation) | [`#badge-gere?etat=archiver`](https://misterppqx.github.io/reconnaissance/#badge-gere?role=anim&badge=couverts&etat=archiver) | Confirmation avant archivage : les détenteurs le gardent, plus personne ne peut le revendiquer, les revendications en cours sont annulées. Réversible. |
| E56 | Révoquer un badge délivré | Confirmer la révocation | [`#revoquer?etat=confirmer`](https://misterppqx.github.io/reconnaissance/#revoquer?role=anim&badge=couverts&etat=confirmer) | Dernière confirmation, avec le récapitulatif : personne, motif public, conséquences. Irréversible. |
| E57 | Examiner une revendication | Revendication déjà traitée par une autre personne | [`#revue?etat=traitee`](https://misterppqx.github.io/reconnaissance/#revue?role=eval&etat=traitee) | Deux évaluateurs ouvrent la même revendication : quand la décision est déjà prise, on le dit et on passe à la suivante, sans perdre le commentaire saisi. |
| E58 | Examiner une revendication | Conflit d'intérêt : se retirer | [`#revue?etat=conflit`](https://misterppqx.github.io/reconnaissance/#revue?role=eval&etat=conflit) | L'évaluateur·rice déclare un lien avec la personne (même structure, famille, tutorat) et se retire : la revendication est proposée à une autre personne habilitée, sans délai pour le demandeur. |

## Licence

EUPL 1.2 (à confirmer).
