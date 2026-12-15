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
| `claim` | `1` | Crée une revendication en cours pour le badge choisi (écran de suivi) |
| `capture` | `1` | Masque le bouton et le tiroir « Écrans », les messages flottants et les animations |

## Les 57 écrans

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
| V1 | **Page du pod (vue animation)** `#pod` | Espace membre | Animateur·rice (Alix) | <https://misterppqx.github.io/reconnaissance/#pod?role=anim&capture=1> |
| V2 | **Page publique du badge (vue titulaire)** `#badge-public` | Portefeuille et partage | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#badge-public?role=membre&badge=membre&capture=1> |
| V3 | **Endosser : blocage de son propre badge** `#endosser` | Portefeuille et partage | Membre (Camille) | <https://misterppqx.github.io/reconnaissance/#endosser?role=membre&badge=membre&capture=1> |
| V4 | **Gérer un badge (vue gardien·ne)** `#badge-gere` | Créer et gérer un badge (rôle requis) | Gardien·ne du badge (Noé) | <https://misterppqx.github.io/reconnaissance/#badge-gere?role=gard&badge=couverts&capture=1> |

Les lignes V1 à V4 sont des variantes du même écran vu par un autre rôle.

L'index des écrans (`#index`) n'est pas listé : c'est un outil de navigation du prototype, pas un écran de la plateforme.
