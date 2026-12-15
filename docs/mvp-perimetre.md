# Reconnaissance · périmètre du MVP

14 décembre 2026 · version de travail, branches ajoutées le 16 décembre 2026, source : document Claude « Reconnaissance · périmètre du MVP »

Le MVP compte 36 briques fonctionnelles, validées par Gro le 14 décembre 2026. Elles servent de base à la carte des parcours. Le 16 décembre 2026, toutes les branches à ajouter des briques MVP ont été créées dans le prototype : chaque brique a maintenant ses écrans, ses erreurs, ses refus, ses cas vides et ses droits insuffisants.

## Comment lire cette liste

Chaque ligne est une brique : une fonctionnalité courte, réutilisable d'un parcours à l'autre. Par exemple, « Déposer une preuve » sert à la revendication, à la demande de complément et à la documentation d'un badge.

- **Deux profils** structurent la liste : la ou le détenteur·rice de badge (Sacha, Camille) et la ou le créateur·rice de pod ou de badge (Alix, Noé). L'évaluateur·rice (Dominique) et le visiteur sans compte (Claude Petit) sont rattachés au profil le plus proche, à confirmer plus bas.
- **Écrans existants** renvoie aux adresses du prototype (`#revendiquer`…).
- **Branches ajoutées** liste les écrans et les états créés le 16 décembre pour les erreurs, refus, cas vides et droits insuffisants. Un état s'ouvre avec `#ecran?etat=…` (voir le README).
- La colonne **Décision** se modifie directement dans le tableau (MVP, À trancher, Hors MVP). MVP est ma proposition par défaut.

La relecture précise des textes viendra avec la restructuration du prototype, une fois le périmètre arrêté.

## Accès et accueil (commun aux deux profils)

Le prototype avait au départ une seule porte d'entrée : l'invitation. Le retour demande aussi une page d'accueil générale, ce qui oblige à prévoir la connexion directe (faite : `#se-connecter`, distincte de `#connexion` qui reste l'écran du parcours d'invitation) et les accès refusés.

