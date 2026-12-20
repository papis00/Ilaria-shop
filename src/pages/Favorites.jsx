import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import { fetchProducts } from '../api/shopApi.js';
import { useFetch } from '../hooks/useFetch.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useFavorites } from '../context/FavoritesContext.jsx';

// Les favoris ne stockent que des identifiants ; on retrouve les produits dans le catalogue.
export default function Favorites() {
  useDocumentTitle('Mes favoris');
  const { ids } = useFavorites();
  const { data: products, loading } = useFetch(fetchProducts, []);

  const favorites = useMemo(() => (products ?? []).filter((p) => ids.includes(p.id)), [products, ids]);

  return (
    <div className="container section">
      <div className="section-head">
        <span className="eyebrow">Ma sélection</span>
        <h1>Mes favoris</h1>
      </div>

      {!loading && favorites.length === 0 ? (
        <EmptyState emoji="💜" title="Aucun favori pour l'instant" text="Appuyez sur le cœur d'un produit pour le retrouver ici.">
          <Link className="btn btn-primary" to="/boutique">Découvrir la boutique</Link>
        </EmptyState>
      ) : (
        <ProductGrid products={favorites} loading={loading} skeletons={Math.max(ids.length, 1)} />
      )}
    </div>
  );
}
