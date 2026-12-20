import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import './NotFound.css';

export default function NotFound() {
  useDocumentTitle('Page introuvable');
  return (
    <div className="container notfound">
      <p className="notfound-code" aria-hidden="true">
        <span>4</span><span className="notfound-o">🛍️</span><span>4</span>
      </p>
      <h1>Cette page n'existe pas</h1>
      <p className="muted">Le lien est peut-être erroné, ou la page a été déplacée.</p>
      <div className="notfound-actions">
        <Link className="btn btn-primary" to="/">Retour à l'accueil</Link>
        <Link className="btn btn-outline" to="/boutique">Voir la boutique</Link>
      </div>
    </div>
  );
}
