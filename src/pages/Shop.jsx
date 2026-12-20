import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { CATEGORIES, PAGE_SIZE } from '../data/constants.js';
import { fetchProducts } from '../api/shopApi.js';
import { useFetch } from '../hooks/useFetch.js';
import { useDebounce } from '../hooks/useDebounce.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { DEFAULT_SORT, SORT_OPTIONS, sortProducts } from '../utils/products.js';
import { formatPrice, normalize } from '../utils/format.js';
import './Shop.css';

export default function Shop() {
  const { data: products, loading, error, reload } = useFetch(fetchProducts, []);

  // ------------------------------------------------------------------
  // L'ÉTAT DES FILTRES VIT DANS L'URL (?q=casque&cat=tech&sort=price-asc&max=50000)
  // → la page est partageable, rechargeable, et le bouton « Retour » fonctionne.
  // ------------------------------------------------------------------
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const cat = params.get('cat') ?? 'all';
  const sort = params.get('sort') ?? DEFAULT_SORT;
  const maxParam = Number(params.get('max')) || null;

  // Écrit (ou efface) un paramètre d'URL. `replace` : pas d'entrée d'historique à chaque frappe.
  const updateParam = useCallback(
    (key, value, defaultValue = '') => {
      setParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          if (!value || value === defaultValue) next.delete(key);
          else next.set(key, value);
          return next;
        },
        { replace: true }
      );
    },
    [setParams]
  );

  // ---- Recherche : champ réactif + URL mise à jour avec un léger retard (debounce) ----
  const [search, setSearch] = useState(q);
  const debouncedSearch = useDebounce(search, 350);
  const searchRef = useRef(null);
  // lastPushed = dernier texte « connu » de l'URL. Cette ref évite une boucle infinie
  // entre « l'URL change le champ » et « le champ change l'URL ».
  const lastPushed = useRef(q);

  useEffect(() => {
    // L'URL a changé de l'extérieur (recherche de la barre du haut, lien du pied de page…)
    if (q !== lastPushed.current) {
      lastPushed.current = q;
      setSearch(q);
    }
  }, [q]);

  useEffect(() => {
    // L'utilisateur a fini de taper : on met l'URL à jour.
    if (debouncedSearch !== lastPushed.current) {
      lastPushed.current = debouncedSearch;
      updateParam('q', debouncedSearch.trim());
    }
  }, [debouncedSearch, updateParam]);

  // ---- Prix maximum : plus haut prix du catalogue, arrondi à 10 000 ----
  const catalogMax = useMemo(
    () => Math.ceil(Math.max(0, ...(products ?? []).map((p) => p.price)) / 10000) * 10000,
    [products]
  );
  const limit = maxParam ?? catalogMax;

  // ---- Filtrage + tri : recalculés seulement si une de leurs entrées change (useMemo) ----
  const results = useMemo(() => {
    const needle = normalize(q);
    const filtered = (products ?? []).filter((p) => {
      if (cat !== 'all' && p.category !== cat) return false;
      if (p.price > limit) return false;
      if (!needle) return true;
      const categoryLabel = CATEGORIES.find((c) => c.id === p.category)?.label ?? '';
      return normalize(`${p.name} ${p.description} ${categoryLabel}`).includes(needle);
    });
    return sortProducts(filtered, sort);
  }, [products, q, cat, limit, sort]);

  // ---- « Afficher plus » : on montre les produits par paquets ----
  const [visible, setVisible] = useState(PAGE_SIZE);
  useEffect(() => {
    setVisible(PAGE_SIZE); // dès qu'un filtre change, on repart du début
  }, [q, cat, sort, limit]);

  const activeCategory = CATEGORIES.find((c) => c.id === cat);
  useDocumentTitle(activeCategory ? activeCategory.label : 'Boutique');

  const hasFilters = q || cat !== 'all' || maxParam || sort !== DEFAULT_SORT;
  function resetFilters() {
    lastPushed.current = '';
    setSearch('');
    setParams({}, { replace: true });
  }
  function clearSearch() {
    setSearch('');
    searchRef.current?.focus(); // useRef : on redonne le focus au champ
  }

  return (
    <div className="container shop">
      <header className="shop-head">
        <span className="eyebrow">Boutique</span>
        <h1>{activeCategory ? activeCategory.label : 'Tous nos produits'}</h1>
      </header>

      {/* ------------------------------------------------ Barre d'outils */}
      <div className="toolbar card">
        <div className="toolbar-search">
          <Icon name="search" size={18} />
          <input
            ref={searchRef}
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher un produit…"
            aria-label="Rechercher un produit"
          />
          {search && (
            <button className="toolbar-clear" onClick={clearSearch} aria-label="Effacer la recherche">
              <Icon name="x" size={16} />
            </button>
          )}
        </div>

        <label className="toolbar-field">
          <span>Trier par</span>
          <select value={sort} onChange={(e) => updateParam('sort', e.target.value, DEFAULT_SORT)}>
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </label>

        <label className="toolbar-field toolbar-range">
          <span>Prix max : <b>{formatPrice(limit)}</b></span>
          <input
            type="range"
            min="5000"
            max={catalogMax || 10000}
            step="5000"
            value={Math.min(limit, catalogMax || 10000)}
            onChange={(e) => updateParam('max', e.target.value, String(catalogMax))}
            aria-label="Prix maximum"
          />
        </label>
      </div>

      {/* Pastilles de catégories : aria-pressed indique la sélection aux lecteurs d'écran */}
      <div className="chips" role="group" aria-label="Filtrer par catégorie">
        <button className={cat === 'all' ? 'chip active' : 'chip'} aria-pressed={cat === 'all'} onClick={() => updateParam('cat', 'all', 'all')}>
          Tout
        </button>
        {CATEGORIES.map((c) => (
          <button key={c.id} className={cat === c.id ? 'chip active' : 'chip'} aria-pressed={cat === c.id} onClick={() => updateParam('cat', c.id, 'all')}>
            <span aria-hidden="true">{c.emoji}</span> {c.label}
          </button>
        ))}
      </div>

      {/* ------------------------------------------------ Résultats */}
      {error ? (
        <EmptyState emoji="📡" title="Impossible de charger les produits" text={error.message}>
          <button className="btn btn-primary" onClick={reload}>Réessayer</button>
        </EmptyState>
      ) : (
        <>
          <div className="results-bar">
            {/* aria-live : le lecteur d'écran annonce le nouveau nombre de résultats */}
            <p aria-live="polite">
              {loading ? 'Chargement…' : `${results.length} produit${results.length > 1 ? 's' : ''}`}
            </p>
            {hasFilters && (
              <button className="btn btn-ghost btn-sm" onClick={resetFilters}>Réinitialiser les filtres</button>
            )}
          </div>

          {!loading && results.length === 0 ? (
            <EmptyState emoji="🔎" title="Aucun produit trouvé" text="Essayez un autre mot-clé ou élargissez vos filtres.">
              <button className="btn btn-primary" onClick={resetFilters}>Réinitialiser les filtres</button>
            </EmptyState>
          ) : (
            <ProductGrid products={results.slice(0, visible)} loading={loading} />
          )}

          {!loading && results.length > visible && (
            <div className="load-more">
              <button className="btn btn-outline btn-lg" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                Afficher plus ({results.length - visible} restants)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
