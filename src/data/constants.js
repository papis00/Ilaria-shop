// Constantes métier : un seul endroit à modifier si une règle change.

// Catégories affichées sur l'accueil et dans les filtres de la boutique.
export const CATEGORIES = [
  { id: 'mode', label: 'Mode', emoji: '👗', hue: 330 },
  { id: 'tech', label: 'High-Tech', emoji: '🎧', hue: 225 },
  { id: 'maison', label: 'Maison', emoji: '🛋️', hue: 28 },
  { id: 'beaute', label: 'Beauté', emoji: '💄', hue: 350 },
  { id: 'sport', label: 'Sport', emoji: '⚽', hue: 150 },
  { id: 'livres', label: 'Livres', emoji: '📚', hue: 265 },
];

// Livraison offerte à partir de ce montant (en FCFA), sinon frais fixes.
export const FREE_SHIPPING_FROM = 50000;
export const SHIPPING_FEE = 2000;

// Codes promo : « percent » = réduction en %, « freeShipping » = livraison offerte.
export const COUPONS = {
  ILARIA10: { type: 'percent', value: 10, label: '10 % de réduction' },
  LIVRAISON: { type: 'freeShipping', label: 'Livraison offerte' },
};

export const CITIES = ['Dakar', 'Thiès', 'Saint-Louis', 'Touba', 'Kaolack', 'Mbour', 'Ziguinchor'];

export const PAYMENT_METHODS = [
  { id: 'cash', label: 'Paiement à la livraison' },
  { id: 'wave', label: 'Wave' },
  { id: 'orange', label: 'Orange Money' },
];

// Taille d'une « page » de résultats dans la boutique.
export const PAGE_SIZE = 8;
