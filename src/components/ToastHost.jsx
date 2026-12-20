import Icon from './Icon.jsx';
import './ToastHost.css';

const ICONS = { success: 'check', error: 'alert', info: 'info' };

// Affiche la pile de notifications en bas de l'écran.
// aria-live="polite" : les lecteurs d'écran annoncent chaque message sans interrompre.
export default function ToastHost({ toasts, onDismiss }) {
  return (
    <div className="toast-host" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast-${toast.type}`} role="status">
          <span className="toast-icon">
            <Icon name={ICONS[toast.type] ?? 'info'} size={18} />
          </span>
          <p>{toast.message}</p>
          <button className="toast-close" onClick={() => onDismiss(toast.id)} aria-label="Fermer la notification">
            <Icon name="x" size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
