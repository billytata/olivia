import React, { useMemo, useState } from 'react';
import { Sparkles, Upload, Save, Send, Info, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRANDS, SIZE_TABLE, TAXONOMY } from '../data/seed';
import { ProductCondition } from '../types';
import { computeFeeBreakdown, formatPrice } from '../utils/marketplace';

export function SellView() {
  const { createProduct, commissionRules, currency, user, setActiveTab } = useStore();

  const [mode, setMode] = useState<'smart' | 'manual'>('smart');
  const [previewUrl, setPreviewUrl] = useState<string>('./images/bag-black.jpg');
  const [scanning, setScanning] = useState(false);
  const [aiScanned, setAiScanned] = useState(false);

  const [brand, setBrand] = useState('Chanel');
  const [category, setCategory] = useState('Sacs');
  const [subCategory, setSubCategory] = useState(TAXONOMY['Sacs'][0]);
  const [gender, setGender] = useState<'femme' | 'homme' | 'unisexe'>('femme');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [material, setMaterial] = useState('Cuir de veau');
  const [color, setColor] = useState('Noir');
  const [condition, setCondition] = useState<ProductCondition>('Excellent état');
  const [sizeIndex, setSizeIndex] = useState(0);
  const [isVintage, setIsVintage] = useState(false);
  const [priceEur, setPriceEur] = useState<number>(1200);
  const [scheduledDropPercent, setScheduledDropPercent] = useState<number>(0);
  const [scheduledDropDate, setScheduledDropDate] = useState<string>('');

  const suggestedRange = useMemo(() => {
    const base = category === 'Sacs' ? 1900 : category === 'Horlogerie & Joaillerie' ? 2800 : 750;
    return { min: Math.round(base * 0.8), max: Math.round(base * 1.25) };
  }, [category]);

  const fees = useMemo(
    () =>
      computeFeeBreakdown(
        priceEur || 0,
        user.role === 'pro' ? 'pro' : 'particulier',
        currency,
        'authenticated',
        commissionRules
      ),
    [priceEur, user.role, currency, commissionRules]
  );

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreviewUrl(reader.result);
        setAiScanned(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const runSmartListing = () => {
    setScanning(true);
    setAiScanned(false);
    window.setTimeout(() => {
      setBrand('Chanel');
      setCategory('Sacs');
      setSubCategory('Sacs bandoulière');
      setTitle('Sac à main matelassé chaîne dorée');
      setMaterial('Cuir de veau grainé');
      setColor('Noir');
      setCondition('Excellent état');
      setDescription(
        'Préremplissage assisté par IA (simulation démo) : sac structuré matelassé, finitions métalliques dorées. Veuillez vérifier chaque détail et mentionner les éventuelles traces d’usage avant publication.'
      );
      setIsVintage(true);
      setPriceEur(2150);
      setScanning(false);
      setAiScanned(true);
    }, 900);
  };

  const submitListing = (asDraft: boolean) => {
    createProduct({
      title: title.trim() || `${category} ${brand}`,
      brand,
      category,
      subCategory,
      gender,
      condition,
      description:
        description.trim() || 'Description renseignée par le vendeur. Vérification humaine effectuée avant mise en ligne.',
      material,
      color,
      priceEur: Math.max(50, Number(priceEur) || 0),
      size: SIZE_TABLE[sizeIndex],
      shipFromCountry: user.country,
      isVintage,
      isEditorPick: false,
      isTrending: false,
      isNew: true,
      authEligible: true,
      images: [previewUrl],
      status: asDraft ? 'draft' : 'pending_moderation',
      scheduledDropPercent: scheduledDropPercent > 0 ? scheduledDropPercent : undefined,
      scheduledDropDate: scheduledDropDate || undefined,
    });
    setActiveTab(asDraft ? 'account' : 'backoffice');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fade-in">
      <div className="pb-6 border-b border-[#E4DFD6]">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#3D4A3A] font-medium">
          Mise en vente · Smart Listing & Saisie manuelle
        </p>
        <h1 className="font-editorial text-3xl sm:text-5xl mt-1">Vendre une pièce sur OLIVIA</h1>
        <p className="text-sm text-[#6B655C] mt-2">
          Supervision humaine obligatoire : les suggestions IA restent entièrement modifiables avant publication.
        </p>
      </div>

      {/* Mode toggle */}
      <div className="mt-6 inline-flex border border-[#E4DFD6] rounded-full p-1 bg-[#F3EFE8]/60">
        <button
          onClick={() => setMode('smart')}
          className={`px-4 py-2 text-xs uppercase tracking-[0.14em] rounded-full inline-flex items-center gap-1.5 cursor-pointer transition ${
            mode === 'smart' ? 'bg-[#171614] text-white' : 'text-[#6B655C]'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" /> Smart Listing (IA)
        </button>
        <button
          onClick={() => setMode('manual')}
          className={`px-4 py-2 text-xs uppercase tracking-[0.14em] rounded-full cursor-pointer transition ${
            mode === 'manual' ? 'bg-[#171614] text-white' : 'text-[#6B655C]'
          }`}
        >
          Saisie manuelle
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
        <div className="lg:col-span-7 space-y-5">
          {mode === 'smart' && (
            <div className="border border-[#E4DFD6] bg-white p-5 rounded-sm space-y-4">
              <div className="flex items-start gap-4">
                <img
                  src={previewUrl}
                  alt="Aperçu article"
                  className="w-24 h-24 object-cover rounded-sm bg-[#F3EFE8] border border-[#E4DFD6] shrink-0"
                />
                <div className="flex-1 space-y-2.5">
                  <p className="text-sm font-medium">1. Importez une photo & lancez l’analyse</p>
                  <div className="flex flex-wrap gap-2">
                    <label className="border border-[#E4DFD6] px-3 py-1.5 text-xs rounded-sm inline-flex items-center gap-1.5 hover:bg-[#F3EFE8] cursor-pointer">
                      <Upload className="w-3.5 h-3.5" /> Choisir une photo
                      <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                    </label>
                    <button
                      onClick={runSmartListing}
                      disabled={scanning}
                      className="bg-[#3D4A3A] text-white px-4 py-1.5 text-xs uppercase tracking-[0.12em] rounded-sm inline-flex items-center gap-1.5 hover:bg-[#2C362A] cursor-pointer disabled:opacity-60"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      {scanning ? 'Analyse en cours…' : 'Scanner & préremplir'}
                    </button>
                  </div>
                  {aiScanned && (
                    <p className="text-xs text-[#3D4A3A] inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Champs préremplis (simulation IA démo) — vérifiez et ajustez ci-dessous.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Form */}
          <div className="border border-[#E4DFD6] bg-white p-5 sm:p-6 rounded-sm space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-1">Marque</label>
                <select
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="w-full border border-[#E4DFD6] px-3 py-2 text-sm bg-white"
                >
                  {BRANDS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-1">Genre</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as typeof gender)}
                  className="w-full border border-[#E4DFD6] px-3 py-2 text-sm bg-white"
                >
                  <option value="femme">Femme</option>
                  <option value="homme">Homme</option>
                  <option value="unisexe">Unisexe</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-1">
                  Catégorie (taxonomie)
                </label>
                <select
                  value={category}
                  onChange={(e) => {
                    const nextCat = e.target.value;
                    setCategory(nextCat);
                    setSubCategory(TAXONOMY[nextCat][0]);
                  }}
                  className="w-full border border-[#E4DFD6] px-3 py-2 text-sm bg-white"
                >
                  {Object.keys(TAXONOMY).map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-1">
                  Sous-catégorie
                </label>
                <select
                  value={subCategory}
                  onChange={(e) => setSubCategory(e.target.value)}
                  className="w-full border border-[#E4DFD6] px-3 py-2 text-sm bg-white"
                >
                  {TAXONOMY[category].map((sub) => (
                    <option key={sub} value={sub}>
                      {sub}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-1">Titre</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex. Sac bandoulière en cuir grainé"
                className="w-full border border-[#E4DFD6] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-1">
                Description
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="État des coins, accessoires inclus, année approximative…"
                className="w-full border border-[#E4DFD6] px-3 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-1">Matière</label>
                <input
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                  className="w-full border border-[#E4DFD6] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-1">Couleur</label>
                <input
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="w-full border border-[#E4DFD6] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-1">
                  Taille (FR / EU / IT / US / INTL)
                </label>
                <select
                  value={sizeIndex}
                  onChange={(e) => setSizeIndex(Number(e.target.value))}
                  className="w-full border border-[#E4DFD6] px-3 py-2 text-sm bg-white"
                >
                  {SIZE_TABLE.map((s, i) => (
                    <option key={i} value={i}>
                      FR {s.FR} · IT {s.IT} · US {s.US} ({s.INTL})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-1">État</label>
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value as ProductCondition)}
                  className="w-full border border-[#E4DFD6] px-3 py-2 text-sm bg-white"
                >
                  <option value="Neuf avec étiquette">Neuf avec étiquette</option>
                  <option value="Excellent état">Excellent état</option>
                  <option value="Très bon état">Très bon état</option>
                  <option value="Bon état">Bon état</option>
                </select>
              </div>
              <label className="flex items-center gap-2 text-sm self-end pb-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isVintage}
                  onChange={(e) => setIsVintage(e.target.checked)}
                  className="accent-[#3D4A3A]"
                />
                <span>Article Vintage</span>
              </label>
            </div>

            {/* Price & scheduled drop */}
            <div className="pt-4 border-t border-[#E4DFD6] grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-1">
                  Prix demandé (EUR)
                </label>
                <input
                  type="number"
                  min={50}
                  value={priceEur}
                  onChange={(e) => setPriceEur(Number(e.target.value))}
                  className="w-full border border-[#E4DFD6] px-3 py-2 text-sm font-medium"
                />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-1">
                  Baisse programmée (%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={50}
                  value={scheduledDropPercent}
                  onChange={(e) => setScheduledDropPercent(Number(e.target.value))}
                  className="w-full border border-[#E4DFD6] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-1">
                  Date de baisse
                </label>
                <input
                  type="date"
                  value={scheduledDropDate}
                  onChange={(e) => setScheduledDropDate(e.target.value)}
                  className="w-full border border-[#E4DFD6] px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <button
                onClick={() => submitListing(false)}
                className="flex-1 bg-[#171614] text-white py-3 text-xs uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 hover:bg-[#3D4A3A] transition cursor-pointer"
              >
                <Send className="w-4 h-4" /> Soumettre en modération
              </button>
              <button
                onClick={() => submitListing(true)}
                className="border border-[#171614] px-6 py-3 text-xs uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 hover:bg-[#F3EFE8] transition cursor-pointer"
              >
                <Save className="w-4 h-4" /> Enregistrer en brouillon
              </button>
            </div>
          </div>
        </div>

        {/* Side panel: price suggestion & configurable fee simulation */}
        <aside className="lg:col-span-5 space-y-5">
          <div className="border border-[#E4DFD6] bg-[#F3EFE8]/60 p-5 rounded-sm">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#3D4A3A] font-semibold">
              Suggestion de prix (démo indicative)
            </p>
            <p className="font-editorial text-2xl mt-2">
              {formatPrice(suggestedRange.min, currency)} – {formatPrice(suggestedRange.max, currency)}
            </p>
            <p className="text-xs text-[#6B655C] mt-2 leading-relaxed">
              Fourchette illustrative calculée pour la catégorie « {category} ». L’algorithme officiel est à
              définir dans le PRD/TRD.
            </p>
          </div>

          <div className="border border-[#E4DFD6] bg-white p-5 rounded-sm space-y-3">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#171614] font-semibold">
              Estimation de votre gain net (configurable)
            </p>
            <p className="text-xs text-[#6B655C] inline-flex items-start gap-1.5">
              <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#3D4A3A]" />
              <span>
                Règle active : <strong>{fees.ruleLabel}</strong> (modifiable en direct dans le Back-office).
              </span>
            </p>
            <div className="border-t border-[#E4DFD6] pt-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[#6B655C]">Prix de vente</span>
                <span>{formatPrice(priceEur || 0, currency)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B655C]">Commission vendeur ({fees.commissionPercent} %)</span>
                <span>− {formatPrice(fees.commissionEur, currency)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B655C]">
                  Traitement paiement ({fees.paymentProcessingPercent} %)
                </span>
                <span>− {formatPrice(fees.paymentFeeEur, currency)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#E4DFD6] font-semibold text-base text-[#3D4A3A]">
                <span>Versement vendeur estimé</span>
                <span>{formatPrice(fees.sellerNetEur, currency)}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
