// Logique du panier : 100 % pures (aucun React ici) → faciles à tester et à relire.
import { COUPONS, FREE_SHIPPING_FROM, SHIPPING_FEE } from '../data/constants.js';

export const initialCart = { items: [], coupon: null };

// Une quantité doit toujours rester entre 1 et le stock disponible.
const clamp = (qty, stock) => Math.max(1, Math.min(Math.floor(qty) || 1, stock));

// On copie les informations utiles du produit dans le panier (« instantané ») :
// le panier s'affiche sans avoir à recharger le catalogue.
const toLine = (product, qty) => ({
  id: product.id,
  name: product.name,
  price: product.price,
  emoji: product.emoji,
  hue: product.hue,
  stock: product.stock,
  category: product.category,
  qty: clamp(qty, product.stock),
});

// Reducer : (état, action) => nouvel état. Jamais de mutation : on renvoie des copies.
export function cartReducer(state, action) {
  switch (action.type) {
    case 'add': {
      const { product, qty = 1 } = action;
      const exists = state.items.some((line) => line.id === product.id);
      const items = exists
        ? state.items.map((line) =>
            line.id === product.id ? { ...line, qty: clamp(line.qty + qty, line.stock) } : line
          )
        : [...state.items, toLine(product, qty)];
      return { ...state, items };
    }
    case 'setQty':
      return {
        ...state,
        items: state.items.map((line) =>
          line.id === action.id ? { ...line, qty: clamp(action.qty, line.stock) } : line
        ),
      };
    case 'remove':
      return { ...state, items: state.items.filter((line) => line.id !== action.id) };
    case 'applyCoupon':
      return { ...state, coupon: action.code };
    case 'removeCoupon':
      return { ...state, coupon: null };
    case 'clear':
      return initialCart;
    default:
      return state; // action inconnue : on ne casse rien
  }
}

// Calcule les totaux à partir des lignes : on ne STOCKE jamais un total (risque d'incohérence),
// on le DÉDUIT à chaque fois.
export function computeSummary(items, coupon) {
  const rule = coupon ? COUPONS[coupon] : null;
  const count = items.reduce((sum, line) => sum + line.qty, 0);
  const subtotal = items.reduce((sum, line) => sum + line.price * line.qty, 0);
  const discount = rule?.type === 'percent' ? Math.round((subtotal * rule.value) / 100) : 0;
  const afterDiscount = subtotal - discount;

  const hasItems = items.length > 0;
  const freeShipping = hasItems && (afterDiscount >= FREE_SHIPPING_FROM || rule?.type === 'freeShipping');
  const shipping = hasItems && !freeShipping ? SHIPPING_FEE : 0;

  return {
    count,
    subtotal,
    discount,
    shipping,
    freeShipping,
    total: afterDiscount + shipping,
    // Combien il manque pour la livraison offerte (barre de progression du panier)
    missingForFreeShipping: hasItems ? Math.max(0, FREE_SHIPPING_FROM - afterDiscount) : FREE_SHIPPING_FROM,
  };
}
