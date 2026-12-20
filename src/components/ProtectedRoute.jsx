import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

// « Route de mise en page » : si l'utilisateur est connecté, on affiche les pages enfants (<Outlet />),
// sinon on le renvoie vers la connexion en mémorisant la page demandée pour y revenir ensuite.
export default function ProtectedRoute() {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/connexion" replace state={{ from: location.pathname }} />;
  }
  return <Outlet />;
}
