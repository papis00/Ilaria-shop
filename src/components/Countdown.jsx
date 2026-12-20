import { useCountdown } from '../hooks/useCountdown.js';
import './Countdown.css';

const pad = (n) => String(n).padStart(2, '0'); // 5 → "05"

// Compte à rebours « offre flash ». `target` = timestamp de fin (ms).
export default function Countdown({ target }) {
  const { hours, minutes, seconds, done } = useCountdown(target);

  if (done) return <p className="countdown-done">Offre terminée</p>;

  const units = [
    { label: 'heures', value: hours },
    { label: 'min', value: minutes },
    { label: 'sec', value: seconds },
  ];

  return (
    <div className="countdown" role="timer" aria-label={`Fin de l'offre dans ${hours} heures ${minutes} minutes`}>
      {units.map((unit) => (
        <div key={unit.label} className="countdown-unit">
          {/* key={valeur} : le chiffre est recréé à chaque changement → animation « pop » */}
          <span key={unit.value} className="countdown-value">{pad(unit.value)}</span>
          <span className="countdown-label">{unit.label}</span>
        </div>
      ))}
    </div>
  );
}
