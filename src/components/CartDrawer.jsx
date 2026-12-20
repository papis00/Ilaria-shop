import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from './Icon.jsx';
import CartLine from './CartLine.jsx';
import ShippingProgress from './ShippingProgress.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useClickOutside } from '../hooks/useClickOutside.js';
import { useHotkey } from '../hooks/useHotkey.js';
import { formatPrice } from '../utils/format.js';
import './CartDrawer.css';

// Tiroir latéral du panier : s'ouvre depuis l'icône du panier, sans quitter la page.
export default function CartDrawer() {
  const { isOpen, closeCart, items, summary, setQty, removeItem } = useCart();
  const { pathname } = useLocation();
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  // 1) Clic en dehors du panneau → fermeture.
  useClickOutside(panelRef, closeCart, isOpen);
  // 2) Touche Échap → fermeture (même si le focus est dans un champ).
  useHotkey('Escape', () => isOpen && closeCart(), { ignoreTyping: false });

  // 3) Quand le tiroir s'ouvre : on bloque le défilement de la page et on place le focus sur « Fermer ».
  useEffect(() => {
    if (!isOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    // Nettoyage : appelé à la fermeture (ou au démontage) → on rend le défilement.
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  // 4) Si on change de page (ex. clic sur « Voir le panier »), on ferme le tiroir.
  useEffect(() => {
    closeCart();
  }, [pathname, closeCart]);

  if (!isOpen) return null;

  return (
    <div className="drawer-backdrop">
      <aside className="drawer" ref={panelRef} role="dialog" aria-modal="true" aria-label="Panier">
        <header className="drawer-head">
          <h2>Mon panier <span className="muted">({summary.count})</span></h2>
          <button ref={closeRef} className="btn btn-ghost btn-icon" onClick={closeCart} aria-label="Fermer le panier">
            <Icon name="x" size={20} />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="drawer-empty">
            <span aria-hidden="true">🛒</span>
            <p>Votre panier est vide.</p>
            <Link to="/boutique" className="btn btn-primary" onClick={closeCart}>Découvrir la boutique</Link>
          </div>
        ) : (
          <>
            <ul className="drawer-lines">
              {items.map((line) => (
                <CartLine key={line.id} line={line} compact onQty={setQty} onRemove={removeItem} />
              ))}
            </ul>
            <footer className="drawer-foot">
              <ShippingProgress />
              <p className="drawer-total"><span>Sous-total</span><strong>{formatPrice(summary.subtotal)}</strong></p>
              <Link to="/commande" className="btn btn-primary btn-lg">Commander</Link>
              <Link to="/panier" className="btn btn-outline">Voir le panier</Link>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
