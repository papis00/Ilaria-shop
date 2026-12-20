import { useEffect, useRef } from 'react';

// Raccourci clavier global : useHotkey('/', () => input.focus())
// Par défaut, on ignore la touche quand l'utilisateur est déjà en train d'écrire.
export function useHotkey(key, handler, { ignoreTyping = true } = {}) {
  const handlerRef = useRef(handler);
  useEffect(() => {
    handlerRef.current = handler;
  });

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key !== key) return;
      const tag = event.target.tagName;
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || event.target.isContentEditable;
      if (ignoreTyping && typing) return;
      handlerRef.current(event);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [key, ignoreTyping]);
}
