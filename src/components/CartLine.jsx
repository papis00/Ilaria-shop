import { memo } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import ProductVisual from './ProductVisual.jsx';
import QuantityStepper from './QuantityStepper.jsx';
import { formatPrice } from '../utils/format.js';
import './CartLine.css';

// Une ligne du panier : visuel, nom, quantité, total de la ligne, bouton supprimer.
// `compact` : version réduite utilisée dans le tiroir latéral.
// memo : modifier la quantité d'un article ne refait pas le rendu des autres lignes.
function CartLine({ line, onQty, onRemove, compact = false }) {
  return (
    <li className={compact ? 'cline compact' : 'cline'}>
      <Link to={`/produit/${line.id}`} className="cline-visual" tabIndex={-1} aria-hidden="true">
        <ProductVisual emoji={line.emoji} hue={line.hue} size="sm" />
      </Link>

      <div className="cline-info">
        <Link to={`/produit/${line.id}`} className="cline-name">{line.name}</Link>
        <span className="muted cline-unit">{formatPrice(line.price)} l'unité</span>
        <QuantityStepper
          size="sm"
          value={line.qty}
          max={line.stock}
          onChange={(qty) => onQty(line.id, qty)}
          label={`Quantité de ${line.name}`}
        />
      </div>

      <div className="cline-side">
        <strong>{formatPrice(line.price * line.qty)}</strong>
        <button className="cline-remove" onClick={() => onRemove(line.id)} aria-label={`Retirer ${line.name} du panier`}>
          <Icon name="trash" size={18} />
        </button>
      </div>
    </li>
  );
}

export default memo(CartLine);
