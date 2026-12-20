import { useCallback, useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import './BackToTop.css';

// Bouton flottant « remonter » : visible seulement après 600 px de défilement.
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll); // nettoyage obligatoire
  }, []);

  const goTop = useCallback(() => window.scrollTo({ top: 0, behavior: 'smooth' }), []);

  return (
    <button className={visible ? 'btt visible' : 'btt'} onClick={goTop} aria-label="Remonter en haut de la page" tabIndex={visible ? 0 : -1}>
      <Icon name="arrowUp" size={20} />
    </button>
  );
}