| Brique | Ce qu'elle fait | Écrans existants | Branches ajoutées | Décision |
| --- | --- | --- | --- | --- |
| A1 Page d'accueil générale | Montre qu'il se passe quelque chose (raison d'être, chiffres en bandeau, activité, carte, réalisations, pods) et oriente vers se connecter, créer un pod, vérifier un badge | `#accueil-public`, `#pod-public` | Demander une invitation `#demander-invitation` | MVP |
| A2 Se connecter | Pour un compte existant, sans invitation : e-mail, puis lien magique ou code (par défaut) ou mot de passe ; mot de passe oublié ; « Pas encore de compte ? » vers une demande d'invitation | `#se-connecter`, `#se-connecter-lien`, `#mot-de-passe-oublie`, `#nouveau-mot-de-passe`, `#err-lien` | E-mail « pas de compte » `#mail-sans-compte` ; Trop de tentatives `#trop-tentatives` | MVP |
| A3 Créer un compte sans invitation | Pour la personne qui veut créer un pod depuis l'accueil | Aucun | Créer un compte `#creer-compte` ; Adresse déjà utilisée `#creer-compte?etat=pris` | MVP |
| A4 Accepter une invitation | Parcours court en 3 écrans jusqu'au badge Membre | `#invitation`, `#connexion`, `#verif-email`, `#bienvenue`, `#err-invitation` | Invitation acceptée `#invitation-acceptee` ; Déjà membre du pod `#deja-membre` ; Invitation à revendiquer un badge précis `#invitation-badge` | MVP |
| A5 Décliner une invitation | Non merci, retour à la personne qui invite | `#refus` | Rien de manquant | MVP |
| A6 Accès refusé | Écran unique quand on ouvre une page sans le droit (pod privé, écran d'animation sans badge de rôle) | Aucun | Accès refusé `#acces-refuse` ; Demander une invitation `#demander-invitation` ; Demander le rôle `#acces-refuse?etat=role-demande` | MVP |
| A7 Session | Se déconnecter, session expirée pendant une saisie | Aucun | Session expirée `#session-expiree` ; Se déconnecter `#deconnexion` | MVP |
| A8 Glossaire et info-bulles | Définit les termes conservés (pod, revendiquer, endosser…) | `#glossaire` | Rien de manquant | MVP |
| A9 Erreurs génériques | Page introuvable, erreur réseau | `#introuvable`, `#erreurs` | Erreur serveur `#erreur-serveur` ; Maintenance `#maintenance` | MVP |

## Profil détenteur·rice de badge

L'endossement (H11, H12) et le dépôt de preuves (H6) sont inclus, comme demandé. Le plus gros manque est le cas où la revue ne valide pas : le prototype ne montre que le chemin où tout se passe bien.

| Brique | Ce qu'elle fait | Écrans existants | Branches ajoutées | Décision |
| --- | --- | --- | --- | --- |
| H1 Mon espace | Tableau de bord : mes pods, actions en attente, activité | `#accueil` | Mon espace vide `#accueil?etat=vide` ; Membre de plusieurs pods `#accueil?etat=multi` | MVP |
| H2 Page du pod | Badges par catégorie, membres, mission et règles, activité | `#pod`, vue sans compte `#pod-public` | Pod sans badge ni activité `#pod?etat=vide` ; Pod vu sans être membre `#pod?etat=non-membre` | MVP |
| H3 Fiche badge | Critères, conditions d'accès et de revue, détenteurs | `#badge` (accès libre, sur invitation, prérequis manquant) | Déjà détenu `#badge?etat=detenu` ; Revendication en cours `#badge?etat=en-cours` ; Badge archivé `#badge?etat=archive` | MVP |
| H4 Choisir ses attributs | Attributs (centres d'intérêt, CPS et soft skills, outils) choisis dans la liste officielle du pod, plus ses propres attributs proposés librement ; pas un badge (les positionnements « j'explore, je pratique… » sont supprimés) | `#mes-mots-cles`, `#mot-cle` | Pod sans attribut officiel `#mes-mots-cles?etat=sans-officiel` ; Attribut déjà existant `#mes-mots-cles?etat=doublon` | MVP |
| H5 Revendiquer un badge | Récit, preuves, choix des pairs, envoi | `#revendiquer` (lien invalide, preuve vide, erreur réseau) | Aucun pair habilité `#revendiquer?etat=aucun-pair` ; Brouillon repris `#revendiquer?etat=brouillon` ; Revendication annulée `#revendication-annulee` | MVP |
| H6 Déposer une preuve | Brique réutilisée : une preuve = un lien typé (page, document, image, audio, vidéo) ou un texte, sans fichier stocké | Intégrée à `#revendiquer` et `#documenter` | Modifier ou retirer `#documenter?etat=modifier` ; Pas assez de preuves `#revendiquer?etat=preuves-min` ; Lien devenu inaccessible `#documenter?etat=lien-mort` | MVP |
| H7 Suivre sa revendication | Statut : envoyée, en revue (n / N), délivrée | `#revendication-envoyee` | Complément demandé `#revendication-envoyee?etat=complement` ; Non validée `#revendication-envoyee?etat=refus` ; Revue en attente `#revendication-envoyee?etat=attente` | MVP |
| H8 Mes badges | Portefeuille : badges obtenus, en revue, attributs | `#mes-badges` | Aucun badge `#mes-badges?etat=vide` ; Badge révoqué ou expiré `#mes-badges?etat=revoque` | MVP |
| H9 Documenter un badge | Après délivrance : récit guidé, journal de preuves daté, visibilité par élément | `#documenter` | Aucun élément public `#documenter?etat=prive` | MVP |
| H10 Partager et exporter | Export Open Badges 3.0, URL publique, LinkedIn | `#partage` | Export échoué `#partage?etat=export-echoue` ; Rendre le badge privé `#partage?etat=prive` | MVP |
| H11 Demander un endossement | La ou le titulaire sollicite une personne, membre ou non | Bouton dans `#partage` et `#documenter` | Demander un endossement `#demander-endossement` ; Demande envoyée `#endossement-demande` ; Suivi des demandes `#endossements-demandes` | MVP |
| H12 Endosser | Témoigner sur le badge de quelqu'un, sans compte ou connecté | `#badge-public`, `#endosser` (blocage du titulaire) | Formulaire prérempli `#endosser?etat=membre` ; Confirmer par e-mail `#endossement-confirmer` ; Lien de confirmation expiré `#err-confirmation` ; Masquer un endossement `#badge-public?etat=masquer` | MVP |
| H13 Page publique et vérification | Page sans compte : vérification, critères, preuves publiques, validations, endossements | `#badge-public`, `#badge-revoque` | Badge expiré `#badge-public?etat=expire` ; Badge rendu privé `#badge-public?etat=prive` ; Vérification échouée `#badge-public?etat=verif-echouee` | MVP |
| H14 Notifications | Invitations, décisions, endossements, demandes d'examen | `#notifications` | Aucune notification `#notifications?etat=vide` | MVP |
| H15 Paramètres et données | Profil, langue, export RGPD, quitter un pod, supprimer le compte | `#parametres` | Quitter un pod `#parametres?etat=quitter` ; Supprimer le compte `#parametres?etat=supprimer` ; Export des données prêt `#parametres?etat=export` | MVP |

## Profil créateur·rice de pod ou de badge

Ce profil regroupe l'animation (Alix), la ou le gardien·ne d'un badge (Noé) et l'évaluation (Dominique). Il manque surtout la révocation d'un badge délivré et ce qui se passe quand on modifie un badge qui a déjà des détenteurs.

| Brique | Ce qu'elle fait | Écrans existants | Branches ajoutées | Décision |
| --- | --- | --- | --- | --- |
| C1 Créer un pod | Assistant en 6 étapes : nom, mission, attributs (sans suggestion automatique), catégories, rôles, invitations | `#creer-pod` | Nom déjà pris `#creer-pod?etat=nom-pris` ; Brouillon repris `#creer-pod?etat=brouillon` ; Pod créé `#pod-cree` | MVP |
| C2 Paramétrer le pod | Modifier mission, règles, catégories, visibilité après création | Onglet Mission et règles de `#pod` (lecture seule) | Modifier le pod `#pod-parametres` ; Modifications enregistrées `#pod-parametres?etat=ok` | MVP |
| C3 Inviter une personne | Invitation personnelle, avec badge à revendiquer facultatif | `#inviter` | Adresse déjà membre `#inviter?etat=deja-membre` ; Invitation en attente `#inviter?etat=en-attente` | MVP |
| C4 Campagne CSV | Import jusqu'à 500 destinataires, vérification, envoi, suivi | `#inviter`, `#campagne` | Fichier illisible `#campagne?etat=illisible` ; Plus de 500 lignes `#campagne?etat=trop-de-lignes` ; Aucune ligne valide `#campagne?etat=aucune-ligne` | MVP |
| C5 Membres et rôles | Liste des membres, attribution d'un rôle par badge de rôle | `#membres` | Retirer un rôle `#membres?etat=retirer-role` ; Retirer un membre `#membres?etat=retirer-membre` ; Dernier·e animateur·rice `#membres?etat=dernier-anim` | MVP |
| C6 Bibliothèque des badges | Badges du pod par catégorie et statut | `#badges-bibliotheque` | Pod sans badge `#badges-bibliotheque?etat=vide` | MVP |
| C7 Créer vite ou dupliquer | Nom, catégorie, critères, publier, réglages par défaut | `#badge-rapide` | Champ manquant `#badge-rapide?etat=erreur` | MVP |
| C8 Créer un badge (assistant) | 7 sous-briques : identité, visuel, accès, revue, preuves, droits, récapitulatif | `#creer-badge`, `#cb-visuel`, `#cb-acces`, `#cb-revue`, `#cb-preuves`, `#cb-droits`, `#cb-recap` | Erreur de validation `#creer-badge?etat=erreur` ; Quitter sans enregistrer ? `#creer-badge?etat=quitter` ; Revue impossible `#cb-revue?etat=aucun-pair` | MVP |
| C9 Gérer un badge publié | Modifier, archiver ou restaurer, inviter à revendiquer, détenteurs | `#badge-gere` | Badge déjà délivré `#badge-gere?etat=modifier` ; Archiver `#badge-gere?etat=archiver` | MVP |
| C10 Révoquer un badge délivré | Retirer un badge à une personne, avec motif | `#badge-revoque` (vue publique seulement) | Révoquer `#revoquer` ; Confirmer la révocation `#revoquer?etat=confirmer` ; Personne prévenue `#revocation-faite` | MVP |
| C11 Examiner une revendication | File des revues, puis valider, demander un complément ou ne pas valider | `#revues`, `#revue` | Déjà traitée `#revue?etat=traitee` ; Conflit d’intérêt `#revue?etat=conflit` | MVP |
| C12 Gardien·ne du badge | Faire vivre un badge, écrire aux personnes concernées | `#badge-gere`, `#badge-annonce` | Rien de manquant pour le prototype | MVP |
| C13 Badge d'événement | QR code qui délivre un badge sans onboarding | `#evenement-qr`, `#evenement`, `#evenement-recu` | Non faites, hors MVP : QR expiré ; nombre maximal atteint | Hors MVP |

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
