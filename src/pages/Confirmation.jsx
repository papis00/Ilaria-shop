import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import EmptyState from '../components/EmptyState.jsx';
import OrderSummaryStatic from '../components/OrderSummaryStatic.jsx';
import { fetchOrder } from '../api/shopApi.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useFetch } from '../hooks/useFetch.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { PAYMENT_METHODS } from '../data/constants.js';
import { formatDate, formatPrice } from '../utils/format.js';
import './Confirmation.css';

const COLORS = ['#6d5efc', '#ff7a59', '#0e9f6e', '#f5a524', '#a855f7'];

export default function Confirmation() {
  useDocumentTitle('Commande confirmée');
  const { orderId } = useParams();
  const { user } = useAuth();
  const { data: order, loading, error } = useFetch(() => fetchOrder(orderId, user.id), [orderId, user.id]);

  // Confettis : générés UNE seule fois (useMemo), sinon ils changeraient de place à chaque rendu.
  const confetti = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        left: `${(i * 37) % 100}%`,
        delay: `${((i * 13) % 20) / 10}s`,
        duration: `${2.4 + ((i * 7) % 15) / 10}s`,
        color: COLORS[i % COLORS.length],
      })),
    []
  );

  if (loading) return <div className="container"><div className="skeleton" style={{ height: 420, margin: '3rem auto', maxWidth: 640, borderRadius: 'var(--radius-lg)' }} /></div>;

  if (error) {
    return (
      <div className="container">
        <EmptyState emoji="🧾" title="Commande introuvable" text={error.message}>
          <Link className="btn btn-primary" to="/compte">Mes commandes</Link>
        </EmptyState>
      </div>
    );
  }

  const payment = PAYMENT_METHODS.find((m) => m.id === order.payment)?.label;

  return (
    <div className="container confirm">
      <div className="confetti" aria-hidden="true">
        {confetti.map((c, i) => (
          <i key={i} style={{ left: c.left, background: c.color, animationDelay: c.delay, animationDuration: c.duration }} />
        ))}
      </div>

      <div className="card confirm-card">
        <svg className="confirm-check" viewBox="0 0 52 52" aria-hidden="true">
          <circle cx="26" cy="26" r="24" />
          <path d="M15 27l8 8 15-17" />
        </svg>
        <h1>Merci pour votre commande !</h1>
        <p className="muted">
          Commande <b>{order.id}</b> passée le {formatDate(order.createdAt)}. Un email de confirmation a été envoyé à {order.shipping.email}.
        </p>

        <div className="confirm-grid">
          <div>
            <h2>Livraison</h2>
            <p>{order.shipping.fullName}<br />{order.shipping.address}, {order.shipping.city}<br />{order.shipping.phone}</p>
          </div>
          <div>
            <h2>Paiement</h2>
            <p>{payment}<br /><b>{formatPrice(order.summary.total)}</b></p>
          </div>
        </div>

        <OrderSummaryStatic order={order} />

        <div className="confirm-actions">
          <Link to="/compte" className="btn btn-primary">Suivre mes commandes</Link>
          <Link to="/boutique" className="btn btn-outline">Continuer mes achats</Link>
        </div>
      </div>
    </div>
  );
}
