// constantes metier: un seul endroit a modifier si une regle change

// Categories affiches sur l'accueil et dans les filtres de la boutique

export const CATEGORIES = [
    { id: 'mode', label: 'Mode', emoji: '👗', hue: 330 },
    { id: 'tech', label: 'High-Tech', emoji: '🎧', hue: 225 },
    { id: 'maison', label: 'Maison', emoji: '🛋', hue: 28 },
    { id: 'beaute', label: 'Beauté', emoji: '💄', hue: 350 },
    { id: 'sport', label: 'Sport', emoji: '⚽', hue: 150 },
    { id: 'livres', label: 'Livres', emoji: '📚', hue: 265 },
]

// Livraison offerte a partir de ce montant (en FCFA), sinon frais fixes.

export const FREE_SHIPPING_FROM = 50000;
export const SHIPPING_FEE = 2000;

// codes promo : percent >> = reduction en % << freeShipping >> = livraison offerte.
export const COUPONS = {
    ILARIA10 : {type: 'percent', value: 10, label: '10% de reduction'},
    LIVRAISON: {type: 'freeShipping', label: 'Livraison offerte'}
};

export const CITIES = ['Dakar', 'Thies', 'Saint-Louis', 'Touba', 'Kaolack', 'Mbour', 'Ziguinchor'];

// Methode de paiement

export const PAYMENT_METHODS = [
    { id: 'cash', label: 'Paiement a la livraison' },
    { id: 'wave', label: 'wave' },
    { id: 'orange', label: 'Orange Money' },
];

// Taille d'une page de resultats dans la boutique 

export const PAGE_SIZE = 8;
