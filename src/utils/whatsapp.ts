import { WHATSAPP_NUMBER, BOUTIQUE_CONFIG } from '../config';
import { Product, CartItem } from '../types';
import { formatFCFA } from './formatters';

/**
 * Génère le lien direct WhatsApp pour commander un produit spécifique
 * selon le modèle demandé, avec mention optionnelle du moyen de paiement :
 * 
 * Bonjour ABou Shop 👋
 * 
 * Je souhaite commander :
 * 
 * Produit : [NOM DU PRODUIT]
 * 
 * Prix : [PRIX] FCFA
 * 
 * Moyen de paiement : Wave Money / Orange Money / Carte Bancaire / Espèces
 * 
 * Merci.
 */
export function getProductWhatsAppUrl(
  product: Product, 
  quantity = 1,
  paymentMethod?: string
): string {
  const prixTexte = product.prix !== undefined && product.prix !== null && !isNaN(product.prix)
    ? `${(product.prix * quantity).toLocaleString('fr-FR')} FCFA`
    : 'Prix à définir';

  const quantiteTexte = quantity > 1 ? ` (Quantité : ${quantity})` : '';
  const paiementTexte = paymentMethod ? `\n\nMoyen de paiement : ${paymentMethod}` : '';

  const message = `Bonjour ${BOUTIQUE_CONFIG.nomBoutique} 👋\n\nJe souhaite commander :\n\nProduit : ${product.nom}${quantiteTexte}\n\nPrix : ${prixTexte}${paiementTexte}\n\nMerci.`;
  
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Génère le lien WhatsApp pour contacter la boutique d'une manière générale
 */
export function getGeneralWhatsAppUrl(customMessage?: string): string {
  const message = customMessage || BOUTIQUE_CONFIG.messageAccueilWhatsApp;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Génère le lien WhatsApp pour commander plusieurs produits du panier
 */
export function getCartWhatsAppUrl(items: CartItem[], paymentMethod?: string): string {
  if (items.length === 0) return getGeneralWhatsAppUrl();
  
  const total = items.reduce((sum, item) => sum + (item.product.prix || 0) * item.quantity, 0);
  
  let listeProduits = '';
  items.forEach((item, index) => {
    listeProduits += `${index + 1}. *${item.product.nom}*\n   - Qté : ${item.quantity} x ${formatFCFA(item.product.prix)}\n`;
  });

  const totalString = total > 0 ? `💰 *TOTAL COMMANDE : ${formatFCFA(total)}*\n` : '';
  const paiementTexte = paymentMethod ? `💳 *Paiement :* ${paymentMethod}\n\n` : '\n';
  const message = `Bonjour ${BOUTIQUE_CONFIG.nomBoutique} 👋\n\nJe souhaite passer une commande avec les articles suivants :\n\n${listeProduits}\n${totalString}${paiementTexte}Merci.`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
