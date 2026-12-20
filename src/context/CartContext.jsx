import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import { cartReducer, computeSummary, initialCart } from '../utils/cartReducer.js';
import { COUPONS } from '../data/constants.js';
import { useToast } from './ToastContext.jsx';

const STORAGE_KEY = 'ilaria-shop:cart';
const CartContext = createContext(null);

// Lecture du panier sauvegardé (une seule fois, au démarrage).
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.items)) return saved;
  } catch {
    // JSON invalide : on repart d'un panier vide
  }
  return initialCart;
}

export function CartProvider({ children }) {
  // useReducer(reducer, argument, init) : init n'est appelée qu'une fois.
  const [state, dispatch] = useReducer(cartReducer, undefined, loadCart);
  const [isOpen, setIsOpen] = useState(false); // tiroir du panier ouvert ou fermé
  const { notify } = useToast();

  // Persistance : on sauvegarde à chaque modification du panier.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // quota dépassé : le panier reste fonctionnel en mémoire
    }
  }, [state]);

  // --- Actions exposées aux composants (useCallback : identités stables → memo() efficace) ---
  const addItem = useCallback(
    (product, qty = 1) => {
      dispatch({ type: 'add', product, qty });
      notify(`${product.name} ajouté au panier`);
    },
    [notify]
  );
  const setQty = useCallback((id, qty) => dispatch({ type: 'setQty', id, qty }), []);
  const removeItem = useCallback((id) => dispatch({ type: 'remove', id }), []);
  const clearCart = useCallback(() => dispatch({ type: 'clear' }), []);

  // Retourne { ok, message } pour que le formulaire du panier affiche le résultat.
  const applyCoupon = useCallback(
    (rawCode) => {
      const code = rawCode.trim().toUpperCase();
      if (!COUPONS[code]) return { ok: false, message: 'Code promo invalide.' };
      dispatch({ type: 'applyCoupon', code });
      notify(`Code ${code} appliqué : ${COUPONS[code].label}`);
      return { ok: true, message: COUPONS[code].label };
    },
    [notify]
  );
  const removeCoupon = useCallback(() => dispatch({ type: 'removeCoupon' }), []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  // Totaux : recalculés uniquement si les lignes ou le coupon changent.
  const summary = useMemo(() => computeSummary(state.items, state.coupon), [state.items, state.coupon]);

  const value = useMemo(
    () => ({
      items: state.items,
      coupon: state.coupon,
      summary,
      isOpen,
      addItem,
      setQty,
      removeItem,
      clearCart,
      applyCoupon,
      removeCoupon,
      openCart,
      closeCart,
    }),
    [state.items, state.coupon, summary, isOpen, addItem, setQty, removeItem, clearCart, applyCoupon, removeCoupon, openCart, closeCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart doit être utilisé dans <CartProvider>');
  return ctx;
}
