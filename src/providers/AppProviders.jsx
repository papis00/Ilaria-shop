import { ThemeProvider } from '../context/ThemeContext.jsx';
import { ToastProvider } from '../context/ToastContext.jsx';
import { AuthProvider } from '../context/AuthContext.jsx';
import { FavoritesProvider } from '../context/FavoritesContext.jsx';
import { CartProvider } from '../context/CartContext.jsx';

// Tous les contextes au même endroit. L'ORDRE compte : un Provider ne peut lire
// que les contextes situés AU-DESSUS de lui (Cart et Favorites utilisent Toast).
export default function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <FavoritesProvider>
            <CartProvider>{children}</CartProvider>
          </FavoritesProvider>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
