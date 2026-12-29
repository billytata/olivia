import React, { useMemo, useState } from 'react';
import { Trash2, ShieldCheck, Lock, Tag, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  COUNTRY_LABELS,
  computeFeeBreakdown,
  estimateTaxAndDuty,
  formatPrice,
} from '../utils/marketplace';

export function CartCheckoutView() {
  const {
    cart,
    products,
    currency,
    user,
    commissionRules,
    promotions,
    removeFromCart,
    updateCartFlow,
    checkoutOrder,
    setActiveTab,
  } = useStore();

  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string>('');
  const [useReferral, setUseReferral] = useState(false);
  const [shippingCountry, setShippingCountry] = useState(user.country || 'FR');
  const [paymentMethod, setPaymentMethod] = useState('Carte bancaire (3-D Secure démo)');
  const [threeDsOpen, setThreeDsOpen] = useState(false);

  const enrichedItems = useMemo(() => {
    return cart
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        const unitPriceEur = item.agreedPriceEur ?? product.priceEur;
        const fees = computeFeeBreakdown(
          unitPriceEur,
          product.seller.type,
          currency,
          item.flow,
          commissionRules
        );
        const tax = estimateTaxAndDuty(unitPriceEur, product.shipFromCountry, shippingCountry);
        return { item, product, unitPriceEur, fees, tax };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [cart, products, currency, commissionRules, shippingCountry]);

  const promoObj = promotions.find(
    (p) => p.active && p.code.toUpperCase() === appliedPromo.trim().toUpperCase()
  );
  const referralObj = promotions.find((p) => p.active && p.type === 'parrainage');

  const totals = useMemo(() => {
    const subtotalEur = enrichedItems.reduce((s, x) => s + x.unitPriceEur, 0);
    const buyerFeeEur = enrichedItems.reduce((s, x) => s + x.fees.buyerFeeEur, 0);
    const authFeeEur = enrichedItems.reduce((s, x) => s + x.fees.authFeeEur, 0);
    const shippingEur = enrichedItems.reduce((s, x) => s + x.tax.shippingEur, 0);
    const taxEur = enrichedItems.reduce((s, x) => s + x.tax.taxEur, 0);
    const dutyEur = enrichedItems.reduce((s, x) => s + x.tax.dutyEur, 0);
    const discountPercent = (promoObj?.percent ?? 0) + (useReferral ? referralObj?.percent ?? 0 : 0);
    const discountEur = Math.round((subtotalEur * discountPercent) / 100);
    const totalEur = Math.max(0, subtotalEur + buyerFeeEur + authFeeEur + shippingEur + taxEur + dutyEur - discountEur);
    return { subtotalEur, buyerFeeEur, authFeeEur, shippingEur, taxEur, dutyEur, discountEur, totalEur };
  }, [enrichedItems, promoObj, useReferral, referralObj]);

  const confirm3ds = () => {
    setThreeDsOpen(false);
    checkoutOrder({
      promoCode: appliedPromo || undefined,
      useReferral,
      paymentMethod,
      country: shippingCountry,
    });
    setActiveTab('orders');
  };

  if (enrichedItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center animate-fade-in">
        <h1 className="font-editorial text-4xl">Votre panier est vide</h1>
        <p className="text-sm text-[#6B655C] mt-2">
          Découvrez nos pièces authentifiées ou utilisez le code <strong>BIENVENUE10</strong> sur votre première
          commande démo.
        </p>
        <button
          onClick={() => setActiveTab('catalog')}
          className="mt-6 bg-[#171614] text-white px-7 py-3 text-xs uppercase tracking-[0.16em] inline-flex items-center gap-2 cursor-pointer"
        >
          Explorer le catalogue <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fade-in">
      <div className="pb-6 border-b border-[#E4DFD6]">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#3D4A3A] font-medium">
          Paiement sécurisé · 3-D Secure & Séquestre
        </p>
        <h1 className="font-editorial text-3xl sm:text-5xl mt-1">Panier & Commande</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
        <div className="lg:col-span-7 space-y-4">
          {enrichedItems.map(({ item, product, unitPriceEur, tax }) => (
            <div
              key={item.productId}
              className="border border-[#E4DFD6] bg-white p-4 sm:p-5 rounded-sm flex gap-4"
            >
              <img
                src={product.images[0]}
                alt={product.title}
                className="w-24 h-24 object-cover rounded-sm bg-[#F3EFE8] shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#6B655C]">{product.brand}</p>
                    <h3 className="font-editorial text-xl leading-snug">{product.title}</h3>
                  </div>
                  <button
                    onClick={() => removeFromCart(product.id)}
                    className="p-1.5 text-[#6B655C] hover:text-red-700 cursor-pointer"
                    aria-label="Supprimer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-sm font-semibold mt-1">{formatPrice(unitPriceEur, currency)}</p>
                {item.agreedPriceEur && (
                  <p className="text-xs text-[#3D4A3A]">Prix convenu suite à négociation</p>
                )}

                {product.authEligible && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      onClick={() => updateCartFlow(product.id, 'authenticated')}
                      className={`text-xs px-3 py-1 rounded-full border cursor-pointer ${
                        item.flow === 'authenticated'
                          ? 'bg-[#3D4A3A] text-white border-[#3D4A3A]'
                          : 'border-[#E4DFD6] text-[#6B655C]'
                      }`}
                    >
                      Authentifié (2 j ouvrés)
                    </button>
                    <button
                      onClick={() => updateCartFlow(product.id, 'direct')}
                      className={`text-xs px-3 py-1 rounded-full border cursor-pointer ${
                        item.flow === 'direct'
                          ? 'bg-[#171614] text-white border-[#171614]'
                          : 'border-[#E4DFD6] text-[#6B655C]'
                      }`}
                    >
                      Expédition directe
                    </button>
                  </div>
                )}

                <p className="text-[11px] text-[#6B655C] mt-2">{tax.note}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <aside className="lg:col-span-5 space-y-5">
          <div className="border border-[#E4DFD6] bg-white p-5 sm:p-6 rounded-sm space-y-4">
            <h2 className="font-editorial text-2xl">Récapitulatif</h2>

            {/* Country selector for VAT/duty */}
            <div>
              <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-1">
                Pays de livraison (TVA & douane)
              </label>
              <select
                value={shippingCountry}
                onChange={(e) => setShippingCountry(e.target.value)}
                className="w-full border border-[#E4DFD6] px-3 py-2 text-sm bg-white"
              >
                {Object.entries(COUNTRY_LABELS).map(([code, label]) => (
                  <option key={code} value={code}>
                    {label} ({code})
                  </option>
                ))}
              </select>
            </div>

            {/* Promo code */}
            <div>
              <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-1">
                Code promo (essayez BIENVENUE10)
              </label>
              <div className="flex gap-2">
                <input
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="BIENVENUE10"
                  className="flex-1 border border-[#E4DFD6] px-3 py-2 text-sm uppercase"
                />
                <button
                  onClick={() => setAppliedPromo(promoCode)}
                  className="border border-[#171614] px-4 py-2 text-xs uppercase tracking-[0.12em] cursor-pointer hover:bg-[#171614] hover:text-white transition"
                >
                  Appliquer
                </button>
              </div>
              {appliedPromo && (
                <p className="text-xs mt-1.5 inline-flex items-center gap-1 text-[#3D4A3A]">
                  <Tag className="w-3.5 h-3.5" />
                  {promoObj ? `${promoObj.code} (−${promoObj.percent} %) appliqué` : 'Code invalide ou inactif'}
                </p>
              )}
            </div>

            {/* Referral */}
            {referralObj && (
              <label className="flex items-center gap-2 text-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={useReferral}
                  onChange={(e) => setUseReferral(e.target.checked)}
                  className="accent-[#3D4A3A]"
                />
                <span>Appliquer l’offre parrainage démo (−{referralObj.percent} %)</span>
              </label>
            )}

            {/* Payment method */}
            <div>
              <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-1">
                Moyen de paiement
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full border border-[#E4DFD6] px-3 py-2 text-sm bg-white"
              >
                <option>Carte bancaire (3-D Secure démo)</option>
                <option>Apple Pay / Google Pay (démo)</option>
                <option>Paiement fractionné (à définir selon PSP)</option>
              </select>
            </div>

            <div className="border-t border-[#E4DFD6] pt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[#6B655C]">Sous-total articles</span>
                <span>{formatPrice(totals.subtotalEur, currency)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B655C]">Frais de service acheteur (démo)</span>
                <span>{formatPrice(totals.buyerFeeEur, currency)}</span>
              </div>
              {totals.authFeeEur > 0 && (
                <div className="flex justify-between">
                  <span className="text-[#6B655C]">Frais d’authentification (démo)</span>
                  <span>{formatPrice(totals.authFeeEur, currency)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-[#6B655C]">Livraison</span>
                <span>{formatPrice(totals.shippingEur, currency)}</span>
              </div>
              {totals.taxEur > 0 && (
                <div className="flex justify-between">
                  <span className="text-[#6B655C]">TVA estimée (démo)</span>
                  <span>{formatPrice(totals.taxEur, currency)}</span>
                </div>
              )}
              {totals.dutyEur > 0 && (
                <div className="flex justify-between">
                  <span className="text-[#6B655C]">Droits de douane estimés (démo)</span>
                  <span>{formatPrice(totals.dutyEur, currency)}</span>
                </div>
              )}
              {totals.discountEur > 0 && (
                <div className="flex justify-between text-[#3D4A3A] font-medium">
                  <span>Remises</span>
                  <span>− {formatPrice(totals.discountEur, currency)}</span>
                </div>
              )}
              <div className="flex justify-between pt-3 border-t border-[#E4DFD6] text-base font-semibold">
                <span>Total</span>
                <span>{formatPrice(totals.totalEur, currency)}</span>
              </div>
            </div>

            <button
              onClick={() => setThreeDsOpen(true)}
              className="w-full bg-[#171614] text-white py-3.5 text-xs uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 hover:bg-[#3D4A3A] transition cursor-pointer"
            >
              <Lock className="w-4 h-4" /> Payer en séquestre (simulation 3-D Secure)
            </button>

            <p className="text-[11px] text-[#6B655C] flex items-start gap-1.5">
              <ShieldCheck className="w-4 h-4 shrink-0 text-[#3D4A3A]" />
              <span>Aucun paiement réel n’est effectué dans cette démonstration locale.</span>
            </p>
          </div>
        </aside>
      </div>

      {/* Simulated 3-D Secure modal */}
      {threeDsOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#171614]/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setThreeDsOpen(false)}
        >
          <div
            className="bg-white max-w-md w-full p-6 rounded-sm border border-[#E4DFD6] space-y-4 animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 text-[#3D4A3A]">
              <Lock className="w-5 h-5" />
              <h3 className="font-editorial text-2xl">Vérification 3-D Secure (démo)</h3>
            </div>
            <p className="text-sm text-[#6B655C]">
              Simulation de l’authentification forte du PSP pour un montant de{' '}
              <strong>{formatPrice(totals.totalEur, currency)}</strong>. Les fonds seront placés en séquestre
              jusqu’à validation.
            </p>
            <div className="flex gap-3 pt-2">
              <button
                onClick={confirm3ds}
                className="flex-1 bg-[#3D4A3A] text-white py-2.5 text-xs uppercase tracking-[0.14em] cursor-pointer"
              >
                Valider le paiement démo
              </button>
              <button
                onClick={() => setThreeDsOpen(false)}
                className="border border-[#E4DFD6] px-4 py-2.5 text-xs uppercase tracking-[0.14em] cursor-pointer"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
