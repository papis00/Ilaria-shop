import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import CartLine from '../components/CartLine.jsx';
import CouponForm from '../components/CouponForm.jsx';
import OrderSummary from '../components/OrderSummary.jsx';
import ShippingProgress from '../components/ShippingProgress.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import './Cart.css';

export default function Cart() {
  useDocumentTitle('Mon panier');
  const { items, summary, setQty, removeItem, clearCart } = useCart();
  // Confirmation en 2 temps pour « Vider le panier » (pas de window.confirm, peu élégant).
  const [confirmClear, setConfirmClear] = useState(false);

  if (items.length === 0) {
    return (
      <div className="container">
        <EmptyState emoji="🛒" title="Votre panier est vide" text="Ajoutez des produits pour les retrouver ici.">
          <Link className="btn btn-primary" to="/boutique">Découvrir la boutique</Link>
        </EmptyState>
      </div>
    );
  }

  return (
    <div className="container cart-page">
      <div className="section-head">
        <div>
          <span className="eyebrow">Étape 1 sur 2</span>
          <h1>Mon panier <span className="muted cart-count">({summary.count} article{summary.count > 1 ? 's' : ''})</span></h1>
        </div>
        {confirmClear ? (
          <div className="cart-confirm" role="alert">
            <span>Tout supprimer ?</span>
            <button className="btn btn-sm btn-primary" onClick={clearCart}>Oui, vider</button>
            <button className="btn btn-sm btn-ghost" onClick={() => setConfirmClear(false)}>Annuler</button>
          </div>
        ) : (
          <button className="btn btn-ghost btn-sm" onClick={() => setConfirmClear(true)}>
            <Icon name="trash" size={16} /> Vider le panier
          </button>
        )}
      </div>

      <div className="cart-layout">
        <section className="card cart-lines" aria-label="Articles du panier">
          <ul>
            {items.map((line) => (
              <CartLine key={line.id} line={line} onQty={setQty} onRemove={removeItem} />
            ))}
          </ul>
        </section>

        <aside className="card cart-summary">
          <h2>Récapitulatif</h2>
          <ShippingProgress />
          <CouponForm />
          <OrderSummary />
          <Link to="/commande" className="btn btn-primary btn-lg">
            Passer la commande <Icon name="arrowRight" size={18} />
          </Link>
          <Link to="/boutique" className="btn btn-ghost">Continuer mes achats</Link>
        </aside>
      </div>
    </div>
  );
}
