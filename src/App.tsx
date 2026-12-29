import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { MobileNav } from './components/MobileNav';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { CatalogView } from './components/CatalogView';
import { SellView } from './components/SellView';
import { OffersView } from './components/OffersView';
import { CartCheckoutView } from './components/CartCheckoutView';
import { OrdersView } from './components/OrdersView';
import { AccountView } from './components/AccountView';
import { BackOfficeView } from './components/BackOfficeView';
import { DocsView } from './components/DocsView';
import { ProductModal } from './components/ProductModal';
import { EditorialModal } from './components/EditorialModal';

function ToastHost() {
  const { toasts } = useStore();
  if (toasts.length === 0) return null;
  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 z-50 flex flex-col gap-2 max-w-sm">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`px-4 py-3 text-xs rounded-sm shadow-lg border animate-fade-in ${
            t.type === 'error'
              ? 'bg-red-900 text-white border-red-700'
              : t.type === 'info'
                ? 'bg-[#171614] text-[#FAF8F5] border-[#3D4A3A]'
                : 'bg-[#3D4A3A] text-[#FAF8F5] border-[#2C362A]'
          }`}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}

function AppShell() {
  const { activeTab } = useStore();

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#171614]">
      <Header />
      <main className="flex-1">
        {activeTab === 'home' && <HomeView />}
        {activeTab === 'catalog' && <CatalogView />}
        {activeTab === 'sell' && <SellView />}
        {activeTab === 'offers' && <OffersView />}
        {activeTab === 'cart' && <CartCheckoutView />}
        {activeTab === 'orders' && <OrdersView />}
        {activeTab === 'account' && <AccountView />}
        {activeTab === 'backoffice' && <BackOfficeView />}
        {activeTab === 'docs' && <DocsView />}
      </main>
      <Footer />
      <MobileNav />
      <ProductModal />
      <EditorialModal />
      <ToastHost />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}
