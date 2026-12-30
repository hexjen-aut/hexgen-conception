// Projets montrés dans « Réalisations » et dans le portfolio.
// Règle de la charte : un projet dont le lien ne marche pas n'est pas montré.
export const projets = [
  {
    id: 'wenna',
    nom: 'WennaShop',
    etat: 'En ligne',
    lieu: 'Maroc et Gabon',
    lien: 'https://www.wennashop.com',
    texteLien: 'Visiter WennaShop',
    capture: '/captures/wenna.webp',
    resume: 'Notre propre marketplace. Elle réunit des vendeurs et des acheteurs du Maroc et du Gabon : comptes, panier, suivi de commande, prix en dirhams et en FCFA, paiement à la livraison.',
    besoin: 'Acheter et vendre entre le Maroc et le Gabon, avec deux monnaies et des habitudes de paiement différentes.',
    construit: 'La marketplace complète : espaces vendeur et acheteur, panier, suivi de commande, prix en dirhams et en FCFA, double authentification, commissions par catégorie.',
    outils: 'Next.js, Supabase, Vercel',
  },
  {
    id: 'saveurs',
    nom: 'Les saveurs africaines',
    etat: 'En ligne',
    lien: 'https://les-saveurs-africain.vercel.app/',
    texteLien: 'Voir le site',
    capture: '/captures/saveurs.webp',
    resume: 'Un restaurant de Casablanca qui vend en livraison. Le client compose son panier sur le site, puis sa commande part sur WhatsApp.',
    besoin: 'Un restaurant de Casablanca sans salle, qui vend uniquement en livraison.',
    construit: 'Le menu par catégories, le panier et la commande, qui arrive déjà rédigée sur le WhatsApp du restaurant.',
    outils: 'React, Vite, Supabase, Vercel',
  },
  {
    id: 'ecole',
    nom: 'Le Champ des Colombes',
    etat: 'En ligne',
    lien: 'https://champ-des-colombes.vercel.app/',
    texteLien: 'Voir le site',
    capture: '/captures/ecole.webp',
    resume: 'Une école privée d’Akanda, près de Libreville. Les parents découvrent les cycles et envoient leur demande d’inscription en ligne.',
    besoin: 'Une école privée d’Akanda, au Gabon, qui veut accueillir plus d’élèves.',
    construit: 'Le site de l’école : cycles, vie scolaire, demande d’inscription en ligne et espace d’administration.',
    outils: 'Vite, Vercel',
  },
]

export const enCours = [
  ['Luna', 'Un agent WhatsApp qui classe les prospects : chaud, tiède ou froid.', 'n8n, Gemini, WhatsApp Business'],
  ['Sanemi OS', 'Mon tableau de bord : objectifs, idées et dépenses au même endroit.', 'Supabase, Vercel'],
  ['Fixi', 'Une application pour faire réparer son téléphone à domicile, à Casablanca.', 'En préparation'],
]

// Photos : mettre le fichier dans public/ et écrire son chemin ici.
// Tant que la valeur est null, la page s'affiche sans emplacement vide.
export const photoFondateur = null // section « À propos », format 4 par 5
export const portrait = null // portfolio, format 16 par 10

// Études, premiers métiers, dates : un paragraphe par ligne. À fournir par Lord Sanemi.
export const parcours = []

export const atouts = [
  ['Un seul interlocuteur', 'Vous parlez à la personne qui conçoit, développe et met en ligne votre projet.'],
  ['Deux marchés connus de l’intérieur', 'Le dirham et le FCFA, le virement et le mobile money, Casablanca et Libreville.'],
  ['Des explications sans jargon', 'Vous savez ce qui est fait, ce que cela coûte et ce qui reste à votre charge.'],
]
