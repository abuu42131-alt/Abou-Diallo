import React from 'react';
import { MessageCircle, Eye, Star, Plus, Check, AlertCircle } from 'lucide-react';
import { Product } from '../types';
import { formatFCFA, calculateDiscount, getStockInfo } from '../utils/formatters';
import { getProductWhatsAppUrl } from '../utils/whatsapp';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  isInCart?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
  onAddToCart,
  isInCart = false,
}) => {
  const discount = calculateDiscount(product.ancienPrix, product.prix);
  const whatsappUrl = getProductWhatsAppUrl(product);
  const stockInfo = getStockInfo(product);

  const isPromoBadge = product.badge === 'Promotion' || product.badgePromo || Boolean(discount);
  const isNouveauBadge = product.badge === 'Nouveau' || product.badgeNouveau;
  const isPopulaireBadge = product.badge === 'Populaire' || product.badgePopulaire;

  return (
    <div
      id={`product-card-${product.id}`}
      className={`group relative bg-white rounded-2xl border transition-all duration-200 flex flex-col overflow-hidden ${
        stockInfo.isOutOfStock
          ? 'border-slate-200 opacity-90'
          : 'border-slate-200/90 hover:border-emerald-400 hover:shadow-lg'
      }`}
    >
      {/* Image Container with Badges */}
      <div
        onClick={() => onSelectProduct(product)}
        className="relative aspect-square w-full bg-slate-50 cursor-pointer overflow-hidden"
      >
        <ProductImage
          src={product.imagePrincipale}
          alt={product.nom}
          category={product.categorie}
          className={`w-full h-full object-cover transition-transform duration-300 ${
            stockInfo.isOutOfStock ? 'grayscale-[30%]' : 'group-hover:scale-105'
          }`}
        />

        {/* Badges Overlay */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
          {discount && (
            <span className="bg-rose-600 text-white text-[11px] font-extrabold px-2 py-0.5 rounded-md shadow-xs">
              -{discount}%
            </span>
          )}
          {isNouveauBadge && (
            <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs">
              Nouveau
            </span>
          )}
          {isPopulaireBadge && (
            <span className="bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs">
              Populaire
            </span>
          )}
          {isPromoBadge && !discount && (
            <span className="bg-rose-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs">
              Promotion
            </span>
          )}
        </div>

        {/* Stock Status Badge */}
        <div className="absolute top-2.5 right-2.5 z-10">
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full shadow-2xs ${
              stockInfo.isOutOfStock
                ? 'bg-red-100 text-red-700 border border-red-200'
                : stockInfo.isLowStock
                ? 'bg-amber-100 text-amber-800 border border-amber-300'
                : 'bg-emerald-100 text-emerald-800 border border-emerald-200 backdrop-blur-xs'
            }`}
          >
            {stockInfo.label}
          </span>
        </div>

        {/* Quick View Hover overlay on desktop */}
        <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-opacity hidden sm:flex items-center justify-center pointer-events-none">
          <span className="bg-white/95 backdrop-blur-xs text-slate-800 text-xs font-bold px-3 py-1.5 rounded-full shadow-md flex items-center gap-1">
            <Eye className="w-3.5 h-3.5 text-emerald-600" />
            Voir détails
          </span>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1.5">
            <span className="font-medium text-emerald-700 truncate max-w-[65%]">
              {product.categorie}
            </span>
            {product.note && (
              <div className="flex items-center gap-1 text-amber-500 font-semibold shrink-0">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                <span>{product.note}</span>
                {product.avisNombre && (
                  <span className="text-slate-400 font-normal">({product.avisNombre})</span>
                )}
              </div>
            )}
          </div>

          {/* Product Title */}
          <h3
            onClick={() => onSelectProduct(product)}
            className="font-bold text-sm text-slate-900 line-clamp-2 hover:text-emerald-600 transition-colors cursor-pointer leading-snug"
            title={product.nom}
          >
            {product.nom}
          </h3>

          {/* Price Block */}
          <div className="mt-2.5 flex items-baseline gap-2">
            <span className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
              {formatFCFA(product.prix)}
            </span>
            {product.ancienPrix && product.prix && product.ancienPrix > product.prix && (
              <span className="text-xs text-slate-400 line-through font-medium">
                {formatFCFA(product.ancienPrix)}
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center gap-2">
          {/* WhatsApp Order Button or Out of Stock State */}
          {stockInfo.isOutOfStock ? (
            <div className="flex-1 bg-slate-100 border border-slate-200 text-slate-500 font-bold text-xs py-2 px-2 rounded-xl flex items-center justify-center gap-1.5 cursor-not-allowed">
              <AlertCircle className="w-3.5 h-3.5 text-red-500" />
              <span className="truncate">Momentanément indisponible</span>
            </div>
          ) : (
            <a
              id={`btn-whatsapp-${product.id}`}
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2 px-2.5 rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer"
              title="Commander directement sur WhatsApp"
            >
              <MessageCircle className="w-4 h-4 shrink-0 fill-white" />
              <span className="truncate">Commander sur WhatsApp</span>
            </a>
          )}

          {/* Add to Cart / Details button */}
          <button
            id={`btn-cart-${product.id}`}
            onClick={() => onAddToCart(product)}
            disabled={stockInfo.isOutOfStock}
            className={`p-2 rounded-xl border text-xs font-semibold transition-all flex items-center justify-center shrink-0 ${
              stockInfo.isOutOfStock
                ? 'opacity-40 cursor-not-allowed bg-slate-100 border-slate-200 text-slate-400'
                : isInCart
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300 cursor-pointer'
                : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200 cursor-pointer'
            }`}
            title={stockInfo.isOutOfStock ? 'Produit en rupture' : isInCart ? 'Déjà au panier' : 'Ajouter au panier'}
            aria-label="Ajouter au panier"
          >
            {isInCart ? (
              <Check className="w-4 h-4 text-emerald-600" />
            ) : (
              <Plus className="w-4 h-4" />
            )}
          </button>

          {/* Quick Details button */}
          <button
            id={`btn-details-${product.id}`}
            onClick={() => onSelectProduct(product)}
            className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 transition-all shrink-0 cursor-pointer"
            title="Voir tous les détails"
            aria-label="Voir la fiche détaillée"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
