import { BoutiqueConfig } from './types';

/**
 * =========================================================================
 * ⚙️ CONFIGURATION PRINCIPALE DE VOTRE BOUTIQUE "ABou Shop"
 * =========================================================================
 * 
 * 📱 POUR MODIFIER VOTRE NUMÉRO WHATSAPP :
 * Changez simplement le numéro ci-dessous dans la variable `WHATSAPP_NUMBER`.
 * Format : Code du pays + numéro sans espace (Ex: 221711158042)
 */
export const WHATSAPP_NUMBER = "221711158042";

/**
 * 🏷️ INFORMATIONS DE LA BOUTIQUE
 * Modifiez ces textes pour personnaliser le nom, le slogan et la livraison.
 */
export const BOUTIQUE_CONFIG: BoutiqueConfig = {
  nomBoutique: "ABou Shop",
  slogan: "Votre boutique en ligne de référence - Qualité & Rapidité",
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappDisplay: "+221 71 115 80 42",
  devise: "FCFA",
  logoText: "ABou Shop",
  emailContact: "contact@aboushop.com",
  villeLivraison: "Livraison partout dans votre ville et régions",
  delaiLivraison: "Livraison rapide 24h / 48h - Paiement à la livraison",
  fraisLivraisonGratuitAPartirDe: 50000,
  messageAccueilWhatsApp: "Bonjour ABou Shop 👋, j'aimerais avoir plus de renseignements sur vos articles disponibles.",
};

/**
 * 💳 MOYENS DE PAIEMENT ACCEPTÉS
 * Wave Money, Orange Money, Carte Bancaire, Paiement à la livraison
 */
export const MOYENS_DE_PAIEMENT = [
  { id: 'wave', nom: 'Wave Money', icon: '🌊', badge: 'Wave' },
  { id: 'orange', nom: 'Orange Money', icon: '🍊', badge: 'Orange Money' },
  { id: 'carte', nom: 'Carte bancaire', icon: '💳', badge: 'Carte Bancaire' },
  { id: 'especes', nom: 'Paiement à la livraison', icon: '💵', badge: 'Espèces' },
] as const;

/**
 * 📂 LISTE DES CATÉGORIES DISPONIBLES
 * Vous pouvez ajouter ou modifier des catégories ici.
 */
export const CATEGORIES = [
  "Tous",
  "Accessoires & Produits Pratiques",
  "Accessoires Auto",
  "Audio & High-Tech",
  "Montres & Santé",
  "Sacs & Voyage",
  "Maison & Gadgets",
] as const;
