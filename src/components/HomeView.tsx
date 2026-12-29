import React from 'react';
import { ArrowRight, ShieldCheck, Sparkles, Clock, Lock } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';
import { BRANDS } from '../data/seed';
import { Product } from '../types';

function CarouselSection({
  title,
  subtitle,
  items,
  onSeeAll,
}: {
  title: string;
  subtitle: string;
  items: Product[];
  onSeeAll: () => void;
}) {
  if (items.length === 0) return null;
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 sm:mt-20">
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#3D4A3A] font-medium">{subtitle}</p>
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#171614] mt-1">{title}</h2>
        </div>
        <button
          onClick={onSeeAll}
          className="text-xs uppercase tracking-[0.16em] text-[#171614] inline-flex items-center gap-1.5 border-b border-[#171614] pb-0.5 hover:text-[#3D4A3A] hover:border-[#3D4A3A] transition shrink-0 cursor-pointer"
        >
          Voir tout <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="flex gap-5 overflow-x-auto no-scrollbar pb-3 -mx-4 px-4 sm:mx-0 sm:px-0">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} compact />
        ))}
      </div>
    </section>
  );
}

export function HomeView() {
  const {
    products,
    genderPref,
    openCatalogWith,
    setActiveTab,
    articles,
    closets,
    setSelectedArticle,
  } = useStore();

  const liveProducts = products.filter((p) => p.status === 'live');
  const genderFiltered =
    genderPref === 'all'
      ? liveProducts
      : liveProducts.filter((p) => p.gender === genderPref || p.gender === 'unisexe');

  const news = genderFiltered.filter((p) => p.isNew);
  const trending = genderFiltered.filter((p) => p.isTrending);
  const picks = genderFiltered.filter((p) => p.isEditorPick);
  const forYou = [...genderFiltered].reverse();

  return (
    <div className="animate-fade-in">
      {/* Hero Campaign */}
      <section className="relative bg-[#171614] text-[#FAF8F5] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px] lg:min-h-[560px]">
          <div className="lg:col-span-5 flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-12 lg:py-16 relative z-10 bg-gradient-to-b from-[#171614] via-[#171614] to-[#23261F]">
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#B8A37E] mb-4 inline-flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" /> Édition Paris · Seconde Main de Luxe
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.05] font-medium">
              L’élégance iconique, authentifiée avec exigence.
            </h1>
            <p className="text-sm sm:text-base text-[#FAF8F5]/75 mt-5 max-w-md leading-relaxed">
              Achetez et vendez des pièces de grandes maisons entre particuliers et vendeurs professionnels.
              Double contrôle physique à l’entrepôt et expédition sous 2 jours ouvrés après validation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => openCatalogWith({})}
                className="bg-[#FAF8F5] text-[#171614] px-6 py-3 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#B8A37E] transition cursor-pointer inline-flex items-center gap-2"
              >
                Explorer le catalogue <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setActiveTab('sell')}
                className="border border-[#FAF8F5]/40 text-[#FAF8F5] px-6 py-3 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#FAF8F5]/10 transition cursor-pointer"
              >
                Vendre une pièce
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 relative min-h-[300px] lg:min-h-full">
            <img
              src="./images/hero-editorial.jpg"
              alt="Campagne éditoriale OLIVIA"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171614]/40 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#171614]/35" />
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-[#E4DFD6] bg-[#F3EFE8]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#3D4A3A] shrink-0" />
            <div>
              <p className="text-xs uppercase tracking-[0.14em] font-semibold">Double contrôle expert</p>
              <p className="text-xs text-[#6B655C]">Authenticité, qualité puis conformité</p>
            </div>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-3">
            <Clock className="w-5 h-5 text-[#3D4A3A] shrink-0" />
            <div>
              <p className="text-xs uppercase tracking-[0.14em] font-semibold">Expédié sous 2 jours ouvrés</p>
              <p className="text-xs text-[#6B655C]">Emballage atelier après validation</p>
            </div>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-3">
            <Lock className="w-5 h-5 text-[#3D4A3A] shrink-0" />
            <div>
              <p className="text-xs uppercase tracking-[0.14em] font-semibold">Paiement en séquestre</p>
              <p className="text-xs text-[#6B655C]">3-D Secure & fonds protégés jusqu’à réception</p>
            </div>
          </div>
        </div>
      </section>

      {/* Carousels */}
      <CarouselSection
        title="Nouveautés"
        subtitle="Arrivages récents"
        items={news}
        onSeeAll={() => openCatalogWith({ newOnly: true })}
      />

      <CarouselSection
        title="En vogue"
        subtitle="Pièces les plus suivies"
        items={trending}
        onSeeAll={() => openCatalogWith({ trendingOnly: true })}
      />

      {/* Must-have brands */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-20">
        <div className="border-y border-[#E4DFD6] py-10">
          <p className="text-center text-[11px] uppercase tracking-[0.22em] text-[#6B655C] mb-6">
            Marques incontournables
          </p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            {BRANDS.map((brand) => (
              <button
                key={brand}
                onClick={() => openCatalogWith({ brand })}
                className="font-editorial text-xl sm:text-2xl text-[#171614]/80 hover:text-[#3D4A3A] transition cursor-pointer"
              >
                {brand}
              </button>
            ))}
          </div>
        </div>
      </section>

      <CarouselSection
        title="Coups de cœur"
        subtitle="Sélection éditoriale"
        items={picks}
        onSeeAll={() => openCatalogWith({ editorPickOnly: true })}
      />

      {/* Celebrity Wardrobe Sales */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-24">
        <div className="mb-8">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#3D4A3A] font-medium">
            Capsules exclusives
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl mt-1">Ventes de dressing de personnalités</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {closets.map((closet) => (
            <div
              key={closet.id}
              onClick={() => openCatalogWith({ closetProductIds: closet.productIds })}
              className="group relative overflow-hidden rounded-sm border border-[#E4DFD6] bg-white cursor-pointer"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#F3EFE8]">
                <img
                  src={closet.image}
                  alt={closet.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#6B655C]">{closet.role}</p>
                <h3 className="font-editorial text-2xl sm:text-3xl mt-1">{closet.name}</h3>
                <p className="text-sm text-[#6B655C] mt-2">{closet.tagline}</p>
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] mt-4 border-b border-[#171614] pb-0.5 group-hover:text-[#3D4A3A] group-hover:border-[#3D4A3A]">
                  Découvrir le dressing <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CarouselSection
        title="Pour vous"
        subtitle={genderPref === 'all' ? 'Recommandations' : `Sélection ${genderPref}`}
        items={forYou}
        onSeeAll={() => openCatalogWith({})}
      />

      {/* Editorial Journal */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-24">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#3D4A3A] font-medium">
              Le Magazine OLIVIA
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl mt-1">Journal éditorial</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((article) => (
            <article
              key={article.id}
              onClick={() => setSelectedArticle(article)}
              className="group border border-[#E4DFD6] bg-white rounded-sm overflow-hidden cursor-pointer flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#F3EFE8]">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#3D4A3A] font-semibold">
                  {article.tag}
                </span>
                <h3 className="font-editorial text-2xl mt-2 leading-snug group-hover:text-[#3D4A3A] transition">
                  {article.title}
                </h3>
                <p className="text-sm text-[#6B655C] mt-2 line-clamp-3 flex-1">{article.excerpt}</p>
                <span className="mt-4 text-xs uppercase tracking-[0.14em] inline-flex items-center gap-1.5 text-[#171614]">
                  Lire l’article <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
