import React, { useState } from 'react';
import {
  User,
  ShieldCheck,
  Heart,
  Bell,
  FileEdit,
  Trash2,
  MapPin,
  CreditCard,
  CheckCircle2,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';
import { Currency } from '../types';
import { COUNTRY_LABELS, formatPrice } from '../utils/marketplace';

export function AccountView() {
  const {
    user,
    updateUser,
    products,
    favorites,
    alerts,
    removeAlert,
    publishDraft,
    currency,
    setCurrency,
  } = useStore();

  const [section, setSection] = useState<'profil' | 'favoris' | 'brouillons' | 'alertes'>('profil');
  const [nameDraft, setNameDraft] = useState(user.name);
  const [emailDraft, setEmailDraft] = useState(user.email);
  const [ibanDraft, setIbanDraft] = useState(user.payoutIban);

  const favProducts = products.filter((p) => favorites.includes(p.id));
  const drafts = products.filter((p) => p.status === 'draft');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fade-in">
      <div className="pb-6 border-b border-[#E4DFD6] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#3D4A3A] font-medium">
            Espace personnel · KYC, préférences & alertes
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl mt-1">Mon compte OLIVIA</h1>
        </div>
        <span className="text-xs px-3 py-1.5 rounded-full bg-[#3D4A3A]/10 text-[#3D4A3A] inline-flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4" />
          KYC Vendeur : {user.kycStatus === 'verifie' ? 'Vérifié' : user.kycStatus === 'en_cours' ? 'En cours' : 'Non vérifié'}
        </span>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {[
          { id: 'profil', label: 'Profil & KYC', icon: <User className="w-3.5 h-3.5" /> },
          { id: 'favoris', label: `Favoris (${favProducts.length})`, icon: <Heart className="w-3.5 h-3.5" /> },
          { id: 'brouillons', label: `Brouillons (${drafts.length})`, icon: <FileEdit className="w-3.5 h-3.5" /> },
          { id: 'alertes', label: `Alertes (${alerts.length})`, icon: <Bell className="w-3.5 h-3.5" /> },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setSection(t.id as typeof section)}
            className={`px-4 py-2 text-xs uppercase tracking-[0.14em] rounded-full border inline-flex items-center gap-1.5 cursor-pointer transition ${
              section === t.id
                ? 'bg-[#171614] text-white border-[#171614]'
                : 'bg-white border-[#E4DFD6] text-[#6B655C] hover:text-[#171614]'
            }`}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {section === 'profil' && (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Identity */}
          <div className="border border-[#E4DFD6] bg-white p-6 rounded-sm space-y-4">
            <h2 className="font-editorial text-2xl">Identité & Connexion (démo)</h2>
            <div className="space-y-3">
              <div>
                <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-1">
                  Nom complet
                </label>
                <input
                  value={nameDraft}
                  onChange={(e) => setNameDraft(e.target.value)}
                  className="w-full border border-[#E4DFD6] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-1">
                  E-mail
                </label>
                <input
                  value={emailDraft}
                  onChange={(e) => setEmailDraft(e.target.value)}
                  className="w-full border border-[#E4DFD6] px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-1">
                    Pays
                  </label>
                  <select
                    value={user.country}
                    onChange={(e) => updateUser({ country: e.target.value })}
                    className="w-full border border-[#E4DFD6] px-3 py-2 text-sm bg-white"
                  >
                    {Object.entries(COUNTRY_LABELS).map(([code, label]) => (
                      <option key={code} value={code}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-1">
                    Devise
                  </label>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value as Currency)}
                    className="w-full border border-[#E4DFD6] px-3 py-2 text-sm bg-white"
                  >
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                    <option value="USD">USD ($)</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-1">
                    Type de compte
                  </label>
                  <select
                    value={user.role}
                    onChange={(e) => updateUser({ role: e.target.value as typeof user.role })}
                    className="w-full border border-[#E4DFD6] px-3 py-2 text-sm bg-white"
                  >
                    <option value="acheteur">Acheteur / Particulier</option>
                    <option value="pro">Vendeur Pro (B2C)</option>
                    <option value="admin">Admin Back-office</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-1">
                    Langue
                  </label>
                  <select
                    value={user.locale}
                    onChange={(e) => updateUser({ locale: e.target.value as 'fr' | 'en' })}
                    className="w-full border border-[#E4DFD6] px-3 py-2 text-sm bg-white"
                  >
                    <option value="fr">Français (FR)</option>
                    <option value="en">English (extensible)</option>
                  </select>
                </div>
              </div>
              <button
                onClick={() => updateUser({ name: nameDraft, email: emailDraft, payoutIban: ibanDraft })}
                className="bg-[#171614] text-white px-5 py-2.5 text-xs uppercase tracking-[0.14em] cursor-pointer hover:bg-[#3D4A3A] transition"
              >
                Enregistrer
              </button>
            </div>
          </div>

          {/* KYC & Payouts */}
          <div className="space-y-6">
            <div className="border border-[#E4DFD6] bg-white p-6 rounded-sm space-y-3">
              <h2 className="font-editorial text-2xl inline-flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#3D4A3A]" /> KYC Vendeur & Versements
              </h2>
              <p className="text-xs text-[#6B655C]">
                Vérification d’identité requise avant libération des fonds (seuils légaux LCB-FT / DAC7 : à
                définir).
              </p>
              <div>
                <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-1">
                  IBAN de versement (masqué démo)
                </label>
                <input
                  value={ibanDraft}
                  onChange={(e) => setIbanDraft(e.target.value)}
                  className="w-full border border-[#E4DFD6] px-3 py-2 text-sm"
                />
              </div>
              {user.kycStatus !== 'verifie' ? (
                <button
                  onClick={() => updateUser({ kycStatus: 'verifie' })}
                  className="bg-[#3D4A3A] text-white px-4 py-2 text-xs uppercase tracking-[0.12em] cursor-pointer"
                >
                  Simuler la validation KYC
                </button>
              ) : (
                <p className="text-xs text-[#3D4A3A] inline-flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="w-4 h-4" /> Identité vérifiée (démo)
                </p>
              )}
              <div className="pt-2 border-t border-[#E4DFD6] text-xs text-[#6B655C]">
                Code de parrainage : <strong className="text-[#171614]">{user.referralCode}</strong>
              </div>
            </div>

            {/* Addresses & Notifications */}
            <div className="border border-[#E4DFD6] bg-white p-6 rounded-sm space-y-4">
              <h3 className="font-editorial text-xl inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#3D4A3A]" /> Adresse principale
              </h3>
              {user.addresses.map((addr) => (
                <p key={addr.id} className="text-sm text-[#6B655C]">
                  <strong className="text-[#171614]">{addr.label}</strong> — {addr.street}, {addr.postalCode}{' '}
                  {addr.city} ({addr.country})
                </p>
              ))}
              <div className="pt-3 border-t border-[#E4DFD6]">
                <h4 className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] mb-2 inline-flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5" /> Préférences de notifications
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {(
                    [
                      ['email', 'E-mail'],
                      ['push', 'Push mobile'],
                      ['sms', 'SMS'],
                      ['priceAlerts', 'Alertes prix'],
                    ] as const
                  ).map(([key, label]) => (
                    <label key={key} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={user.notifications[key]}
                        onChange={(e) =>
                          updateUser({
                            notifications: { ...user.notifications, [key]: e.target.checked },
                          })
                        }
                        className="accent-[#3D4A3A]"
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {section === 'favoris' && (
        <div className="mt-8">
          {favProducts.length === 0 ? (
            <p className="text-sm text-[#6B655C]">Vous n’avez pas encore de favoris.</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {favProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      )}

      {section === 'brouillons' && (
        <div className="mt-8 space-y-4">
          {drafts.length === 0 ? (
            <p className="text-sm text-[#6B655C]">
              Aucun brouillon enregistré. Utilisez l’onglet Vendre pour sauvegarder une annonce en brouillon.
            </p>
          ) : (
            drafts.map((d) => (
              <div
                key={d.id}
                className="border border-[#E4DFD6] bg-white p-4 rounded-sm flex flex-col sm:flex-row items-start sm:items-center gap-4"
              >
                <img
                  src={d.images[0]}
                  alt={d.title}
                  className="w-20 h-20 object-cover rounded-sm bg-[#F3EFE8]"
                />
                <div className="flex-1">
                  <p className="text-xs uppercase tracking-[0.14em] text-[#6B655C]">{d.brand}</p>
                  <p className="font-editorial text-xl">{d.title}</p>
                  <p className="text-sm font-medium">{formatPrice(d.priceEur, currency)}</p>
                </div>
                <button
                  onClick={() => publishDraft(d.id)}
                  className="bg-[#3D4A3A] text-white px-4 py-2 text-xs uppercase tracking-[0.12em] cursor-pointer"
                >
                  Soumettre en modération
                </button>
              </div>
            ))
          )}
        </div>
      )}

      {section === 'alertes' && (
        <div className="mt-8 space-y-3">
          {alerts.length === 0 ? (
            <p className="text-sm text-[#6B655C]">Aucune alerte enregistrée.</p>
          ) : (
            alerts.map((al) => (
              <div
                key={al.id}
                className="border border-[#E4DFD6] bg-white p-4 rounded-sm flex items-center justify-between gap-4"
              >
                <div>
                  <p className="text-sm font-medium">{al.label}</p>
                  <p className="text-xs text-[#6B655C]">
                    Type : {al.type === 'prix' ? 'Alerte baisse de prix' : 'Alerte nouveautés'}
                  </p>
                </div>
                <button
                  onClick={() => removeAlert(al.id)}
                  className="p-2 text-[#6B655C] hover:text-red-700 cursor-pointer"
                  aria-label="Supprimer l'alerte"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
