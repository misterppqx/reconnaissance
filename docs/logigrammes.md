# Reconnaissance · logigrammes des écrans

15 décembre 2026 · version de travail, mise à jour le 16 décembre 2026 : toutes les branches du MVP existent dans le prototype

Les écrans du prototype sont dessinés en trois logigrammes, organisés par briques du MVP ([mvp-perimetre.md](mvp-perimetre.md)). Chaque brique est un bloc qui regroupe ses écrans, ses états et ses branches. Une brique qui sert dans plusieurs parcours le signale (↻ aussi dans…).

**Version interactive : https://misterppqx.github.io/reconnaissance/docs/logigrammes/**

Chaque écran existant est une miniature cliquable qui ouvre le prototype au bon endroit, avec le bon rôle simulé. Les renvois (cadres dorés) mènent à l'autre logigramme où la brique est détaillée. Deux options permettent de masquer les miniatures ou les branches à ajouter, pour comparer le prototype actuel à la cible.

## Les trois logigrammes

| Logigramme | Personnes | Briques | Existants | À ajouter | Erreurs et refus |
| --- | --- | --- | --- | --- | --- |
| [Entrer et circuler](https://misterppqx.github.io/reconnaissance/docs/logigrammes/#commun) | visite sans compte, Sacha (invité·e), Camille qui revient | A1 à A9 | 32 | 0 | 13 |
| [Détenteur·rice de badge](https://misterppqx.github.io/reconnaissance/docs/logigrammes/#detenteur) | Camille (membre), Claude Petit (sans compte) | A1, H1 à H15 | 60 | 0 | 18 |
| [Créateur·rice de pod ou de badge](https://misterppqx.github.io/reconnaissance/docs/logigrammes/#createur) | Alix (animation), Noé (gardien·ne), Dominique (évaluation) | A1, H2, C1 à C12, attributs | 45 | 0 | 12 |

Les deux logigrammes de profil partent de la page d'accueil générale. Le premier regroupe ce qui est commun aux deux profils : connexion, création de compte, invitation, accès refusé, session, glossaire et erreurs génériques. « Existants » compte les écrans et les états visibles dans le prototype. Depuis le 16 décembre, il ne reste aucune branche à ajouter : chaque cadre en pointillé est devenu un écran cliquable. Un état d'écran (cas vide, erreur, confirmation) s'ouvre avec l'adresse `#ecran?etat=…` et a sa propre miniature.

Les écrans hors MVP n'y figurent pas : carte des membres et localisation, badge d'événement, MetaPods, et « compléter son profil » (encore à trancher).

## Légende

- **Cadre bleu avec miniature** : écran du prototype, cliquable.
- **Cadre bleu sans miniature** : état d'un écran existant (par exemple les erreurs à l'envoi d'une revendication), qui ouvre cet écran.
- **Cadre gris en pointillé** : écran ou état à ajouter.
- **Cadre rouge** : erreur, refus ou accès sans droit. En pointillé s'il est à ajouter. Les flèches rouges en pointillé mènent à ces cas.
- **Losange** : décision qui sépare les branches.
- **Cadre bleu foncé** : porte d'entrée (une personne ou une situation de départ).
- **Cadre doré arrondi** : renvoi vers un autre logigramme.

## Aperçus

Les images ci-dessous sont des exports statiques ; la version interactive se lit plus facilement (zoom, liens, liste des briques).

- [Entrer et circuler](logigrammes/apercus/commun.jpg)
- [Détenteur·rice de badge](logigrammes/apercus/detenteur.jpg)
- [Créateur·rice de pod ou de badge](logigrammes/apercus/createur.jpg)

## Mettre à jour

Tout le contenu est dans [`logigrammes/donnees.js`](logigrammes/donnees.js) : une liste de nœuds (écran, état, à ajouter, décision, entrée, renvoi) rattachés à une brique, et une liste de flèches. La mise en page est calculée dans le navigateur par [ELK](https://github.com/kieler/elkjs) (copie locale, licence EPL 2.0). Quand un écran à ajouter existe dans le prototype, il suffit de passer son type de `manque` à `ecran` et de lui donner sa `route` (et un champ `mini` si c'est un état d'un écran existant), puis de régénérer les miniatures :

```
node docs/logigrammes/outils/miniatures.js
```
