import { Component } from 'react';
import EmptyState from './EmptyState.jsx';

// « Filet de sécurité » : si un composant enfant plante pendant son rendu,
// on affiche un message au lieu d'un écran blanc.
// ⚠️ Les Error Boundaries doivent encore être des CLASSES : aucun hook ne les remplace.
export default class ErrorBoundary extends Component {
  state = { hasError: false };

  // Appelée par React quand un enfant lève une erreur : on mémorise qu'il y a eu un problème.
  static getDerivedStateFromError() {
    return { hasError: true };
  }

  // Idéal pour envoyer l'erreur à un service de suivi (Sentry…). Ici, simple console.
  componentDidCatch(error, info) {
    console.error('Erreur capturée par ErrorBoundary :', error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div className="container">
        <EmptyState emoji="🛠️" title="Oups, quelque chose s'est mal passé" text="Cette page a rencontré un problème. Rechargez-la ou revenez à l'accueil.">
          <button className="btn btn-primary" onClick={() => window.location.reload()}>Recharger</button>
          <a className="btn btn-outline" href="/">Accueil</a>
        </EmptyState>
      </div>
    );
  }
}
