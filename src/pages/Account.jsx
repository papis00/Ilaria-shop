import { Link, useNavigate } from 'react-router-dom';
import EmptyState from '../components/EmptyState.jsx';
import OrderSummaryStatic from '../components/OrderSummaryStatic.jsx';
import { fetchOrders } from '../api/shopApi.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useFavorites } from '../context/FavoritesContext.jsx';
import { useFetch } from '../hooks/useFetch.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { formatDate, formatPrice } from '../utils/format.js';
import './Account.css';

export default function Account() {
  useDocumentTitle('Mon compte');
  const { user, logout } = useAuth();
  const { count: favoriteCount } = useFavorites();
  const navigate = useNavigate();
  const { data: orders, loading } = useFetch(() => fetchOrders(user.id), [user.id]);

  function handleLogout() {
    logout();
    navigate('/', { replace: true });
  }

  const initials = user.name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();

  return (
    <div className="container account">
      <header className="card account-head">
        <span className="avatar" aria-hidden="true">{initials}</span>
        <div>
          <h1>{user.name}</h1>
          <p className="muted">{user.email}</p>
        </div>
        <button className="btn btn-outline" onClick={handleLogout}>Se déconnecter</button>
      </header>

      <div className="account-stats">
        <div className="card stat"><b>{loading ? '…' : orders.length}</b><span>Commande{orders?.length > 1 ? 's' : ''}</span></div>
        <Link to="/favoris" className="card stat stat-link"><b>{favoriteCount}</b><span>Favori{favoriteCount > 1 ? 's' : ''}</span></Link>
      </div>

      <h2 className="account-title">Mes commandes</h2>
      {loading ? (
        <div className="skeleton" style={{ height: 90, borderRadius: 'var(--radius)' }} />
      ) : orders.length === 0 ? (
        <EmptyState emoji="📦" title="Aucune commande" text="Vos prochaines commandes apparaîtront ici.">
          <Link className="btn btn-primary" to="/boutique">Commencer mes achats</Link>
        </EmptyState>
      ) : (
        <div className="orders">
          {orders.map((order) => (
            // <details> : un accordéon natif, accessible, sans une ligne de JavaScript.
            <details key={order.id} className="card order">
              <summary>
                <span className="order-id">{order.id}</span>
                <span className="muted">{formatDate(order.createdAt)}</span>
                <span className="badge">{order.status}</span>
                <b>{formatPrice(order.summary.total)}</b>
              </summary>
              <OrderSummaryStatic order={order} />
            </details>
          ))}
        </div>
      )}
    </div>
  );
}
