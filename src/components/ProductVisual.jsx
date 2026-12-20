import './ProductVisual.css';

// Visuel d'un produit : un emoji sur un fond dégradé coloré par la teinte `hue`.
// (Dans un vrai projet, on afficherait <img src={product.image} alt={product.name} />.)
//   size : 'sm' (panier) | 'md' (cartes) | 'lg' (fiche produit)
export default function ProductVisual({ emoji, hue, size = 'md', floating = false }) {
  return (
    // --hue est lue par le CSS : une seule variable suffit à colorer tout le visuel.
    <div className={`pv pv-${size}`} style={{ '--hue': hue }} role="img" aria-label="Illustration du produit">
      <span className={floating ? 'pv-emoji floating' : 'pv-emoji'} aria-hidden="true">
        {emoji}
      </span>
    </div>
  );
}
