import { useInView } from '../hooks/useInView.js';

// Enveloppe un contenu qui apparaît en douceur quand il entre dans l'écran.
//   <Reveal delay={80}>…</Reveal>   (delay : décalage en ms pour un effet « en cascade »)
export default function Reveal({ children, delay = 0, className = '' }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ '--delay': `${delay}ms` }}
    >
      {children}
    </div>
  );
}
