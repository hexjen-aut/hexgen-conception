// Conversations fictives montrées dans l'accueil du site.
export const demos = {
  accueil: {
    lieu: 'Boutique de vêtements',
    heure: '23 h 47',
    messages: [
      ['client', 'Bonsoir, la robe verte existe en taille 42 ?'],
      ['agent', 'Bonsoir ! Oui, elle existe du 36 au 44. La boutique ouvre demain à 9 h, et nous livrons aussi en ville.'],
      ['client', 'Vous faites un prix si j’en prends dix ?'],
      ['agent', 'Pour une commande de dix pièces, je transmets à la responsable. Elle vous répond ici demain matin.'],
    ],
    recu: ['Demande à traiter', 'Remise pour 10 robes vertes, taille 42'],
  },
  ventes: {
    lieu: 'École privée',
    heure: '20 h 12',
    messages: [
      ['client', 'Bonjour, il reste des places en 6e pour la rentrée ?'],
      ['agent', 'Bonjour ! Oui. Votre enfant est dans quelle école cette année ?'],
      ['client', 'En CM2 à Akanda. On veut décider cette semaine.'],
      ['agent', 'Je vous propose une visite jeudi à 10 h ou vendredi à 15 h. Laquelle vous convient ?'],
      ['client', 'Jeudi 10 h, parfait.'],
    ],
    recu: ['Prospect chaud', 'Entrée en 6e, visite jeudi à 10 h'],
  },
  operations: {
    lieu: 'Service de livraison',
    heure: '7 h 05',
    messages: [
      ['client', 'Bonjour, où en est ma commande 318 ?'],
      ['agent', 'Bonjour ! Elle est prête. Il manque seulement le paiement pour lancer la livraison.'],
      ['client', 'C’est payé à l’instant.'],
      ['agent', 'Paiement confirmé, merci. Le livreur passe aujourd’hui entre 11 h et 13 h.'],
    ],
    recu: ['Commande 318 payée', 'Livraison aujourd’hui, 11 h à 13 h'],
  },
}
