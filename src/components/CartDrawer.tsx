import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, MessageCircle, ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';
import { BOUTIQUE_CONFIG } from '../config';
import { formatFCFA } from '../utils/formatters';
import { getCartWhatsAppUrl } from '../utils/whatsapp';
import { ProductImage } from './ProductImage';
import { PaymentMethodsBadge } from './PaymentMethodsBadge';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, newQuantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('Wave Money');

  if (!isOpen) return null;

  const total = cartItems.reduce((sum, item) => sum + (item.product.prix || 0) * item.quantity, 0);
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const whatsappUrl = getCartWhatsAppUrl(cartItems, selectedPaymentMethod);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-xs flex justify-end">
      <div className="fixed inset-0" onClick={onClose} />

      <div
        id="cart-drawer-panel"
        className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-300"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-base text-slate-900">Mon Panier</h2>
              <p className="text-xs text-slate-500">
                {totalCount} article{totalCount > 1 ? 's' : ''}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {cartItems.length > 0 && (
              <button
                onClick={onClearCart}
                className="text-xs text-rose-600 hover:text-rose-700 font-semibold px-2.5 py-1.5 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                title="Vider le panier"
              >
                Vider
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400 space-y-3">
              <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-300">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div>
                <p className="font-bold text-slate-700 text-sm">Votre panier est vide</p>
                <p className="text-xs text-slate-500 mt-1 max-w-[200px]">
                  Ajoutez vos articles préférés pour commander en un clic sur WhatsApp.
                </p>
              </div>
              <button
                onClick={onClose}
                className="mt-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold cursor-pointer"
              >
                Découvrir les articles
              </button>
            </div>
          ) : (
            <>
              {cartItems.map((item) => (
                <div
                  key={item.product.id}
                  className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-200/80"
                >
                  {/* Product Thumbnail */}
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-white shrink-0 border border-slate-100">
                    <ProductImage
                      src={item.product.imagePrincipale}
                      alt={item.product.nom}
                      category={item.product.categorie}
                      className="w-full h-full"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-xs text-slate-900 truncate">
                      {item.product.nom}
                    </h4>
                    <div className="text-xs font-bold text-emerald-800 mt-0.5">
                      {formatFCFA(item.product.prix)}
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2 bg-white rounded-lg p-0.5 border border-slate-200">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          className="w-6 h-6 rounded bg-slate-50 text-slate-700 hover:bg-slate-100 flex items-center justify-center font-bold cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold text-slate-800 w-5 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="w-6 h-6 rounded bg-slate-50 text-slate-700 hover:bg-slate-100 flex items-center justify-center font-bold cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-slate-400 hover:text-rose-600 p-1.5 cursor-pointer"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Payment selector inside cart */}
              <div className="pt-2">
                <PaymentMethodsBadge
                  variant="selector"
                  selectedMethod={selectedPaymentMethod}
                  onSelectMethod={setSelectedPaymentMethod}
                />
              </div>
            </>
          )}
        </div>

        {/* Footer Checkout Bar */}
        {cartItems.length > 0 && (
          <div className="p-4 sm:p-5 bg-white border-t border-slate-100 space-y-3 shadow-lg">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-slate-500">
                <span>Sous-total ({totalCount} articles) :</span>
                <span>{formatFCFA(total)}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Moyen de paiement :</span>
                <span className="text-slate-800 font-bold">{selectedPaymentMethod}</span>
              </div>
              <div className="flex justify-between text-slate-900 font-black text-base pt-2 border-t border-slate-100">
                <span>TOTAL :</span>
                <span className="text-emerald-800">{formatFCFA(total)}</span>
              </div>
            </div>

            <a
              id="cart-whatsapp-checkout-btn"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm transition-all shadow-md shadow-emerald-600/25 flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              <span>Commander le panier sur WhatsApp</span>
            </a>

            <div className="flex items-center justify-center gap-2 pt-1">
              <PaymentMethodsBadge variant="compact" />
            </div>

            <p className="text-[11px] text-center text-slate-400">
              {BOUTIQUE_CONFIG.delaiLivraison}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
