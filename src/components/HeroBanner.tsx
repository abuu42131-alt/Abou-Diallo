import React from 'react';
import { Truck, ShieldCheck, MessageCircle, Sparkles, ArrowRight, CreditCard, Smartphone } from 'lucide-react';
import { BOUTIQUE_CONFIG } from '../config';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';
import { PaymentMethodsBadge } from './PaymentMethodsBadge';

interface HeroBannerProps {
  onExploreClick: () => void;
  productCount: number;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onExploreClick, productCount }) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-850 to-emerald-950 text-white rounded-3xl mx-4 my-4 shadow-xl border border-slate-800">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-500/10 rounded-full blur-2xl pointer-events-none -ml-10 -mb-10" />

      <div className="relative max-w-6xl mx-auto px-5 py-7 sm:py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Column: Text & CTAs */}
        <div className="max-w-xl text-center md:text-left space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Nouveautés & Promos Exclusives</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Les Meilleurs Articles au Meilleur Prix sur <span className="text-emerald-400">{BOUTIQUE_CONFIG.nomBoutique}</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed">
            Commandez en 1 clic sur WhatsApp. Payez facilement par <strong>Wave Money</strong>, <strong>Orange Money</strong>, <strong>Carte Bancaire</strong> ou à la livraison !
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-1">
            <button
              id="hero-explore-btn"
              onClick={onExploreClick}
              className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-all shadow-md shadow-emerald-500/20 flex items-center gap-2 cursor-pointer active:scale-95"
            >
              <span>Voir les {productCount} produits</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              id="hero-whatsapp-direct"
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition-all border border-white/15 flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>Écrire sur WhatsApp</span>
            </a>
          </div>

          {/* Payment Badges Strip */}
          <div className="pt-2 flex items-center justify-center md:justify-start gap-2 flex-wrap text-xs text-slate-400">
            <span className="text-slate-300 font-semibold text-[11px]">Paiements acceptés :</span>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="px-2 py-0.5 rounded-md bg-sky-500/20 text-sky-300 border border-sky-500/30 text-[11px] font-bold flex items-center gap-1">
                <span>🌊</span> Wave Money
              </span>
              <span className="px-2 py-0.5 rounded-md bg-orange-500/20 text-orange-300 border border-orange-500/30 text-[11px] font-bold flex items-center gap-1">
                <span>🍊</span> Orange Money
              </span>
              <span className="px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[11px] font-bold flex items-center gap-1">
                <span>💳</span> Carte Bancaire
              </span>
              <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold flex items-center gap-1">
                <span>💵</span> Espèces
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: 3 Highlights Bento */}
        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-1 gap-2.5 w-full md:w-auto min-w-[280px]">
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-3 backdrop-blur-xs">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">Livraison Express</div>
              <div className="text-[11px] text-slate-400">Chez vous en 24h à 48h</div>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-3 backdrop-blur-xs">
            <div className="w-10 h-10 rounded-xl bg-teal-500/20 flex items-center justify-center text-teal-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">Paiement 100% Sécurisé</div>
              <div className="text-[11px] text-slate-400">Wave, Orange Money, Carte ou Espèces</div>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-3 backdrop-blur-xs">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">Service Client 7j/7</div>
              <div className="text-[11px] text-slate-400">Assistance rapide sur WhatsApp</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
