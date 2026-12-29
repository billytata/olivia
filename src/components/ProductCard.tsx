import React from 'react';
import { Heart, ShieldCheck } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { COUNTRY_LABELS, formatPrice, formatSize } from '../utils/marketplace';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export function ProductCard({ product, compact = false }: ProductCardProps) {
  const { currency, sizeSystem, favorites, toggleFavorite, setSelectedProduct } = useStore();
  const isFav = favorites.includes(product.id);

  return (
    <article
      className={`group flex flex-col bg-transparent ${compact ? 'w-60 sm:w-64 shrink-0' : 'w-full'}`}
    >
      <div
        onClick={() => setSelectedProduct(product)}
        className="relative aspect-square overflow-hidden rounded-sm bg-[#F3EFE8] cursor-pointer"
      >
        <img
          src={product.images[0]}
          alt={`${product.brand} — ${product.title}`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 max-w-[75%]">
          {product.isEditorPick && (
            <span className="bg-[#3D4A3A] text-[#FAF8F5] text-[10px] uppercase tracking-[0.12em] px-2 py-0.5 rounded-full">
              Coup de cœur
            </span>
          )}
          {product.isVintage && (
            <span className="bg-[#FAF8F5]/95 text-[#171614] border border-[#E4DFD6] text-[10px] uppercase tracking-[0.12em] px-2 py-0.5 rounded-full">
              Vintage
            </span>
          )}
        </div>

        {/* Favorite toggle */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(product.id);
          }}
          aria-label={isFav ? 'Retirer des favoris' : 'Ajouter aux favoris'}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#FAF8F5]/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition ${isFav ? 'fill-[#3D4A3A] text-[#3D4A3A]' : 'text-[#171614]'}`}
          />
        </button>

        {product.authEligible && (
          <div className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 bg-[#FAF8F5]/90 backdrop-blur-sm text-[10px] text-[#3D4A3A] px-2 py-0.5 rounded-full border border-[#E4DFD6]">
            <ShieldCheck className="w-3 h-3" />
            <span>Authentifiable</span>
          </div>
        )}
      </div>

      <div onClick={() => setSelectedProduct(product)} className="pt-3 cursor-pointer flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-medium tracking-wide uppercase text-[#171614] leading-snug">
            {product.brand}
          </h3>
          <span className="text-[11px] text-[#6B655C] shrink-0">
            {COUNTRY_LABELS[product.shipFromCountry] || product.shipFromCountry}
          </span>
        </div>
        <p className="text-sm text-[#6B655C] mt-0.5 line-clamp-1">{product.title}</p>
        <p className="text-xs text-[#6B655C]/85 mt-1">
          Taille {sizeSystem} : {formatSize(product, sizeSystem)} · {product.condition}
        </p>

        <div className="mt-auto pt-2 flex items-baseline gap-2">
          <span className="text-sm font-semibold text-[#171614]">{formatPrice(product.priceEur, currency)}</span>
          {product.originalPriceEur && product.originalPriceEur > product.priceEur && (
            <span className="text-xs text-[#6B655C] line-through">
              {formatPrice(product.originalPriceEur, currency)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
