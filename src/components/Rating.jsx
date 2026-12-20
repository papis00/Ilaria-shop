import Icon from './Icon.jsx';

// Affiche une note sur 5 sous forme d'étoiles, suivie de la valeur et du nombre d'avis.
export default function Rating({ value, reviews }) {
  const filled = Math.round(value); // 4.6 → 5 étoiles pleines
  return (
    <span className="rating" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.85rem' }}>
      <span style={{ display: 'inline-flex', color: 'var(--warning)' }} role="img" aria-label={`Note : ${value} sur 5`}>
        {[1, 2, 3, 4, 5].map((n) => (
          <Icon key={n} name="star" size={14} fill={n <= filled ? 'currentColor' : 'none'} />
        ))}
      </span>
      <b>{value.toFixed(1)}</b>
      {reviews !== undefined && <span className="muted">({reviews})</span>}
    </span>
  );
}
