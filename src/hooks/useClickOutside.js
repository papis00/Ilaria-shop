import { useEffect, useRef } from 'react';

// Appelle `handler` quand l'utilisateur clique EN DEHORS de l'élément `ref`.
// Sert aux menus déroulants, au tiroir du panier, aux fenêtres modales.
export function useClickOutside(ref, handler, enabled = true) {
  // On garde la dernière version de `handler` dans une ref :
  // ainsi l'écouteur n'est pas réinstallé à chaque rendu.
  const handlerRef = useRef(handler);
  useEffect(() => {
    handlerRef.current = handler;
  });

  useEffect(() => {
    if (!enabled) return undefined;
    const onPointerDown = (event) => {
      if (ref.current && !ref.current.contains(event.target)) handlerRef.current(event);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('touchstart', onPointerDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('touchstart', onPointerDown);
    };
  }, [ref, enabled]);
}
