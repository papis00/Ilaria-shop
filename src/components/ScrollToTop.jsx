import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Dans une application monopage, changer de route ne remonte pas la page tout seul.
// Ce composant (sans rendu visuel) le fait à chaque changement de chemin.
export default function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}
