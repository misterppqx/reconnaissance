/* Logigrammes des écrans de Reconnaissance : données.
   Un nœud = un écran (ou un état d'écran), une décision, une porte d'entrée ou un renvoi vers un autre logigramme.
   Types :
     ecran   écran qui existe dans le prototype (miniature cliquable)
     etat    état d'un écran existant (erreur affichée dans l'écran, variante) : lien vers l'écran
     manque  écran ou état à ajouter (cadre en pointillé, sans lien)
     decision  question qui sépare les branches (losange)
     entree  porte d'entrée (personne ou situation de départ)
     renvoi  renvoi vers un autre logigramme, où la brique est détaillée
   err:true marque une erreur, un refus ou un accès sans droit (cadre rouge).
   route : adresse du prototype, avec ses paramètres (#ecran?role=…).
   mini : nom de la miniature quand un même écran a une autre vue (par défaut, l'identifiant de l'écran).
   Une arête = [de, vers, libellé facultatif, 'err' facultatif]. */

window.BRIQUES = {
  A1: "Page d'accueil générale", A2: 'Se connecter', A3: 'Créer un compte sans invitation',
  A4: 'Accepter une invitation', A5: 'Décliner une invitation', A6: 'Accès refusé', A7: 'Session',
  A8: 'Glossaire et info-bulles', A9: 'Erreurs génériques',
  H1: 'Mon espace', H2: 'Page du pod', H3: 'Fiche badge', H4: 'Choisir ses attributs',
  H5: 'Revendiquer un badge', H6: 'Déposer une preuve', H7: 'Suivre sa revendication', H8: 'Mes badges',
  H9: 'Documenter un badge', H10: 'Partager et exporter', H11: 'Demander un endossement', H12: 'Endosser',
  H13: 'Page publique et vérification', H14: 'Notifications', H15: 'Paramètres et données',
  C1: 'Créer un pod', C2: 'Paramétrer le pod', C3: 'Inviter une personne', C4: 'Campagne CSV',
  C5: 'Membres et rôles', C6: 'Bibliothèque des badges', C7: 'Créer vite ou dupliquer',
  C8: 'Créer un badge (assistant)', C9: 'Gérer un badge publié', C10: 'Révoquer un badge délivré',
  C11: 'Examiner une revendication', C12: 'Gardien·ne du badge',
  AT: 'Attributs du pod (gestion)'
};

