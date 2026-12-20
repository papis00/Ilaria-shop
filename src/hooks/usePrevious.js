import { useEffect, useRef } from 'react';

// Renvoie la valeur qu'avait `value` au rendu PRÉCÉDENT.
// Une ref ne déclenche pas de rendu quand on la modifie : parfait pour « se souvenir ».
export function usePrevious(value) {
  const ref = useRef();
  useEffect(() => {
    ref.current = value; // mis à jour APRÈS le rendu
  }, [value]);
  return ref.current; // pendant le rendu, on lit encore l'ancienne valeur
}
