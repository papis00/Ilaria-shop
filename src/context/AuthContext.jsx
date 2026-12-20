import { createContext, useCallback, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { loginUser, registerUser } from '../api/shopApi.js';
import { useToast } from './ToastContext.jsx';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // La « session » (utilisateur connecté) est conservée dans le localStorage.
  const [user, setUser] = useLocalStorage('ilaria-shop:session', null);
  const { notify } = useToast();

  // Les fonctions lèvent une ApiError en cas d'échec : c'est la page (formulaire) qui l'affiche.
  const login = useCallback(
    async (credentials) => {
      const loggedIn = await loginUser(credentials);
      setUser(loggedIn);
      notify(`Bienvenue, ${loggedIn.name} !`);
      return loggedIn;
    },
    [setUser, notify]
  );

  const register = useCallback(
    async (data) => {
      const created = await registerUser(data);
      setUser(created); // inscription = connexion automatique
      notify(`Compte créé. Bienvenue, ${created.name} !`);
      return created;
    },
    [setUser, notify]
  );

  const logout = useCallback(() => {
    setUser(null);
    notify('Vous êtes déconnecté. À bientôt !', 'info');
  }, [setUser, notify]);

  const value = useMemo(() => ({ user, login, register, logout }), [user, login, register, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth doit être utilisé dans <AuthProvider>');
  return ctx;
}
