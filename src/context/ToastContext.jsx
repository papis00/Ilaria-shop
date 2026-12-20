import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import ToastHost from '../components/ToastHost.jsx';

const ToastContext = createContext(null);
const DURATION = 3500; // durée d'affichage d'une notification (ms)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  // Une ref (et non un état) pour mémoriser les minuteurs : les modifier ne doit pas provoquer de rendu.
  const timers = useRef(new Map());

  const dismiss = useCallback((id) => {
    clearTimeout(timers.current.get(id));
    timers.current.delete(id);
    setToasts((list) => list.filter((t) => t.id !== id));
  }, []);

  // notify('Ajouté au panier')  ou  notify('Erreur…', 'error')
  const notify = useCallback(
    (message, type = 'success') => {
      const id = Date.now() + Math.random();
      setToasts((list) => [...list.slice(-3), { id, message, type }]); // 4 notifications maximum
      timers.current.set(id, setTimeout(() => dismiss(id), DURATION));
    },
    [dismiss]
  );

  // À la disparition du Provider, on annule tous les minuteurs encore actifs.
  useEffect(() => {
    const map = timers.current;
    return () => map.forEach(clearTimeout);
  }, []);

  // `value` ne contient que des fonctions stables : les composants qui appellent notify()
  // ne se re-rendent pas quand la liste des notifications change.
  const value = useMemo(() => ({ notify, dismiss }), [notify, dismiss]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastHost toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast doit être utilisé dans <ToastProvider>');
  return ctx;
}
