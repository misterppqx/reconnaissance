# Reconnaissance · périmètre du MVP

14 décembre 2026 · version de travail, source : document Claude « Reconnaissance · périmètre du MVP »

Le MVP compte 36 briques fonctionnelles, validées par Gro le 14 décembre 2026. Elles servent de base à la carte des parcours. 31 existent déjà au moins en partie dans le prototype ; presque toutes ont des branches à ajouter (erreurs, refus, cas vides, droits insuffisants).

## Comment lire cette liste

Chaque ligne est une brique : une fonctionnalité courte, réutilisable d'un parcours à l'autre. Par exemple, « Déposer une preuve » sert à la revendication, à la demande de complément et à la documentation d'un badge.

- **Deux profils** structurent la liste : la ou le détenteur·rice de badge (Sacha, Camille) et la ou le créateur·rice de pod ou de badge (Alix, Noé). L'évaluateur·rice (Dominique) et le visiteur sans compte (Claude Petit) sont rattachés au profil le plus proche, à confirmer plus bas.
- **Écrans existants** renvoie aux adresses du prototype (`#revendiquer`…).
- **Branches à ajouter** liste les écrans ou états manquants : erreurs, refus, cas vides, droits insuffisants. Ce sont eux qui rendront la maquette complète.
- La colonne **Décision** se modifie directement dans le tableau (MVP, À trancher, Hors MVP). MVP est ma proposition par défaut.

La relecture précise des textes viendra avec la restructuration du prototype, une fois le périmètre arrêté.

## Accès et accueil (commun aux deux profils)

Le prototype avait au départ une seule porte d'entrée : l'invitation. Le retour demande aussi une page d'accueil générale, ce qui oblige à prévoir la connexion directe (faite : `#se-connecter`, distincte de `#connexion` qui reste l'écran du parcours d'invitation) et les accès refusés.

