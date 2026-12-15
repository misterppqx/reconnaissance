# Reconnaissance · guide de présentation

Guide pour le développeur et l'UX designer qui reprennent le prototype. La plateforme s'appelle **Reconnaissance**. Elle repose sur ORCA (Open Recognition Community App).

- Prototype en ligne : https://misterppqx.github.io/reconnaissance/ (commencer par `#index`)
- Liste des 58 écrans : [README](../README.md)
- Captures : [`docs/captures/`](captures/), prises sur le prototype (1440 × 900) avec `capture=1`

## 1. La plateforme

Une communauté se réunit dans un **pod**, se reconnaît par des **badges** vérifiables, et chacun les emporte où il veut.

| Concept | En bref | Écrans |
|---|---|---|
| Pod | Une mission, des badges, des membres, des règles, une carte. Quatre catégories de départ : Engagement, Rôles, Pratiques, Projets. Un pod peut appartenir à plusieurs MetaPods, sans arborescence unique. | `#pod`, `#metapods` |
| Badge | Critères, conditions d'accès, revue éventuelle. Délivré, vérifiable, exportable. Les badges de rôle donnent des droits (créer, inviter, examiner). | `#badge` |
| Attributs | Ce qui caractérise un membre ou un badge : centres d'intérêt, CPS et soft skills, outils. Chaque attribut a un libellé, une catégorie, un statut (officiel, défini par la communauté, ou proposé par un·e membre), une description courte et un lien vers sa définition. L'animation gère la liste officielle ; chaque membre y choisit les siens et en propose librement ; les gardien·nes ajoutent des attributs officiels à leur badge. Ils servent à se situer, à retrouver des personnes, à définir les badges et à naviguer entre badges et personnes. Ce ne sont pas des badges : ni revendication, ni revue, ni preuve, ni export Open Badges. | `#mes-mots-cles`, `#mot-cle`, `#mots-cles-gestion`, onglet Attributs du pod |
| Revendication et revue | Accès : libre, sur invitation, badge prérequis. Revue : aucune, pairs habilités, détenteurs d'un badge précis. Preuve : obligatoire, facultative, non demandée. | `#revendiquer`, `#revues`, `#revue` |
| Endossement | Après la délivrance, un témoignage, par un membre ou non. Distinct de la validation, qui a lieu avant. | `#badge-public`, `#endosser` |
| Open Badges 3.0 | Credential signé ; portefeuille externe, URL publique, LinkedIn. Le lien de documentation des critères devient `criteria.id`. Le titulaire documente son badge (récit, preuves, visibilité par élément). | `#partage`, `#documenter` |
| Carte | Commune choisie dans une liste, jamais d'adresse ; consentement décoché par défaut ; seuil d'anonymat. | `#carte`, `#ma-localisation` |

## 2. Les six parcours

| Personne | Rôle | Objectif | Écrans | Cible |
|---|---|---|---|---|
| Sacha Bernard | Invité·e | Recevoir un premier badge | `#invitation` › `#connexion` › `#verif-email` › `#bienvenue` | Moins de 2 min, 3 à 4 actions |
| Camille Martin | Membre | Revendiquer avec preuves, puis partager | `#revendiquer` › `#revendication-envoyee` › `#partage` | Revendication sur un seul écran |
| Dominique Roux | Évaluateur·rice | Examiner les demandes à la suite | `#revues` › `#revue` | Décider sans changer d'écran |
| Alix Lambert | Animateur·rice | Créer ou dupliquer un badge en mode rapide | `#badges-bibliotheque` › `#badge-rapide` › `#badge-gere` | Un badge en quatre champs |
| Noé Fontaine | Gardien·ne du badge | Faire vivre son badge : le mettre à jour, écrire aux personnes concernées | `#accueil` › `#badge-gere` › `#badge-annonce` | Droits sur un seul badge |
| Claude Petit | Visiteur·se sans compte | Endosser un badge | `#badge-public` › `#endosser` | 2 écrans, sans compte |

Le tiroir **Écrans** permet de passer d'une personne à l'autre. Le prototype démarre avec Sacha.

## 3. Pour le développeur

