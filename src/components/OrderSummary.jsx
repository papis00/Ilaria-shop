import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../utils/format.js';
import './OrderSummary.css';

// Récapitulatif des montants. Réutilisé dans le panier et à la commande.
export default function OrderSummary() {
  const { summary, coupon } = useCart();
  return (
    <dl className="osum">
      <div><dt>Sous-total</dt><dd>{formatPrice(summary.subtotal)}</dd></div>
      {summary.discount > 0 && (
        <div className="osum-green"><dt>Réduction ({coupon})</dt><dd>- {formatPrice(summary.discount)}</dd></div>
      )}
      <div>
        <dt>Livraison</dt>
        <dd>{summary.freeShipping ? <span className="osum-green">Offerte</span> : formatPrice(summary.shipping)}</dd>
      </div>
      <div className="osum-total"><dt>Total</dt><dd>{formatPrice(summary.total)}</dd></div>
    </dl>
  );
}
