import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/constants.js';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-brand">Ilaria<b>Shop</b></p>
          <p className="muted">Mode, high-tech, maison, beauté, sport et livres, livrés partout au Sénégal.</p>
        </div>
        <div>
          <h3>Catégories</h3>
          <ul>
            {CATEGORIES.map((c) => (
              <li key={c.id}><Link to={`/boutique?cat=${c.id}`}>{c.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Mon espace</h3>
          <ul>
            <li><Link to="/compte">Mon compte</Link></li>
            <li><Link to="/favoris">Mes favoris</Link></li>
            <li><Link to="/panier">Mon panier</Link></li>
          </ul>
        </div>
        <div>
          <h3>Service client</h3>
          <ul className="muted">
            <li>Livraison en 24 à 72 h</li>
            <li>Retours sous 14 jours</li>
            <li>Paiement à la livraison</li>
          </ul>
        </div>
      </div>
      <p className="container footer-bottom muted">
        © 2026 Ilaria Shop · Projet pédagogique de l’ilaria Digital School
      </p>
    </footer>
  );
}
