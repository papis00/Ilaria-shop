// Logique de tri du catalogue (fonction pure → testable sans React).
import { discountPercent } from './format.js';

export const SORT_OPTIONS = [
  { value: 'popular', label: 'Popularité' },
  { value: 'new', label: 'Nouveautés' },
  { value: 'price-asc', label: 'Prix croissant' },
  { value: 'price-desc', label: 'Prix décroissant' },
  { value: 'rating', label: 'Mieux notés' },
  { value: 'discount', label: 'Plus fortes promos' },
];

export const DEFAULT_SORT = 'popular';

// ⚠️ .sort() MODIFIE le tableau d'origine : on trie donc toujours une COPIE ([...list]).
export function sortProducts(list, sort) {
  const copy = [...list];
  switch (sort) {
    case 'new':
      return copy.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)) || b.id - a.id);
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price);
    case 'rating':
      return copy.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    case 'discount':
      return copy.sort((a, b) => discountPercent(b.oldPrice, b.price) - discountPercent(a.oldPrice, a.price));
    case 'popular':
    default:
      return copy.sort((a, b) => b.reviews - a.reviews);
  }
}