| Brique | Ce qu'elle fait | Écrans existants | Branches à ajouter | Décision |
| --- | --- | --- | --- | --- |
| A1 Page d'accueil générale | Montre qu'il se passe quelque chose (raison d'être, chiffres en bandeau, activité, carte, réalisations, pods) et oriente vers se connecter, créer un pod, vérifier un badge | `#accueil-public` | Page publique d'un pod (H2) pour les cartes de pods ; écran de création de compte (A3) | MVP |
| A2 Se connecter | Pour un compte existant, sans invitation : e-mail, puis lien magique ou code (par défaut) ou mot de passe ; mot de passe oublié ; « Pas encore de compte ? » vers une demande d'invitation | `#se-connecter`, `#se-connecter-lien`, `#mot-de-passe-oublie`, `#nouveau-mot-de-passe`, `#err-lien` | E-mail « pas de compte » envoyé à une adresse inconnue (proposer une invitation ou de créer un pod) ; trop de tentatives | MVP |
| A3 Créer un compte sans invitation | Pour la personne qui veut créer un pod depuis l'accueil | Aucun | Écran complet avec consentement ; adresse déjà utilisée | MVP |
| A4 Accepter une invitation | Parcours court en 3 écrans jusqu'au badge Membre | `#invitation`, `#connexion`, `#verif-email`, `#bienvenue`, `#err-invitation` | Déjà membre du pod ; personne déjà connectée ; invitation à revendiquer un badge précis (pas seulement Membre) | MVP |
| A5 Décliner une invitation | Non merci, retour à la personne qui invite | `#refus` | Rien de manquant | MVP |
| A6 Accès refusé | Écran unique quand on ouvre une page sans le droit (pod privé, écran d'animation sans badge de rôle) | Aucun | Écran générique avec le motif et l'action possible (demander une invitation, demander le rôle) | MVP |
| A7 Session | Se déconnecter, session expirée pendant une saisie | Aucun | Déconnexion ; session expirée avec brouillon conservé | MVP |
| A8 Glossaire et info-bulles | Définit les termes conservés (pod, revendiquer, endosser…) | `#glossaire` | Rien de manquant | MVP |
| A9 Erreurs génériques | Page introuvable, erreur réseau | `#introuvable`, `#erreurs` | Erreur serveur (500) ; maintenance | MVP |

## Profil détenteur·rice de badge

L'endossement (H11, H12) et le dépôt de preuves (H6) sont inclus, comme demandé. Le plus gros manque est le cas où la revue ne valide pas : le prototype ne montre que le chemin où tout se passe bien.

| Brique | Ce qu'elle fait | Écrans existants | Branches à ajouter | Décision |
| --- | --- | --- | --- | --- |
| H1 Mon espace | Tableau de bord : mes pods, actions en attente, activité | `#accueil` | État vide (nouveau membre) ; membre de plusieurs pods | MVP |
| H2 Page du pod | Badges par catégorie, membres, mission et règles, activité | `#pod`, vue sans compte `#pod-public` | Vue d'une personne connectée non membre (pod public ou privé) ; pod sans badge ni activité | MVP |
| H3 Fiche badge | Critères, conditions d'accès et de revue, détenteurs | `#badge` (accès libre, sur invitation, prérequis manquant) | Déjà détenu ; revendication en cours ; badge archivé ; demander une invitation à revendiquer | MVP |
| H4 Choisir ses attributs | Attributs (centres d'intérêt, CPS et soft skills, outils) choisis dans la liste officielle du pod, plus ses propres attributs proposés librement ; pas un badge (les positionnements « j'explore, je pratique… » sont supprimés) | `#mes-mots-cles`, `#mot-cle` | Pod sans attribut officiel ; attribut proposé qui existe déjà | MVP |
| H5 Revendiquer un badge | Récit, preuves, choix des pairs, envoi | `#revendiquer` (lien invalide, preuve vide, erreur réseau) | Brouillon enregistré puis repris ; aucun pair habilité disponible ; annuler une revendication | MVP |
| H6 Déposer une preuve | Brique réutilisée : une preuve = un lien typé (page, document, image, audio, vidéo) ou un texte, sans fichier stocké | Intégrée à `#revendiquer` et `#documenter` | L'isoler comme composant ; modifier ou retirer une preuve ; nombre minimal de preuves non atteint ; lien devenu inaccessible | MVP |
| H7 Suivre sa revendication | Statut : envoyée, en revue (n / N), délivrée | `#revendication-envoyee` | Complément demandé puis réponse avec nouvelles preuves ; non validée avec commentaire (réviser ou abandonner) ; revue en attente depuis longtemps (relancer) | MVP |
| H8 Mes badges | Portefeuille : badges obtenus, en revue, attributs | `#mes-badges` | État vide ; badge révoqué ou expiré vu par la ou le titulaire | MVP |
| H9 Documenter un badge | Après délivrance : récit guidé, journal de preuves daté, visibilité par élément | `#documenter` | Réutiliser H6 ; aucun élément public | MVP |
| H10 Partager et exporter | Export Open Badges 3.0, URL publique, LinkedIn | `#partage` | Échec de l'export vers le portefeuille ; rendre un badge privé (page publique masquée) | MVP |
| H11 Demander un endossement | La ou le titulaire sollicite une personne, membre ou non | Bouton dans `#partage` et `#documenter` | Formulaire (destinataire, message) ; confirmation ; suivi des demandes ; relance | MVP |
| H12 Endosser | Témoigner sur le badge de quelqu'un, sans compte ou connecté | `#badge-public`, `#endosser` (blocage du titulaire) | Confirmation par e-mail de l'endosseur ; lien de confirmation expiré ; version préremplie pour un membre connecté ; la ou le titulaire masque un endossement | MVP |
| H13 Page publique et vérification | Page sans compte : vérification, critères, preuves publiques, validations, endossements | `#badge-public`, `#badge-revoque` | Badge expiré ; badge rendu privé ; vérification qui échoue | MVP |
| H14 Notifications | Invitations, décisions, endossements, demandes d'examen | `#notifications` | État vide | MVP |
| H15 Paramètres et données | Profil, langue, export RGPD, quitter un pod, supprimer le compte | `#parametres` | Confirmations de quitter un pod et de supprimer le compte ; export des données prêt | MVP |

## Profil créateur·rice de pod ou de badge

Ce profil regroupe l'animation (Alix), la ou le gardien·ne d'un badge (Noé) et l'évaluation (Dominique). Il manque surtout la révocation d'un badge délivré et ce qui se passe quand on modifie un badge qui a déjà des détenteurs.

| Brique | Ce qu'elle fait | Écrans existants | Branches à ajouter | Décision |
| --- | --- | --- | --- | --- |
| C1 Créer un pod | Assistant en 6 étapes : nom, mission, attributs (sans suggestion automatique), catégories, rôles, invitations | `#creer-pod` | Nom déjà pris ; brouillon et reprise ; confirmation « pod créé » avec premier badge à créer | MVP |
| C2 Paramétrer le pod | Modifier mission, règles, catégories, visibilité après création | Onglet Mission et règles de `#pod` (lecture seule) | Écran de modification ; confirmation | MVP |
| C3 Inviter une personne | Invitation personnelle, avec badge à revendiquer facultatif | `#inviter` | Adresse déjà membre ; invitation en attente (relancer, révoquer) | MVP |
| C4 Campagne CSV | Import jusqu'à 500 destinataires, vérification, envoi, suivi | `#inviter`, `#campagne` | Fichier illisible ou colonnes manquantes ; plus de 500 lignes ; aucune ligne valide | MVP |
| C5 Membres et rôles | Liste des membres, attribution d'un rôle par badge de rôle | `#membres` | Retirer un rôle ; retirer un membre ; dernier·e animateur·rice qui veut partir | MVP |
| C6 Bibliothèque des badges | Badges du pod par catégorie et statut | `#badges-bibliotheque` | Pod sans badge (état vide) ; vue sans droit de création | MVP |
| C7 Créer vite ou dupliquer | Nom, catégorie, critères, publier, réglages par défaut | `#badge-rapide` | Champ obligatoire manquant ; nom en doublon | MVP |
| C8 Créer un badge (assistant) | 7 sous-briques : identité, visuel, accès, revue, preuves, droits, récapitulatif | `#creer-badge`, `#cb-visuel`, `#cb-acces`, `#cb-revue`, `#cb-preuves`, `#cb-droits`, `#cb-recap` | Erreurs de validation par étape ; quitter sans enregistrer ; revue impossible (aucun pair habilité) | MVP |
| C9 Gérer un badge publié | Modifier, archiver ou restaurer, inviter à revendiquer, détenteurs | `#badge-gere` | Avertissement en modifiant un badge déjà délivré ; confirmation d'archivage | MVP |
| C10 Révoquer un badge délivré | Retirer un badge à une personne, avec motif | `#badge-revoque` (vue publique seulement) | Action de révocation, confirmation, notification à la personne | MVP |
| C11 Examiner une revendication | File des revues, puis valider, demander un complément ou ne pas valider | `#revues`, `#revue` | Revendication déjà traitée par une autre personne ; conflit d'intérêt (examiner une personne proche) | MVP |
| C12 Gardien·ne du badge | Faire vivre un badge, écrire aux personnes concernées | `#badge-gere`, `#badge-annonce` | Rien de manquant pour le prototype | MVP |
| C13 Badge d'événement | QR code qui délivre un badge sans onboarding | `#evenement-qr`, `#evenement`, `#evenement-recu` | QR expiré ; nombre maximal atteint | Hors MVP |

## Proposé hors MVP

Ces fonctions existent dans le prototype ou dans le deck, mais elles ne sont pas nécessaires pour obtenir, prouver, endosser et exporter un badge. Elles resteraient visibles dans le prototype, marquées « après le MVP ».

| Fonction | Écrans existants | Décision |
| --- | --- | --- |
| Carte des membres et localisation | `#carte`, `#ma-localisation` | Hors MVP |
| Mots-clés du pod | `#mes-mots-cles`, `#mot-cle`, `#mots-cles-gestion` | Hors MVP |
| MetaPods | `#metapods` | Hors MVP |
| Compléter son profil (au-delà du nom) | `#profil-init` | À trancher |
| Tableau de bord d'animation (prévu mi-2027 dans le deck) | Aucun | Hors MVP |
| Intégration HumHub | Aucun | Hors MVP |

## Décisions de Gro (14 décembre 2026)

Gro a validé la liste et les six recommandations ci-dessous le 14 décembre 2026. Le badge d'événement (C13) passe hors MVP ; la création de compte (A3), la documentation (H9) et la ou le gardien·ne (C12) entrent dans le MVP.

1. **Créer un compte sans invitation (A3).** Je recommande oui : sans cela, la page d'accueil ne peut mener ni à la création d'un pod ni à ORCA Commons.
2. **Demander à rejoindre un pod sans invitation.** Je recommande hors MVP : la page d'un pod vue par une personne non membre propose seulement de demander une invitation.
3. **Documenter un badge (H9).** Je recommande MVP en version réduite, car c'est le même composant de preuve (H6) que la revendication.
4. **Gardien·ne du badge (C12) et badge d'événement (C13).** Je recommande de garder la ou le gardien·ne (demandé récemment, peu d'écrans) et de sortir le badge d'événement du MVP.
5. **Rattachement des rôles secondaires.** Je recommande l'évaluateur·rice côté créateur·rice (elle ou il fait vivre le badge) et l'endosseur sans compte côté détenteur·rice, comme point d'entrée depuis la page publique.
6. **Endossement par un membre connecté.** Je recommande oui, avec le même formulaire prérempli.

Une fois la liste validée, l'étape suivante est la carte des parcours : chaque profil et chaque point d'entrée (accueil, invitation, lien public, QR code s'il reste) dessinés comme un enchaînement de ces briques, avec toutes les branches.
