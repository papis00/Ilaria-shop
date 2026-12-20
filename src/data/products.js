// Catalogue de démonstration. Dans une vraie application, ces données
// viendraient d'une API (voir api/shopApi.js qui simule ce comportement).
//
// hue : teinte (0-360) utilisée pour colorer le visuel du produit.
export const products = [
  // ---- Mode ----
  { id: 1, name: 'T-shirt Wax Signature', category: 'mode', price: 12500, rating: 4.6, reviews: 128, stock: 24, emoji: '👕', hue: 18, isNew: true, featured: true,
    description: "T-shirt en coton épais orné d'un motif wax inspiré des tissus africains. Coupe droite, confortable toute la journée.",
    features: ['100 % coton', 'Lavable à 30 °C', 'Tailles S à XXL'] },
  { id: 2, name: 'Robe Fluide Terracotta', category: 'mode', price: 29500, oldPrice: 36000, rating: 4.8, reviews: 96, stock: 12, emoji: '👗', hue: 15, featured: true,
    description: "Robe légère et fluide, idéale pour les soirées d'été. La couleur terracotta sublime les peaux mates.",
    features: ['Tissu respirant', 'Fermeture invisible', 'Doublure douce'] },
  { id: 3, name: 'Sneakers Urbaines Teranga', category: 'mode', price: 38900, rating: 4.5, reviews: 210, stock: 30, emoji: '👟', hue: 200, featured: true,
    description: "Baskets montantes au design épuré, semelle amortissante pour marcher en ville sans fatigue.",
    features: ['Semelle ultra-légère', 'Cuir végan', 'Pointures 38 à 46'] },
  { id: 4, name: 'Sac Bandoulière Cuir', category: 'mode', price: 24000, oldPrice: 30000, rating: 4.7, reviews: 77, stock: 9, emoji: '👜', hue: 32,
    description: "Sac en cuir véritable tanné à la main. Trois compartiments et une bandoulière réglable.",
    features: ['Cuir véritable', 'Fermeture zippée', 'Fait main'] },

  // ---- High-Tech ----
  { id: 5, name: 'Casque Bluetooth Pro', category: 'tech', price: 45900, oldPrice: 59900, rating: 4.7, reviews: 342, stock: 18, emoji: '🎧', hue: 250, isNew: true, featured: true,
    description: "Casque sans fil à réduction de bruit active, 40 heures d'autonomie et son haute définition.",
    features: ['Réduction de bruit active', '40 h d’autonomie', 'Micro intégré'] },
  { id: 6, name: 'Montre Connectée Fit', category: 'tech', price: 52000, rating: 4.4, reviews: 188, stock: 15, emoji: '⌚', hue: 190,
    description: "Suivi du sommeil, du rythme cardiaque et de vos séances de sport. Étanche jusqu'à 50 m.",
    features: ['Écran AMOLED', 'Étanche 5 ATM', 'GPS intégré'] },
  { id: 7, name: 'Smartphone Nova 5G', category: 'tech', price: 189000, oldPrice: 215000, rating: 4.6, reviews: 421, stock: 7, emoji: '📱', hue: 270, featured: true,
    description: "Écran 6,7 pouces fluide à 120 Hz, triple appareil photo et charge rapide en 30 minutes.",
    features: ['128 Go de stockage', 'Double SIM', 'Charge rapide 65 W'] },
  { id: 8, name: 'Ordinateur Portable Slim 14"', category: 'tech', price: 329000, rating: 4.8, reviews: 156, stock: 5, emoji: '💻', hue: 215,
    description: "Ultraportable de 1,3 kg avec 16 Go de mémoire et un SSD rapide. Parfait pour les études et le travail.",
    features: ['16 Go RAM', 'SSD 512 Go', 'Batterie 12 h'] },

  // ---- Maison ----
  { id: 9, name: 'Canapé Scandinave 3 places', category: 'maison', price: 215000, oldPrice: 260000, rating: 4.5, reviews: 54, stock: 3, emoji: '🛋️', hue: 35, featured: true,
    description: "Canapé aux lignes épurées, pieds en bois massif et assise très confortable.",
    features: ['Tissu déhoussable', 'Pieds en hêtre', 'Livraison montée'] },
  { id: 10, name: 'Lampe Design Baobab', category: 'maison', price: 18500, rating: 4.9, reviews: 143, stock: 20, emoji: '💡', hue: 45, isNew: true,
    description: "Lampe de table sculptée en forme de baobab, lumière chaude et variateur tactile.",
    features: ['LED basse conso', 'Variateur tactile', 'Câble textile 2 m'] },
  { id: 11, name: 'Set de 4 Tasses Artisanales', category: 'maison', price: 9800, rating: 4.3, reviews: 89, stock: 40, emoji: '☕', hue: 22,
    description: "Quatre tasses en céramique émaillée façonnées par des artisans de Saint-Louis.",
    features: ['Céramique émaillée', 'Passe au lave-vaisselle', '30 cl'] },
  { id: 12, name: 'Bougie Parfumée Santal', category: 'maison', price: 7500, oldPrice: 9500, rating: 4.6, reviews: 201, stock: 60, emoji: '🕯️', hue: 40,
    description: "Bougie à la cire végétale, parfum boisé de santal et de vanille. 45 heures de combustion.",
    features: ['Cire végétale', '45 h de combustion', 'Mèche en coton'] },

  // ---- Beauté ----
  { id: 13, name: 'Lotion Karité Bio', category: 'beaute', price: 8900, rating: 4.8, reviews: 312, stock: 50, emoji: '🧴', hue: 50, featured: true,
    description: "Lotion hydratante au beurre de karité bio, texture non grasse qui pénètre en quelques secondes.",
    features: ['Karité bio du Mali', 'Sans parabènes', '250 ml'] },
  { id: 14, name: 'Rouge à Lèvres Mat Grenat', category: 'beaute', price: 6500, rating: 4.4, reviews: 175, stock: 45, emoji: '💄', hue: 350,
    description: "Rouge à lèvres longue tenue au fini mat velouté. Une couleur intense qui ne dessèche pas.",
    features: ['Tenue 8 heures', 'Fini mat velouté', 'Non testé sur les animaux'] },
  { id: 15, name: 'Savon Noir Artisanal', category: 'beaute', price: 3500, rating: 4.7, reviews: 264, stock: 80, emoji: '🧼', hue: 120, isNew: true,
    description: "Savon noir traditionnel pour un gommage en douceur, enrichi à l'huile de baobab.",
    features: ['Huile de baobab', 'Exfoliant doux', '200 g'] },
  { id: 16, name: 'Eau de Parfum Fleur de Dakar', category: 'beaute', price: 32000, oldPrice: 38500, rating: 4.9, reviews: 118, stock: 14, emoji: '🌸', hue: 320,
    description: "Un parfum floral et ensoleillé aux notes de jasmin, d'hibiscus et d'ambre blanc.",
    features: ['Flacon 50 ml', 'Notes de jasmin', 'Tenue 10 heures'] },

  // ---- Sport ----
  { id: 17, name: 'Ballon de Football Pro', category: 'sport', price: 15900, rating: 4.5, reviews: 233, stock: 35, emoji: '⚽', hue: 140, featured: true,
    description: "Ballon taille 5 aux coutures thermocollées, parfait pour les matchs sur terrain sec ou humide.",
    features: ['Taille 5', 'Coutures thermocollées', 'Homologué'] },
  { id: 18, name: 'Ballon de Basket Street', category: 'sport', price: 14500, rating: 4.3, reviews: 91, stock: 28, emoji: '🏀', hue: 25,
    description: "Ballon outdoor à fort grip, conçu pour résister à l'asphalte.",
    features: ['Caoutchouc renforcé', 'Taille 7', 'Excellent grip'] },
  { id: 19, name: 'Raquette de Tennis Carbone', category: 'sport', price: 41500, oldPrice: 49000, rating: 4.6, reviews: 67, stock: 11, emoji: '🎾', hue: 80,
    description: "Raquette légère en carbone, équilibre idéal pour progresser avec puissance et contrôle.",
    features: ['Cadre carbone', '290 g', 'Housse incluse'] },
  { id: 20, name: 'Vélo de Ville Urbain', category: 'sport', price: 139000, rating: 4.7, reviews: 48, stock: 4, emoji: '🚴', hue: 170,
    description: "Vélo de ville 7 vitesses avec porte-bagages et garde-boue, pour vos trajets quotidiens.",
    features: ['7 vitesses', 'Cadre aluminium', 'Éclairage LED'] },

  // ---- Livres ----
  { id: 21, name: 'Apprendre React pas à pas', category: 'livres', price: 18000, rating: 4.9, reviews: 305, stock: 60, emoji: '📚', hue: 200, isNew: true, featured: true,
    description: "Le guide pratique pour maîtriser React : composants, hooks, routage et projets complets.",
    features: ['420 pages', 'Projets corrigés', 'Édition 2026'] },
  { id: 22, name: 'Roman : Les Soleils de Gorée', category: 'livres', price: 6900, rating: 4.5, reviews: 134, stock: 42, emoji: '📖', hue: 30,
    description: "Une saga familiale entre Dakar et Gorée, sur fond d'indépendance et de musique.",
    features: ['Broché', '312 pages', 'Prix du public'] },
  { id: 23, name: 'Carnet de Notes Cousu Main', category: 'livres', price: 4500, rating: 4.4, reviews: 72, stock: 70, emoji: '✏️', hue: 60,
    description: "Carnet à couverture rigide, 192 pages de papier ivoire épais qui ne bave pas.",
    features: ['Papier 100 g', 'Fermeture élastique', 'Format A5'] },
  { id: 24, name: 'Sac à Dos Étudiant 25 L', category: 'livres', price: 16500, oldPrice: 19500, rating: 4.6, reviews: 189, stock: 33, emoji: '🎒', hue: 245,
    description: "Sac à dos avec compartiment ordinateur 15 pouces, dos ventilé et poche antivol.",
    features: ['Compartiment PC 15"', 'Déperlant', 'Poche antivol'] },
];
