# 🛍️ Ilaria Shop

Boutique en ligne complète construite avec **React 19 + Vite + React Router**, dans le cadre du projet final (ReactJS).

## Démarrer

```bash
npm install
npm run dev      # serveur de développement → http://localhost:5173
npm test         # tests unitaires (logique du panier, validation, tri, formats)
npm run build    # version de production dans dist/
npm run preview  # tester la version de production
```

## Fonctionnalités

- 10 pages avec navigation : accueil, boutique, fiche produit, favoris, panier, connexion, inscription, commande, confirmation, compte (+ page 404)
- Recherche, filtres par catégorie, tri et prix maximum, **conservés dans l'URL**
- Panier (tiroir latéral + page), codes promo `ILARIA10` et `LIVRAISON`, livraison offerte dès 50 000 FCFA
- Favoris, thème clair/sombre, authentification simulée, commandes sauvegardées dans le `localStorage`
- Animations CSS, design responsive, accessibilité (clavier, lecteurs d'écran, `prefers-reduced-motion`)

## Hooks utilisés

| Hook | Où |
| --- | --- |
| `useState` | formulaires, quantité, onglets, menu mobile |
| `useEffect` | titre de page, écouteurs de scroll, persistance du panier |
| `useContext` | Thème, Toasts, Panier, Favoris, Authentification |
| `useReducer` | `CartContext` + `utils/cartReducer.js` |
| `useRef` | focus des champs, minuteurs, valeurs « miroir » |
| `useMemo` | filtrage/tri des produits, totaux du panier |
| `useCallback` | actions des contextes, gestionnaires passés aux composants `memo` |
| `useId` | composant `Field` (labels accessibles) |
| `lazy` / `Suspense` | pages Commande, Confirmation, Compte |
| Hooks personnalisés | `useLocalStorage`, `useDebounce`, `useFetch`, `useClickOutside`, `usePrevious`, `useInView`, `useDocumentTitle`, `useHotkey`, `useCountdown` |

## Structure

```
src/
├── api/         API simulée (shopApi.js)
├── components/  composants réutilisables
├── context/     contextes React (état global)
├── data/        constantes et catalogue
├── hooks/       hooks personnalisés
├── pages/       une page par route
├── providers/   assemblage des providers
├── styles/      variables, base, animations
└── utils/       fonctions pures (testées)
tests/           tests unitaires (node --test)
```

> ⚠️ Projet pédagogique : l'authentification et le paiement sont **simulés** (aucun mot de passe ne doit être stocké côté navigateur en production).
