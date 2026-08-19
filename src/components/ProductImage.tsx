import React, { useState } from 'react';
import { Smartphone, Headphones, Watch, Briefcase, Tv, Zap, Package, ShoppingBag } from 'lucide-react';

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  category?: string;
  priority?: boolean;
}

export const ProductImage: React.FC<ProductImageProps> = ({
  src,
  alt,
  className = '',
  category = '',
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Helper to pick a thematic icon and gradient when an image is loading or fallback
  const getThematicVisual = () => {
    const cat = category.toLowerCase();
    const name = alt.toLowerCase();

    if (name.includes('support') || name.includes('téléphone') || cat.includes('auto')) {
      return {
        icon: <Smartphone className="w-12 h-12 text-emerald-600" />,
        bg: 'from-emerald-50 via-teal-50 to-slate-100',
        label: 'Accessoire Auto & Téléphone',
      };
    }
    if (name.includes('écouteur') || name.includes('audio') || cat.includes('audio')) {
      return {
        icon: <Headphones className="w-12 h-12 text-indigo-600" />,
        bg: 'from-indigo-50 via-blue-50 to-slate-100',
        label: 'Audio Sans Fil TWS',
      };
    }
    if (name.includes('montre') || name.includes('fit') || cat.includes('montre') || cat.includes('santé')) {
      return {
        icon: <Watch className="w-12 h-12 text-cyan-600" />,
        bg: 'from-cyan-50 via-sky-50 to-slate-100',
        label: 'Smartwatch HD',
      };
    }
    if (name.includes('sac') || cat.includes('sac') || cat.includes('voyage')) {
      return {
        icon: <Briefcase className="w-12 h-12 text-amber-600" />,
        bg: 'from-amber-50 via-orange-50 to-slate-100',
        label: 'Sac & Bagagerie',
      };
    }
    if (name.includes('projecteur') || name.includes('vidéo') || name.includes('tv')) {
      return {
        icon: <Tv className="w-12 h-12 text-rose-600" />,
        bg: 'from-rose-50 via-pink-50 to-slate-100',
        label: 'Mini Vidéoprojecteur',
      };
    }
    if (name.includes('chargeur') || name.includes('batterie') || name.includes('power')) {
      return {
        icon: <Zap className="w-12 h-12 text-amber-500" />,
        bg: 'from-amber-50 via-yellow-50 to-slate-100',
        label: 'Charge Rapide',
      };
    }

    return {
      icon: <Package className="w-12 h-12 text-emerald-600" />,
      bg: 'from-slate-100 via-emerald-50/30 to-slate-200',
      label: 'Article ABou Shop',
    };
  };

  const visual = getThematicVisual();

  // If the user hasn't added the image file yet or an error happens, display a beautiful placeholder
  if (hasError || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br ${visual.bg} p-6 text-center select-none overflow-hidden ${className}`}
      >
        <div className="absolute -right-6 -bottom-6 w-28 h-28 bg-white/40 rounded-full blur-xl pointer-events-none" />
        <div className="p-4 bg-white/80 backdrop-blur-xs rounded-2xl shadow-xs mb-2 border border-white/60">
          {visual.icon}
        </div>
        <span className="text-xs font-semibold text-slate-700 max-w-[85%] line-clamp-1">
          {alt}
        </span>
        <span className="text-[10px] text-slate-500 mt-0.5">
          Photo : {src.split('/').pop() || 'image'}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-100 animate-pulse">
          <ShoppingBag className="w-8 h-8 text-slate-300" />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
