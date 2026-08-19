import React, { useState } from 'react';
import { 
  X, 
  MessageCircle, 
  Star, 
  CheckCircle2, 
  ShieldCheck, 
  Truck, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Share2, 
  Check,
  Package,
  ZoomIn,
  AlertCircle,
  CreditCard,
  Smartphone
} from 'lucide-react';
import { Product } from '../types';
import { BOUTIQUE_CONFIG } from '../config';
import { formatFCFA, calculateDiscount, getStockInfo } from '../utils/formatters';
import { getProductWhatsAppUrl } from '../utils/whatsapp';
import { ProductImage } from './ProductImage';
import { PaymentMethodsBadge, PAYMENT_METHODS } from './PaymentMethodsBadge';

interface ProductDetailModalProps {
  product: Product | null;
  allProducts: Product[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  allProducts,
  onClose,
  onSelectProduct,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('Wave Money');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [addedNotice, setAddedNotice] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  if (!product) return null;

  const imagesList = product.images && product.images.length > 0 
    ? product.images 
    : [product.imagePrincipale];

  const currentImage = imagesList[activeImageIndex] || product.imagePrincipale;
  const discount = calculateDiscount(product.ancienPrix, product.prix);
  const whatsappUrl = getProductWhatsAppUrl(product, quantity, selectedPaymentMethod);
  const stockInfo = getStockInfo(product);

  const isPromoBadge = product.badge === 'Promotion' || product.badgePromo || Boolean(discount);
  const isNouveauBadge = product.badge === 'Nouveau' || product.badgeNouveau;
  const isPopulaireBadge = product.badge === 'Populaire' || product.badgePopulaire;

  // Filter similar products from same category
  const similarProducts = allProducts
    .filter((p) => p.categorie === product.categorie && p.id !== product.id)
    .slice(0, 3);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handleAddToCart = () => {
    if (stockInfo.isOutOfStock) return;
    onAddToCart(product, quantity);
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2000);
  };

  const totalCalculated = product.prix !== undefined && product.prix !== null
    ? formatFCFA(product.prix * quantity)
    : 'Prix à définir';

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4">
      {/* Background click to close */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Card */}
      <div
        id="product-detail-modal"
        className="relative bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden z-10 my-auto flex flex-col max-h-[92vh]"
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-slate-100 bg-white sticky top-0 z-20">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
            <span className="bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              {product.categorie}
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-500 font-medium">Ref: {product.id}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="share-product-btn"
              onClick={handleShare}
              className="p-2 text-slate-500 hover:text-slate-800 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
              title="Partager ce produit"
            >
              {copiedLink ? (
                <Check className="w-4 h-4 text-emerald-600" />
              ) : (
                <Share2 className="w-4 h-4" />
              )}
            </button>
            <button
              id="close-product-modal-btn"
              onClick={onClose}
              className="p-2 text-slate-500 hover:text-slate-900 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Fermer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Modal Content */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {/* Left: Gallery & Zoom */}
            <div className="space-y-3">
              <div 
                onClick={() => setIsZoomed(!isZoomed)}
                className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 shadow-inner group cursor-zoom-in"
              >
                <ProductImage
                  src={currentImage}
                  alt={product.nom}
                  category={product.categorie}
                  className={`w-full h-full object-cover transition-transform duration-300 ${isZoomed ? 'scale-125' : 'group-hover:scale-105'} ${
                    stockInfo.isOutOfStock ? 'grayscale-[20%]' : ''
                  }`}
                />

                {/* Zoom indicator */}
                <div className="absolute bottom-3 right-3 bg-black/50 backdrop-blur-xs text-white p-1.5 rounded-lg opacity-80 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </div>

