import React from 'react';
import { Home, Search, PlusCircle, Package, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ViewTab } from '../types';

export function MobileNav() {
  const { activeTab, setActiveTab } = useStore();

  const items: { id: ViewTab; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Accueil', icon: <Home className="w-5 h-5" /> },
    { id: 'catalog', label: 'Explorer', icon: <Search className="w-5 h-5" /> },
    { id: 'sell', label: 'Vendre', icon: <PlusCircle className="w-5 h-5" /> },
    { id: 'orders', label: 'Suivi', icon: <Package className="w-5 h-5" /> },
    { id: 'account', label: 'Compte', icon: <User className="w-5 h-5" /> },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-t border-[#E4DFD6] pb-safe">
      <div className="grid grid-cols-5 h-14">
        {items.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex flex-col items-center justify-center gap-0.5 text-[10px] tracking-wide transition cursor-pointer ${
                active ? 'text-[#3D4A3A] font-semibold' : 'text-[#6B655C]'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
