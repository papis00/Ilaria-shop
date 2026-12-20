import './ProductCard.css';

// Silhouette grise animée affichée pendant le chargement : la page ne « saute » pas
// quand les vrais produits arrivent, et l'utilisateur voit que quelque chose se passe.
export default function ProductCardSkeleton() {
  return (
    <div className="pcard-skeleton" aria-hidden="true">
      <div className="skeleton sk-img" />
      <div className="skeleton sk-line" />
      <div className="skeleton sk-line short" />
    </div>
  );
}
