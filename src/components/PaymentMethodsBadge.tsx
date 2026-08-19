import React from 'react';
import { CreditCard, Smartphone, ShieldCheck, Wallet, Banknote } from 'lucide-react';

interface PaymentMethodsBadgeProps {
  variant?: 'compact' | 'full' | 'selector';
  selectedMethod?: string;
  onSelectMethod?: (method: string) => void;
  className?: string;
}

export const PAYMENT_METHODS = [
  {
    id: 'wave',
    nom: 'Wave Money',
    shortName: 'Wave',
    icon: '🌊',
    color: 'bg-sky-500 text-white',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
    description: 'Paiement sans frais via Wave Money',
  },
  {
    id: 'orange-money',
    nom: 'Orange Money',
    shortName: 'Orange Money',
    icon: '🍊',
    color: 'bg-orange-500 text-white',
    badgeClass: 'bg-orange-50 text-orange-700 border-orange-200',
    description: 'Paiement sécurisé avec Orange Money',
  },
  {
    id: 'carte-bancaire',
    nom: 'Carte Bancaire',
    shortName: 'Carte Bancaire',
    icon: '💳',
    color: 'bg-indigo-600 text-white',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    description: 'Visa, Mastercard & Cartes bancaires',
  },
  {
    id: 'especes',
    nom: 'Paiement à la livraison',
    shortName: 'Espèces',
    icon: '💵',
    color: 'bg-emerald-600 text-white',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    description: 'Payez en espèces à la réception du colis',
  },
] as const;

export const PaymentMethodsBadge: React.FC<PaymentMethodsBadgeProps> = ({
  variant = 'compact',
  selectedMethod,
  onSelectMethod,
  className = '',
}) => {
  if (variant === 'selector') {
    return (
      <div className={`space-y-2 ${className}`}>
        <label className="text-xs font-bold text-slate-800 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Wallet className="w-3.5 h-3.5 text-emerald-600" />
            <span>Moyen de paiement :</span>
          </span>
          <span className="text-[10px] text-slate-400 font-normal">Sélectionnez votre choix</span>
        </label>

        <div className="grid grid-cols-2 gap-2">
          {PAYMENT_METHODS.map((method) => {
            const isSelected = selectedMethod === method.nom || selectedMethod === method.id;
            return (
              <button
                key={method.id}
                type="button"
                onClick={() => onSelectMethod && onSelectMethod(method.nom)}
                className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2 cursor-pointer ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-50/80 ring-2 ring-emerald-500/20 text-slate-900 font-bold'
                    : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                }`}
              >
                <span className="text-base">{method.icon}</span>
                <div className="min-w-0">
                  <div className="text-xs font-bold truncate">{method.nom}</div>
                  <div className="text-[10px] text-slate-500 truncate leading-none mt-0.5">
                    {method.id === 'especes' ? 'À la réception' : 'Mobile / En ligne'}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (variant === 'full') {
    return (
      <div className={`bg-slate-50 border border-slate-200/80 rounded-2xl p-4 space-y-3 ${className}`}>
        <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Moyens de paiement acceptés :</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {PAYMENT_METHODS.map((method) => (
            <div
              key={method.id}
              className={`p-2.5 rounded-xl border flex items-center gap-2 ${method.badgeClass}`}
            >
              <span className="text-lg">{method.icon}</span>
              <div className="min-w-0">
                <div className="text-xs font-bold truncate leading-tight">{method.nom}</div>
                <div className="text-[10px] opacity-80 truncate">100% sécurisé</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Compact variant
  return (
    <div className={`flex items-center gap-1.5 flex-wrap ${className}`}>
      {PAYMENT_METHODS.map((method) => (
        <span
          key={method.id}
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border ${method.badgeClass}`}
          title={method.description}
        >
          <span>{method.icon}</span>
          <span>{method.shortName}</span>
        </span>
      ))}
    </div>
  );
};
