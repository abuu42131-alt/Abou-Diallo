import React from 'react';
import { ShoppingBag, MessageCircle, Phone, Mail, MapPin, ShieldCheck, Truck, HelpCircle, CreditCard, Smartphone } from 'lucide-react';
import { BOUTIQUE_CONFIG, CATEGORIES } from '../config';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';
import { PaymentMethodsBadge } from './PaymentMethodsBadge';

interface FooterProps {
  onSelectCategory: (cat: string) => void;
  onOpenGuide: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory, onOpenGuide }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-16 pt-12 pb-24 sm:pb-12">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand info */}
        <div className="space-y-3 md:col-span-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center font-bold">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <span className="text-xl font-black text-white tracking-tight">
              {BOUTIQUE_CONFIG.nomBoutique}
            </span>
          </div>

          <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
            {BOUTIQUE_CONFIG.slogan}. Commandez en toute simplicité directement sur WhatsApp avec paiement sécurisé par <strong>Wave Money</strong>, <strong>Orange Money</strong>, <strong>Carte Bancaire</strong> ou à la livraison.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-xs"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>WhatsApp : {BOUTIQUE_CONFIG.whatsappDisplay}</span>
            </a>

            <button
              onClick={onOpenGuide}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-slate-700 text-xs font-bold transition-all cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Guide Gestionnaire</span>
            </button>
          </div>

          {/* Payment Badges in Footer */}
          <div className="pt-3 space-y-1.5">
            <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Moyens de Paiement Acceptés
            </h5>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-1 rounded-lg bg-sky-950 text-sky-400 border border-sky-800 text-xs font-bold flex items-center gap-1">
                <span>🌊</span> Wave Money
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-amber-950 text-orange-400 border border-amber-800 text-xs font-bold flex items-center gap-1">
                <span>🍊</span> Orange Money
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-indigo-950 text-indigo-400 border border-indigo-800 text-xs font-bold flex items-center gap-1">
                <span>💳</span> Carte Bancaire (Visa / Mastercard)
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-emerald-950 text-emerald-400 border border-emerald-800 text-xs font-bold flex items-center gap-1">
                <span>💵</span> Espèces à la livraison
              </span>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="space-y-2.5">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">
            Rayons & Catégories
          </h4>
          <ul className="space-y-1.5 text-xs text-slate-400">
            {CATEGORIES.slice(0, 5).map((cat) => (
              <li key={cat}>
                <button
                  onClick={() => {
                    onSelectCategory(cat);
                    window.scrollTo({ top: 400, behavior: 'smooth' });
                  }}
                  className="hover:text-emerald-400 transition-colors text-left cursor-pointer"
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Guarantees & Contact */}
        <div className="space-y-2.5">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">
            Nos Engagements
          </h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{BOUTIQUE_CONFIG.delaiLivraison}</span>
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Paiements sécurisés 100% garantis</span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{BOUTIQUE_CONFIG.villeLivraison}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 mt-8 pt-6 border-t border-slate-800 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>© {new Date().getFullYear()} {BOUTIQUE_CONFIG.nomBoutique}. Tous droits réservés.</p>
        <p className="text-[11px] text-slate-600">
          Système e-commerce simplifié avec gestion centralisée dans <code className="text-emerald-500">src/data/products.ts</code>
        </p>
      </div>
    </footer>
  );
};
