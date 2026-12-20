// Fonctions utilitaires d'affichage. Pures : aucune dépendance à React.

const nombre = new Intl.NumberFormat('fr-FR');

// 12500 -> "12 500 FCFA" (on remplace les espaces insécables pour que le texte soit simple à comparer)
export function formatPrice(value) {
  return `${nombre.format(value).replace(/[  ]/g, ' ')} FCFA`;
}

// Pourcentage de remise entre l'ancien et le nouveau prix : 36000 -> 29500 = 18
export function discountPercent(oldPrice, price) {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

// Pour comparer sans tenir compte des majuscules ni des accents : "Éléphant" -> "elephant"
export function normalize(text) {
  return String(text)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}

// Date lisible en français : "2 décembre 2026"
export function formatDate(iso) {
  return new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}
