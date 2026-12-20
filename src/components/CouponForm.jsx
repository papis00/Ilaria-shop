import { useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { useCart } from '../context/CartContext.jsx';
import './CouponForm.css';

// Saisie d'un code promo. Codes de démonstration : ILARIA10 et LIVRAISON.
export default function CouponForm() {
  const { coupon, applyCoupon, removeCoupon } = useCart();
  const [code, setCode] = useState('');
  const [feedback, setFeedback] = useState(null); // { ok, message } | null
  const inputRef = useRef(null);

  function handleSubmit(event) {
    event.preventDefault(); // on empêche le rechargement de la page
    if (!code.trim()) {
      setFeedback({ ok: false, message: 'Saisissez un code.' });
      inputRef.current.focus(); // useRef : le curseur revient dans le champ
      return;
    }
    const result = applyCoupon(code);
    setFeedback(result);
    if (result.ok) setCode('');
    else inputRef.current.focus();
  }

  // Un code est déjà appliqué : on l'affiche avec un bouton pour le retirer.
  if (coupon) {
    return (
      <div className="coupon-applied">
        <span><Icon name="check" size={18} /> Code <b>{coupon}</b> appliqué</span>
        <button className="btn btn-ghost btn-sm" onClick={removeCoupon}>Retirer</button>
      </div>
    );
  }

  return (
    <form className="coupon" onSubmit={handleSubmit} noValidate>
      <label htmlFor="coupon-input" className="coupon-label">Code promo</label>
      <div className="coupon-row">
        <input
          id="coupon-input"
          ref={inputRef}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="ILARIA10"
          autoComplete="off"
        />
        <button type="submit" className="btn btn-outline">Appliquer</button>
      </div>
      {feedback && (
        <p className={feedback.ok ? 'coupon-msg ok' : 'coupon-msg ko'} role="status">{feedback.message}</p>
      )}
    </form>
  );
}
