import React, { useState } from 'react';
import { ShieldCheck, Package, AlertTriangle, Star, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/marketplace';

const AUTH_STATUS_MAP: Record<string, { label: string; cls: string }> = {
  en_attente: { label: 'En attente entrepôt', cls: 'bg-[#F3EFE8] text-[#6B655C]' },
  etape_1: { label: 'Contrôle expert 1', cls: 'bg-[#B8A37E]/25 text-[#171614]' },
  etape_2: { label: 'Contrôle expert 2', cls: 'bg-[#B8A37E]/40 text-[#171614]' },
  accepte: { label: 'Accepté (expédié ≤ 2 j ouvrés)', cls: 'bg-[#3D4A3A] text-white' },
  refuse: { label: 'Refusé', cls: 'bg-red-100 text-red-800' },
  non_conforme: { label: 'Non conforme', cls: 'bg-amber-100 text-amber-900' },
};

const ESCROW_MAP: Record<string, string> = {
  bloque: 'Fonds bloqués en séquestre',
  libere: 'Versement vendeur libéré',
  rembourse: 'Remboursement acheteur déclenché',
};

export function OrdersView() {
  const { orders, currency, openDispute, rateOrder, setActiveTab } = useStore();
  const [disputeOrderId, setDisputeOrderId] = useState<string | null>(null);
  const [reason, setReason] = useState('');

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fade-in">
      <div className="pb-6 border-b border-[#E4DFD6] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#3D4A3A] font-medium">
            Suivi colis, authentification & après-vente
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl mt-1">Commandes & Séquestre</h1>
        </div>
        <button
          onClick={() => setActiveTab('backoffice')}
          className="text-xs uppercase tracking-[0.14em] border border-[#3D4A3A] text-[#3D4A3A] px-4 py-2 hover:bg-[#3D4A3A] hover:text-white transition cursor-pointer"
        >
          Simuler le contrôle dans le Back-office →
        </button>
      </div>

      <div className="mt-8 space-y-5">
        {orders.map((order) => {
          const authBadge = order.authStatus ? AUTH_STATUS_MAP[order.authStatus] : null;
          const steps =
            order.flow === 'authenticated'
              ? [
                  { label: 'Payé (séquestre)', done: true },
                  {
                    label: 'Contrôle expert 1 & 2',
                    done:
                      order.authStatus === 'accepte' ||
                      order.authStatus === 'refuse' ||
                      order.authStatus === 'non_conforme',
                  },
                  {
                    label: 'Expédié (≤ 2 j ouvrés)',
                    done: order.trackingStatus === 'expedie_acheteur' || order.trackingStatus === 'livre',
                  },
                  { label: 'Livré', done: order.trackingStatus === 'livre' },
                ]
              : [
                  { label: 'Payé (séquestre)', done: true },
                  { label: 'Expédié par le vendeur', done: true },
                  { label: 'Livré', done: order.trackingStatus === 'livre' },
                ];

          return (
            <div key={order.id} className="border border-[#E4DFD6] bg-white p-5 sm:p-6 rounded-sm space-y-5">
              <div className="flex flex-col sm:flex-row gap-4">
                <img
                  src={order.image}
                  alt={order.productTitle}
                  className="w-24 h-24 object-cover rounded-sm bg-[#F3EFE8] shrink-0"
                />
                <div className="flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#6B655C]">
                      Commande <strong>{order.id}</strong> · Suivi {order.trackingNumber}
                    </span>
                    {authBadge && (
                      <span
                        className={`text-[11px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-full ${authBadge.cls}`}
                      >
                        {authBadge.label}
                      </span>
                    )}
                  </div>
                  <h3 className="font-editorial text-2xl">{order.brand} — {order.productTitle}</h3>
                  <p className="text-xs text-[#6B655C]">
                    Vendeur : {order.sellerName} ·{' '}
                    {order.flow === 'authenticated' ? 'Flux authentifié' : 'Expédition directe'} ·{' '}
                    {ESCROW_MAP[order.escrowStatus]}
                  </p>
                  <p className="text-sm font-semibold">{formatPrice(order.totalEur, currency)}</p>
                </div>
              </div>

              {/* Timeline */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-[#E4DFD6]">
                {steps.map((s, idx) => (
                  <div
                    key={idx}
                    className={`p-2.5 rounded-sm text-xs flex items-center gap-2 ${
                      s.done ? 'bg-[#3D4A3A]/10 text-[#3D4A3A] font-medium' : 'bg-[#F3EFE8]/60 text-[#6B655C]'
                    }`}
                  >
                    {s.done ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <Package className="w-4 h-4 shrink-0" />}
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>

              {/* After-sales */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-[#6B655C] mr-1">Évaluer :</span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => rateOrder(order.id, star)}
                      className="cursor-pointer"
                      aria-label={`Noter ${star} sur 5`}
                    >
                      <Star
                        className={`w-4 h-4 ${
                          (order.rating || 0) >= star
                            ? 'fill-[#B8A37E] text-[#B8A37E]'
                            : 'text-[#E4DFD6]'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                {order.disputeStatus && order.disputeStatus !== 'aucun' ? (
                  <span className="text-xs inline-flex items-center gap-1.5 text-amber-800 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-200">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Litige : {order.disputeStatus.replace('_', ' ')}
                  </span>
                ) : (
                  <button
                    onClick={() => setDisputeOrderId(disputeOrderId === order.id ? null : order.id)}
                    className="text-xs text-[#6B655C] underline hover:text-[#171614] cursor-pointer"
                  >
                    Ouvrir un litige / demander un remboursement
                  </button>
                )}
              </div>

              {disputeOrderId === order.id && (
                <div className="p-4 border border-[#E4DFD6] bg-[#FAF8F5] rounded-sm space-y-2.5">
                  <input
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Motif du litige (ex. défaut non mentionné, colis endommagé…)"
                    className="w-full border border-[#E4DFD6] bg-white px-3 py-2 text-sm"
                  />
                  <button
                    onClick={() => {
                      if (!reason.trim()) return;
                      openDispute(order.id, reason.trim());
                      setReason('');
                      setDisputeOrderId(null);
                    }}
                    className="bg-[#171614] text-white px-4 py-2 text-xs uppercase tracking-[0.14em] cursor-pointer"
                  >
                    Envoyer au support
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Info box */}
      <div className="mt-8 border border-[#E4DFD6] bg-[#F3EFE8]/60 p-5 rounded-sm flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-[#3D4A3A] shrink-0 mt-0.5" />
        <p className="text-xs text-[#6B655C] leading-relaxed">
          Dans le flux authentifié, le vendeur expédie à l’entrepôt. Un premier expert vérifie l’authenticité et
          la qualité, un second vérifie la conformité à la description. L’article est ensuite emballé et expédié
          sous 2 jours ouvrés (statuts : <em>Accepté</em>, <em>Refusé</em>, <em>Non conforme</em>).
        </p>
      </div>
    </div>
  );
}
