import { memo } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import ProductVisual from './ProductVisual.jsx';
import Rating from './Rating.jsx';
import { CATEGORIES } from '../data/constants.js';
import { discountPercent, formatPrice } from '../utils/format.js';
import './ProductCard.css';

// Carte d'un produit dans une grille.
// memo() : React ne refait le rendu de la carte QUE si ses props changent.
// Pour que cela marche, les fonctions reçues (onToggleFavorite, onAddToCart)
// doivent garder la même identité → elles sont créées avec useCallback dans les contextes.
function ProductCard({ product, isFavorite, onToggleFavorite, onAddToCart }) {
  const discount = discountPercent(product.oldPrice, product.price);
  const category = CATEGORIES.find((c) => c.id === product.category);
  const detailUrl = `/produit/${product.id}`;

  return (
    <article className="pcard">
      <div className="pcard-media">
        <Link to={detailUrl} aria-label={`Voir ${product.name}`} tabIndex={-1}>
          <ProductVisual emoji={product.emoji} hue={product.hue} />
        </Link>

        <div className="pcard-badges">
          {product.isNew && <span className="badge">Nouveau</span>}
          {discount > 0 && <span className="badge badge-accent">-{discount} %</span>}
        </div>

        <button
          className={isFavorite ? 'pcard-fav active' : 'pcard-fav'}
          onClick={() => onToggleFavorite(product)}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `Retirer ${product.name} des favoris` : `Ajouter ${product.name} aux favoris`}
        >
          {/* key : quand l'état change, l'icône est recréée → l'animation « heartbeat » se rejoue */}
          <Icon key={String(isFavorite)} name="heart" size={20} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="pcard-body">
        <span className="pcard-cat">{category?.label}</span>
        <h3 className="pcard-title">
          <Link to={detailUrl}>{product.name}</Link>
        </h3>
        <Rating value={product.rating} reviews={product.reviews} />
        {product.stock <= 5 && <p className="pcard-stock">Plus que {product.stock} en stock</p>}

        <div className="pcard-bottom">
          <p className="price">
            <strong>{formatPrice(product.price)}</strong>
            {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
          </p>
          <button
            className="btn btn-primary btn-icon pcard-add"
            onClick={() => onAddToCart(product)}
            aria-label={`Ajouter ${product.name} au panier`}
          >
            <Icon name="plus" size={20} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default memo(ProductCard);
