import React, { useState } from 'react';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Handshake,
  ShieldCheck,
  Sparkles,
  FileText,
  Package,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Currency, GenderPref, ViewTab } from '../types';

export function Header() {
  const {
    activeTab,
    setActiveTab,
    genderPref,
    setGenderPref,
    currency,
    setCurrency,
    banners,
    cart,
    favorites,
    offers,
    openCatalogWith,
  } = useStore();
  const [searchInput, setSearchInput] = useState('');
  const [bannerIndex, setBannerIndex] = useState(0);

  const activeBanners = banners.filter((b) => b.active);
  const currentBanner = activeBanners[bannerIndex % Math.max(1, activeBanners.length)];
  const pendingOffers = offers.filter((o) => o.status === 'contre_offre' || o.status === 'en_attente').length;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    openCatalogWith({ query: searchInput });
  };

  const navItems: { id: ViewTab; label: string }[] = [
    { id: 'home', label: 'Accueil' },
    { id: 'catalog', label: 'Catalogue' },
    { id: 'sell', label: 'Vendre' },
    { id: 'offers', label: 'Offres' },
    { id: 'orders', label: 'Suivi' },
    { id: 'backoffice', label: 'Back-office' },
    { id: 'docs', label: 'PRD / TRD' },
  ];

  const genders: { id: GenderPref; label: string }[] = [
    { id: 'all', label: 'Tous' },
    { id: 'femme', label: 'Femme' },
    { id: 'homme', label: 'Homme' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E4DFD6]">
      {currentBanner && (
        <div className="bg-[#3D4A3A] text-[#FAF8F5] text-xs px-4 py-2 flex items-center justify-center gap-3">
          <span className="truncate tracking-wide">{currentBanner.message}</span>
          <button
            onClick={() => setActiveTab(currentBanner.targetTab)}
            className="underline underline-offset-4 whitespace-nowrap font-medium hover:text-[#E4DFD6] cursor-pointer"
          >
            {currentBanner.ctaLabel}
          </button>
          {activeBanners.length > 1 && (
            <button
              onClick={() => setBannerIndex((i) => i + 1)}
              className="hidden sm:inline text-[#FAF8F5]/70 hover:text-[#FAF8F5] ml-2 cursor-pointer"
              aria-label="Bannière suivante"
            >
              →
            </button>
          )}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Logo + Gender */}
          <div className="flex items-center gap-5 shrink-0">
            <button
              onClick={() => {
                setActiveTab('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-left group cursor-pointer"
            >
              <span className="font-editorial text-2xl sm:text-3xl tracking-[0.22em] font-semibold text-[#171614] block leading-none">
                OLIVIA
              </span>
              <span className="text-[9px] uppercase tracking-[0.24em] text-[#6B655C] hidden sm:block mt-0.5">
                Luxe Seconde Main
              </span>
            </button>

            <div className="hidden lg:flex items-center gap-1 border border-[#E4DFD6] rounded-full p-0.5 bg-[#F3EFE8]/60">
              {genders.map((g) => (
                <button
                  key={g.id}
                  onClick={() => setGenderPref(g.id)}
                  className={`px-3 py-1 rounded-full text-xs transition cursor-pointer ${
                    genderPref === g.id
                      ? 'bg-[#171614] text-[#FAF8F5] font-medium'
                      : 'text-[#6B655C] hover:text-[#171614]'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          {/* Search */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md relative">
            <Search className="w-4 h-4 text-[#6B655C] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              type="text"
              placeholder="Rechercher une maison, un sac (ex. Chanl, Herms)…"
              className="w-full pl-10 pr-4 py-2 text-sm bg-[#F3EFE8]/70 border border-[#E4DFD6] rounded-full focus:outline-none focus:border-[#3D4A3A] focus:bg-white transition placeholder:text-[#6B655C]/80"
            />
          </form>

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as Currency)}
              aria-label="Devise"
              className="hidden sm:block text-xs font-medium bg-transparent border border-[#E4DFD6] rounded-full px-2.5 py-1.5 text-[#171614] cursor-pointer focus:outline-none focus:border-[#3D4A3A]"
            >
              <option value="EUR">EUR €</option>
              <option value="GBP">GBP £</option>
              <option value="USD">USD $</option>
            </select>

            <button
              onClick={() => openCatalogWith({})}
              className="md:hidden p-2 rounded-full hover:bg-[#F3EFE8] transition cursor-pointer"
              aria-label="Rechercher"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={() => setActiveTab('account')}
              className="relative p-2 rounded-full hover:bg-[#F3EFE8] transition cursor-pointer"
              aria-label="Favoris"
              title="Favoris"
            >
              <Heart className="w-5 h-5" />
              {favorites.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#3D4A3A] text-white text-[10px] flex items-center justify-center font-medium">
                  {favorites.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('offers')}
              className="hidden sm:inline-flex relative p-2 rounded-full hover:bg-[#F3EFE8] transition cursor-pointer"
              aria-label="Offres"
              title="Offres et négociation"
            >
              <Handshake className="w-5 h-5" />
              {pendingOffers > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#B8A37E] text-[#171614] text-[10px] flex items-center justify-center font-semibold">
                  {pendingOffers}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('account')}
              className="hidden sm:inline-flex p-2 rounded-full hover:bg-[#F3EFE8] transition cursor-pointer"
              aria-label="Mon compte"
              title="Mon compte"
            >
              <User className="w-5 h-5" />
            </button>

            <button
              onClick={() => setActiveTab('cart')}
              className="relative p-2 rounded-full hover:bg-[#F3EFE8] transition cursor-pointer"
              aria-label="Panier"
              title="Panier"
            >
              <ShoppingBag className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#171614] text-white text-[10px] flex items-center justify-center font-medium">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Secondary navigation (desktop) */}
        <nav className="hidden md:flex items-center justify-between h-11 border-t border-[#E4DFD6]/70 text-xs tracking-wider uppercase">
          <div className="flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`relative py-2 transition cursor-pointer inline-flex items-center gap-1.5 ${
                  activeTab === item.id
                    ? 'text-[#171614] font-semibold'
                    : 'text-[#6B655C] hover:text-[#171614]'
                }`}
              >
                {item.id === 'sell' && <Sparkles className="w-3.5 h-3.5 text-[#3D4A3A]" />}
                {item.id === 'backoffice' && <ShieldCheck className="w-3.5 h-3.5 text-[#3D4A3A]" />}
                {item.id === 'docs' && <FileText className="w-3.5 h-3.5 text-[#3D4A3A]" />}
                {item.id === 'orders' && <Package className="w-3.5 h-3.5 text-[#3D4A3A]" />}
                {item.label}
                {activeTab === item.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#3D4A3A]" />
                )}
              </button>
            ))}
          </div>
          <span className="text-[11px] normal-case tracking-normal text-[#6B655C]">
            Double contrôle d’authenticité • Démo interactive
          </span>
        </nav>

        {/* Mobile gender selector */}
        <div className="flex lg:hidden items-center justify-between gap-2 pb-2.5">
          <div className="flex items-center gap-1">
            {genders.map((g) => (
              <button
                key={g.id}
                onClick={() => setGenderPref(g.id)}
                className={`px-3 py-1 rounded-full text-[11px] transition cursor-pointer ${
                  genderPref === g.id
                    ? 'bg-[#171614] text-[#FAF8F5] font-medium'
                    : 'bg-[#F3EFE8] text-[#6B655C]'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as Currency)}
              aria-label="Devise mobile"
              className="sm:hidden text-[11px] bg-[#F3EFE8] border border-[#E4DFD6] rounded-full px-2 py-1"
            >
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
              <option value="USD">USD</option>
            </select>
            <button
              onClick={() => setActiveTab('backoffice')}
              className="md:hidden text-[11px] px-2.5 py-1 rounded-full border border-[#E4DFD6] text-[#3D4A3A] font-medium"
            >
              Admin
            </button>
            <button
              onClick={() => setActiveTab('docs')}
              className="md:hidden text-[11px] px-2.5 py-1 rounded-full border border-[#E4DFD6] text-[#6B655C]"
            >
              PRD
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
