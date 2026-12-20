import ProductCard from './ProductCard.jsx';
import ProductCardSkeleton from './ProductCardSkeleton.jsx';
import Reveal from './Reveal.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useFavorites } from '../context/FavoritesContext.jsx';
import './ProductCard.css';

// Grille de produits : gère l'état « chargement » (squelettes) et branche
// les actions du panier et des favoris sur chaque carte.
export default function ProductGrid({ products = [], loading = false, skeletons = 8 }) {
  const { addItem } = useCart();
  const favorites = useFavorites();

  if (loading) {
    return (
      <div className="pgrid" aria-busy="true">
        {Array.from({ length: skeletons }, (_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="pgrid">
      {products.map((product, index) => (
        // Décalage de 70 ms par colonne : les cartes apparaissent en cascade.
        <Reveal key={product.id} delay={(index % 4) * 70}>
          <ProductCard
            product={product}
            isFavorite={favorites.ids.includes(product.id)}
            onToggleFavorite={favorites.toggle}
            onAddToCart={addItem}
          />
        </Reveal>
      ))}
    </div>
  );
}
