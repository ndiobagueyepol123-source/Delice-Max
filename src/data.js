export const products = [
  // --- TOP 3 DEMANDÉS PAR LE CLIENT ---
  { name: 'Fatayas Panés', desc: 'Fatayas panés croustillants et savoureux', price: '200 CFA', img: '/pane.jpg', category: 'Fatayas', popular: true },
  { name: 'Entremet Chocolat Brillant', desc: 'Gâteau rond premium avec un somptueux glaçage miroir au chocolat et décoration florale', price: '20 000 CFA', img: '/bbb.jpg', category: 'Gâteaux', popular: true },
  { name: 'Mini Pizza', desc: 'Petite pizza savoureuse idéale en apéritif', price: '200 CFA', img: '/mini.webp', category: 'Mini pizza', popular: true },
  // ------------------------------------

  // Pizzas
  { name: 'Pizza Royale', desc: 'Sauce tomate, fromage, jambon, champignons, olives', price: '4 500 CFA', img: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=800&auto=format&fit=crop', category: 'Pizzas', popular: true },
  
  // Hamburgers
  { name: 'Hamburger Gourmet', desc: 'Burger avec viande fraîche, cheddar fondu, salade, tomate', price: '2 000 CFA', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop', category: 'Hamburgers', popular: true },
  
  // Sandwiches
  { name: 'Sandwich Viande', desc: 'Pain garni de viande marinée, crudités, sauce', price: '1 000 CFA', img: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=800&auto=format&fit=crop', category: 'Sandwiches', popular: true },
  { name: 'Sandwich Poulet', desc: 'Pain garni de poulet rôti, frites, sauce à l\'ail', price: '1 000 CFA', img: '/OIP.webp', category: 'Sandwiches', popular: false },
  
  // Tacos
  { name: 'Tacos', desc: 'Tacos savoureux et bien garni, sauce fromagère', price: '2 000 CFA', img: '/tacos.webp', category: 'Tacos', popular: true },
  
  // Fatayas
  { name: 'Fatayas Simples', desc: 'Délicieux chaussons farcis à la viande ou au thon', price: '50 CFA', img: '/fataya.webp', category: 'Fatayas', popular: false },
  { name: 'Fataya Poulet', desc: 'Chaussons garnis de poulet mariné', price: '200 CFA', img: '/poulet.jpg', category: 'Fatayas', popular: false },
  
  // Fataya complète
  { name: 'Fataya Complète', desc: 'Chaussons farcis accompagnés de frites et sauce piquante', price: '1 000 CFA', img: '/complet.webp', category: 'Fataya complète', popular: true },
  
  // Nems
  { name: 'Nems', desc: 'Nems croustillants avec sauce aigre-douce', price: '200 CFA', img: '/nem.webp', category: 'Nems', popular: false },
  
  // Beignets
  { name: 'Beignets Classiques', desc: 'Beignets sucrés, tendres et moelleux', price: '50 CFA', img: '/27d4bed3-fd9c-4350-98cf-dbe0c64db51a.jpg', category: 'Beignets', popular: true },
  { name: 'Beignets au Coco', desc: 'Beignets savoureux à la noix de coco', price: '100 CFA', img: '/coco.webp', category: 'beignets coco', popular: true },
  
  // Jus naturels
  { name: 'Jus de Bissap', desc: 'Jus rafraîchissant de fleurs d\'hibiscus', price: '350 CFA', img: '/bissap.jpg', category: 'Jus naturels', popular: true },
  { name: 'Jus de Bouye', desc: 'Jus de pain de singe, onctueux et riche', price: '250 CFA', img: '/bouy.jpg', category: 'Jus naturels', popular: false },
  { name: 'Jus d\'Orange', desc: 'Jus d\'orange pressé naturel et rafraîchissant', price: '350 CFA', img: '/orange.jpg', category: 'Jus naturels', popular: true },
  
  // Crèmes
  { name: 'Crème Chocolat', desc: 'Délicieuse crème onctueuse au chocolat', price: '1 000 CFA', img: '/creme.chocolat.jpg', category: 'Crèmes', popular: true },
  { name: 'Crème Ditakhe', desc: 'Crème onctueuse au fruit de ditakh', price: '1 000 CFA', img: '/creme.ditakhe.jpg', category: 'Crèmes', popular: false },
  { name: 'Crème Mangue', desc: 'Crème délicieuse à la mangue fraîche', price: '1 000 CFA', img: '/creme.mangue.jpg', category: 'Crèmes', popular: true },
  { name: 'Crème d\'Orange', desc: 'Crème fondante parfumée à l\'orange', price: '1 000 CFA', img: '/creme.orange.jpg', category: 'Crèmes', popular: false },
  { name: 'Crème Fraise', desc: 'Crème douce et fruitée à la fraise', price: '1 000 CFA', img: '/creme.fraise.jpg', category: 'Crèmes', popular: true },
  
  // Thiakry
  { name: 'Thiakry', desc: 'Dessert lacté avec des grains de mil fondants', price: '500 CFA', img: '/thiakry.jpg', category: 'Thiakry', popular: true },
  
  // Ngalakhe
  { name: 'Ngalakhe', desc: 'Spécialité sénégalaise onctueuse à base de pâte d\'arachide et bouye', price: '500 CFA', img: '/ngalakh.jpg', category: 'Ngalakhe', popular: true },
  
  // Gâteaux (tous à 20 000 CFA)
  { name: 'Forêt Noire', desc: 'Délicieux gâteau au chocolat, cerises et crème chantilly', price: '20 000 CFA', img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop', category: 'Gâteaux', popular: true },
  { name: 'Gâteau Voiture Personnalisé', desc: 'Gâteau d\'anniversaire sur mesure en forme de voiture avec un beau glaçage bleu', price: '20 000 CFA', img: '/auto.jpg', category: 'Gâteaux', popular: false },
  { name: 'Gâteau de Communion', desc: 'Beau gâteau rectangulaire pour communion avec motif de croix et message personnalisé', price: '20 000 CFA', img: '/croix.jpg', category: 'Gâteaux', popular: false },
  { name: 'Gâteau Rond à la Rose', desc: 'Gâteau rond élégant avec glaçage blanc, décoré d\'une magnifique rose et de confettis colorés', price: '20 000 CFA', img: '/rond.jpg', category: 'Gâteaux', popular: true },
  { name: 'Gâteau Carré Rose au Chocolat', desc: 'Gâteau d\'anniversaire carré avec glaçage rose, délicieuses coulures au chocolat et message personnalisé', price: '20 000 CFA', img: '/tttt.jpg', category: 'Gâteaux', popular: false },
  { name: 'Gâteau Carré Festif', desc: 'Gâteau carré blanc avec un élégant liseré rouge et un espace pour un grand texte personnalisé', price: '20 000 CFA', img: '/aaa.jpg', category: 'Gâteaux', popular: false },
  { name: 'Gâteau Rose Bicolore', desc: 'Superbe gâteau rond avec glaçage texturé rose et blanc, idéal pour les grands anniversaires', price: '20 000 CFA', img: '/ccc.jpg', category: 'Gâteaux', popular: false },
  { name: 'Gâteau Blanc à la Crème Rose', desc: 'Gâteau rond très élégant avec des rosaces de crème rose poudré et de délicates coulures au chocolat', price: '20 000 CFA', img: '/ddd.jpg', category: 'Gâteaux', popular: true },
  { name: 'Gâteau Carré Chocolat-Vanille', desc: 'Gâteau carré festif mêlant crème onctueuse à la vanille et finitions gourmandes au chocolat', price: '20 000 CFA', img: '/eee.jpg', category: 'Gâteaux', popular: false },
  { name: 'Gâteau Moka Croustillant', desc: 'Gâteau rond irrésistible au chocolat ou café, surmonté de billes croustillantes et coulures de caramel/chocolat', price: '20 000 CFA', img: '/fff.jpg', category: 'Gâteaux', popular: true },
  { name: 'Gâteau Royal au Chocolat', desc: 'Gâteau rond généreusement nappé de chocolat fondu avec de belles bordures en crème chantilly', price: '20 000 CFA', img: '/ggg.jpg', category: 'Gâteaux', popular: false },
  { name: 'Gâteau Rose Vif', desc: 'Gâteau rond au look éclatant avec un glaçage rose vif, idéal pour célébrer en couleurs', price: '20 000 CFA', img: '/hhh.jpg', category: 'Gâteaux', popular: true },
  { name: 'Gâteau Rosace Élégant', desc: 'Gâteau rond magnifiquement décoré de grosses rosaces roses et d\'un glaçage blanc nacré', price: '20 000 CFA', img: '/jjj.jpg', category: 'Gâteaux', popular: false },
  { name: 'Gâteau Douceur Fruitée', desc: 'Gâteau rond léger à la crème blanche, bordures roses et petites touches colorées façon fruits confits', price: '20 000 CFA', img: '/kkk.jpg', category: 'Gâteaux', popular: false },
];

export const reviews = [
  { name: 'Amina S.', text: 'La livraison est super rapide et le burger était incroyable ! Le goût est vraiment au rendez-vous.', rating: 5, img: 'https://images.unsplash.com/photo-1531123897727-8f129e1bfa82?q=80&w=200&auto=format&fit=crop' },
  { name: 'Moussa D.', text: 'Des nems croustillants et chauds à l\'arrivée. Je recommande ce restaurant à 100%.', rating: 5, img: 'https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?q=80&w=200&auto=format&fit=crop' },
  { name: 'Fatou N.', text: 'Le gâteau d\'anniversaire était magnifique, exactement ce que j\'avais demandé. Service impeccable.', rating: 5, img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop' }
];