- **Un seul fichier** `index.html` (HTML, CSS, JS), sans dépendance ni build ; Figtree depuis Google Fonts.
- **Routage par hash** : chaque écran est déclaré par `def(id, groupe, titre, description, actions, rendu)` et s'ouvre à `#id`. `hashchange` relance le rendu ; une adresse inconnue mène à `#introuvable`.
- **Tiroir Écrans** : actions de l'écran courant et leur destination, rôle simulé, simulation d'erreur réseau, réinitialisation.
- **Règles métier**
  - Pas d'auto-endossement : le titulaire ne peut pas endosser son badge, il peut demander un endossement.
  - Les règles d'accès, de revue et de droits restent internes à Reconnaissance : elles ne sont pas exportées dans le credential Open Badges.
  - Seuls les badges de la catégorie Rôles confèrent des droits ; sans eux, les actions correspondantes n'apparaissent pas.
  - Gardien·ne du badge : désigné·e par l'animation du pod pour un badge précis (plusieurs possibles). Ses droits ne portent que sur ce badge : le modifier (sauf sa catégorie ; chaque modification crée une nouvelle version, les badges déjà délivrés gardent la leur), l'archiver ou le restaurer, inviter à le revendiquer, écrire à ses détenteurs, aux personnes positionnées et aux revendications en cours (`#badge-annonce`). Ni créer, ni dupliquer d'autres badges ; examiner seulement si un autre badge le permet. Les membres voient les gardien·nes sur la fiche du badge et peuvent leur poser une question. Le ou la créateur·rice d'un badge en devient gardien·ne.
  - Commentaire obligatoire quand on ne valide pas ; nombre de validations requis fixé par badge.
- **Documentation des critères** : chaque badge peut pointer vers une page externe (YesWiki ou autre plateforme de ressources) où la communauté de pratique documente le badge : ressources, liens, discussions sur les critères. Exportée dans Open Badges 3.0 comme `achievement.criteria.id`, à côté de `criteria.narrative`. Affichée sur la fiche et la page publique comme « Documentation de la pratique », avec la mention qu'on quitte la plateforme.
- **Import Figma** : chaque écran s'ouvre aussi à `#ecran?role=…&badge=…&claim=1&capture=1`. `role` fixe la personne simulée (invite, membre, eval, anim, gard, visiteur), `badge` le badge affiché, `claim=1` crée une revendication en cours, `capture=1` masque le tiroir, les messages flottants et les animations. Les 55 URL (51 écrans et 4 variantes) sont dans [`figma-urls.md`](figma-urls.md) et [`figma-urls.csv`](figma-urls.csv), pour le plugin html.to.design.
- **Preuves** : dans le PoC, uniquement une URL typée (page, document, image, audio, vidéo, le type sert à l'affichage) ou un texte. Aucun fichier n'est stocké. Photo de profil, image de badge et import CSV ne sont pas des preuves.
- **États d'erreur** (catalogue `#erreurs`) : invitation expirée, lien magique expiré (15 min, usage unique), code incorrect, adresse inconnue, preuve invalide ou vide, erreur réseau (brouillon conservé, Réessayer), commentaire manquant, badge révoqué, auto-endossement bloqué.
- **Données** : hébergement en Europe, consentement explicite, export des données, quitter un pod, supprimer son compte (`#parametres`), localisation à la commune, connexion sans mot de passe par défaut (lien magique ou code ; mot de passe facultatif pour les comptes existants, `#se-connecter`).

## 4. Pour l'UX designer

- **Charte** : crème `#f6f0e4` (fond), bleu nuit `#1d4a86` (action principale, liens), or `#e0a82e` (anneau des badges, accents ; en texte `#845a00`), encre `#12213d` (texte). Police **Figtree**. Cartes à coins de 28 px, boutons de 14 px, badges ronds or et bleu nuit.
- **Accessibilité** : focus visible (contour 3 px `#12305a` avec halo blanc), contraste 4,5:1 pour le texte, cibles d'au moins 44 px (boutons 48 px, 60 px pour l'action principale), texte et champs à 16 px minimum, erreurs annoncées, bouton Accessibilité dans l'en-tête.
- **Glossaire** : les termes du projet sont conservés ; chaque terme souligné en pointillé ouvre une info-bulle qui renvoie à `#glossaire`.
- **Une action principale par écran** : un seul bouton plein ; le reste en secondaire ou en lien.
- **Parcours court** : le badge d'abord, en moins de 2 minutes ; profil et attributs ensuite, en facultatif. Badge d'événement : un QR code, un écran, sans compte.

Les noms, chiffres et badges de pratique sont des données d'exemple.
