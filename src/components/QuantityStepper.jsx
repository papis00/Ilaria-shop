import Icon from './Icon.jsx';
import './QuantityStepper.css';

// Sélecteur de quantité  [ − 2 + ]  réutilisé sur la fiche produit, le panier et le tiroir.
// Composant « contrôlé » : il ne garde aucun état, le parent décide de la valeur (value + onChange).
export default function QuantityStepper({ value, max, onChange, label = 'Quantité', size = 'md' }) {
  return (
    <div className={`qty qty-${size}`} role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Diminuer la quantité">
        <Icon name="minus" size={16} />
      </button>
      {/* aria-live : le lecteur d'écran annonce la nouvelle quantité */}
      <output aria-live="polite">{value}</output>
      <button type="button" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Augmenter la quantité">
        <Icon name="plus" size={16} />
      </button>
    </div>
  );
}
