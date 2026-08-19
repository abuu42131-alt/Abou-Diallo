import { Product } from '../types';

/**
 * Formate un montant numérique en FCFA avec séparateur de milliers
 * Si le montant n'est pas encore défini, renvoie "Prix à définir"
 * Ex: 12500 -> "12 500 FCFA"
 */
export function formatFCFA(montant?: number | null): string {
  if (montant === undefined || montant === null || isNaN(montant)) {
    return 'Prix à définir';
  }
  return montant.toLocaleString('fr-FR') + ' FCFA';
}

/**
 * Vérifie précisément si un produit est en rupture de stock
 */
export function isProductOutOfStock(product: Product): boolean {
  if (product.disponibilite === 'Rupture de stock') {
    return true;
  }
  if (product.stock !== undefined && product.stock !== null && product.stock !== '') {
    const num = typeof product.stock === 'number' ? product.stock : Number(product.stock);
    if (!isNaN(num) && num <= 0) {
      return true;
    }
  }
  return false;
}

/**
 * Analyse et formate l'état et l'affichage du stock réel
 */
export function getStockInfo(product: Product): {
  label: string;
  isOutOfStock: boolean;
  isLowStock: boolean;
  stockCount: number | null;
} {
  const isExplicitRupture = product.disponibilite === 'Rupture de stock';
  
  if (product.stock !== undefined && product.stock !== null && product.stock !== '' && product.stock !== 'À définir') {
    const num = typeof product.stock === 'number' ? product.stock : Number(product.stock);
    if (!isNaN(num)) {
      if (num <= 0 || isExplicitRupture) {
        return {
          label: 'Rupture de stock',
          isOutOfStock: true,
          isLowStock: false,
          stockCount: 0,
        };
      }
      if (num <= 3) {
        return {
          label: `Plus que ${num} disponible${num > 1 ? 's' : ''}`,
          isOutOfStock: false,
          isLowStock: true,
          stockCount: num,
        };
      }
      return {
        label: `En stock (${num})`,
        isOutOfStock: false,
        isLowStock: false,
        stockCount: num,
      };
    }
  }

  if (isExplicitRupture) {
    return {
      label: 'Rupture de stock',
      isOutOfStock: true,
      isLowStock: false,
      stockCount: 0,
    };
  }

  return {
    label: product.disponibilite || 'En stock',
    isOutOfStock: false,
    isLowStock: false,
    stockCount: null,
  };
}

/**
 * Formate l'affichage du stock pour les badges rapides
 */
export function formatStock(stock?: number | string | null, disponibilite = 'En stock'): string {
  if (disponibilite === 'Rupture de stock') {
    return 'Rupture de stock';
  }
  if (stock !== undefined && stock !== null && stock !== '' && stock !== 'À définir') {
    const num = typeof stock === 'number' ? stock : Number(stock);
    if (!isNaN(num)) {
      if (num <= 0) return 'Rupture de stock';
      if (num <= 3) return `Plus que ${num} disponible${num > 1 ? 's' : ''}`;
      return `En stock (${num})`;
    }
  }
  return disponibilite;
}

/**
 * Calcule le pourcentage de réduction entre l'ancien prix et le nouveau prix
 * Ex: Ancien 17500, Nouveau 12500 -> -29%
 */
export function calculateDiscount(ancienPrix?: number | null, prixActuel?: number | null): number | null {
  if (!ancienPrix || !prixActuel || ancienPrix <= prixActuel) return null;
  const reduction = Math.round(((ancienPrix - prixActuel) / ancienPrix) * 100);
  return reduction > 0 ? reduction : null;
}
