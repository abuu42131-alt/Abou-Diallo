export interface Product {
  id: string;
  nom: string;
  prix?: number | null; // en FCFA (ou null/undefined si "À définir")
  ancienPrix?: number | null; // en FCFA (optionnel pour afficher une réduction)
  stock?: number | string | null; // Quantité en stock (ex: 10, 0)
  imagePrincipale: string;
  images: string[];
  description: string;
  avantages?: string[];
  caracteristiques?: Record<string, string>;
  disponibilite: 'En stock' | 'Rupture de stock' | 'Sur commande';
  badge?: 'Aucun' | 'Nouveau' | 'Promotion' | 'Populaire';
  badgeNouveau?: boolean;
  badgePromo?: boolean;
  badgePopulaire?: boolean;
  categorie: string;
  note?: number; // ex: 4.8 / 5
  avisNombre?: number; // ex: 34 avis
}

export interface BoutiqueConfig {
  nomBoutique: string;
  slogan: string;
  whatsappNumber: string; // Format international sans espace, ex: "221711158042"
  whatsappDisplay: string; // Format affiché, ex: "+221 71 115 80 42"
  devise: string; // FCFA
  logoText: string;
  emailContact?: string;
  villeLivraison: string;
  delaiLivraison: string;
  fraisLivraisonGratuitAPartirDe?: number;
  messageAccueilWhatsApp: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant?: string;
}
