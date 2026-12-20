import { useEffect, useState } from 'react';

// Renvoie `value` avec un retard de `delay` ms. Tant que l'utilisateur continue
// de taper, la valeur retournée ne bouge pas : on évite de filtrer à chaque lettre.
export function useDebounce(value, delay = 350) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    // Nettoyage : si `value` change avant la fin du délai, on annule le minuteur.
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
