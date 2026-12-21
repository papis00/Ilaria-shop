import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import ProductVisual from '../components/ProductVisual.jsx';
import Reveal from '../components/Reveal.jsx';
import Countdown from '../components/Countdown.jsx';
import NewsletterForm from '../components/NewsletterForm.jsx';
import { CATEGORIES } from '../data/constants.js';
import { fetchProducts } from '../api/shopApi.js';
import { useFetch } from '../hooks/useFetch.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import './Home.css';

// Fin de l'offre flash : minuit ce soir.
function endOfToday() {
  const d = new Date();
  d.setHours(24, 0, 0, 0);
  return d.getTime();
}

const BENEFITS = [
  { icon: 'truck', title: 'Livraison rapide', text: '24 à 72 h partout au Sénégal, offerte dès 50 000 FCFA.' },
  { icon: 'shield', title: 'Paiement sécurisé', text: 'Payez à la livraison, par Wave ou par Orange Money.' },
  { icon: 'refresh', title: 'Retours faciles', text: '14 jours pour changer d’avis, sans justification.' },
];

export default function Home() {
  useDocumentTitle(''); // titre par défaut : « Ilaria Shop »
  const { data: products, loading } = useFetch(fetchProducts, []);
  const [saleEnd] = useState(endOfToday); // calculé une seule fois (initialisation paresseuse)

  // Produits vedettes : filtrés une seule fois quand la liste arrive (useMemo).
  const featured = useMemo(() => (products ?? []).filter((p) => p.featured).slice(0, 8), [products]);

  // Nombre de produits par catégorie, pour les cartes « catégories ».
  const counts = useMemo(() => {
    const result = {};
    (products ?? []).forEach((p) => {
      result[p.category] = (result[p.category] ?? 0) + 1;
    });
    return result;
  }, [products]);

  return (
    <>
      {/* ------------------------------------------------ Hero */}
      <section className="hero">
        <div className="hero-blob hero-blob-1" aria-hidden="true" />
        <div className="hero-blob hero-blob-2" aria-hidden="true" />
        <div className="container hero-inner">
          <div className="hero-text">
            <span className="eyebrow">Nouvelle collection 2027</span>
            <h1>
              Tout ce que vous aimez, <span className="text-gradient hero-gradient">livré chez vous balaldjfhahdfahshdahhas</span>
            </h1>
            <p className="hero-lead">
              Mode, high-tech, maison, beauté, sport et livres : des centaines d’idées à prix doux, avec paiement à la livraison.
            </p>
            <div className="hero-cta">
              <Link to="/boutique" className="btn btn-primary btn-lg">
                Découvrir la boutique <Icon name="arrowRight" />
              </Link>
              <Link to="/boutique?sort=discount" className="btn btn-outline btn-lg">Voir les promos</Link>
            </div>
            <ul className="hero-stats">
              <li><b>24+</b><span>produits</span></li>
              <li><b>48 h</b><span>livraison</span></li>
              <li><b>4,8 / 5</b><span>satisfaction</span></li>
            </ul>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="hero-card hc-1"><ProductVisual emoji="🎧" hue={250} size="lg" floating /></div>
            <div className="hero-card hc-2"><ProductVisual emoji="👟" hue={200} floating /></div>
            <div className="hero-card hc-3"><ProductVisual emoji="👗" hue={15} floating /></div>
            <span className="hero-chip chip-1">⭐ 4,9 · 300 avis</span>
            <span className="hero-chip chip-2">🚚 Livraison offerte</span>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Catégories */}
      <section className="section container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Explorer</span>
            <h2>Parcourir par catégorie</h2>
          </div>
        </div>
        <div className="cat-grid">
          {CATEGORIES.map((cat, i) => (
            <Reveal key={cat.id} delay={i * 60}>
              <Link to={`/boutique?cat=${cat.id}`} className="cat-card" style={{ '--hue': cat.hue }}>
                <span className="cat-emoji">{cat.emoji}</span>
                <span className="cat-name">{cat.label}</span>
                <span className="cat-count">{counts[cat.id] ?? '…'} produits</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------ Produits vedettes */}
      <section className="section container" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <div>
            <span className="eyebrow">Sélection</span>
            <h2>Les coups de cœur du moment</h2>
          </div>
          <Link to="/boutique" className="btn btn-outline btn-sm">Tout voir <Icon name="arrowRight" size={16} /></Link>
        </div>
        <ProductGrid products={featured} loading={loading} skeletons={8} />
      </section>

      {/* ------------------------------------------------ Offre flash */}
      <section className="container">
        <Reveal>
          <div className="flash">
            <div>
              <span className="flash-tag">Offre flash</span>
              <h2>-10 % sur toute la boutique</h2>
              <p>Utilisez le code <b>ILARIA10</b> dans votre panier avant minuit.</p>
              <Link to="/boutique" className="btn btn-lg flash-btn">J’en profite</Link>
            </div>
            <Countdown target={saleEnd} />
          </div>
        </Reveal>
      </section>

      {/* ------------------------------------------------ Avantages */}
      <section className="section container">
        <div className="benefits">
          {BENEFITS.map((b, i) => (
            <Reveal key={b.title} delay={i * 90}>
              <div className="benefit">
                <span className="benefit-icon"><Icon name={b.icon} size={26} /></span>
                <h3>{b.title}</h3>
                <p className="muted">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------ Lettre d'information */}
      <section className="container">
        <Reveal>
          <div className="newsletter">
            <div>
              <h2>Restez informé des bons plans</h2>
              <p>Une lettre par semaine, aucun spam. Désinscription en un clic.</p>
            </div>
            <NewsletterForm />
          </div>
        </Reveal>
      </section>
    </>
  );
}