                {/* Badges on image */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                  {discount && (
                    <span className="bg-rose-600 text-white text-xs font-extrabold px-2.5 py-1 rounded-lg shadow-sm">
                      -{discount}% PROMO
                    </span>
                  )}
                  {isNouveauBadge && (
                    <span className="bg-emerald-600 text-white text-xs font-bold px-2.5 py-1 rounded-lg shadow-sm">
                      Nouveau
                    </span>
                  )}
                  {isPopulaireBadge && (
                    <span className="bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-lg shadow-sm">
                      Populaire
                    </span>
                  )}
                  {isPromoBadge && !discount && (
                    <span className="bg-rose-600 text-white text-xs font-bold px-2.5 py-1 rounded-lg shadow-sm">
                      Promotion
                    </span>
                  )}
                </div>

                <div className="absolute top-3 right-3 z-10">
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full shadow-sm border ${
                      stockInfo.isOutOfStock
                        ? 'bg-red-100 text-red-700 border-red-200'
                        : stockInfo.isLowStock
                        ? 'bg-amber-100 text-amber-800 border-amber-300'
                        : 'bg-white/95 backdrop-blur-xs text-emerald-800 border-emerald-200'
                    }`}
                  >
                    {stockInfo.label}
                  </span>
                </div>
              </div>

              {/* Thumbnails if multiple images exist */}
              {imagesList.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {imagesList.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setActiveImageIndex(index);
                        setIsZoomed(false);
                      }}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                        activeImageIndex === index
                          ? 'border-emerald-600 ring-2 ring-emerald-500/20'
                          : 'border-slate-200 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <ProductImage
                        src={img}
                        alt={`${product.nom} ${index + 1}`}
                        category={product.categorie}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Product Details & Purchase Actions */}
            <div className="space-y-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">
                  {product.nom}
                </h2>

                {/* Rating */}
                {product.note && (
                  <div className="flex items-center gap-2 mt-2 text-sm">
                    <div className="flex items-center text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.note || 5)
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-200'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-bold text-slate-700">{product.note} / 5</span>
                    {product.avisNombre && (
                      <span className="text-slate-400 text-xs">({product.avisNombre} avis clients vérifiés)</span>
                    )}
                  </div>
                )}
              </div>

              {/* Price Banner */}
              <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 flex items-baseline justify-between">
                <div>
                  <div className="text-xs text-slate-500 font-medium mb-0.5">Prix unitaire</div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                      {formatFCFA(product.prix)}
                    </span>
                    {product.ancienPrix && product.prix && product.ancienPrix > product.prix && (
                      <span className="text-sm text-slate-400 line-through font-medium">
                        {formatFCFA(product.ancienPrix)}
                      </span>
                    )}
                  </div>
                </div>

                {discount && product.ancienPrix && product.prix && (
                  <span className="bg-rose-100 text-rose-700 text-xs font-bold px-2.5 py-1 rounded-lg">
                    Économisez {formatFCFA(product.ancienPrix - product.prix)}
                  </span>
                )}
              </div>

              {/* Quantity Selector */}
              {!stockInfo.isOutOfStock && (
                <div className="flex items-center justify-between gap-4 py-2 border-y border-slate-100">
                  <span className="text-xs font-bold text-slate-700">Quantité :</span>
                  <div className="flex items-center gap-3 bg-slate-100 rounded-xl p-1 border border-slate-200">
                    <button
                      id="decrease-qty-btn"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      disabled={quantity <= 1}
                      className="w-7 h-7 rounded-lg bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 flex items-center justify-center font-bold shadow-2xs cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-bold text-sm text-slate-900 w-6 text-center">
                      {quantity}
                    </span>
                    <button
                      id="increase-qty-btn"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="w-7 h-7 rounded-lg bg-white text-slate-700 hover:bg-slate-50 flex items-center justify-center font-bold shadow-2xs cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-right">
                    <div className="text-[11px] text-slate-500">Total :</div>
                    <div className="font-bold text-emerald-800 text-sm">
                      {totalCalculated}
                    </div>
                  </div>
                </div>
              )}

              {/* Payment Method Selector (Wave, Orange Money, Carte Bancaire, Espèces) */}
              {!stockInfo.isOutOfStock && (
                <PaymentMethodsBadge
                  variant="selector"
                  selectedMethod={selectedPaymentMethod}
                  onSelectMethod={setSelectedPaymentMethod}
                />
              )}

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-1">
                {stockInfo.isOutOfStock ? (
                  <div className="w-full py-3.5 px-4 rounded-2xl bg-slate-100 border border-slate-200 text-slate-500 font-bold text-sm flex items-center justify-center gap-2">
                    <AlertCircle className="w-5 h-5 text-red-500" />
                    <span>Produit momentanément indisponible</span>
                  </div>
                ) : (
                  <>
                    {/* Main WhatsApp CTA */}
                    <a
                      id="modal-whatsapp-order-btn"
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm transition-all shadow-md shadow-emerald-600/25 flex items-center justify-center gap-2 active:scale-[0.98] cursor-pointer"
                    >
                      <MessageCircle className="w-5 h-5 fill-white" />
                      <span>Commander sur WhatsApp ({totalCalculated})</span>
                    </a>

                    {/* Add to basket button */}
                    <button
                      id="modal-add-to-cart-btn"
                      onClick={handleAddToCart}
                      className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-800 font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {addedNotice ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-600" />
                          <span className="text-emerald-700">Ajouté au panier avec succès !</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4 text-slate-600" />
                          <span>Ajouter au panier</span>
                        </>
                      )}
                    </button>
                  </>
                )}
              </div>

              {/* Trust Badges & Accepted Payments Strip */}
              <div className="space-y-2 pt-2 text-[11px] text-slate-600">
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center gap-2 p-2 bg-emerald-50/60 rounded-xl border border-emerald-100">
                    <Truck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{BOUTIQUE_CONFIG.delaiLivraison}</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-emerald-50/60 rounded-xl border border-emerald-100">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Paiement à la livraison garanti</span>
                  </div>
                </div>

                <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/70 flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-bold text-slate-700 text-[11px]">Paiements acceptés :</span>
                  <PaymentMethodsBadge variant="compact" />
                </div>
              </div>
            </div>
          </div>

          {/* Description Section */}
          <div className="border-t border-slate-100 pt-5 space-y-3">
            <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Package className="w-4 h-4 text-emerald-600" />
              <span>Description du produit</span>
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
              {product.description}
            </p>
          </div>

          {/* Avantages / Points Forts: Pourquoi choisir ce produit ? */}
          {product.avantages && product.avantages.length > 0 && (
            <div className="border-t border-slate-100 pt-5 space-y-3">
              <h3 className="text-base font-extrabold text-slate-900">
                Pourquoi choisir ce produit ?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {product.avantages.map((adv, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="font-medium">{adv}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Caractéristiques Techniques Table */}
          {product.caracteristiques && Object.keys(product.caracteristiques).length > 0 && (
            <div className="border-t border-slate-100 pt-5 space-y-3">
              <h3 className="text-base font-extrabold text-slate-900">
                Fiche & Caractéristiques Techniques
              </h3>
              <div className="bg-slate-50 rounded-2xl border border-slate-200/80 overflow-hidden text-xs">
                <table className="w-full border-collapse">
                  <tbody>
                    {Object.entries(product.caracteristiques).map(([key, val], index) => (
                      <tr
                        key={key}
                        className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}
                      >
                        <td className="py-2.5 px-4 font-bold text-slate-700 border-b border-slate-100 w-1/3">
                          {key}
                        </td>
                        <td className="py-2.5 px-4 text-slate-600 border-b border-slate-100">
                          {val}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Similar Products */}
          {similarProducts.length > 0 && (
            <div className="border-t border-slate-100 pt-5 space-y-3">
              <h3 className="text-base font-extrabold text-slate-900">
                Produits Similaires dans la même catégorie
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {similarProducts.map((simProduct) => (
                  <div
                    key={simProduct.id}
                    onClick={() => {
                      onSelectProduct(simProduct);
                      setActiveImageIndex(0);
                      setQuantity(1);
                    }}
                    className="bg-slate-50 hover:bg-emerald-50/40 p-3 rounded-2xl border border-slate-200/80 hover:border-emerald-300 transition-all cursor-pointer flex items-center gap-3"
                  >
                    <div className="w-14 h-14 rounded-xl overflow-hidden bg-white shrink-0">
                      <ProductImage
                        src={simProduct.imagePrincipale}
                        alt={simProduct.nom}
                        category={simProduct.categorie}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-xs text-slate-900 truncate">
                        {simProduct.nom}
                      </h4>
                      <p className="text-xs font-black text-emerald-800 mt-0.5">
                        {formatFCFA(simProduct.prix)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sticky Mobile WhatsApp Order Footer */}
        <div className="p-3 bg-white border-t border-slate-100 flex items-center justify-between gap-3 sm:hidden sticky bottom-0 z-20 shadow-lg">
          <div>
            <div className="text-[10px] text-slate-500">Total :</div>
            <div className="font-black text-slate-900 text-sm">
              {totalCalculated}
            </div>
          </div>
          {stockInfo.isOutOfStock ? (
            <div className="flex-1 py-2.5 px-3 rounded-xl bg-slate-100 text-slate-500 font-bold text-xs flex items-center justify-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-red-500" />
              <span>Rupture de stock</span>
            </div>
          ) : (
            <a
              id="mobile-sticky-whatsapp-btn"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-600 active:bg-emerald-700 text-white font-black text-xs flex items-center justify-center gap-2 shadow-xs"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Commander sur WhatsApp</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
