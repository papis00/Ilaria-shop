import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'ilaria-shop:theme';
const ThemeContext = createContext(null);

// Thème initial : choix sauvegardé, sinon préférence du système (clair / sombre).
function getInitialTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // stockage indisponible : on retombe sur la préférence système
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);

  // Effet : on applique le thème sur <html data-theme="..."> (lu par base.css) et on le mémorise.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // ignoré
    }
  }, [theme]);

  // useCallback : la fonction garde la même identité entre deux rendus.
  const toggleTheme = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), []);

  // useMemo : l'objet « value » n'est recréé que si le thème change,
  // sinon tous les consommateurs du contexte se re-rendraient pour rien.
  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// Hook d'accès : masque useContext et signale clairement un oubli de Provider.
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme doit être utilisé dans <ThemeProvider>');
  return ctx;
}
