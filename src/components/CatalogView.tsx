import React, { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, Bell, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';
import { BRANDS, TAXONOMY } from '../data/seed';
import { ProductCondition, SizeSystem } from '../types';
import { COUNTRY_LABELS, fuzzyMatch } from '../utils/marketplace';

export function CatalogView() {
  const {
    products,
    genderPref,
    sizeSystem,
    setSizeSystem,
    catalogPreset,
    addAlert,
  } = useStore();

  const [query, setQuery] = useState(catalogPreset.query || '');
  const [brand, setBrand] = useState(catalogPreset.brand || '');
  const [category, setCategory] = useState(catalogPreset.category || '');
  const [condition, setCondition] = useState<ProductCondition | ''>('');
  const [country, setCountry] = useState('');
  const [sizeFilter, setSizeFilter] = useState('');
  const [maxPrice, setMaxPrice] = useState<number>(6000);
  const [vintageOnly, setVintageOnly] = useState(Boolean(catalogPreset.vintageOnly));
  const [editorPickOnly, setEditorPickOnly] = useState(Boolean(catalogPreset.editorPickOnly));
  const [sortBy, setSortBy] = useState<'pertinence' | 'nouveautes' | 'prix_asc' | 'prix_desc'>('pertinence');
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  useEffect(() => {
    setQuery(catalogPreset.query || '');
    setBrand(catalogPreset.brand || '');
    setCategory(catalogPreset.category || '');
    setVintageOnly(Boolean(catalogPreset.vintageOnly));
    setEditorPickOnly(Boolean(catalogPreset.editorPickOnly));
  }, [catalogPreset]);

  const liveProducts = useMemo(() => products.filter((p) => p.status === 'live'), [products]);

  const availableSizes = useMemo(() => {
    const set = new Set<string>();
    liveProducts.forEach((p) => set.add(p.size[sizeSystem]));
    return Array.from(set);
  }, [liveProducts, sizeSystem]);

  const availableCountries = useMemo(() => {
    return Array.from(new Set(liveProducts.map((p) => p.shipFromCountry)));
  }, [liveProducts]);

  const filtered = useMemo(() => {
    return liveProducts
      .filter((p) => {
        if (catalogPreset.closetProductIds && catalogPreset.closetProductIds.length > 0) {
          if (!catalogPreset.closetProductIds.includes(p.id)) return false;
        }
        if (genderPref !== 'all' && p.gender !== genderPref && p.gender !== 'unisexe') return false;
        if (brand && p.brand !== brand) return false;
        if (category && p.category !== category) return false;
        if (condition && p.condition !== condition) return false;
        if (country && p.shipFromCountry !== country) return false;
        if (sizeFilter && p.size[sizeSystem] !== sizeFilter) return false;
        if (p.priceEur > maxPrice) return false;
        if (vintageOnly && !p.isVintage) return false;
        if (editorPickOnly && !p.isEditorPick) return false;
        if (catalogPreset.trendingOnly && !p.isTrending) return false;
        if (catalogPreset.newOnly && !p.isNew) return false;
        if (query.trim()) {
          const hay = `${p.brand} ${p.title} ${p.category} ${p.subCategory} ${p.material} ${p.color}`;
          if (!fuzzyMatch(query, hay)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'prix_asc') return a.priceEur - b.priceEur;
        if (sortBy === 'prix_desc') return b.priceEur - a.priceEur;
        if (sortBy === 'nouveautes') return b.createdAt.localeCompare(a.createdAt);
        return (b.isEditorPick ? 1 : 0) - (a.isEditorPick ? 1 : 0);
      });
  }, [
    liveProducts,
    catalogPreset,
    genderPref,
    brand,
    category,
    condition,
    country,
    sizeFilter,
    sizeSystem,
    maxPrice,
    vintageOnly,
    editorPickOnly,
    query,
    sortBy,
  ]);

  const resetFilters = () => {
    setQuery('');
    setBrand('');
    setCategory('');
    setCondition('');
    setCountry('');
    setSizeFilter('');
    setMaxPrice(6000);
    setVintageOnly(false);
    setEditorPickOnly(false);
  };

  const handleCreateAlert = () => {
    const label = [brand || query || 'Sélection OLIVIA', category, maxPrice < 6000 ? `≤ ${maxPrice} €` : '']
      .filter(Boolean)
      .join(' · ');
    addAlert({
      label,
      query,
      brand: brand || undefined,
      maxPriceEur: maxPrice < 6000 ? maxPrice : undefined,
      type: maxPrice < 6000 ? 'prix' : 'nouveautes',
    });
  };

  const filtersUI = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xs uppercase tracking-[0.18em] font-semibold">Filtres</h3>
        <button onClick={resetFilters} className="text-xs text-[#6B655C] underline cursor-pointer">
          Réinitialiser
        </button>
      </div>

      {/* Size system */}
      <div>
        <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-2">
          Système de taille
        </label>
        <div className="grid grid-cols-5 gap-1">
          {(['EU', 'FR', 'IT', 'US', 'INTL'] as SizeSystem[]).map((sys) => (
            <button
              key={sys}
              onClick={() => {
                setSizeSystem(sys);
                setSizeFilter('');
              }}
              className={`py-1.5 text-[11px] border rounded-sm cursor-pointer transition ${
                sizeSystem === sys
                  ? 'bg-[#171614] text-white border-[#171614]'
                  : 'bg-white border-[#E4DFD6] text-[#6B655C]'
              }`}
            >
              {sys}
            </button>
          ))}
        </div>
        <select
          value={sizeFilter}
          onChange={(e) => setSizeFilter(e.target.value)}
          className="mt-2 w-full border border-[#E4DFD6] bg-white px-3 py-2 text-xs rounded-sm"
        >
          <option value="">Toutes les tailles ({sizeSystem})</option>
          {availableSizes.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Brand */}
      <div>
        <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-2">Marque</label>
        <select
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          className="w-full border border-[#E4DFD6] bg-white px-3 py-2 text-xs rounded-sm"
        >
          <option value="">Toutes les maisons</option>
          {BRANDS.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      {/* Category */}
      <div>
        <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-2">Catégorie</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full border border-[#E4DFD6] bg-white px-3 py-2 text-xs rounded-sm"
        >
          <option value="">Toutes les catégories</option>
          {Object.keys(TAXONOMY).map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Condition */}
      <div>
        <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-2">État</label>
        <select
          value={condition}
          onChange={(e) => setCondition(e.target.value as ProductCondition | '')}
          className="w-full border border-[#E4DFD6] bg-white px-3 py-2 text-xs rounded-sm"
        >
          <option value="">Tous les états</option>
          <option value="Neuf avec étiquette">Neuf avec étiquette</option>
          <option value="Excellent état">Excellent état</option>
          <option value="Très bon état">Très bon état</option>
          <option value="Bon état">Bon état</option>
        </select>
      </div>

      {/* Country */}
      <div>
        <label className="text-[11px] uppercase tracking-[0.14em] text-[#6B655C] block mb-2">
          Pays du vendeur
        </label>
        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="w-full border border-[#E4DFD6] bg-white px-3 py-2 text-xs rounded-sm"
        >
          <option value="">Tous les pays</option>
          {availableCountries.map((c) => (
            <option key={c} value={c}>
              {COUNTRY_LABELS[c] || c}
            </option>
          ))}
        </select>
      </div>

      {/* Price range */}
      <div>
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#6B655C] mb-2">
          <span>Prix max (EUR)</span>
          <span className="font-semibold text-[#171614]">{maxPrice.toLocaleString('fr-FR')} €</span>
        </div>
        <input
          type="range"
          min={200}
          max={6000}
          step={100}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#3D4A3A]"
        />
      </div>

      {/* Toggles */}
      <div className="space-y-2.5 pt-2 border-t border-[#E4DFD6]">
        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={vintageOnly}
            onChange={(e) => setVintageOnly(e.target.checked)}
            className="accent-[#3D4A3A]"
          />
          <span>Pièces Vintage uniquement</span>
        </label>
        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={editorPickOnly}
            onChange={(e) => setEditorPickOnly(e.target.checked)}
            className="accent-[#3D4A3A]"
          />
          <span>Coups de cœur OLIVIA</span>
        </label>
      </div>

      <button
        onClick={handleCreateAlert}
        className="w-full border border-[#3D4A3A] text-[#3D4A3A] py-2.5 text-xs uppercase tracking-[0.14em] inline-flex items-center justify-center gap-1.5 hover:bg-[#3D4A3A] hover:text-white transition cursor-pointer"
      >
        <Bell className="w-3.5 h-3.5" /> Créer une alerte
      </button>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E4DFD6]">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#3D4A3A] font-medium">
            Recherche tolérante aux fautes & conversions de tailles
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl mt-1">Catalogue OLIVIA</h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:w-72">
            <Search className="w-4 h-4 text-[#6B655C] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ex. Chanl, mantau, Herms…"
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#E4DFD6] rounded-full focus:outline-none focus:border-[#3D4A3A]"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="border border-[#E4DFD6] bg-white px-3 py-2 text-xs rounded-full cursor-pointer"
          >
            <option value="pertinence">Tri : Pertinence</option>
            <option value="nouveautes">Tri : Nouveautés</option>
            <option value="prix_asc">Tri : Prix croissant</option>
            <option value="prix_desc">Tri : Prix décroissant</option>
          </select>

          <button
            onClick={() => setShowFiltersMobile(true)}
            className="lg:hidden border border-[#171614] px-3.5 py-2 text-xs rounded-full inline-flex items-center gap-1.5 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" /> Filtres
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
        <aside className="hidden lg:block lg:col-span-3">{filtersUI}</aside>

        <div className="lg:col-span-9">
          <p className="text-xs text-[#6B655C] mb-5">
            {filtered.length} pièce{filtered.length > 1 ? 's' : ''} trouvée{filtered.length > 1 ? 's' : ''}
            {genderPref !== 'all' ? ` · filtre ${genderPref}` : ''}
          </p>

          {filtered.length === 0 ? (
            <div className="border border-[#E4DFD6] bg-white p-12 text-center rounded-sm">
              <p className="font-editorial text-2xl">Aucune pièce ne correspond à ces critères.</p>
              <p className="text-sm text-[#6B655C] mt-2">
                Essayez d’élargir vos filtres ou créez une alerte pour être prévenu dès l’arrivée d’une pièce.
              </p>
              <div className="mt-5 flex justify-center gap-3">
                <button
                  onClick={resetFilters}
                  className="bg-[#171614] text-white px-5 py-2.5 text-xs uppercase tracking-[0.14em] cursor-pointer"
                >
                  Réinitialiser
                </button>
                <button
                  onClick={handleCreateAlert}
                  className="border border-[#3D4A3A] text-[#3D4A3A] px-5 py-2.5 text-xs uppercase tracking-[0.14em] cursor-pointer"
                >
                  M’alerter
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-5 gap-y-8">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {showFiltersMobile && (
        <div
          className="fixed inset-0 z-50 bg-[#171614]/50 flex justify-end lg:hidden"
          onClick={() => setShowFiltersMobile(false)}
        >
          <div
            className="w-80 max-w-[90vw] bg-[#FAF8F5] h-full overflow-y-auto p-6 animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <span className="font-editorial text-2xl">Filtres</span>
              <button onClick={() => setShowFiltersMobile(false)} className="p-1.5 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            {filtersUI}
            <button
              onClick={() => setShowFiltersMobile(false)}
              className="mt-6 w-full bg-[#171614] text-white py-3 text-xs uppercase tracking-[0.14em] cursor-pointer"
            >
              Voir {filtered.length} résultat{filtered.length > 1 ? 's' : ''}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
