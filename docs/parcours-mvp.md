# Reconnaissance · carte des parcours du MVP

14 décembre 2026 · version de travail

Le MVP se parcourt par trois portes d'entrée et deux profils. Chaque parcours enchaîne les 36 briques validées dans [mvp-perimetre.md](mvp-perimetre.md) (codes A, H et C). Dans les schémas, un cadre plein existe déjà dans le prototype, un cadre en pointillé est à ajouter, et un cadre rouge est une erreur ou un refus.

## Vue d'ensemble

![Trois portes d'entrée mènent aux deux profils](parcours/1-vue-ensemble.png)

La page d'accueil générale et l'invitation passent par la connexion ; le lien public d'un badge s'ouvre sans compte. Les notifications et les e-mails ramènent directement à l'écran concerné, après connexion si besoin. Toute page ouverte sans le droit requis mène à l'écran Accès refusé.

## Détenteur·rice : obtenir un badge

![Une revendication finit délivrée, à compléter ou non validée](parcours/2-obtenir-un-badge.png)

Le prototype ne montre aujourd'hui que la branche « validée ». Il faut ajouter la demande de complément (qui réutilise la brique Déposer une preuve, H6), la non-validation avec son commentaire, les trois cas où la revendication est impossible, la reprise d'un brouillon et la relance quand la revue tarde.

## Détenteur·rice : faire reconnaître et partager

![L'endossement passe toujours par la page publique du badge](parcours/3-reconnaitre-et-partager.png)

La demande d'endossement (H11) et la confirmation par e-mail de la personne qui endosse sont à ajouter. Trois branches manquent aussi, sans case dans le schéma : l'export Open Badges qui échoue (H10), le badge rendu privé, qui masque la page publique (H10, H13), et l'endossement que la ou le titulaire choisit de masquer (H12).

## Créateur·rice : lancer un pod

![Un pod prêt à vivre : compte, pod, premier badge, invitations](parcours/4-lancer-un-pod.png)

Ce parcours part de la page d'accueil, qui n'existe pas encore. Les personnes invitées rejoignent ensuite le pod par le parcours court (A4) et apparaissent dans Membres et rôles. La création d'un badge a ses propres erreurs : champ obligatoire manquant, nom en doublon, revue impossible faute de pair habilité (C7, C8).

## Créateur·rice : faire vivre un badge

![Faire vivre un badge : examiner, gérer, révoquer](parcours/5-faire-vivre-un-badge.png)

La révocation d'un badge délivré (C10) n'existe aujourd'hui que vue de la page publique : il manque l'action, sa confirmation et la notification à la personne. La ou le gardien·ne voit le même écran de gestion que l'animation, sans pouvoir désigner d'autres gardien·nes ni changer la catégorie.

## Briques partagées

Ces neuf briques reviennent dans plusieurs parcours. Ce sont elles à isoler en premier comme composants du prototype, pour qu'une correction de texte ou d'écran se répercute partout.

| Brique | Parcours qui la réutilisent |
| --- | --- |
| H6 Déposer une preuve | Revendiquer, répondre à une demande de complément, documenter un badge |
| A2 Se connecter | Page d'accueil, page publique d'un pod, invitation d'une personne déjà inscrite (« Déjà un compte ? »), lien d'une notification ou d'un e-mail |
| A6 Accès refusé | Écran d'animation sans badge de rôle, pod privé, revue sans habilitation |
| H13 Page publique du badge | Partager, demander un endossement, endosser, badge révoqué ou rendu privé |
| H12 Endosser | Visiteur·se sans compte, membre connecté (formulaire prérempli) |
| C3 Inviter une personne | Créer un pod (étape 6), gérer un badge (inviter à revendiquer), membres et rôles (attribuer un rôle) |
| C7 et C8 Créer un badge | Lancer un pod, bibliothèque des badges, dupliquer un badge |
| C11 Décision de revue | Examiner côté évaluateur·rice, suivre sa revendication côté titulaire (H7) |
| H14 Notifications | Invitation, décision de revue, demande de complément, endossement reçu, révocation |

Prochaine étape proposée : restructurer le prototype autour de ces briques et ajouter les écrans en pointillé, avec la relecture des textes, dans une pull request à relire.
