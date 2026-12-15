# Import des écrans dans Figma

Liste des URL du prototype à importer dans Figma avec le plugin **html.to.design** (une URL par écran). Chaque URL fixe le rôle simulé et masque le tiroir « Écrans ». Version tableur : [`figma-urls.csv`](figma-urls.csv).

## Procédure

1. Dans Figma, ouvrez le fichier de destination, puis *Plugins › html.to.design* (à installer depuis la communauté Figma s'il ne l'est pas).
2. Collez une URL de la liste ci-dessous et lancez l'import. Si votre version du plugin accepte plusieurs URL à la fois, copiez directement la colonne `url` du CSV.
3. Choisissez la largeur d'écran proposée par le plugin : 1440 px pour l'ordinateur et, si besoin, environ 390 px pour le mobile (le prototype s'adapte).
4. Rangez chaque groupe d'écrans sur sa page Figma (les groupes sont ceux de l'index du prototype).

Les URL utilisent le site GitHub Pages, qui suit la branche `main`. Après chaque fusion, réimportez les écrans modifiés.

## Paramètres d'URL

Ajoutés après l'identifiant de l'écran : `#ecran?role=…&badge=…&capture=1`.

| Paramètre | Valeurs | Effet |
|---|---|---|
| `role` | `invite`, `membre`, `eval`, `anim`, `gard`, `visiteur` | Rôle simulé et personne affichée (Sacha, Camille, Dominique, Alix, Noé, Claude) |
| `badge` | identifiant d'un badge (`couverts`, `membre`, `sols`…) | Badge affiché sur les écrans de fiche, revendication, partage, page publique |
| `etat` | identifiant d'un état | Ouvre un état de l'écran (cas vide, erreur, confirmation) |
| `claim` | `1` | Crée une revendication en cours pour le badge choisi (écran de suivi) |
| `capture` | `1` | Masque le bouton et le tiroir « Écrans », les messages flottants et les animations |

## Les 80 écrans

