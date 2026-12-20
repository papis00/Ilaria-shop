import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../utils/format.js';
import { FREE_SHIPPING_FROM } from '../data/constants.js';
import './ShippingProgress.css';

// Barre « plus que X pour la livraison offerte » : incite à ajouter un article.
export default function ShippingProgress() {
  const { summary } = useCart();
  const percent = summary.freeShipping ? 100 : Math.min(100, Math.round(((FREE_SHIPPING_FROM - summary.missingForFreeShipping) / FREE_SHIPPING_FROM) * 100));

  return (
    <div className="ship">
      <p>
        {summary.freeShipping ? (
          <>🎉 <b>Livraison offerte !</b></>
        ) : (
          <>Plus que <b>{formatPrice(summary.missingForFreeShipping)}</b> pour la livraison offerte</>
        )}
      </p>
      <div className="ship-track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-label="Progression vers la livraison offerte">
        <div className="ship-bar" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
