import { useRef, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import Field from '../components/Field.jsx';
import OrderSummary from '../components/OrderSummary.jsx';
import ProductVisual from '../components/ProductVisual.jsx';
import { CITIES, PAYMENT_METHODS } from '../data/constants.js';
import { createOrder } from '../api/shopApi.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { validateCheckout } from '../utils/validators.js';
import { formatPrice } from '../utils/format.js';
import './Checkout.css';

export default function Checkout() {
  useDocumentTitle('Commande');
  const { user } = useAuth(); // la page est protégée : user existe toujours ici
  const { items, summary, clearCart } = useCart();
  const { notify } = useToast();
  const navigate = useNavigate();

  const [values, setValues] = useState({
    fullName: user?.name ?? '',
    email: user?.email ?? '',
    phone: '',
    address: '',
    city: '',
  });
  const [payment, setPayment] = useState(PAYMENT_METHODS[0].id);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef(null);
  // `ordered` : une ref (pas un état) qui se souvient que la commande vient d'être passée.
  // Sans elle, vider le panier déclencherait la redirection « panier vide » AVANT notre navigation
  // vers la page de confirmation.
  const ordered = useRef(false);

  // Rien à commander ? Retour au panier (sauf si on vient justement de commander).
  if (items.length === 0 && !ordered.current) return <Navigate to="/panier" replace />;

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const found = validateCheckout(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      formRef.current.elements[firstInvalid].focus();
      return;
    }

    setSubmitting(true);
    try {
      const order = await createOrder({ userId: user.id, items, shipping: values, payment, summary });
      ordered.current = true;
      clearCart();
      navigate(`/confirmation/${order.id}`, { replace: true });
    } catch (error) {
      notify(error.message, 'error');
      setSubmitting(false);
    }
  }

  return (
    <div className="container checkout">
      <div className="section-head">
        <div>
          <span className="eyebrow">Étape 2 sur 2</span>
          <h1>Finaliser la commande</h1>
        </div>
        <Link to="/panier" className="btn btn-ghost btn-sm">← Retour au panier</Link>
      </div>

      <div className="checkout-layout">
        <form ref={formRef} onSubmit={handleSubmit} noValidate className="card checkout-form" id="checkout-form">
          <h2>Livraison</h2>
          <div className="grid-2">
            <Field label="Nom complet" name="fullName" autoComplete="name" value={values.fullName} onChange={handleChange} error={errors.fullName} />
            <Field label="Téléphone" name="phone" type="tel" autoComplete="tel" placeholder="77 123 45 67" value={values.phone} onChange={handleChange} error={errors.phone} />
          </div>
          <Field label="Email" name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} error={errors.email} />
          <div className="grid-2">
            <Field label="Adresse" name="address" autoComplete="street-address" placeholder="Rue, quartier, repère" value={values.address} onChange={handleChange} error={errors.address} />
            <Field as="select" label="Ville" name="city" value={values.city} onChange={handleChange} error={errors.city}>
              <option value="">Choisir…</option>
              {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </Field>
          </div>

          <h2>Paiement</h2>
          <fieldset className="pay">
            <legend className="sr-only">Mode de paiement</legend>
            {PAYMENT_METHODS.map((m) => (
              <label key={m.id} className={payment === m.id ? 'pay-option active' : 'pay-option'}>
                <input type="radio" name="payment" value={m.id} checked={payment === m.id} onChange={() => setPayment(m.id)} />
                <span>{m.label}</span>
              </label>
            ))}
          </fieldset>
        </form>

        <aside className="card checkout-summary">
          <h2>Votre commande</h2>
          <ul className="mini-lines">
            {items.map((line) => (
              <li key={line.id}>
                <ProductVisual emoji={line.emoji} hue={line.hue} size="sm" />
                <span>{line.name} <span className="muted">× {line.qty}</span></span>
                <b>{formatPrice(line.price * line.qty)}</b>
              </li>
            ))}
          </ul>
          <OrderSummary />
          <button className="btn btn-primary btn-lg" type="submit" form="checkout-form" disabled={submitting}>
            {submitting ? 'Traitement…' : `Payer ${formatPrice(summary.total)}`}
          </button>
          <p className="muted checkout-note">🔒 Paiement simulé : aucune donnée bancaire n'est demandée.</p>
        </aside>
      </div>
    </div>
  );
}