window.LOGIGRAMMES = [
{
  id: 'commun',
  titre: 'Entrer et circuler',
  court: 'Entrer',
  resume: "Les portes d'entrée communes aux deux profils : la page d'accueil générale, l'invitation, le lien public d'un badge, les notifications. Puis la connexion, la création de compte, les accès refusés et les erreurs génériques.",
  noeuds: [
    {id: 'e-site', type: 'entree', titre: 'Visite du site', sous: 'personne sans compte'},
    {id: 'e-invit', type: 'entree', titre: "E-mail d'invitation", sous: 'Sacha, invité·e'},
    {id: 'e-lien', type: 'entree', titre: "Lien d'un e-mail ou d'une notification", sous: 'membre déconnecté·e'},
    {id: 'e-droit', type: 'entree', titre: 'Page ouverte sans le droit requis', sous: 'pod privé, écran d’animation'},
    {id: 'e-adresse', type: 'entree', titre: 'Adresse mal copiée', sous: 'ou page supprimée'},
    {id: 'e-panne', type: 'entree', titre: 'Panne du service', sous: 'ou maintenance'},
    {id: 'e-terme', type: 'entree', titre: 'Terme souligné', sous: 'pod, revendiquer, endosser…'},

    {id: 'accueil-public', type: 'ecran', brique: 'A1', titre: "Page d'accueil", sous: 'raison d’être, chiffres, activité, pods', route: 'accueil-public'},
    {id: 'pod-public', type: 'ecran', brique: 'A1', titre: "Page d'un pod sans compte", sous: 'mission, attributs, badges publiés', route: 'pod?role=visiteur', mini: 'pod-public'},
    {id: 'pod-demande', type: 'manque', brique: 'A1', titre: 'Demander une invitation', sous: 'rejoindre sans invitation : hors MVP'},

    {id: 'a2-email', type: 'manque', brique: 'A2', titre: 'Saisir son e-mail', sous: 'connexion sans invitation'},
    {id: 'd-connu', type: 'decision', brique: 'A2', titre: 'Adresse connue ?'},
    {id: 'a2-inconnue', type: 'manque', err: true, brique: 'A2', titre: 'Adresse inconnue', sous: 'proposer de créer un compte'},
    {id: 'verif-email', type: 'ecran', brique: 'A2', titre: 'Lien magique ou code', sous: 'un seul e-mail, les deux', route: 'verif-email?role=invite'},
    {id: 'd-code', type: 'decision', brique: 'A2', titre: 'Lien ou code valide ?'},
    {id: 'err-lien', type: 'ecran', err: true, brique: 'A2', titre: 'Lien magique expiré', sous: 'renvoyer un nouveau lien', route: 'err-lien'},
    {id: 'a2-tentatives', type: 'manque', err: true, brique: 'A2', titre: 'Trop de tentatives', sous: 'attendre avant de réessayer'},

    {id: 'a3-compte', type: 'manque', brique: 'A3', titre: 'Créer un compte', sous: 'nom, e-mail, consentement'},
    {id: 'a3-pris', type: 'manque', err: true, brique: 'A3', titre: 'Adresse déjà utilisée', sous: 'se connecter à la place'},

    {id: 'invitation', type: 'ecran', brique: 'A4', titre: '1. Invitation', sous: 'le badge Membre d’abord', route: 'invitation?role=invite'},
    {id: 'd-invit', type: 'decision', brique: 'A4', titre: 'Invitation valide ?'},
    {id: 'err-invitation', type: 'ecran', err: true, brique: 'A4', titre: 'Invitation expirée', sous: 'ou révoquée par l’animation', route: 'err-invitation'},
    {id: 'd-inscrit', type: 'decision', brique: 'A4', titre: 'Déjà inscrit·e ?'},
    {id: 'connexion', type: 'ecran', brique: 'A4', titre: '2. E-mail et consentement', sous: 'prérempli depuis l’invitation', route: 'connexion?role=invite'},
    {id: 'a4-connecte', type: 'manque', brique: 'A4', titre: 'Invitation acceptée', sous: 'personne déjà connectée'},
    {id: 'a4-membre', type: 'manque', err: true, brique: 'A4', titre: 'Déjà membre du pod', sous: 'ouvrir le pod'},
    {id: 'bienvenue', type: 'ecran', brique: 'A4', titre: 'Badge Membre reçu', sous: 'prochaine étape concrète', route: 'bienvenue?role=invite'},
    {id: 'a4-badge', type: 'manque', brique: 'A4', titre: 'Invitation à revendiquer un badge précis', sous: 'pas seulement Membre'},

    {id: 'refus', type: 'ecran', brique: 'A5', titre: 'Invitation déclinée', sous: 'retour à la personne qui invite', route: 'refus?role=invite'},

    {id: 'a6-refuse', type: 'manque', err: true, brique: 'A6', titre: 'Accès refusé', sous: 'motif et action possible'},
    {id: 'a6-invit', type: 'manque', brique: 'A6', titre: 'Demander une invitation', sous: 'pod privé'},
    {id: 'a6-role', type: 'manque', brique: 'A6', titre: 'Demander le rôle', sous: 'à l’animation du pod'},

    {id: 'a7-expiree', type: 'manque', err: true, brique: 'A7', titre: 'Session expirée', sous: 'brouillon conservé'},
    {id: 'a7-deco', type: 'manque', brique: 'A7', titre: 'Se déconnecter', sous: 'retour à l’accueil'},

    {id: 'glossaire', type: 'ecran', brique: 'A8', titre: 'Glossaire', sous: 'termes conservés', route: 'glossaire?role=membre'},

    {id: 'introuvable', type: 'ecran', err: true, brique: 'A9', titre: 'Page introuvable', sous: 'retour à l’accueil', route: 'introuvable'},
    {id: 'a9-500', type: 'manque', err: true, brique: 'A9', titre: 'Erreur serveur', sous: 'réessayer plus tard'},
    {id: 'a9-maint', type: 'manque', err: true, brique: 'A9', titre: 'Maintenance', sous: 'heure de retour prévue'},
    {id: 'erreurs', type: 'ecran', err: true, brique: 'A9', titre: 'Catalogue des erreurs', sous: 'pour le développeur', route: 'erreurs?role=membre'},

    {id: 'r-badge-public', type: 'renvoi', vers: 'detenteur', cible: 'badge-public', brique: 'H13', titre: 'Page publique du badge'},
    {id: 'r-espace', type: 'renvoi', vers: 'detenteur', cible: 'accueil', brique: 'H1', titre: 'Mon espace'},
    {id: 'r-creer-pod', type: 'renvoi', vers: 'createur', cible: 'creer-pod', brique: 'C1', titre: 'Créer un pod'},
    {id: 'r-revendiquer', type: 'renvoi', vers: 'detenteur', cible: 'badge', brique: 'H3', titre: 'Fiche badge à revendiquer'}
  ],
  aretes: [
    ['e-site', 'accueil-public'],
    ['accueil-public', 'a2-email', 'se connecter'],
    ['accueil-public', 'a3-compte', 'créer un pod'],
    ['accueil-public', 'pod-public', 'carte d’un pod'],
    ['accueil-public', 'r-badge-public', 'vérifier un badge'],
    ['pod-public', 'pod-demande'],
    ['pod-public', 'a2-email', 'déjà membre'],
    ['a2-email', 'd-connu'],
    ['d-connu', 'verif-email', 'oui'],
    ['d-connu', 'a2-inconnue', 'non', 'err'],
    ['a2-inconnue', 'a3-compte'],
    ['a3-compte', 'a3-pris', 'adresse prise', 'err'],
    ['a3-pris', 'a2-email'],
    ['a3-compte', 'verif-email'],
    ['verif-email', 'd-code'],
    ['d-code', 'err-lien', 'expiré', 'err'],
    ['d-code', 'a2-tentatives', 'trop d’essais', 'err'],
    ['err-lien', 'verif-email', 'nouveau lien'],
    ['d-code', 'bienvenue', 'via invitation'],
    ['d-code', 'r-espace', 'connexion'],
    ['d-code', 'r-creer-pod', 'via « créer un pod »'],

    ['e-invit', 'invitation'],
    ['invitation', 'd-invit'],
    ['d-invit', 'err-invitation', 'expirée', 'err'],
    ['d-invit', 'refus', 'non merci'],
    ['d-invit', 'd-inscrit', 'accepter'],
    ['d-inscrit', 'connexion', 'non'],
    ['d-inscrit', 'a4-connecte', 'oui, connecté·e'],
    ['d-inscrit', 'a4-membre', 'déjà membre', 'err'],
    ['connexion', 'verif-email'],
    ['a4-connecte', 'bienvenue'],
    ['bienvenue', 'r-espace'],
    ['invitation', 'a4-badge', 'badge précis'],
    ['a4-badge', 'r-revendiquer'],
    ['a4-membre', 'r-espace'],

    ['e-lien', 'a2-email', 'non connecté·e'],
    ['e-lien', 'a7-expiree', 'pendant une saisie', 'err'],
    ['a7-expiree', 'a2-email'],
    ['r-espace', 'a7-deco'],

    ['e-droit', 'a6-refuse', '', 'err'],
    ['a6-refuse', 'a6-invit'],
    ['a6-refuse', 'a6-role'],

    ['e-adresse', 'introuvable', '', 'err'],
    ['e-panne', 'a9-500', '', 'err'],
    ['e-panne', 'a9-maint', '', 'err'],
    ['erreurs', 'introuvable'],
    ['e-terme', 'glossaire']
  ]
},
{
  id: 'detenteur',
  titre: 'Détenteur·rice de badge',
  court: 'Détenteur·rice',
  resume: "Sacha et Camille : obtenir un badge, le prouver, le documenter, le partager et le faire endosser. Claude Petit, sans compte, endosse depuis la page publique.",
  noeuds: [
    {id: 'e-site', type: 'entree', titre: 'Visite du site', sous: 'personne sans compte'},
    {id: 'e-camille', type: 'entree', titre: 'Camille, membre', sous: 'déjà connectée'},
    {id: 'e-public', type: 'entree', titre: 'Lien public d’un badge', sous: 'Claude Petit, sans compte'},
    {id: 'e-notif', type: 'entree', titre: 'Notification reçue', sous: 'décision, endossement…'},

    {id: 'accueil-public', type: 'ecran', brique: 'A1', titre: "Page d'accueil", sous: 'se connecter, vérifier un badge', route: 'accueil-public'},
    {id: 'r-connexion', type: 'renvoi', vers: 'commun', cible: 'a2-email', brique: 'A2', titre: 'Se connecter ou accepter une invitation'},
    {id: 'r-refuse', type: 'renvoi', vers: 'commun', cible: 'a6-refuse', brique: 'A6', err: true, titre: 'Accès refusé'},

    {id: 'accueil', type: 'ecran', brique: 'H1', titre: 'Mon espace', sous: 'mes pods, actions en attente', route: 'accueil?role=membre'},
    {id: 'h1-vide', type: 'manque', brique: 'H1', titre: 'Mon espace vide', sous: 'nouveau membre : par où commencer'},
    {id: 'h1-multi', type: 'manque', brique: 'H1', titre: 'Membre de plusieurs pods', sous: 'choisir le pod'},

    {id: 'pod', type: 'ecran', brique: 'H2', titre: 'Page du pod', sous: 'nuage d’attributs, badges, membres', route: 'pod?role=membre'},
    {id: 'h2-vide', type: 'manque', brique: 'H2', titre: 'Pod sans badge ni activité', sous: 'état vide'},
    {id: 'h2-externe', type: 'manque', brique: 'H2', titre: 'Pod vu sans être membre', sous: 'public ou privé'},

    {id: 'mot-cle', type: 'ecran', brique: 'H4', titre: 'Un attribut', sous: 'ses membres et ses badges', route: 'mot-cle?role=membre'},
    {id: 'mes-mots-cles', type: 'ecran', brique: 'H4', titre: 'Choisir mes attributs', sous: 'liste officielle + les miens', route: 'mes-mots-cles?role=membre'},
    {id: 'membre', type: 'ecran', brique: 'H4', titre: "Profil d'un membre", sous: 'badges, endossements, attributs', route: 'membre?role=membre'},
    {id: 'h4-sans', type: 'manque', brique: 'H4', titre: 'Pod sans attribut officiel', sous: 'proposer les siens'},
    {id: 'h4-doublon', type: 'manque', err: true, brique: 'H4', titre: 'Attribut déjà existant', sous: 'choisir l’officiel'},

    {id: 'badge', type: 'ecran', brique: 'H3', titre: 'Fiche badge', sous: 'critères, accès, revue', route: 'badge?role=membre&badge=couverts'},
    {id: 'd-acces', type: 'decision', brique: 'H3', titre: 'Puis-je revendiquer ?'},
    {id: 'h3-prereq', type: 'etat', err: true, brique: 'H3', titre: 'Prérequis manquant', sous: 'voir le badge préalable', route: 'badge?role=membre&badge=agrofo'},
    {id: 'h3-invit', type: 'etat', err: true, brique: 'H3', titre: 'Sur invitation', sous: 'demander une invitation à revendiquer', route: 'badge?role=membre&badge=demo'},
    {id: 'h3-detenu', type: 'manque', brique: 'H3', titre: 'Déjà détenu', sous: 'voir dans mes badges'},
    {id: 'h3-encours', type: 'manque', brique: 'H3', titre: 'Revendication en cours', sous: 'voir le suivi'},
    {id: 'h3-archive', type: 'manque', err: true, brique: 'H3', titre: 'Badge archivé', sous: 'plus revendicable'},

    {id: 'revendiquer', type: 'ecran', brique: 'H5', titre: 'Revendiquer', sous: 'récit, preuves, pairs', route: 'revendiquer?role=membre&badge=couverts'},
    {id: 'h5-err', type: 'etat', err: true, brique: 'H5', titre: 'Erreur à l’envoi', sous: 'lien invalide, preuve vide, réseau', route: 'revendiquer?role=membre&badge=couverts'},
    {id: 'h5-pair', type: 'manque', err: true, brique: 'H5', titre: 'Aucun pair habilité', sous: 'prévenir l’animation'},
    {id: 'h5-brouillon', type: 'manque', brique: 'H5', titre: 'Brouillon repris', sous: 'enregistré automatiquement'},
    {id: 'h5-annuler', type: 'manque', brique: 'H5', titre: 'Revendication annulée', sous: 'confirmation'},

    {id: 'h6-preuve', type: 'etat', brique: 'H6', titre: 'Déposer une preuve', sous: 'lien typé ou texte, sans fichier', route: 'revendiquer?role=membre&badge=couverts'},
    {id: 'h6-modif', type: 'manque', brique: 'H6', titre: 'Modifier ou retirer', sous: 'une preuve déposée'},
    {id: 'h6-min', type: 'manque', err: true, brique: 'H6', titre: 'Pas assez de preuves', sous: 'nombre minimal non atteint'},
    {id: 'h6-mort', type: 'manque', err: true, brique: 'H6', titre: 'Lien devenu inaccessible', sous: 'le remplacer'},

    {id: 'revendication-envoyee', type: 'ecran', brique: 'H7', titre: 'Suivre sa revendication', sous: 'envoyée, en revue n / N', route: 'revendication-envoyee?role=membre&badge=couverts&claim=1'},
    {id: 'd-decision', type: 'decision', brique: 'H7', titre: 'Décision de revue'},
    {id: 'h7-delivre', type: 'etat', brique: 'H7', titre: 'Badge délivré', sous: 'aussi sans revue', route: 'revendication-envoyee?role=membre&badge=couverts&claim=1'},
    {id: 'h7-complement', type: 'manque', brique: 'H7', titre: 'Complément demandé', sous: 'ajouter des preuves, renvoyer'},
    {id: 'h7-refus', type: 'manque', err: true, brique: 'H7', titre: 'Non validée', sous: 'commentaire : réviser ou abandonner'},
    {id: 'h7-relance', type: 'manque', brique: 'H7', titre: 'Revue en attente', sous: 'relancer les pairs'},

    {id: 'mes-badges', type: 'ecran', brique: 'H8', titre: 'Mes badges', sous: 'reçus, en revue, validés, endossements', route: 'mes-badges?role=membre'},
    {id: 'h8-vide', type: 'manque', brique: 'H8', titre: 'Aucun badge', sous: 'état vide'},
    {id: 'h8-revoque', type: 'manque', err: true, brique: 'H8', titre: 'Badge révoqué ou expiré', sous: 'vu par la ou le titulaire'},

    {id: 'documenter', type: 'ecran', brique: 'H9', titre: 'Documenter mon badge', sous: 'récit, journal de preuves', route: 'documenter?role=membre&badge=membre'},
    {id: 'h9-prive', type: 'manque', brique: 'H9', titre: 'Aucun élément public', sous: 'page publique minimale'},

    {id: 'partage', type: 'ecran', brique: 'H10', titre: 'Partager et exporter', sous: 'Open Badges 3.0, URL, LinkedIn', route: 'partage?role=membre&badge=membre'},
    {id: 'h10-export', type: 'manque', err: true, brique: 'H10', titre: 'Export échoué', sous: 'portefeuille injoignable'},
    {id: 'h10-prive', type: 'manque', brique: 'H10', titre: 'Rendre le badge privé', sous: 'page publique masquée'},

    {id: 'h11-form', type: 'manque', brique: 'H11', titre: 'Demander un endossement', sous: 'destinataire, message'},
    {id: 'h11-ok', type: 'manque', brique: 'H11', titre: 'Demande envoyée', sous: 'confirmation'},
    {id: 'h11-suivi', type: 'manque', brique: 'H11', titre: 'Suivi des demandes', sous: 'relancer'},

    {id: 'badge-public', type: 'ecran', brique: 'H13', titre: 'Page publique du badge', sous: 'vérification, preuves, endossements', route: 'badge-public?role=visiteur&badge=membre'},
    {id: 'badge-revoque', type: 'ecran', err: true, brique: 'H13', titre: 'Badge révoqué', sous: 'page publique', route: 'badge-revoque?role=visiteur&badge=membre'},
    {id: 'h13-expire', type: 'manque', err: true, brique: 'H13', titre: 'Badge expiré', sous: 'page publique'},
    {id: 'h13-prive', type: 'manque', err: true, brique: 'H13', titre: 'Badge rendu privé', sous: 'page masquée'},
    {id: 'h13-verif', type: 'manque', err: true, brique: 'H13', titre: 'Vérification échouée', sous: 'signature invalide'},

    {id: 'endosser', type: 'ecran', brique: 'H12', titre: 'Endosser', sous: 'témoignage, sans compte', route: 'endosser?role=visiteur&badge=membre'},
    {id: 'h12-bloque', type: 'etat', err: true, brique: 'H12', titre: 'Titulaire bloqué·e', sous: 'on ne s’endosse pas soi-même', route: 'endosser?role=membre&badge=membre'},
    {id: 'h12-membre', type: 'manque', brique: 'H12', titre: 'Formulaire prérempli', sous: 'membre connecté·e'},
    {id: 'h12-confirm', type: 'manque', brique: 'H12', titre: 'Confirmer par e-mail', sous: 'avant publication'},
    {id: 'h12-expire', type: 'manque', err: true, brique: 'H12', titre: 'Lien de confirmation expiré', sous: 'en renvoyer un'},
    {id: 'h12-masquer', type: 'manque', brique: 'H12', titre: 'Masquer un endossement', sous: 'choix de la ou du titulaire'},

    {id: 'notifications', type: 'ecran', brique: 'H14', titre: 'Notifications', sous: 'invitations, décisions, endossements', route: 'notifications?role=membre'},
    {id: 'h14-vide', type: 'manque', brique: 'H14', titre: 'Aucune notification', sous: 'état vide'},

    {id: 'parametres', type: 'ecran', brique: 'H15', titre: 'Paramètres et données', sous: 'profil, RGPD, quitter, supprimer', route: 'parametres?role=membre'},
    {id: 'h15-quitter', type: 'manque', brique: 'H15', titre: 'Quitter un pod', sous: 'confirmation'},
    {id: 'h15-suppr', type: 'manque', brique: 'H15', titre: 'Supprimer le compte', sous: 'confirmation'},
    {id: 'h15-export', type: 'manque', brique: 'H15', titre: 'Export des données prêt', sous: 'lien de téléchargement'}
  ],
  aretes: [
    ['e-site', 'accueil-public'],
    ['accueil-public', 'r-connexion', 'se connecter'],
    ['accueil-public', 'badge-public', 'vérifier un badge'],
    ['r-connexion', 'accueil'],
    ['e-camille', 'accueil'],
    ['accueil', 'h1-vide', 'nouveau membre'],
    ['accueil', 'h1-multi', 'plusieurs pods'],
    ['accueil', 'pod'],
    ['h1-multi', 'pod'],
    ['accueil', 'mes-badges'],
    ['accueil', 'notifications'],
    ['accueil', 'parametres'],

    ['pod', 'h2-vide', 'aucun badge'],
    ['pod', 'h2-externe', 'non membre'],
    ['h2-externe', 'r-refuse', 'pod privé', 'err'],
    ['pod', 'mot-cle', 'clic sur un attribut'],
    ['pod', 'badge'],
    ['mot-cle', 'membre'],
    ['mot-cle', 'badge'],
    ['mes-badges', 'mes-mots-cles', 'mes attributs'],
    ['mes-mots-cles', 'h4-sans', 'liste vide'],
    ['mes-mots-cles', 'h4-doublon', 'proposition', 'err'],

    ['badge', 'd-acces'],
    ['d-acces', 'revendiquer', 'oui'],
    ['d-acces', 'h3-prereq', 'prérequis', 'err'],
    ['d-acces', 'h3-invit', 'invitation', 'err'],
    ['d-acces', 'h3-detenu', 'déjà détenu'],
    ['d-acces', 'h3-encours', 'en cours'],
    ['d-acces', 'h3-archive', 'archivé', 'err'],
    ['h3-detenu', 'mes-badges'],
    ['h3-encours', 'revendication-envoyee'],

    ['revendiquer', 'h6-preuve', 'ajouter une preuve'],
    ['h6-preuve', 'h6-modif'],
    ['h6-preuve', 'h6-min', '', 'err'],
    ['h6-preuve', 'h6-mort', '', 'err'],
    ['revendiquer', 'h5-brouillon', 'quitter'],
    ['h5-brouillon', 'revendiquer', 'reprendre'],
    ['revendiquer', 'h5-annuler'],
    ['revendiquer', 'h5-err', 'envoyer', 'err'],
    ['revendiquer', 'h5-pair', 'choisir les pairs', 'err'],
    ['revendiquer', 'revendication-envoyee', 'envoyer'],

    ['revendication-envoyee', 'h7-relance', 'attente longue'],
    ['revendication-envoyee', 'd-decision'],
    ['d-decision', 'h7-delivre', 'validée'],
    ['d-decision', 'h7-complement', 'complément'],
    ['d-decision', 'h7-refus', 'non validée', 'err'],
    ['h7-complement', 'h6-preuve', 'nouvelles preuves'],
    ['h7-refus', 'revendiquer', 'réviser'],
    ['h7-delivre', 'mes-badges'],

    ['mes-badges', 'h8-vide', 'aucun'],
    ['mes-badges', 'h8-revoque', 'révoqué', 'err'],
    ['mes-badges', 'documenter'],
    ['mes-badges', 'partage'],
    ['documenter', 'h6-preuve', 'journal de preuves'],
    ['documenter', 'h9-prive'],
    ['documenter', 'h11-form', 'depuis une preuve'],
    ['partage', 'h11-form', 'demander'],
    ['partage', 'h10-export', 'exporter', 'err'],
    ['partage', 'h10-prive'],
    ['h10-prive', 'h13-prive'],
    ['partage', 'badge-public', 'URL publique'],
    ['h11-form', 'h11-ok'],
    ['h11-ok', 'h11-suivi'],
    ['h11-ok', 'badge-public', 'e-mail à la personne'],

    ['e-public', 'badge-public'],
    ['badge-public', 'badge-revoque', 'révoqué', 'err'],
    ['badge-public', 'h13-expire', 'expiré', 'err'],
    ['badge-public', 'h13-verif', '', 'err'],
    ['badge-public', 'endosser', 'endosser'],
    ['badge-public', 'h12-membre', 'membre connecté·e'],
    ['h12-membre', 'h12-confirm'],
    ['endosser', 'h12-bloque', 'titulaire', 'err'],
    ['endosser', 'h12-confirm'],
    ['h12-confirm', 'h12-expire', 'lien expiré', 'err'],
    ['h12-confirm', 'badge-public', 'endossement affiché'],
    ['mes-badges', 'h12-masquer'],

    ['e-notif', 'notifications'],
    ['notifications', 'h14-vide', 'aucune'],
    ['notifications', 'revendication-envoyee', 'décision'],
    ['notifications', 'mes-badges', 'endossement reçu'],

    ['parametres', 'h15-quitter'],
    ['parametres', 'h15-suppr'],
    ['parametres', 'h15-export']
  ]
},
{
  id: 'createur',
  titre: 'Créateur·rice de pod ou de badge',
  court: 'Créateur·rice',
  resume: "Alix (animation) lance et fait vivre un pod, Noé (gardien·ne) fait vivre un badge, Dominique (évaluation) examine les revendications.",
  noeuds: [
    {id: 'e-site', type: 'entree', titre: 'Visite du site', sous: 'personne sans compte'},
    {id: 'e-alix', type: 'entree', titre: 'Alix, animateur·rice', sous: 'connecté·e'},
    {id: 'e-noe', type: 'entree', titre: 'Noé, gardien·ne', sous: 'du badge Couverts végétaux'},
    {id: 'e-dominique', type: 'entree', titre: 'Dominique, évaluateur·rice', sous: 'notification d’examen'},

    {id: 'accueil-public', type: 'ecran', brique: 'A1', titre: "Page d'accueil", sous: 'créer un pod', route: 'accueil-public'},
    {id: 'r-compte', type: 'renvoi', vers: 'commun', cible: 'a3-compte', brique: 'A3', titre: 'Créer un compte puis se connecter'},
    {id: 'r-refuse', type: 'renvoi', vers: 'commun', cible: 'a6-refuse', brique: 'A6', err: true, titre: 'Accès refusé'},
    {id: 'r-invitation', type: 'renvoi', vers: 'commun', cible: 'invitation', brique: 'A4', titre: 'La personne reçoit l’invitation'},
    {id: 'r-suivi', type: 'renvoi', vers: 'detenteur', cible: 'd-decision', brique: 'H7', titre: 'Décision vue par la ou le titulaire'},
    {id: 'r-public', type: 'renvoi', vers: 'detenteur', cible: 'badge-revoque', brique: 'H13', titre: 'Page publique : badge révoqué'},

    {id: 'creer-pod', type: 'ecran', brique: 'C1', titre: 'Créer un pod', sous: 'nom, mission, attributs, catégories, rôles, invitations', route: 'creer-pod?role=anim'},
    {id: 'c1-nom', type: 'manque', err: true, brique: 'C1', titre: 'Nom déjà pris', sous: 'en choisir un autre'},
    {id: 'c1-brouillon', type: 'manque', brique: 'C1', titre: 'Brouillon repris', sous: 'reprendre l’assistant'},
    {id: 'c1-ok', type: 'manque', brique: 'C1', titre: 'Pod créé', sous: 'créer le premier badge'},

    {id: 'pod', type: 'ecran', brique: 'H2', titre: 'Page du pod', sous: 'actions d’animation visibles', route: 'pod?role=anim'},
    {id: 'd-role', type: 'decision', brique: 'H2', titre: 'Badge de rôle ?'},

    {id: 'c2-edit', type: 'manque', brique: 'C2', titre: 'Modifier le pod', sous: 'mission, règles, catégories, visibilité'},
    {id: 'c2-ok', type: 'manque', brique: 'C2', titre: 'Modifications enregistrées', sous: 'confirmation'},

    {id: 'mots-cles-gestion', type: 'ecran', brique: 'AT', titre: 'Gérer les attributs', sous: 'créer, rendre officiel', route: 'mots-cles-gestion?role=anim'},

    {id: 'inviter', type: 'ecran', brique: 'C3', titre: 'Inviter', sous: 'personnelle, badge facultatif', route: 'inviter?role=anim'},
    {id: 'c3-membre', type: 'manque', err: true, brique: 'C3', titre: 'Adresse déjà membre', sous: 'rien à envoyer'},
    {id: 'c3-attente', type: 'manque', brique: 'C3', titre: 'Invitation en attente', sous: 'relancer ou révoquer'},

    {id: 'campagne', type: 'ecran', brique: 'C4', titre: 'Campagne CSV', sous: 'vérifier, envoyer, suivre', route: 'campagne?role=anim'},
    {id: 'd-csv', type: 'decision', brique: 'C4', titre: 'Fichier valide ?'},
    {id: 'c4-illisible', type: 'manque', err: true, brique: 'C4', titre: 'Fichier illisible', sous: 'ou colonnes manquantes'},
    {id: 'c4-500', type: 'manque', err: true, brique: 'C4', titre: 'Plus de 500 lignes', sous: 'découper le fichier'},
    {id: 'c4-vide', type: 'manque', err: true, brique: 'C4', titre: 'Aucune ligne valide', sous: 'corriger le fichier'},

    {id: 'membres', type: 'ecran', brique: 'C5', titre: 'Membres et rôles', sous: 'attribuer un rôle', route: 'membres?role=anim'},
    {id: 'c5-role', type: 'manque', brique: 'C5', titre: 'Retirer un rôle', sous: 'confirmation'},
    {id: 'c5-membre', type: 'manque', brique: 'C5', titre: 'Retirer un membre', sous: 'confirmation'},
    {id: 'c5-dernier', type: 'manque', err: true, brique: 'C5', titre: 'Dernier·e animateur·rice', sous: 'désigner quelqu’un avant de partir'},

    {id: 'badges-bibliotheque', type: 'ecran', brique: 'C6', titre: 'Bibliothèque des badges', sous: 'par catégorie et statut', route: 'badges-bibliotheque?role=anim'},
    {id: 'c6-vide', type: 'manque', brique: 'C6', titre: 'Pod sans badge', sous: 'créer le premier'},

    {id: 'badge-rapide', type: 'ecran', brique: 'C7', titre: 'Créer vite ou dupliquer', sous: 'nom, catégorie, critères', route: 'badge-rapide?role=anim'},
    {id: 'c7-err', type: 'manque', err: true, brique: 'C7', titre: 'Champ manquant', sous: 'ou nom en doublon'},

    {id: 'creer-badge', type: 'ecran', brique: 'C8', titre: '1. Identité', sous: 'nom, catégorie, critères', route: 'creer-badge?role=anim'},
    {id: 'cb-visuel', type: 'ecran', brique: 'C8', titre: '2. Visuel', sous: 'généré ou importé', route: 'cb-visuel?role=anim'},
    {id: 'cb-acces', type: 'ecran', brique: 'C8', titre: '3. Accès', sous: 'libre, invitation, prérequis', route: 'cb-acces?role=anim'},
    {id: 'cb-revue', type: 'ecran', brique: 'C8', titre: '4. Revue', sous: 'aucune, pairs, évaluateurs', route: 'cb-revue?role=anim'},
    {id: 'cb-preuves', type: 'ecran', brique: 'C8', titre: '5. Preuves', sous: 'liens, nombre minimal', route: 'cb-preuves?role=anim'},
    {id: 'd-cat', type: 'decision', brique: 'C8', titre: 'Catégorie Rôles ?'},
    {id: 'cb-droits', type: 'ecran', brique: 'C8', titre: '6. Droits liés', sous: 'créer, inviter, examiner', route: 'cb-droits?role=anim'},
    {id: 'cb-recap', type: 'ecran', brique: 'C8', titre: '7. Récapitulatif', sous: 'brouillon ou publier', route: 'cb-recap?role=anim'},
    {id: 'c8-err', type: 'manque', err: true, brique: 'C8', titre: 'Erreur de validation', sous: 'à chaque étape'},
    {id: 'c8-quitter', type: 'manque', brique: 'C8', titre: 'Quitter sans enregistrer ?', sous: 'confirmation'},
    {id: 'c8-revue', type: 'manque', err: true, brique: 'C8', titre: 'Revue impossible', sous: 'aucun pair habilité'},

    {id: 'badge-gere', type: 'ecran', brique: 'C9', titre: 'Gérer un badge publié', sous: 'modifier, archiver, détenteurs', route: 'badge-gere?role=anim&badge=couverts'},
    {id: 'c9-avert', type: 'manque', brique: 'C9', titre: 'Badge déjà délivré', sous: 'avertissement avant modification'},
    {id: 'c9-archive', type: 'manque', brique: 'C9', titre: 'Archiver', sous: 'confirmation'},

    {id: 'c10-motif', type: 'manque', brique: 'C10', titre: 'Révoquer', sous: 'choisir la personne, motif'},
    {id: 'c10-confirm', type: 'manque', brique: 'C10', titre: 'Confirmer la révocation', sous: 'irréversible'},
    {id: 'c10-notif', type: 'manque', brique: 'C10', titre: 'Personne prévenue', sous: 'notification et e-mail'},

    {id: 'revues', type: 'ecran', brique: 'C11', titre: 'File des revues', sous: 'à examiner, traitées', route: 'revues?role=eval'},
    {id: 'revue', type: 'ecran', brique: 'C11', titre: 'Examiner', sous: 'preuves, critères, décision', route: 'revue?role=eval'},
    {id: 'd-revue', type: 'decision', brique: 'C11', titre: 'Décision'},
    {id: 'c11-traitee', type: 'manque', err: true, brique: 'C11', titre: 'Déjà traitée', sous: 'par une autre personne'},
    {id: 'c11-conflit', type: 'manque', err: true, brique: 'C11', titre: 'Conflit d’intérêt', sous: 'personne proche : se retirer'},

    {id: 'badge-annonce', type: 'ecran', brique: 'C12', titre: 'Écrire aux personnes concernées', sous: 'détenteurs, en revue', route: 'badge-annonce?role=gard&badge=couverts'}
  ],
  aretes: [
    ['e-site', 'accueil-public'],
    ['accueil-public', 'r-compte', 'créer un pod'],
    ['r-compte', 'creer-pod'],
    ['creer-pod', 'c1-nom', 'nom', 'err'],
    ['creer-pod', 'c1-brouillon', 'quitter'],
    ['c1-brouillon', 'creer-pod', 'reprendre'],
    ['creer-pod', 'inviter', 'étape 6'],
    ['creer-pod', 'c1-ok', 'terminer'],
    ['c1-ok', 'badge-rapide', 'premier badge'],
    ['c1-ok', 'pod'],

    ['e-alix', 'pod'],
    ['pod', 'd-role', 'action d’animation'],
    ['d-role', 'r-refuse', 'non', 'err'],
    ['d-role', 'c2-edit', 'paramétrer'],
    ['d-role', 'mots-cles-gestion', 'attributs'],
    ['d-role', 'inviter', 'inviter'],
    ['d-role', 'membres', 'membres'],
    ['d-role', 'badges-bibliotheque', 'badges'],
    ['c2-edit', 'c2-ok'],

    ['inviter', 'c3-membre', 'déjà membre', 'err'],
    ['inviter', 'c3-attente', 'déjà invitée'],
    ['inviter', 'r-invitation', 'envoyer'],
    ['inviter', 'campagne', 'fichier CSV'],
    ['campagne', 'd-csv'],
    ['d-csv', 'c4-illisible', 'illisible', 'err'],
    ['d-csv', 'c4-500', '> 500', 'err'],
    ['d-csv', 'c4-vide', 'aucune ligne', 'err'],
    ['d-csv', 'r-invitation', 'envoyer'],

    ['membres', 'inviter', 'attribuer un rôle'],
    ['membres', 'c5-role'],
    ['membres', 'c5-membre'],
    ['membres', 'c5-dernier', 'partir', 'err'],

    ['badges-bibliotheque', 'c6-vide', 'aucun badge'],
    ['badges-bibliotheque', 'badge-rapide', 'créer vite, dupliquer'],
    ['badges-bibliotheque', 'creer-badge', 'assistant'],
    ['badges-bibliotheque', 'badge-gere', 'un badge publié'],
    ['c6-vide', 'badge-rapide'],

    ['badge-rapide', 'c7-err', 'publier', 'err'],
    ['badge-rapide', 'badge-gere', 'publié'],
    ['badge-rapide', 'creer-badge', 'plus de réglages'],

    ['creer-badge', 'cb-visuel'],
    ['cb-visuel', 'cb-acces'],
    ['cb-acces', 'cb-revue'],
    ['cb-revue', 'cb-preuves'],
    ['cb-preuves', 'd-cat'],
    ['d-cat', 'cb-droits', 'oui'],
    ['d-cat', 'cb-recap', 'non'],
    ['cb-droits', 'cb-recap'],
    ['creer-badge', 'c8-err', 'à chaque étape', 'err'],
    ['creer-badge', 'c8-quitter', 'quitter'],
    ['cb-revue', 'c8-revue', 'aucun pair', 'err'],
    ['cb-recap', 'badges-bibliotheque', 'brouillon'],
    ['cb-recap', 'badge-gere', 'publier'],

    ['e-noe', 'badge-gere'],
    ['badge-gere', 'c9-avert', 'modifier'],
    ['c9-avert', 'creer-badge'],
    ['badge-gere', 'c9-archive'],
    ['badge-gere', 'inviter', 'inviter à revendiquer'],
    ['badge-gere', 'badge-annonce', 'écrire'],
    ['badge-gere', 'c10-motif', 'révoquer'],
    ['c10-motif', 'c10-confirm'],
    ['c10-confirm', 'c10-notif'],
    ['c10-notif', 'r-public'],

    ['e-dominique', 'revues'],
    ['revues', 'revue'],
    ['revues', 'c11-traitee', 'déjà traitée', 'err'],
    ['revue', 'c11-conflit', 'personne proche', 'err'],
    ['revue', 'd-revue'],
    ['d-revue', 'r-suivi', 'valider, compléter ou non'],
    ['d-revue', 'revues', 'suivante']
  ]
}
];
