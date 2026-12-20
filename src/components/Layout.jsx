import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import ScrollToTop from './ScrollToTop.jsx';
import CartDrawer from './CartDrawer.jsx';
import BackToTop from './BackToTop.jsx';
import ErrorBoundary from './ErrorBoundary.jsx';
import './Layout.css';

// Structure commune à toutes les pages : barre du haut, contenu, pied de page.
export default function Layout() {
  const { pathname } = useLocation();

  return (
    <>
      {/* Lien d'accessibilité : visible au clavier (Tab), il saute directement au contenu. */}
      <a href="#contenu" className="skip-link">Aller au contenu</a>
      <ScrollToTop />
      <Navbar />
      {/* key={pathname} : nouvelle page = nouvel élément (animation rejouée)
          ET nouvelle ErrorBoundary (une erreur ne « colle » pas à la page suivante). */}
      <main id="contenu" key={pathname} className="page">
        <ErrorBoundary>
          {/* Suspense : affiche un squelette pendant le chargement d'une page « lazy ». */}
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
      <CartDrawer />
      <BackToTop />
    </>
  );
}

function PageLoader() {
  return (
    <div className="container" aria-busy="true" aria-label="Chargement de la page">
      <div className="skeleton" style={{ height: 320, margin: '2rem 0', borderRadius: 'var(--radius-lg)' }} />
    </div>
  );
}
