import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import ProductVisual from '../components/ProductVisual.jsx';
import Rating from '../components/Rating.jsx';
import QuantityStepper from '../components/QuantityStepper.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { CATEGORIES, FREE_SHIPPING_FROM } from '../data/constants.js';
import { fetchProduct, fetchProducts } from '../api/shopApi.js';
import { useFetch } from '../hooks/useFetch.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useCart } from '../context/CartContext.jsx';
import { useFavorites } from '../context/FavoritesContext.jsx';
import { discountPercent, formatPrice } from '../utils/format.js';
import './ProductDetail.css';

const TABS = [
  { id: 'description', label: 'Description' },
  { id: 'features', label: 'Caractéristiques' },
  { id: 'delivery', label: 'Livraison & retours' },
];

// Composant « conteneur » : il charge les données, puis délègue l'affichage à <ProductView>.
export default function ProductDetail() {
  const { id } = useParams(); // /produit/:id → { id: '5' } (toujours du texte !)
  const navigate = useNavigate();
  const { data: product, loading, error } = useFetch(() => fetchProduct(id), [id]);
  useDocumentTitle(product?.name ?? 'Produit');

  if (loading) return <DetailSkeleton />;

  if (error) {
    return (
      <div className="container">
        <EmptyState emoji="🧭" title="Produit introuvable" text="Ce produit n'existe pas ou n'est plus disponible.">
          <button className="btn btn-outline" onClick={() => navigate(-1)}>Retour</button>
          <Link className="btn btn-primary" to="/boutique">Voir la boutique</Link>
        </EmptyState>
      </div>
    );
  }

  // key={product.id} : quand on passe d'un produit à un autre (produits similaires),
  // React recrée <ProductView> → la quantité et l'onglet repartent de zéro, sans useEffect.
  return <ProductView key={product.id} product={product} />;
}

function ProductView({ product }) {
  const navigate = useNavigate();
  const { addItem, items } = useCart();
  const favorites = useFavorites();
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState('description');

  const category = CATEGORIES.find((c) => c.id === product.category);
  const discount = discountPercent(product.oldPrice, product.price);
  const isFavorite = favorites.ids.includes(product.id);
  // Combien en a-t-on déjà dans le panier ? On ne peut pas dépasser le stock au total.
  const inCart = items.find((line) => line.id === product.id)?.qty ?? 0;
  const remaining = Math.max(0, product.stock - inCart);
  const soldOut = product.stock === 0 || remaining === 0;
  const safeQty = Math.min(qty, Math.max(remaining, 1));

  // Produits similaires : même catégorie, sans le produit courant.
  const { data: all, loading: loadingRelated } = useFetch(fetchProducts, []);
  const related = useMemo(
    () => (all ?? []).filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4),
    [all, product]
  );

  function handleAdd() {
    addItem(product, safeQty);
    setQty(1);
  }
  function handleBuyNow() {
    addItem(product, safeQty);
    navigate('/panier');
  }

  return (
    <div className="container detail">
      <nav className="breadcrumb" aria-label="Fil d'Ariane">
        <Link to="/">Accueil</Link> <span aria-hidden="true">/</span>
        <Link to={`/boutique?cat=${product.category}`}>{category?.label}</Link> <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <div className="detail-grid">
        <div className="detail-media">
          <ProductVisual emoji={product.emoji} hue={product.hue} size="lg" floating />
          {discount > 0 && <span className="badge badge-accent detail-badge">-{discount} %</span>}
        </div>

        <div className="detail-info">
          <span className="eyebrow">{category?.label}</span>
          <h1>{product.name}</h1>
          <Rating value={product.rating} reviews={product.reviews} />

          <p className="price detail-price">
            <strong>{formatPrice(product.price)}</strong>
            {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
          </p>

          <p className={product.stock <= 5 ? 'stock stock-low' : 'stock'}>
            {soldOut ? 'Rupture de stock' : product.stock <= 5 ? `Plus que ${product.stock} en stock` : 'En stock'}
            {inCart > 0 && ` · ${inCart} déjà dans votre panier`}
          </p>

          <p className="detail-short">{product.description}</p>

          <div className="detail-actions">
            <QuantityStepper value={safeQty} max={Math.max(remaining, 1)} onChange={setQty} />
            <button className="btn btn-primary btn-lg" onClick={handleAdd} disabled={soldOut}>
              <Icon name="cart" size={20} /> Ajouter au panier
            </button>
            <button
              className={isFavorite ? 'btn btn-outline btn-icon fav-on' : 'btn btn-outline btn-icon'}
              onClick={() => favorites.toggle(product)}
              aria-pressed={isFavorite}
              aria-label={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
            >
              <Icon key={String(isFavorite)} name="heart" size={20} fill={isFavorite ? 'currentColor' : 'none'} />
            </button>
          </div>
          <button className="btn btn-ghost" onClick={handleBuyNow} disabled={soldOut}>
            Acheter maintenant <Icon name="arrowRight" size={18} />
          </button>

          <ul className="detail-perks">
            <li><Icon name="truck" size={18} /> Livraison offerte dès {formatPrice(FREE_SHIPPING_FROM)}</li>
            <li><Icon name="shield" size={18} /> Paiement 100 % sécurisé</li>
            <li><Icon name="refresh" size={18} /> Retours gratuits sous 14 jours</li>
          </ul>
        </div>
      </div>

      {/* ---------------- Onglets ---------------- */}
      <section className="tabs card">
        <div className="tabs-list" role="tablist">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls={`panel-${t.id}`}
              className={tab === t.id ? 'tab active' : 'tab'}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="tab-panel" role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} key={tab}>
          {tab === 'description' && <p>{product.description}</p>}
          {tab === 'features' && (
            <ul className="feature-list">
              {product.features.map((f) => (
                <li key={f}><Icon name="check" size={18} /> {f}</li>
              ))}
            </ul>
          )}
          {tab === 'delivery' && (
            <p>
              Livraison en 24 à 72 h à Dakar et dans les grandes villes. Frais de {formatPrice(2000)}, offerts dès {formatPrice(FREE_SHIPPING_FROM)}.
              Vous disposez de 14 jours pour changer d'avis : le retour est gratuit.
            </p>
          )}
        </div>
      </section>

      {related.length > 0 && (
        <section className="section">
          <div className="section-head">
            <span className="eyebrow">Vous aimerez aussi</span>
            <h2>Produits similaires</h2>
          </div>
          <ProductGrid products={related} loading={loadingRelated} skeletons={4} />
        </section>
      )}
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div className="container detail" aria-busy="true">
      <div className="detail-grid">
        <div className="skeleton" style={{ aspectRatio: 1, borderRadius: 'var(--radius-lg)' }} />
        <div style={{ display: 'grid', gap: '1rem', alignContent: 'start' }}>
          <div className="skeleton" style={{ height: 18, width: '30%' }} />
          <div className="skeleton" style={{ height: 40, width: '80%' }} />
          <div className="skeleton" style={{ height: 28, width: '40%' }} />
          <div className="skeleton" style={{ height: 90 }} />
          <div className="skeleton" style={{ height: 52, width: '70%' }} />
        </div>
      </div>
    </div>
  );
}