| N° | Écran | Groupe | Rôle | URL |
|---|---|---|---|---|
| 01 | **1. Invitation** `#invitation` | Recevoir un premier badge (parcours court) | Invité·e (Sacha) | <https://misterppqx.github.io/reconnaissance/#invitation?role=invite&capture=1> |
| 02 | **Invitation déclinée** `#refus` | Recevoir un premier badge (parcours court) | Invité·e (Sacha) | <https://misterppqx.github.io/reconnaissance/#refus?role=invite&capture=1> |
| 03 | **Compléter son profil** `#profil-init` | Après le badge (facultatif) | Invité·e (Sacha) | <https://misterppqx.github.io/reconnaissance/#profil-init?role=invite&capture=1> |
| 04 | **2. E-mail et consentement** `#connexion` | Recevoir un premier badge (parcours court) | Invité·e (Sacha) | <https://misterppqx.github.io/reconnaissance/#connexion?role=invite&capture=1> |
| 05 | **3. Lien magique ou code** `#verif-email` | Recevoir un premier badge (parcours court) | Invité·e (Sacha) | <https://misterppqx.github.io/reconnaissance/#verif-email?role=invite&capture=1> |
| 06 | **Badge reçu** `#bienvenue` | Recevoir un premier badge (parcours court) | Invité·e (Sacha) | <https://misterppqx.github.io/reconnaissance/#bienvenue?role=invite&capture=1> |
| 07 | **Mon espace** `#accueil` | Espace membre | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#accueil?role=membre&capture=1> |
| 08 | **Page du pod** `#pod` | Espace membre | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#pod?role=membre&capture=1> |
| 09 | **Fiche badge** `#badge` | Revendication | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#badge?role=membre&badge=couverts&capture=1> |
| 10 | **Revendiquer un badge** `#revendiquer` | Revendication | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#revendiquer?role=membre&badge=couverts&capture=1> |
| 11 | **Suivi de la revendication** `#revendication-envoyee` | Revendication | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#revendication-envoyee?role=membre&badge=couverts&claim=1&capture=1> |
| 12 | **Mon profil et mes badges** `#mes-badges` | Portefeuille et partage | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#mes-badges?role=membre&capture=1> |
| 13 | **Partager et exporter un badge** `#partage` | Portefeuille et partage | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#partage?role=membre&badge=membre&capture=1> |
| 14 | **Documenter mon badge** `#documenter` | Portefeuille et partage | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#documenter?role=membre&badge=membre&capture=1> |
| 15 | **Page publique du badge (visiteur : 1/2)** `#badge-public` | Portefeuille et partage | Visiteur·se sans compte (Claude) | <https://misterppqx.github.io/reconnaissance/#badge-public?role=visiteur&badge=membre&capture=1> |
| 16 | **Endosser un badge (visiteur : 2/2)** `#endosser` | Portefeuille et partage | Visiteur·se sans compte (Claude) | <https://misterppqx.github.io/reconnaissance/#endosser?role=visiteur&badge=membre&capture=1> |
| 17 | **Carte des membres** `#carte` | Espace membre | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#carte?role=membre&capture=1> |
| 18 | **Ma localisation** `#ma-localisation` | Espace membre | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#ma-localisation?role=membre&capture=1> |
| 19 | **Choisir mes attributs** `#mes-mots-cles` | Se relier par attributs | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#mes-mots-cles?role=membre&capture=1> |
| 20 | **Un attribut : personnes et badges** `#mot-cle` | Se relier par attributs | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#mot-cle?role=membre&capture=1> |
| 21 | **Profil d'un membre** `#membre` | Se relier par attributs | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#membre?role=membre&capture=1> |
| 22 | **Gérer les attributs du pod (rôle requis)** `#mots-cles-gestion` | Se relier par attributs | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#mots-cles-gestion?role=anim&capture=1> |
| 23 | **Badge d'événement : QR code** `#evenement-qr` | Animation (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#evenement-qr?role=anim&capture=1> |
| 24 | **Badge d'événement : participant·e** `#evenement` | Recevoir un premier badge (parcours court) | Invité·e (Sacha) | <https://misterppqx.github.io/reconnaissance/#evenement?role=invite&capture=1> |
| 25 | **Badge d'événement reçu** `#evenement-recu` | Recevoir un premier badge (parcours court) | Invité·e (Sacha) | <https://misterppqx.github.io/reconnaissance/#evenement-recu?role=invite&capture=1> |
| 26 | **Glossaire** `#glossaire` | Aide | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#glossaire?role=membre&capture=1> |
| 27 | **Notifications** `#notifications` | Espace membre | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#notifications?role=membre&capture=1> |
| 28 | **Paramètres et données** `#parametres` | Espace membre | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#parametres?role=membre&capture=1> |
| 29 | **File des revues** `#revues` | Revue (rôle requis) | Évaluateur·rice (Dominique) | <https://misterppqx.github.io/reconnaissance/#revues?role=eval&capture=1> |
| 30 | **Examiner une revendication** `#revue` | Revue (rôle requis) | Évaluateur·rice (Dominique) | <https://misterppqx.github.io/reconnaissance/#revue?role=eval&capture=1> |
| 31 | **Créer un pod** `#creer-pod` | Animation (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#creer-pod?role=anim&capture=1> |
| 32 | **Bibliothèque des badges du pod** `#badges-bibliotheque` | Créer et gérer un badge (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#badges-bibliotheque?role=anim&capture=1> |
| 33 | **Créer un badge : mode rapide** `#badge-rapide` | Créer et gérer un badge (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#badge-rapide?role=anim&capture=1> |
| 34 | **Créer un badge · 1. Identité** `#creer-badge` | Créer et gérer un badge (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#creer-badge?role=anim&capture=1> |
| 35 | **Créer un badge · 2. Visuel** `#cb-visuel` | Créer et gérer un badge (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#cb-visuel?role=anim&capture=1> |
| 36 | **Créer un badge · 3. Accès à la revendication** `#cb-acces` | Créer et gérer un badge (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#cb-acces?role=anim&capture=1> |
| 37 | **Créer un badge · 4. Revue** `#cb-revue` | Créer et gérer un badge (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#cb-revue?role=anim&capture=1> |
| 38 | **Créer un badge · 5. Preuves** `#cb-preuves` | Créer et gérer un badge (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#cb-preuves?role=anim&capture=1> |
| 39 | **Créer un badge · 6. Droits liés** `#cb-droits` | Créer et gérer un badge (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#cb-droits?role=anim&capture=1> |
| 40 | **Créer un badge · 7. Récapitulatif et publication** `#cb-recap` | Créer et gérer un badge (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#cb-recap?role=anim&capture=1> |
| 41 | **Gérer un badge publié** `#badge-gere` | Créer et gérer un badge (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#badge-gere?role=anim&capture=1> |
| 42 | **Écrire aux personnes concernées par un badge** `#badge-annonce` | Créer et gérer un badge (rôle requis) | Gardien·ne du badge (Noé) | <https://misterppqx.github.io/reconnaissance/#badge-annonce?role=gard&badge=couverts&capture=1> |
| 43 | **Inviter des membres** `#inviter` | Animation (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#inviter?role=anim&capture=1> |
| 44 | **Campagne CSV : vérifier et envoyer** `#campagne` | Animation (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#campagne?role=anim&capture=1> |
| 45 | **Membres et rôles** `#membres` | Animation (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#membres?role=anim&capture=1> |
| 46 | **MetaPods** `#metapods` | Espace membre | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#metapods?role=membre&capture=1> |
| 47 | **Invitation expirée** `#err-invitation` | États d'erreur | Invité·e (Sacha) | <https://misterppqx.github.io/reconnaissance/#err-invitation?role=invite&capture=1> |
| 48 | **Lien magique expiré** `#err-lien` | États d'erreur | Invité·e (Sacha) | <https://misterppqx.github.io/reconnaissance/#err-lien?role=invite&capture=1> |
| 49 | **Page introuvable** `#introuvable` | États d'erreur | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#introuvable?role=membre&capture=1> |
| 50 | **Badge révoqué (page publique)** `#badge-revoque` | États d'erreur | Visiteur·se sans compte (Claude) | <https://misterppqx.github.io/reconnaissance/#badge-revoque?role=visiteur&capture=1> |
| 51 | **Catalogue des états d'erreur** `#erreurs` | États d'erreur | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#erreurs?role=membre&capture=1> |
| 52 | **Page d'accueil (sans compte)** `#accueil-public` | Accueil public | Visiteur·se sans compte | <https://misterppqx.github.io/reconnaissance/#accueil-public?role=invite&capture=1> |
| 53 | **Se connecter** `#se-connecter` | Se connecter (compte existant) | Visiteur·se sans compte | <https://misterppqx.github.io/reconnaissance/#se-connecter?role=visiteur&capture=1> |
| 54 | **Lien de connexion envoyé** `#se-connecter-lien` | Se connecter (compte existant) | Visiteur·se sans compte | <https://misterppqx.github.io/reconnaissance/#se-connecter-lien?role=visiteur&capture=1> |
| 55 | **Mot de passe oublié** `#mot-de-passe-oublie` | Se connecter (compte existant) | Visiteur·se sans compte | <https://misterppqx.github.io/reconnaissance/#mot-de-passe-oublie?role=visiteur&capture=1> |
| 56 | **Nouveau mot de passe** `#nouveau-mot-de-passe` | Se connecter (compte existant) | Visiteur·se sans compte | <https://misterppqx.github.io/reconnaissance/#nouveau-mot-de-passe?role=visiteur&capture=1> |
| 57 | **Page publique du pod (sans compte)** `#pod-public` | Accueil public | Visiteur·se sans compte | <https://misterppqx.github.io/reconnaissance/#pod-public?role=visiteur&capture=1> |
| 59 | **Créer un compte (sans invitation)** `#creer-compte` | Compte et session | Visiteur·se sans compte (Claude) | <https://misterppqx.github.io/reconnaissance/#creer-compte?role=visiteur&capture=1> |
| 60 | **E-mail « pas de compte » (adresse inconnue)** `#mail-sans-compte` | Compte et session | Visiteur·se sans compte (Claude) | <https://misterppqx.github.io/reconnaissance/#mail-sans-compte?role=visiteur&capture=1> |
| 61 | **Trop de tentatives de connexion** `#trop-tentatives` | États d'erreur | Visiteur·se sans compte (Claude) | <https://misterppqx.github.io/reconnaissance/#trop-tentatives?role=visiteur&capture=1> |
| 62 | **Invitation : personne déjà connectée** `#invitation-acceptee` | Recevoir un premier badge (parcours court) | Invité·e (Sacha) | <https://misterppqx.github.io/reconnaissance/#invitation-acceptee?role=invite&capture=1> |
| 63 | **Invitation : déjà membre du pod** `#deja-membre` | Recevoir un premier badge (parcours court) | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#deja-membre?role=membre&capture=1> |
| 64 | **Invitation à revendiquer un badge précis** `#invitation-badge` | Recevoir un premier badge (parcours court) | Invité·e (Sacha) | <https://misterppqx.github.io/reconnaissance/#invitation-badge?role=invite&capture=1> |
| 65 | **Demander une invitation** `#demander-invitation` | Accueil public | Visiteur·se sans compte (Claude) | <https://misterppqx.github.io/reconnaissance/#demander-invitation?role=visiteur&capture=1> |
| 66 | **Accès refusé** `#acces-refuse` | États d'erreur | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#acces-refuse?role=membre&capture=1> |
| 67 | **Déconnexion** `#deconnexion` | Compte et session | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#deconnexion?role=membre&capture=1> |
| 68 | **Session expirée (brouillon conservé)** `#session-expiree` | Compte et session | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#session-expiree?role=membre&capture=1> |
| 69 | **Erreur serveur (500)** `#erreur-serveur` | États d'erreur | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#erreur-serveur?role=membre&capture=1> |
| 70 | **Maintenance** `#maintenance` | États d'erreur | Visiteur·se sans compte (Claude) | <https://misterppqx.github.io/reconnaissance/#maintenance?role=visiteur&capture=1> |
| 71 | **Revendication annulée** `#revendication-annulee` | Revendication | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#revendication-annulee?role=membre&capture=1> |
| 72 | **Compléter une revendication** `#complement` | Revendication | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#complement?role=membre&capture=1> |
| 73 | **Demander un endossement** `#demander-endossement` | Portefeuille et partage | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#demander-endossement?role=membre&badge=membre&capture=1> |
| 74 | **Demande d'endossement envoyée** `#endossement-demande` | Portefeuille et partage | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#endossement-demande?role=membre&capture=1> |
| 75 | **Mes demandes d'endossement** `#endossements-demandes` | Portefeuille et partage | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#endossements-demandes?role=membre&capture=1> |
| 76 | **Endosser : confirmer par e-mail** `#endossement-confirmer` | Portefeuille et partage | Visiteur·se sans compte (Claude) | <https://misterppqx.github.io/reconnaissance/#endossement-confirmer?role=visiteur&capture=1> |
| 77 | **Lien de confirmation d'endossement expiré** `#err-confirmation` | États d'erreur | Visiteur·se sans compte (Claude) | <https://misterppqx.github.io/reconnaissance/#err-confirmation?role=visiteur&capture=1> |
| 78 | **Pod créé** `#pod-cree` | Animation (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#pod-cree?role=anim&capture=1> |
| 79 | **Paramètres du pod** `#pod-parametres` | Animation (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#pod-parametres?role=anim&capture=1> |
| 80 | **Révoquer un badge délivré** `#revoquer` | Créer et gérer un badge (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#revoquer?role=anim&badge=couverts&capture=1> |
| 81 | **Badge révoqué : personne prévenue** `#revocation-faite` | Créer et gérer un badge (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#revocation-faite?role=anim&badge=couverts&capture=1> |
| V1 | **Page du pod (vue animation)** `#pod` | Espace membre | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#pod?role=anim&capture=1> |
| V2 | **Page publique du badge (vue titulaire)** `#badge-public` | Portefeuille et partage | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#badge-public?role=membre&badge=membre&capture=1> |
| V3 | **Endosser : blocage de son propre badge** `#endosser` | Portefeuille et partage | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#endosser?role=membre&badge=membre&capture=1> |
| V4 | **Gérer un badge (vue gardien·ne)** `#badge-gere` | Créer et gérer un badge (rôle requis) | Gardien·ne du badge (Noé) | <https://misterppqx.github.io/reconnaissance/#badge-gere?role=gard&badge=couverts&capture=1> |

## Les 58 états

Variantes d'un écran (cas vide, erreur, confirmation, droit insuffisant), ouvertes avec le paramètre `etat`.

| N° | Écran et état | Groupe | Rôle | URL |
|---|---|---|---|---|
| E01 | **Créer un compte (sans invitation) : Adresse déjà utilisée** `#creer-compte?etat=pris` | Compte et session | undefined | <https://misterppqx.github.io/reconnaissance/#creer-compte?etat=pris&capture=1> |
| E02 | **Badge reçu : Badge reçu, puis badge proposé** `#bienvenue?etat=badge` | Recevoir un premier badge (parcours court) | Invité·e (Sacha) | <https://misterppqx.github.io/reconnaissance/#bienvenue?role=invite&etat=badge&capture=1> |
| E03 | **Demander une invitation : Demande envoyée** `#demander-invitation?etat=envoyee` | Accueil public | Visiteur·se sans compte (Claude) | <https://misterppqx.github.io/reconnaissance/#demander-invitation?role=visiteur&etat=envoyee&capture=1> |
| E04 | **Accès refusé : Écran réservé à un rôle** `#acces-refuse?etat=role` | États d'erreur | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#acces-refuse?role=membre&etat=role&capture=1> |
| E05 | **Accès refusé : Demande de rôle envoyée** `#acces-refuse?etat=role-demande` | États d'erreur | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#acces-refuse?role=membre&etat=role-demande&capture=1> |
| E06 | **Mon espace : Mon espace d'un nouveau membre** `#accueil?etat=vide` | Espace membre | Invité·e (Sacha) | <https://misterppqx.github.io/reconnaissance/#accueil?role=invite&etat=vide&capture=1> |
| E07 | **Mon espace : Mon espace : membre de plusieurs pods** `#accueil?etat=multi` | Espace membre | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#accueil?role=membre&etat=multi&capture=1> |
| E08 | **Page du pod : Pod sans badge ni activité** `#pod?etat=vide` | Espace membre | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#pod?role=membre&etat=vide&capture=1> |
| E09 | **Page du pod : Pod vu sans être membre (connecté·e)** `#pod?etat=non-membre` | Espace membre | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#pod?role=membre&etat=non-membre&capture=1> |
| E10 | **Choisir mes attributs : Pod sans attribut officiel** `#mes-mots-cles?etat=sans-officiel` | Se relier par attributs | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#mes-mots-cles?role=membre&etat=sans-officiel&capture=1> |
| E11 | **Choisir mes attributs : Attribut proposé qui existe déjà** `#mes-mots-cles?etat=doublon` | Se relier par attributs | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#mes-mots-cles?role=membre&etat=doublon&capture=1> |
| E12 | **Fiche badge : Badge déjà détenu** `#badge?etat=detenu` | Revendication | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#badge?role=membre&etat=detenu&capture=1> |
| E13 | **Fiche badge : Revendication en cours** `#badge?etat=en-cours` | Revendication | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#badge?role=membre&etat=en-cours&capture=1> |
| E14 | **Fiche badge : Badge archivé** `#badge?etat=archive` | Revendication | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#badge?role=membre&etat=archive&capture=1> |
| E15 | **Revendiquer un badge : Brouillon repris** `#revendiquer?etat=brouillon` | Revendication | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#revendiquer?role=membre&badge=couverts&etat=brouillon&capture=1> |
| E16 | **Revendiquer un badge : Aucun pair habilité disponible** `#revendiquer?etat=aucun-pair` | Revendication | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#revendiquer?role=membre&badge=couverts&etat=aucun-pair&capture=1> |
| E17 | **Revendiquer un badge : Pas assez de preuves** `#revendiquer?etat=preuves-min` | Revendication | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#revendiquer?role=membre&badge=couverts&etat=preuves-min&capture=1> |
| E18 | **Documenter mon badge : Modifier ou retirer une preuve** `#documenter?etat=modifier` | Portefeuille et partage | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#documenter?role=membre&etat=modifier&capture=1> |
| E19 | **Documenter mon badge : Lien devenu inaccessible** `#documenter?etat=lien-mort` | Portefeuille et partage | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#documenter?role=membre&etat=lien-mort&capture=1> |
| E20 | **Documenter mon badge : Aucun élément public** `#documenter?etat=prive` | Portefeuille et partage | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#documenter?role=membre&etat=prive&capture=1> |
| E21 | **Suivi de la revendication : Complément demandé** `#revendication-envoyee?etat=complement` | Revendication | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#revendication-envoyee?role=membre&etat=complement&capture=1> |
| E22 | **Suivi de la revendication : Revendication non validée** `#revendication-envoyee?etat=refus` | Revendication | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#revendication-envoyee?role=membre&etat=refus&capture=1> |
| E23 | **Suivi de la revendication : Revue en attente depuis longtemps** `#revendication-envoyee?etat=attente` | Revendication | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#revendication-envoyee?role=membre&etat=attente&capture=1> |
| E24 | **Suivi de la revendication : Annuler une revendication** `#revendication-envoyee?etat=annuler` | Revendication | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#revendication-envoyee?role=membre&etat=annuler&capture=1> |
| E25 | **Mon profil et mes badges : Aucun badge (état vide)** `#mes-badges?etat=vide` | Portefeuille et partage | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#mes-badges?role=membre&etat=vide&capture=1> |
| E26 | **Mon profil et mes badges : Badge révoqué ou expiré (vu par la ou le titulaire)** `#mes-badges?etat=revoque` | Portefeuille et partage | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#mes-badges?role=membre&etat=revoque&capture=1> |
| E27 | **Partager et exporter un badge : Export vers le portefeuille échoué** `#partage?etat=export-echoue` | Portefeuille et partage | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#partage?role=membre&badge=membre&etat=export-echoue&capture=1> |
| E28 | **Partager et exporter un badge : Rendre le badge privé** `#partage?etat=prive` | Portefeuille et partage | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#partage?role=membre&badge=membre&etat=prive&capture=1> |
| E29 | **Page publique du badge (visiteur : 1/2) : Badge expiré (page publique)** `#badge-public?etat=expire` | Portefeuille et partage | Visiteur·se sans compte (Claude) | <https://misterppqx.github.io/reconnaissance/#badge-public?role=visiteur&etat=expire&capture=1> |
| E30 | **Page publique du badge (visiteur : 1/2) : Badge rendu privé (page publique)** `#badge-public?etat=prive` | Portefeuille et partage | Visiteur·se sans compte (Claude) | <https://misterppqx.github.io/reconnaissance/#badge-public?role=visiteur&etat=prive&capture=1> |
| E31 | **Page publique du badge (visiteur : 1/2) : Vérification échouée** `#badge-public?etat=verif-echouee` | Portefeuille et partage | Visiteur·se sans compte (Claude) | <https://misterppqx.github.io/reconnaissance/#badge-public?role=visiteur&etat=verif-echouee&capture=1> |
| E32 | **Page publique du badge (visiteur : 1/2) : Masquer un endossement (titulaire)** `#badge-public?etat=masquer` | Portefeuille et partage | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#badge-public?role=membre&badge=membre&etat=masquer&capture=1> |
| E33 | **Endosser un badge (visiteur : 2/2) : Endosser en étant connecté·e (formulaire prérempli)** `#endosser?etat=membre` | Portefeuille et partage | Évaluateur·rice (Dominique) | <https://misterppqx.github.io/reconnaissance/#endosser?role=eval&badge=membre&etat=membre&capture=1> |
| E34 | **Notifications : Aucune notification** `#notifications?etat=vide` | Espace membre | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#notifications?role=membre&etat=vide&capture=1> |
| E35 | **Paramètres et données : Quitter un pod (confirmation)** `#parametres?etat=quitter` | Espace membre | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#parametres?role=membre&etat=quitter&capture=1> |
| E36 | **Paramètres et données : Supprimer son compte (confirmation)** `#parametres?etat=supprimer` | Espace membre | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#parametres?role=membre&etat=supprimer&capture=1> |
| E37 | **Paramètres et données : Export des données prêt** `#parametres?etat=export` | Espace membre | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#parametres?role=membre&etat=export&capture=1> |
| E38 | **Créer un pod : Nom de pod déjà pris** `#creer-pod?etat=nom-pris` | Animation (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#creer-pod?role=anim&etat=nom-pris&capture=1> |
| E39 | **Créer un pod : Brouillon de pod repris** `#creer-pod?etat=brouillon` | Animation (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#creer-pod?role=anim&etat=brouillon&capture=1> |
| E40 | **Paramètres du pod : Paramètres enregistrés** `#pod-parametres?etat=ok` | Animation (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#pod-parametres?role=anim&etat=ok&capture=1> |
| E41 | **Inviter des membres : Adresse déjà membre** `#inviter?etat=deja-membre` | Animation (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#inviter?role=anim&etat=deja-membre&capture=1> |
| E42 | **Inviter des membres : Invitation déjà en attente** `#inviter?etat=en-attente` | Animation (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#inviter?role=anim&etat=en-attente&capture=1> |
| E43 | **Campagne CSV : vérifier et envoyer : Fichier illisible ou colonnes manquantes** `#campagne?etat=illisible` | Animation (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#campagne?role=anim&etat=illisible&capture=1> |
| E44 | **Campagne CSV : vérifier et envoyer : Plus de 500 lignes** `#campagne?etat=trop-de-lignes` | Animation (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#campagne?role=anim&etat=trop-de-lignes&capture=1> |
| E45 | **Campagne CSV : vérifier et envoyer : Aucune ligne valide** `#campagne?etat=aucune-ligne` | Animation (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#campagne?role=anim&etat=aucune-ligne&capture=1> |
| E46 | **Membres et rôles : Retirer un rôle (confirmation)** `#membres?etat=retirer-role` | Animation (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#membres?role=anim&etat=retirer-role&capture=1> |
| E47 | **Membres et rôles : Retirer un membre (confirmation)** `#membres?etat=retirer-membre` | Animation (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#membres?role=anim&etat=retirer-membre&capture=1> |
| E48 | **Membres et rôles : Dernier·e animateur·rice qui veut partir** `#membres?etat=dernier-anim` | Animation (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#membres?role=anim&etat=dernier-anim&capture=1> |
| E49 | **Bibliothèque des badges du pod : Pod sans badge** `#badges-bibliotheque?etat=vide` | Créer et gérer un badge (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#badges-bibliotheque?role=anim&etat=vide&capture=1> |
| E50 | **Créer un badge : mode rapide : Champ manquant ou nom en doublon** `#badge-rapide?etat=erreur` | Créer et gérer un badge (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#badge-rapide?role=anim&etat=erreur&capture=1> |
| E51 | **Créer un badge · 1. Identité : Erreur de validation dans l'assistant** `#creer-badge?etat=erreur` | Créer et gérer un badge (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#creer-badge?role=anim&etat=erreur&capture=1> |
| E52 | **Créer un badge · 1. Identité : Quitter l'assistant sans enregistrer** `#creer-badge?etat=quitter` | Créer et gérer un badge (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#creer-badge?role=anim&etat=quitter&capture=1> |
| E53 | **Créer un badge · 4. Revue : Revue impossible : aucun pair habilité** `#cb-revue?etat=aucun-pair` | Créer et gérer un badge (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#cb-revue?role=anim&etat=aucun-pair&capture=1> |
| E54 | **Gérer un badge publié : Modifier un badge déjà délivré** `#badge-gere?etat=modifier` | Créer et gérer un badge (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#badge-gere?role=anim&badge=couverts&etat=modifier&capture=1> |
| E55 | **Gérer un badge publié : Archiver un badge (confirmation)** `#badge-gere?etat=archiver` | Créer et gérer un badge (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#badge-gere?role=anim&badge=couverts&etat=archiver&capture=1> |
| E56 | **Révoquer un badge délivré : Confirmer la révocation** `#revoquer?etat=confirmer` | Créer et gérer un badge (rôle requis) | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#revoquer?role=anim&badge=couverts&etat=confirmer&capture=1> |
| E57 | **Examiner une revendication : Revendication déjà traitée par une autre personne** `#revue?etat=traitee` | Revue (rôle requis) | Évaluateur·rice (Dominique) | <https://misterppqx.github.io/reconnaissance/#revue?role=eval&etat=traitee&capture=1> |
| E58 | **Examiner une revendication : Conflit d'intérêt : se retirer** `#revue?etat=conflit` | Revue (rôle requis) | Évaluateur·rice (Dominique) | <https://misterppqx.github.io/reconnaissance/#revue?role=eval&etat=conflit&capture=1> |

Les lignes V1 à V4 sont des variantes du même écran vu par un autre rôle ; les lignes E sont les états des écrans.

L'index des écrans (`#index`) n'est pas listé : c'est un outil de navigation du prototype, pas un écran de la plateforme.
