// Fonctions utilitaires d'affichage

const nombre = new Intl.NumberFormat('fr-FR');

// 12500 -> "12 500 FCFA" (on remplace les espaces insecables pour le texte soit simple a comparer)

export function formatPrice(value) {
    return `${nombre.format(value).replace(/[\u00A0\u202F]/g, ' ') } FCFA`; 
}

// Pourcentage de remise entre l'ancien et le nouveau prix 
export function discountPercent(oldPrice, price) {
    if (!oldPrice || oldPrice <= price) return 0;
    return Math.round(((oldPrice - price) / oldPrice) * 100); 
}

// Pour comparer sans tenir compte des majuscules ni des accents: "éléphant" -> "elephant"

export function normalize(text) {
    return String(text)
        .normalize('NFD') // separe la lettre de son accent 
        .replace(/[\u0300-\u036f]/g, '') // 'éléphant Café'.normalize('NFD).replace(/[u300-\u036f]/g, ''); -> "elephant cafe"
        .toLowerCase()
        .trim();

}

// Date lisible en francais : "8 decembre 2026" toLocaleDateString()
export function formatDate(iso) {
    return  new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric'});

    
}