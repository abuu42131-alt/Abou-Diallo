import { Product } from '../types';

/**
 * ====================================================================================
 * 📦 BASE DE DONNÉES CENTRALE DES PRODUITS - ABou Shop
 * ====================================================================================
 * 
 * 💡 GESTION FACILE :
 * Vous pouvez modifier directement ce fichier OU utiliser le Panneau d'Administration
 * accessible en cliquant sur "Administration" ou sur la route `/admin`.
 * 
 * 📷 VOS PHOTOS DE PRODUITS SONT DANS :
 * /public/images/products/
 * ====================================================================================
 */

export const INITIAL_PRODUCTS: Product[] = [
  /**
   * 🟣 PRODUIT 1 : Dentifrice Violet
   */
  {
    id: "purple-toothpaste",
    nom: "Purple Toothpaste — Dentifrice Violet",
    prix: undefined, // Prix à définir dans l'administration ou ici en FCFA (ex: 8500)
    ancienPrix: undefined,
    stock: undefined, // Quantité à définir (ex: 15)
    imagePrincipale: "/images/products/purple-toothpaste.svg",
    images: [
      "/images/products/purple-toothpaste.svg",
    ],
    description: "Dentifrice violet au design moderne, pensé pour une routine de soin dentaire quotidienne.",
    avantages: [
      "Design moderne et flacon pompe ergonomique",
      "Formule agréable pour une routine de soin quotidienne",
      "Texture gel fluide et sensation de fraîcheur",
      "Format compact adapté pour la maison et les déplacements",
    ],
    caracteristiques: {
      "Format": "Flacon pompe 30 ml",
      "Usage": "Routine de soin bucco-dentaire quotidienne",
      "Texture": "Sérum gel violet",
      "Conditionnement": "Flacon avec distributeur précis",
    },
    disponibilite: "En stock",
    badgeNouveau: true,
    badgePromo: false,
    categorie: "Accessoires & Produits Pratiques",
    note: 4.9,
    avisNombre: 28,
  },

  /**
   * 📱 PRODUIT 2 : Support Téléphone Multifonction
   */
  {
    id: "support-telephone-multifonction",
    nom: "Support Téléphone Multifonction",
    prix: undefined, // Prix à définir en FCFA (ex: 7500)
    ancienPrix: undefined,
    stock: undefined, // Stock à définir (ex: 25)
    imagePrincipale: "/images/products/support-telephone-multifonction.svg",
    images: [
      "/images/products/support-telephone-multifonction.svg",
    ],
    description: "Un accessoire pratique et compact conçu pour maintenir votre téléphone dans différentes positions.",
    avantages: [
      "Maintien stable en orientation portrait et paysage",
      "Angle d'inclinaison réglable pour un confort visuel optimal",
      "Design compact et pliable facile à transporter",
      "Patins antidérapants pour protéger les surfaces",
    ],
    caracteristiques: {
      "Type": "Support articulé multi-angles",
      "Matière": "Structure robuste avec finitions protectrices",
      "Positions": "Mode portrait et mode paysage ajustables",
      "Usage": "Bureau, table de chevet, visioconférence, vidéo",
    },
    disponibilite: "En stock",
    badgeNouveau: true,
    badgePromo: false,
    categorie: "Accessoires & Produits Pratiques",
    note: 4.8,
    avisNombre: 34,
  },

  /**
   * 🧹 PRODUIT 3 : Kit de Nettoyage Multifonction
   */
  {
    id: "kit-nettoyage-multifonction",
    nom: "Kit de Nettoyage Multifonction pour Appareils",
    prix: undefined, // Prix à définir en FCFA (ex: 6000)
    ancienPrix: undefined,
    stock: undefined, // Stock à définir (ex: 30)
    imagePrincipale: "/images/products/kit-nettoyage.svg",
    images: [
      "/images/products/kit-nettoyage.svg",
    ],
    description: "Kit compact avec plusieurs accessoires pour faciliter le nettoyage des petits appareils et accessoires électroniques.",
    avantages: [
      "Accessoires multiples pour atteindre les zones difficiles d'accès",
      "Brosse douce haute densité respectueuse des composants délicats",
      "Format stylo compact et nomade tout-en-un",
      "Idéal pour l'entretien régulier de vos petits équipements",
    ],
    caracteristiques: {
      "Format": "Outil multifonction compact",
      "Éléments": "Pointe de précision, éponge floquée, micro-brosse",
      "Usage": "Nettoyage d'écouteurs, boîtiers, claviers et ports",
      "Poids": "Ultra léger, moins de 50g",
    },
    disponibilite: "En stock",
    badgeNouveau: true,
    badgePromo: false,
    categorie: "Accessoires & Produits Pratiques",
    note: 4.9,
    avisNombre: 42,
  },
];
