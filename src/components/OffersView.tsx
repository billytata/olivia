import React, { useState } from 'react';
import { Handshake, Clock, Check, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/marketplace';

const STATUS_LABELS: Record<string, { label: string; cls: string }> = {
  en_attente: { label: 'En attente', cls: 'bg-[#F3EFE8] text-[#6B655C]' },
  contre_offre: { label: 'Contre-offre reçue', cls: 'bg-[#B8A37E]/25 text-[#171614]' },
  acceptee: { label: 'Acceptée', cls: 'bg-[#3D4A3A] text-white' },
  refusee: { label: 'Refusée', cls: 'bg-red-50 text-red-800 border border-red-200' },
  expiree: { label: 'Expirée', cls: 'bg-neutral-100 text-neutral-500' },
};

export function OffersView() {
  const { offers, products, currency, respondOffer, counterOffer, setActiveTab } = useStore();
  const [counterDraft, setCounterDraft] = useState<Record<string, string>>({});

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fade-in">
      <div className="pb-6 border-b border-[#E4DFD6]">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#3D4A3A] font-medium">
          Négociation directe
        </p>
        <h1 className="font-editorial text-3xl sm:text-5xl mt-1">Offres & Contre-offres</h1>
        <p className="text-sm text-[#6B655C] mt-2">
          Négociez directement avec les vendeurs. La durée officielle d’expiration est à définir dans le PRD.
        </p>
      </div>

      {offers.length === 0 ? (
        <div className="mt-8 border border-[#E4DFD6] bg-white p-12 text-center rounded-sm">
          <Handshake className="w-8 h-8 mx-auto text-[#6B655C]" />
          <p className="font-editorial text-2xl mt-3">Aucune offre en cours</p>
          <button
            onClick={() => setActiveTab('catalog')}
            className="mt-4 bg-[#171614] text-white px-6 py-2.5 text-xs uppercase tracking-[0.14em] cursor-pointer"
          >
            Parcourir les pièces
          </button>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {offers.map((offer) => {
            const product = products.find((p) => p.id === offer.productId);
            const status = STATUS_LABELS[offer.status] || STATUS_LABELS.en_attente;
            const remainingHours = Math.max(
              0,
              Math.round((new Date(offer.expiresAt).getTime() - Date.now()) / (1000 * 60 * 60))
            );
            return (
              <div
                key={offer.id}
                className="border border-[#E4DFD6] bg-white p-5 rounded-sm flex flex-col sm:flex-row gap-5"
              >
                {product && (
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-24 h-24 object-cover rounded-sm bg-[#F3EFE8] shrink-0"
                  />
                )}
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-[#6B655C]">
                        {product?.brand || 'Maison'} · Vendeur : {offer.sellerName}
                      </p>
                      <h3 className="font-editorial text-2xl leading-snug">
                        {product?.title || 'Article'}
                      </h3>
                    </div>
                    <span className={`text-[11px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-full ${status.cls}`}>
                      {status.label}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
                    <span>
                      Votre offre : <strong>{formatPrice(offer.amountEur, currency)}</strong>
                    </span>
                    {offer.counterAmountEur && (
                      <span className="text-[#3D4A3A]">
                        Contre-offre : <strong>{formatPrice(offer.counterAmountEur, currency)}</strong>
                      </span>
                    )}
                    {product && (
                      <span className="text-[#6B655C]">
                        Prix affiché : {formatPrice(product.priceEur, currency)}
                      </span>
                    )}
                  </div>

                  {offer.message && <p className="text-xs text-[#6B655C] italic">« {offer.message} »</p>}

                  <p className="text-xs text-[#6B655C] inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> Expire dans ~{remainingHours} h (démo)
                  </p>

                  {(offer.status === 'contre_offre' || offer.status === 'en_attente') && (
                    <div className="pt-3 flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => respondOffer(offer.id, 'accept')}
                        className="bg-[#3D4A3A] text-white px-4 py-2 text-xs uppercase tracking-[0.12em] inline-flex items-center gap-1.5 hover:bg-[#2C362A] cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" /> Accepter & ajouter au panier
                      </button>
                      <button
                        onClick={() => respondOffer(offer.id, 'decline')}
                        className="border border-[#E4DFD6] px-4 py-2 text-xs uppercase tracking-[0.12em] inline-flex items-center gap-1.5 hover:bg-[#F3EFE8] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" /> Refuser
                      </button>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="number"
                          placeholder="Contre-offre €"
                          value={counterDraft[offer.id] || ''}
                          onChange={(e) =>
                            setCounterDraft((prev) => ({ ...prev, [offer.id]: e.target.value }))
                          }
                          className="w-32 border border-[#E4DFD6] px-2.5 py-1.5 text-xs"
                        />
                        <button
                          onClick={() => {
                            const val = Number(counterDraft[offer.id]);
                            if (val > 0) counterOffer(offer.id, val);
                          }}
                          className="border border-[#171614] px-3 py-1.5 text-xs uppercase tracking-[0.1em] hover:bg-[#171614] hover:text-white transition cursor-pointer"
                        >
                          Renvoyer
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
