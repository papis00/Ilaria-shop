import { formatPrice } from '../utils/format.js';

// Liste des articles + totaux d'une commande DÉJÀ passée (données figées, sans contexte du panier).
export default function OrderSummaryStatic({ order }) {
  const { summary } = order;
  return (
    <div className="osum-static">
      <ul>
        {order.items.map((line) => (
          <li key={line.id}>
            <span>{line.emoji} {line.name} <span className="muted">× {line.qty}</span></span>
            <b>{formatPrice(line.price * line.qty)}</b>
          </li>
        ))}
      </ul>
      <dl className="osum">
        {summary.discount > 0 && <div className="osum-green"><dt>Réduction</dt><dd>- {formatPrice(summary.discount)}</dd></div>}
        <div><dt>Livraison</dt><dd>{summary.shipping === 0 ? 'Offerte' : formatPrice(summary.shipping)}</dd></div>
        <div className="osum-total"><dt>Total</dt><dd>{formatPrice(summary.total)}</dd></div>
      </dl>
    </div>
  );
}
