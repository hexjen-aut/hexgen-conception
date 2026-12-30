// Tout ce qui se vend sur le site est ici : modifier un prix ou ajouter
// un service se fait dans ce fichier, sans toucher aux composants.

export const contact = {
  whatsapp: '212766237011',
  whatsappAffiche: '+212 766 237 011',
  email: 'bandomapoathy@gmail.com',
}

export const devises = {
  dh: { nom: 'Maroc, en DH', suffixe: 'DH' },
  fcfa: { nom: 'Gabon, en FCFA', suffixe: 'FCFA' },
}

// Source : document « Offre Agents IA Hexjen » (28 octobre 2026).
export const moisEngagement = 3

export const agents = [
  {
    id: 'accueil',
    nom: 'Accueil',
    resume: 'Répond à vos clients sur WhatsApp, de jour comme de nuit.',
    pour: 'Boutiques, e-commerce, restaurants',
    delai: '7 jours',
    miseEnPlace: { dh: 3500, fcfa: 210000 },
    mensuel: { dh: 690, fcfa: 40000 },
    points: [
      'Réponses 24 h/24 à partir de vos propres informations',
      'Transmission à un humain dès que la question sort du cadre',
    ],
  },
  {
    id: 'ventes',
    nom: 'Ventes',
    resume: 'Trie les demandes et vous amène les clients prêts à acheter.',
    pour: 'Immobilier, écoles privées, auto-écoles, cliniques',
    delai: '14 jours',
    miseEnPlace: { dh: 6900, fcfa: 410000 },
    mensuel: { dh: 1290, fcfa: 75000 },
    base: 'Accueil',
    points: [
      'Chaque prospect classé : chaud, tiède ou froid',
      'Proposition de rendez-vous et relances',
      'Suivi des prospects rempli dans Google Sheets',
    ],
  },
  {
    id: 'operations',
    nom: 'Opérations',
    resume: 'Suit la commande et le paiement après la vente.',
    pour: 'E-commerce, livraison, services à domicile',
    delai: '21 jours',
    miseEnPlace: { dh: 9900, fcfa: 590000 },
    mensuel: { dh: 1990, fcfa: 120000 },
    base: 'Ventes',
    points: [
      'Suivi de commande',
      'Confirmation de paiement',
      'Rappels de rendez-vous et de paiement',
    ],
  },
]

// PRIX PROPOSÉS, à valider : aucun tarif de site web n'existait avant.
export const sites = [
  {
    id: 'page',
    nom: 'Page unique',
    detail: 'Une page qui présente une offre et amène le visiteur sur votre WhatsApp.',
    delai: '7 jours',
    prix: { dh: 2500, fcfa: 150000 },
  },
  {
    id: 'vitrine',
    nom: 'Site vitrine',
    detail: 'Jusqu’à 5 pages : activité, services, réalisations, contact. Référencement de base compris.',
    delai: '14 jours',
    prix: { dh: 4900, fcfa: 290000 },
  },
  {
    id: 'boutique',
    nom: 'Boutique en ligne',
    detail: 'Catalogue, panier, commandes et tableau de bord pour gérer vos produits.',
    delai: '30 jours',
    prix: { dh: 9900, fcfa: 590000 },
  },
]
export const entretienSite = { dh: 290, fcfa: 17000 }

// Source : « Proposition et bon de commande, pilote prospection » (novembre 2026).
// Pour ajouter un service : copier un bloc. Sans prix, le site affiche « Sur devis ».
export const autresServices = [
  {
    id: 'prospection',
    nom: 'Prospection assistée par IA',
    detail:
      'En 30 jours : 10 entreprises étudiées, les décideurs identifiés, un email personnalisé par entreprise prêt à relire et un tableau de suivi.',
    prix: { dh: 2500, fcfa: 150000 },
  },
  {
    id: 'automatisation',
    nom: 'Automatisation sur mesure',
    detail: 'Relier vos outils entre eux : caisse, logiciel de gestion, formulaires, tableaux, WhatsApp.',
  },
]

export const inclus = [
  'L’hébergement de l’agent et les coûts d’IA',
  'Une mise à jour de ses informations chaque mois',
  'Un rapport mensuel : conversations, demandes transmises, prospects chauds',
  'L’assistance par WhatsApp, réponse sous 48 h ouvrées',
  'Le français et l’anglais',
]
export const nonInclus = [
  'Les messages facturés par Meta : au-delà de 1 000 réponses par mois et par numéro, et tous les messages marketing',
  'Le raccordement à un logiciel métier, sur devis',
  'La création de visuels, de contenus ou de campagnes',
  'La darija et l’arabe, disponibles en option',
]

export const etapes = [
  ['Un appel de 20 minutes', 'Combien de messages par jour, quelles questions reviennent, qui répond aujourd’hui. Vous savez à la fin si un agent vous est utile.'],
  ['Un essai de 14 jours', 'L’agent Accueil travaille sur votre numéro, avec une mise en place à moitié prix. Cette somme est déduite si vous continuez.'],
  ['Un contrat de 3 mois', 'L’abonnement se paie au début de chaque mois, par virement ou mobile money.'],
  ['La mise en route', 'Nous rassemblons vos questions fréquentes, nous testons l’agent, puis il passe en ligne. Premier rapport à la fin du mois.'],
]

export const questions = [
  ['Est-ce que l’agent peut se tromper ?', 'Oui, comme tout outil d’IA. Pour limiter ce risque, il s’appuie sur les informations que vous avez validées et il est réglé pour vous transmettre la conversation quand la réponse n’y figure pas.'],
  ['Est-ce que je garde mon numéro WhatsApp ?', 'Oui, l’agent travaille sur un numéro WhatsApp Business à votre nom. La vérification se fait auprès de Meta avec votre entreprise, et nous vous accompagnons.'],
  ['Pourquoi Meta peut-il me facturer des messages ?', 'Depuis octobre 2026, Meta offre 1 000 réponses par mois et par numéro, puis facture chaque message. Les petits volumes restent dans la partie gratuite. Nous estimons le vôtre pendant l’appel.'],
  ['Puis-je changer d’agent plus tard ?', 'Oui. Chaque niveau reprend le précédent, vous montez sans tout refaire.'],
  ['À quoi sert l’entretien d’un site ?', 'Il couvre l’hébergement, les mises à jour techniques et les petites corrections de texte ou d’image.'],
]
