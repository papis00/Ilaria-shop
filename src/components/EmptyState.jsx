import './EmptyState.css';

// Message affiché quand il n'y a rien à montrer (panier vide, aucun résultat…).
export default function EmptyState({ emoji = '🛍️', title, text, children }) {
  return (
    <div className="empty-state">
      <span className="empty-emoji" aria-hidden="true">{emoji}</span>
      <h2>{title}</h2>
      {text && <p className="muted">{text}</p>}
      {children && <div className="empty-actions">{children}</div>}
    </div>
  );
}
