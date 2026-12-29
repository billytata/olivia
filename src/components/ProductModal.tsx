import React, { useState } from 'react';
import {
  X,
  Heart,
  ShieldCheck,
  Truck,
  MapPin,
  Star,
  Handshake,
  ShoppingBag,
  BadgeCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ShippingFlow, SizeSystem } from '../types';
import { COUNTRY_LABELS, computeFeeBreakdown, formatPrice } from '../utils/marketplace';

export function ProductModal() {
  const {
    selectedProduct,
    setSelectedProduct,
    currency,
    favorites,
    toggleFavorite,
    addToCart,
    createOffer,
    setActiveTab,
    commissionRules,
  } = useStore();

  const [flow, setFlow] = useState<ShippingFlow>('authenticated');
  const [showOfferForm, setShowOfferForm] = useState(false);
  const [offerAmount, setOfferAmount] = useState('');
  const [offerMessage, setOfferMessage] = useState('');

  if (!selectedProduct) return null;

  const isFav = favorites.includes(selectedProduct.id);
  const fees = computeFeeBreakdown(
    selectedProduct.priceEur,
    selectedProduct.seller.type,
    currency,
    flow,
    commissionRules
  );

  const handleAddToCart = () => {
    addToCart(selectedProduct.id, selectedProduct.authEligible ? flow : 'direct');
    setSelectedProduct(null);
    setActiveTab('cart');
  };

  const handleSubmitOffer = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(offerAmount);
    if (!numeric || numeric <= 0) return;
    createOffer(selectedProduct.id, numeric, offerMessage || undefined);
    setShowOfferForm(false);
    setOfferAmount('');
    setOfferMessage('');
    setSelectedProduct(null);
    setActiveTab('offers');
  };

  const sizeSystems: SizeSystem[] = ['EU', 'FR', 'IT', 'US', 'INTL'];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#171614]/55 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={() => setSelectedProduct(null)}
    >
      <div
        className="bg-[#FAF8F5] w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-t-2xl sm:rounded-sm shadow-2xl border border-[#E4DFD6] animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-3.5 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E4DFD6]">
          <span className="text-xs uppercase tracking-[0.18em] text-[#6B655C]">
            {selectedProduct.brand} · {selectedProduct.category}
          </span>
          <button
            onClick={() => setSelectedProduct(null)}
            className="p-1.5 rounded-full hover:bg-[#F3EFE8] cursor-pointer"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 p-5 sm:p-8">
          {/* Image */}
          <div className="space-y-4">
            <div className="relative aspect-square bg-[#F3EFE8] rounded-sm overflow-hidden">
              <img
                src={selectedProduct.images[0]}
                alt={selectedProduct.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                {selectedProduct.isEditorPick && (
                  <span className="bg-[#3D4A3A] text-[#FAF8F5] text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full">
                    Coup de cœur
                  </span>
                )}
                {selectedProduct.isVintage && (
                  <span className="bg-[#FAF8F5] text-[#171614] border border-[#E4DFD6] text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full">
                    Vintage
                  </span>
                )}
              </div>
            </div>

            {/* Seller card */}
            <div className="border border-[#E4DFD6] bg-white/70 p-4 rounded-sm flex items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-1.5">
                  <p className="font-medium text-sm">{selectedProduct.seller.name}</p>
                  {selectedProduct.seller.verified && <BadgeCheck className="w-4 h-4 text-[#3D4A3A]" />}
                  <span className="text-[10px] uppercase tracking-wider bg-[#F3EFE8] px-2 py-0.5 rounded-full text-[#6B655C]">
                    {selectedProduct.seller.type === 'pro' ? 'Vendeur Pro' : 'Particulier'}
                  </span>
                </div>
                <p className="text-xs text-[#6B655C] mt-1 inline-flex items-center gap-2">
                  <span className="inline-flex items-center gap-0.5">
                    <Star className="w-3.5 h-3.5 fill-[#B8A37E] text-[#B8A37E]" />
                    {selectedProduct.seller.rating.toFixed(1)}
                  </span>
                  <span>·</span>
                  <span>{selectedProduct.seller.salesCount} ventes</span>
                  <span>·</span>
                  <span>{COUNTRY_LABELS[selectedProduct.seller.country] || selectedProduct.seller.country}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#171614] leading-tight">
              {selectedProduct.brand}
            </h2>
            <p className="text-base text-[#6B655C] mt-1">{selectedProduct.title}</p>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-2xl font-semibold text-[#171614]">
                {formatPrice(selectedProduct.priceEur, currency)}
              </span>
              {selectedProduct.originalPriceEur && selectedProduct.originalPriceEur > selectedProduct.priceEur && (
                <span className="text-base text-[#6B655C] line-through">
                  {formatPrice(selectedProduct.originalPriceEur, currency)}
                </span>
              )}
            </div>

            <div className="mt-4 flex flex-wrap gap-3 text-xs text-[#6B655C]">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                Expédié depuis {COUNTRY_LABELS[selectedProduct.shipFromCountry] || selectedProduct.shipFromCountry}
              </span>
              <span>·</span>
              <span>État : {selectedProduct.condition}</span>
              <span>·</span>
              <span>Matière : {selectedProduct.material}</span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#171614]/85">{selectedProduct.description}</p>

            {/* Size conversion */}
            <div className="mt-6">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#6B655C] mb-2">
                Conversions de taille
              </p>
              <div className="grid grid-cols-5 border border-[#E4DFD6] rounded-sm overflow-hidden text-center bg-white">
                {sizeSystems.map((sys) => (
                  <div key={sys} className="py-2 border-r last:border-r-0 border-[#E4DFD6]">
                    <div className="text-[10px] text-[#6B655C]">{sys}</div>
                    <div className="text-xs font-medium mt-0.5">{selectedProduct.size[sys]}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping flow choice */}
            {selectedProduct.authEligible && (
              <div className="mt-6 space-y-2">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#6B655C]">
                  Mode d’expédition
                </p>
                <button
                  onClick={() => setFlow('authenticated')}
                  className={`w-full text-left p-3 rounded-sm border transition cursor-pointer ${
                    flow === 'authenticated'
                      ? 'border-[#3D4A3A] bg-[#3D4A3A]/5'
                      : 'border-[#E4DFD6] bg-white hover:border-[#6B655C]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium inline-flex items-center gap-1.5 text-[#3D4A3A]">
                      <ShieldCheck className="w-4 h-4" /> Flux authentifié (double contrôle)
                    </span>
                    <span className="text-xs text-[#6B655C]">
                      + {formatPrice(fees.authFeeEur, currency)} (démo)
                    </span>
                  </div>
                  <p className="text-xs text-[#6B655C] mt-1">
                    Contrôle authenticité/qualité puis conformité par deux experts, expédié sous 2 jours ouvrés.
                  </p>
                </button>
                <button
                  onClick={() => setFlow('direct')}
                  className={`w-full text-left p-3 rounded-sm border transition cursor-pointer ${
                    flow === 'direct'
                      ? 'border-[#3D4A3A] bg-[#3D4A3A]/5'
                      : 'border-[#E4DFD6] bg-white hover:border-[#6B655C]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium inline-flex items-center gap-1.5">
                      <Truck className="w-4 h-4" /> Expédition directe
                    </span>
                    <span className="text-xs text-[#6B655C]">Sans contrôle entrepôt</span>
                  </div>
                  <p className="text-xs text-[#6B655C] mt-1">
                    Envoi direct du vendeur à l’acheteur avec suivi colis et séquestre jusqu’à réception.
                  </p>
                </button>
              </div>
            )}

            {/* Actions */}
            <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-[#171614] text-[#FAF8F5] py-3.5 px-5 text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#3D4A3A] transition inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" /> Ajouter au panier
              </button>
              <button
                onClick={() => {
                  setShowOfferForm((v) => !v);
                  if (!offerAmount) setOfferAmount(String(Math.round(selectedProduct.priceEur * 0.9)));
                }}
                className="flex-1 border border-[#171614] text-[#171614] py-3.5 px-5 text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#F3EFE8] transition inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Handshake className="w-4 h-4" /> Faire une offre
              </button>
              <button
                onClick={() => toggleFavorite(selectedProduct.id)}
                className="border border-[#E4DFD6] px-4 py-3.5 hover:bg-[#F3EFE8] transition inline-flex items-center justify-center cursor-pointer"
                aria-label="Favori"
              >
                <Heart className={`w-4 h-4 ${isFav ? 'fill-[#3D4A3A] text-[#3D4A3A]' : ''}`} />
              </button>
            </div>

            {showOfferForm && (
              <form
                onSubmit={handleSubmitOffer}
                className="mt-4 p-4 border border-[#E4DFD6] bg-white rounded-sm space-y-3 animate-fade-in"
              >
                <p className="text-xs uppercase tracking-[0.14em] text-[#3D4A3A] font-medium">
                  Négocier cette pièce (montant en EUR)
                </p>
                <div className="flex gap-2">
                  <input
                    type="number"
                    min={1}
                    max={selectedProduct.priceEur}
                    value={offerAmount}
                    onChange={(e) => setOfferAmount(e.target.value)}
                    placeholder="Votre offre (€)"
                    className="w-36 border border-[#E4DFD6] px-3 py-2 text-sm focus:outline-none focus:border-[#3D4A3A]"
                    required
                  />
                  <input
                    type="text"
                    value={offerMessage}
                    onChange={(e) => setOfferMessage(e.target.value)}
                    placeholder="Message court (optionnel)"
                    className="flex-1 border border-[#E4DFD6] px-3 py-2 text-sm focus:outline-none focus:border-[#3D4A3A]"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[#3D4A3A] text-white px-5 py-2 text-xs uppercase tracking-[0.14em] hover:bg-[#2C362A] cursor-pointer"
                >
                  Envoyer l’offre
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
