import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import Icon from './Icon.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useFavorites } from '../context/FavoritesContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { useClickOutside } from '../hooks/useClickOutside.js';
import { useHotkey } from '../hooks/useHotkey.js';
import { usePrevious } from '../hooks/usePrevious.js';
import './Navbar.css';

export default function Navbar() {
  const { summary, openCart } = useCart();
  const favorites = useFavorites();
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [menuOpen, setMenuOpen] = useState(false); // menu mobile
  const [scrolled, setScrolled] = useState(false); // barre « compacte » après défilement
  const [query, setQuery] = useState('');

  // useRef n°1 : accès direct au champ de recherche (pour le focaliser) et au menu (pour détecter le clic extérieur).
  const searchRef = useRef(null);
  const menuRef = useRef(null);

  // Raccourci clavier : « / » place le curseur dans la recherche.
  useHotkey('/', (event) => {
    event.preventDefault();
    searchRef.current?.focus();
  });

  // Clic en dehors du menu mobile → on le ferme.
  useClickOutside(menuRef, () => setMenuOpen(false), menuOpen);

  // On ferme le menu à chaque changement de page.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Barre compacte quand on a défilé de plus de 12 px.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Animation du badge : on compare le nombre d'articles actuel au précédent.
  const count = summary.count;
  const previousCount = usePrevious(count);
  const bump = previousCount !== undefined && count > previousCount;

  function handleSearch(event) {
    event.preventDefault();
    const q = query.trim();
    navigate(q ? `/boutique?q=${encodeURIComponent(q)}` : '/boutique');
    setQuery('');
    searchRef.current?.blur();
  }

  const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

  return (
    <header className={scrolled ? 'navbar scrolled' : 'navbar'}>
      <div className="container navbar-inner">
        <Link to="/" className="logo" aria-label="Ilaria Shop, accueil">
          <span className="logo-mark">I</span>
          <span className="logo-text">Ilaria<b>Shop</b></span>
        </Link>

        <nav ref={menuRef} className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Navigation principale">
          <NavLink to="/" end className={linkClass}>Accueil</NavLink>
          <NavLink to="/boutique" className={linkClass}>Boutique</NavLink>
          <NavLink to="/favoris" className={linkClass}>Favoris</NavLink>
          <NavLink to={user ? '/compte' : '/connexion'} className={linkClass}>
            {user ? 'Mon compte' : 'Connexion'}
          </NavLink>
        </nav>

        <form className="nav-search" role="search" onSubmit={handleSearch}>
          <Icon name="search" size={18} />
          <input
            ref={searchRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher…"
            aria-label="Rechercher un produit"
          />
          <kbd aria-hidden="true">/</kbd>
        </form>

        <div className="nav-actions">
          <button className="btn btn-ghost btn-icon" onClick={toggleTheme} aria-label={theme === 'dark' ? 'Passer au thème clair' : 'Passer au thème sombre'}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          <Link to="/favoris" className="btn btn-ghost btn-icon icon-badge-wrap" aria-label={`Favoris (${favorites.count})`}>
            <Icon name="heart" />
            {favorites.count > 0 && <span className="icon-badge">{favorites.count}</span>}
          </Link>
          <button className="btn btn-ghost btn-icon icon-badge-wrap" onClick={openCart} aria-label={`Ouvrir le panier (${count} article${count > 1 ? 's' : ''})`}>
            <Icon name="cart" />
            {/* key={count} : React recrée le badge à chaque changement et relance l'animation CSS */}
            {count > 0 && (
              <span key={count} className={bump ? 'icon-badge bump' : 'icon-badge'}>{count}</span>
            )}
          </button>
          <button className="btn btn-ghost btn-icon menu-toggle" onClick={() => setMenuOpen((o) => !o)} aria-label="Ouvrir le menu" aria-expanded={menuOpen}>
            <Icon name={menuOpen ? 'x' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  );
}
