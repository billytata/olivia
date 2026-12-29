import React, { useState } from 'react';
import {
  ShieldCheck,
  AlertTriangle,
  Sparkles,
  Settings,
  Tag,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

type AdminTab = 'auth' | 'litiges' | 'merch' | 'moderation' | 'commissions' | 'promos';

export function BackOfficeView() {
  const {
    authCases,
    updateAuthCase,
    disputes,
    resolveDispute,
    products,
    moderateProduct,
    toggleEditorPick,
    banners,
    updateBanner,
    commissionRules,
    updateCommissionRule,
    promotions,
    addPromotion,
    togglePromotion,
  } = useStore();

  const [tab, setTab] = useState<AdminTab>('auth');
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});
  const [newPromoCode, setNewPromoCode] = useState('');
  const [newPromoLabel, setNewPromoLabel] = useState('');
  const [newPromoPercent, setNewPromoPercent] = useState(10);

  const pendingModeration = products.filter((p) => p.status === 'pending_moderation');
  const liveProducts = products.filter((p) => p.status === 'live');

  const tabs: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: 'auth', label: `Authentification (${authCases.length})`, icon: <ShieldCheck className="w-3.5 h-3.5" /> },
    { id: 'litiges', label: `Litiges (${disputes.length})`, icon: <AlertTriangle className="w-3.5 h-3.5" /> },
    { id: 'moderation', label: `Modération (${pendingModeration.length})`, icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
    { id: 'merch', label: 'Merchandising', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'commissions', label: 'Commissions', icon: <Settings className="w-3.5 h-3.5" /> },
    { id: 'promos', label: 'Promotions', icon: <Tag className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fade-in">
      <div className="pb-6 border-b border-[#E4DFD6]">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#3D4A3A] font-medium">
          Console interne · Démo interactive
        </p>
        <h1 className="font-editorial text-3xl sm:text-5xl mt-1">Back-office OLIVIA</h1>
        <p className="text-sm text-[#6B655C] mt-2">
          Toutes les modifications effectuées ici (double contrôle, Coups de cœur, commissions, bannières,
          codes promo) se reflètent instantanément dans la boutique.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-3.5 py-2 text-xs uppercase tracking-[0.12em] rounded-full border inline-flex items-center gap-1.5 cursor-pointer transition ${
              tab === t.id
                ? 'bg-[#3D4A3A] text-white border-[#3D4A3A]'
                : 'bg-white border-[#E4DFD6] text-[#6B655C] hover:text-[#171614]'
            }`}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* Authentication queue */}
      {tab === 'auth' && (
        <div className="mt-8 space-y-4">
          {authCases.map((ac) => (
            <div key={ac.id} className="border border-[#E4DFD6] bg-white p-5 rounded-sm space-y-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <img
                  src={ac.image}
                  alt={ac.productTitle}
                  className="w-20 h-20 object-cover rounded-sm bg-[#F3EFE8] shrink-0"
                />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs text-[#6B655C]">
                      Dossier <strong>{ac.id}</strong> · Commande {ac.orderId} · SLA : expédition ≤{' '}
                      {ac.slaBusinessDays} j ouvrés
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.12em] px-2.5 py-0.5 rounded-full bg-[#F3EFE8] font-medium">
                      Statut : {ac.status.replace('_', ' ')}
                    </span>
                  </div>
                  <h3 className="font-editorial text-2xl mt-1">
                    {ac.brand} — {ac.productTitle}
                  </h3>
                  <p className="text-xs text-[#6B655C]">
                    Expert 1 (authenticité/qualité) :{' '}
                    <strong>{ac.expert1Done ? `Validé (${ac.expert1Notes})` : 'En attente'}</strong>
                  </p>
                  <p className="text-xs text-[#6B655C]">
                    Expert 2 (conformité description) :{' '}
                    <strong>{ac.expert2Done ? `Validé (${ac.expert2Notes})` : 'En attente'}</strong>
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-[#E4DFD6]">
                <input
                  value={notesDraft[ac.id] || ''}
                  onChange={(e) => setNotesDraft((prev) => ({ ...prev, [ac.id]: e.target.value }))}
                  placeholder="Observations de l’expert…"
                  className="flex-1 border border-[#E4DFD6] px-3 py-2 text-xs"
                />
                {!ac.expert1Done && (
                  <button
                    onClick={() => updateAuthCase(ac.id, { stage: 'expert1', notes: notesDraft[ac.id] })}
                    className="bg-[#171614] text-white px-3.5 py-2 text-xs uppercase tracking-[0.1em] cursor-pointer"
                  >
                    Valider Expert 1
                  </button>
                )}
                {ac.expert1Done && ac.status !== 'accepte' && (
                  <button
                    onClick={() =>
                      updateAuthCase(ac.id, {
                        stage: 'expert2',
                        decision: 'accepte',
                        notes: notesDraft[ac.id],
                      })
                    }
                    className="bg-[#3D4A3A] text-white px-3.5 py-2 text-xs uppercase tracking-[0.1em] cursor-pointer"
                  >
                    Accepter (Expert 2)
                  </button>
                )}
                <button
                  onClick={() =>
                    updateAuthCase(ac.id, {
                      stage: 'final',
                      decision: 'non_conforme',
                      notes: notesDraft[ac.id] || 'Écart constaté avec la description.',
                    })
                  }
                  className="border border-amber-500 text-amber-800 px-3 py-2 text-xs uppercase tracking-[0.1em] cursor-pointer"
                >
                  Non conforme
                </button>
                <button
                  onClick={() =>
                    updateAuthCase(ac.id, {
                      stage: 'final',
                      decision: 'refuse',
                      notes: notesDraft[ac.id] || 'Doute d’authenticité.',
                    })
                  }
                  className="border border-red-400 text-red-700 px-3 py-2 text-xs uppercase tracking-[0.1em] cursor-pointer"
                >
                  Refuser
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Disputes */}
      {tab === 'litiges' && (
        <div className="mt-8 space-y-4">
          {disputes.map((d) => (
            <div key={d.id} className="border border-[#E4DFD6] bg-white p-5 rounded-sm flex flex-col sm:flex-row justify-between gap-4">
              <div>
                <p className="text-xs text-[#6B655C]">
                  {d.id} · Commande {d.orderId} · Acheteur : {d.buyerName}
                </p>
                <h3 className="font-editorial text-2xl">{d.productTitle}</h3>
                <p className="text-sm text-[#171614]/85 mt-1">Motif : {d.reason}</p>
                <span className="inline-block mt-2 text-[11px] uppercase tracking-[0.12em] px-2.5 py-0.5 rounded-full bg-[#F3EFE8]">
                  Statut : {d.status.replace('_', ' ')}
                </span>
              </div>
              {d.status === 'ouvert' && (
                <div className="flex flex-wrap gap-2 items-center shrink-0">
                  <button
                    onClick={() => resolveDispute(d.id, 'resolu_rembourse')}
                    className="bg-[#171614] text-white px-4 py-2 text-xs uppercase tracking-[0.1em] cursor-pointer"
                  >
                    Rembourser l’acheteur
                  </button>
                  <button
                    onClick={() => resolveDispute(d.id, 'resolu_maintenu')}
                    className="bg-[#3D4A3A] text-white px-4 py-2 text-xs uppercase tracking-[0.1em] cursor-pointer"
                  >
                    Libérer le vendeur
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Moderation */}
      {tab === 'moderation' && (
        <div className="mt-8 space-y-4">
          {pendingModeration.length === 0 ? (
            <p className="text-sm text-[#6B655C]">
              Aucune annonce en attente de modération. Soumettez une pièce depuis l’onglet Vendre pour la
              tester ici.
            </p>
          ) : (
            pendingModeration.map((p) => (
              <div
                key={p.id}
                className="border border-[#E4DFD6] bg-white p-5 rounded-sm flex flex-col sm:flex-row items-start sm:items-center gap-4"
              >
                <img src={p.images[0]} alt={p.title} className="w-20 h-20 object-cover rounded-sm" />
                <div className="flex-1">
                  <p className="text-xs uppercase text-[#6B655C]">
                    {p.brand} · {p.category} / {p.subCategory}
                  </p>
                  <h3 className="font-editorial text-2xl">{p.title}</h3>
                  <p className="text-xs text-[#6B655C]">{p.description}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => moderateProduct(p.id, true)}
                    className="bg-[#3D4A3A] text-white px-3.5 py-2 text-xs uppercase inline-flex items-center gap-1 cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> Publier
                  </button>
                  <button
                    onClick={() => moderateProduct(p.id, false)}
                    className="border border-red-300 text-red-700 px-3.5 py-2 text-xs uppercase inline-flex items-center gap-1 cursor-pointer"
                  >
                    <XCircle className="w-3.5 h-3.5" /> Rejeter
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Merchandising */}
      {tab === 'merch' && (
        <div className="mt-8 space-y-6">
          <div className="border border-[#E4DFD6] bg-white p-5 rounded-sm space-y-4">
            <h2 className="font-editorial text-2xl">Bannières promotionnelles</h2>
            {banners.map((b) => (
              <div key={b.id} className="flex flex-col sm:flex-row gap-2 items-center">
                <input
                  value={b.message}
                  onChange={(e) => updateBanner({ ...b, message: e.target.value })}
                  className="flex-1 w-full border border-[#E4DFD6] px-3 py-2 text-sm"
                />
                <label className="text-xs inline-flex items-center gap-1.5 cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={b.active}
                    onChange={(e) => updateBanner({ ...b, active: e.target.checked })}
                    className="accent-[#3D4A3A]"
                  />
                  Active
                </label>
              </div>
            ))}
          </div>

          <div className="border border-[#E4DFD6] bg-white p-5 rounded-sm">
            <h2 className="font-editorial text-2xl mb-4">Sélection « Coup de cœur »</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {liveProducts.map((p) => (
                <button
                  key={p.id}
                  onClick={() => toggleEditorPick(p.id)}
                  className={`p-3 border rounded-sm text-left flex items-center gap-3 cursor-pointer transition ${
                    p.isEditorPick ? 'border-[#3D4A3A] bg-[#3D4A3A]/5' : 'border-[#E4DFD6] bg-white'
                  }`}
                >
                  <img src={p.images[0]} alt={p.title} className="w-12 h-12 object-cover rounded-sm" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs uppercase font-medium truncate">{p.brand}</p>
                    <p className="text-xs text-[#6B655C] truncate">{p.title}</p>
                  </div>
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-[#3D4A3A]">
                    {p.isEditorPick ? 'ON' : 'OFF'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Commission rules */}
      {tab === 'commissions' && (
        <div className="mt-8 space-y-4">
          <p className="text-xs text-[#6B655C]">
            Valeurs de démonstration entièrement configurables (barèmes officiels OLIVIA : <strong>à définir</strong>{' '}
            dans le PRD). Les changements mettent immédiatement à jour le simulateur vendeur et le panier.
          </p>
          {commissionRules.map((rule) => (
            <div key={rule.id} className="border border-[#E4DFD6] bg-white p-5 rounded-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-editorial text-2xl">{rule.label}</h3>
                <span className="text-xs bg-[#F3EFE8] px-2.5 py-1 rounded-full">
                  {rule.sellerType.toUpperCase()} · {rule.currency}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <label className="block">
                  <span className="text-[#6B655C] block mb-1">Commission vendeur (%)</span>
                  <input
                    type="number"
                    value={rule.commissionPercent}
                    onChange={(e) =>
                      updateCommissionRule({ ...rule, commissionPercent: Number(e.target.value) })
                    }
                    className="w-full border border-[#E4DFD6] px-2.5 py-1.5 text-sm"
                  />
                </label>
                <label className="block">
                  <span className="text-[#6B655C] block mb-1">Traitement paiement (%)</span>
                  <input
                    type="number"
                    value={rule.paymentProcessingPercent}
                    onChange={(e) =>
                      updateCommissionRule({ ...rule, paymentProcessingPercent: Number(e.target.value) })
                    }
                    className="w-full border border-[#E4DFD6] px-2.5 py-1.5 text-sm"
                  />
                </label>
                <label className="block">
                  <span className="text-[#6B655C] block mb-1">Frais service acheteur (%)</span>
                  <input
                    type="number"
                    value={rule.buyerServiceFeePercent}
                    onChange={(e) =>
                      updateCommissionRule({ ...rule, buyerServiceFeePercent: Number(e.target.value) })
                    }
                    className="w-full border border-[#E4DFD6] px-2.5 py-1.5 text-sm"
                  />
                </label>
                <label className="block">
                  <span className="text-[#6B655C] block mb-1">Frais authentification ({rule.currency})</span>
                  <input
                    type="number"
                    value={rule.authFeeFlat}
                    onChange={(e) =>
                      updateCommissionRule({ ...rule, authFeeFlat: Number(e.target.value) })
                    }
                    className="w-full border border-[#E4DFD6] px-2.5 py-1.5 text-sm"
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Promotions */}
      {tab === 'promos' && (
        <div className="mt-8 space-y-5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newPromoCode.trim()) return;
              addPromotion({
                code: newPromoCode.trim().toUpperCase(),
                label: newPromoLabel.trim() || `Campagne ${newPromoCode.toUpperCase()}`,
                percent: Math.max(1, Math.min(90, newPromoPercent)),
                active: true,
                type: 'campagne',
              });
              setNewPromoCode('');
              setNewPromoLabel('');
            }}
            className="border border-[#E4DFD6] bg-white p-5 rounded-sm grid grid-cols-1 sm:grid-cols-4 gap-3"
          >
            <input
              value={newPromoCode}
              onChange={(e) => setNewPromoCode(e.target.value)}
              placeholder="Code (ex. OLIVIA15)"
              className="border border-[#E4DFD6] px-3 py-2 text-sm uppercase"
              required
            />
            <input
              value={newPromoLabel}
              onChange={(e) => setNewPromoLabel(e.target.value)}
              placeholder="Libellé"
              className="border border-[#E4DFD6] px-3 py-2 text-sm sm:col-span-2"
            />
            <div className="flex gap-2">
              <input
                type="number"
                min={1}
                max={90}
                value={newPromoPercent}
                onChange={(e) => setNewPromoPercent(Number(e.target.value))}
                className="w-20 border border-[#E4DFD6] px-2 py-2 text-sm"
              />
              <button
                type="submit"
                className="flex-1 bg-[#171614] text-white text-xs uppercase tracking-[0.12em] cursor-pointer"
              >
                Créer
              </button>
            </div>
          </form>

          <div className="space-y-3">
            {promotions.map((p) => (
              <div
                key={p.id}
                className="border border-[#E4DFD6] bg-white p-4 rounded-sm flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-semibold text-sm">
                    {p.code} <span className="text-[#3D4A3A]">−{p.percent} %</span>
                  </p>
                  <p className="text-xs text-[#6B655C]">{p.label}</p>
                </div>
                <button
                  onClick={() => togglePromotion(p.id)}
                  className={`px-3 py-1.5 text-xs rounded-full cursor-pointer ${
                    p.active ? 'bg-[#3D4A3A] text-white' : 'bg-[#F3EFE8] text-[#6B655C]'
                  }`}
                >
                  {p.active ? 'Actif' : 'Désactivé'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
