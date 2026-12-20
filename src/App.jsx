import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import Favorites from './pages/Favorites.jsx';
import Cart from './pages/Cart.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import NotFound from './pages/NotFound.jsx';

// Chargement PARESSEUX : le code de ces pages n'est téléchargé que lorsqu'on les visite.
// Le premier affichage du site est donc plus léger et plus rapide (le <Suspense> est dans Layout).
const Checkout = lazy(() => import('./pages/Checkout.jsx'));
const Confirmation = lazy(() => import('./pages/Confirmation.jsx'));
const Account = lazy(() => import('./pages/Account.jsx'));

// Table de routage de toute l'application.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Pages publiques */}
        <Route path="/" element={<Home />} />
        <Route path="/boutique" element={<Shop />} />
        <Route path="/produit/:id" element={<ProductDetail />} />
        <Route path="/favoris" element={<Favorites />} />
        <Route path="/panier" element={<Cart />} />
        <Route path="/connexion" element={<Login />} />
        <Route path="/inscription" element={<Register />} />

        {/* Pages réservées aux utilisateurs connectés */}
        <Route element={<ProtectedRoute />}>
          <Route path="/commande" element={<Checkout />} />
          <Route path="/confirmation/:orderId" element={<Confirmation />} />
          <Route path="/compte" element={<Account />} />
        </Route>

        {/* Toute autre adresse */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
