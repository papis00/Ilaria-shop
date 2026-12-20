import { createContext, useCallback, useContext, useEffect, useMemo, useRef } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { useToast } from './ToastContext.jsx';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [ids, setIds] = useLocalStorage('ilaria-shop:favorites', []);
  const { notify } = useToast();

  // Ref « miroir » : permet à toggle() de connaître la liste actuelle SANS dépendre de `ids`.
  // Résultat : toggle garde la même identité → les ProductCard mémorisées ne se re-rendent pas.
  const idsRef = useRef(ids);
  useEffect(() => {
    idsRef.current = ids;
  });

  const toggle = useCallback(
    (product) => {
      const wasFavorite = idsRef.current.includes(product.id);
      setIds((current) =>
        wasFavorite ? current.filter((id) => id !== product.id) : [...current, product.id]
      );
      notify(wasFavorite ? 'Retiré des favoris' : 'Ajouté aux favoris', wasFavorite ? 'info' : 'success');
    },
    [setIds, notify]
  );

  const value = useMemo(() => ({ ids, count: ids.length, toggle }), [ids, toggle]);
  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites doit être utilisé dans <FavoritesProvider>');
  return ctx;
}
