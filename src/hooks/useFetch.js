import { useCallback, useEffect, useState } from 'react';

// Charge des données asynchrones et expose { data, loading, error, reload }.
//   const { data, loading, error } = useFetch(() => fetchProduct(id), [id]);
// `deps` : ce qui doit relancer la requête (comme le tableau de useEffect).
export function useFetch(fetcher, deps = []) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const [tick, setTick] = useState(0); // incrémenté par reload() pour relancer l'effet

  useEffect(() => {
    // Drapeau « ignore » : si les dépendances changent (ou si le composant disparaît)
    // avant la réponse, on jette la réponse périmée au lieu de l'afficher.
    let ignore = false;
    setState((s) => ({ ...s, loading: true, error: null }));

    fetcher()
      .then((data) => !ignore && setState({ data, loading: false, error: null }))
      .catch((error) => !ignore && setState({ data: null, loading: false, error }));

    return () => {
      ignore = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- les dépendances sont fournies par l'appelant
  }, [...deps, tick]);

  const reload = useCallback(() => setTick((t) => t + 1), []);
  return { ...state, reload };
}
