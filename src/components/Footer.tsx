import React, { useEffect, useState } from 'react';
import { ShieldCheck, Globe, Download, FileText, RotateCcw } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function Footer() {
  const { setActiveTab, resetDemo, pushToast } = useStore();
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) {
      pushToast(
        'Sur mobile/desktop : menu du navigateur → « Installer OLIVIA » ou « Ajouter à l’écran d’accueil ».',
        'info'
      );
      return;
    }
    await installPrompt.prompt();
    setInstallPrompt(null);
  };

  return (
    <footer className="bg-[#171614] text-[#FAF8F5] mt-20 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <p className="font-editorial text-3xl tracking-[0.22em] font-semibold">OLIVIA</p>
          <p className="text-sm text-[#FAF8F5]/70 mt-3 leading-relaxed">
            Marketplace C2C/B2C de mode de luxe de seconde main avec double contrôle physique d’authenticité.
            Marché initial : France (EUR, FR) — extensible multi-pays et multi-devises.
          </p>
          <div className="mt-5 flex items-center gap-2 text-xs text-[#B8A37E]">
            <ShieldCheck className="w-4 h-4" />
            <span>Expédition sous 2 jours ouvrés après validation</span>
          </div>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.18em] text-[#B8A37E] mb-4">Navigation</h4>
          <ul className="space-y-2.5 text-sm text-[#FAF8F5]/75">
            <li>
              <button onClick={() => setActiveTab('catalog')} className="hover:text-white cursor-pointer">
                Catalogue & Filtres
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('sell')} className="hover:text-white cursor-pointer">
                Vendre / Smart Listing
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('offers')} className="hover:text-white cursor-pointer">
                Offres & Négociation
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('orders')} className="hover:text-white cursor-pointer">
                Suivi & Authentification
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('backoffice')} className="hover:text-white cursor-pointer">
                Back-office Admin
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.18em] text-[#B8A37E] mb-4">Spécifications</h4>
          <ul className="space-y-2.5 text-sm text-[#FAF8F5]/75">
            <li>
              <button
                onClick={() => setActiveTab('docs')}
                className="hover:text-white inline-flex items-center gap-1.5 cursor-pointer"
              >
                <FileText className="w-4 h-4" /> Consulter PRD & TRD
              </button>
            </li>
            <li>
              <a href="./docs/PRD.md" download className="hover:text-white">
                Télécharger PRD.md
              </a>
            </li>
            <li>
              <a href="./docs/TRD.md" download className="hover:text-white">
                Télécharger TRD.md
              </a>
            </li>
            <li>
              <button
                onClick={handleInstall}
                className="hover:text-white inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-4 h-4" /> Installer l’app (PWA)
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.18em] text-[#B8A37E] mb-4">Application démo</h4>
          <p className="text-xs text-[#FAF8F5]/65 leading-relaxed">
            Application web progressive multi-plateforme (Web, iOS, Android, Desktop). Les données, paiements 3-D
            Secure, scan IA et barèmes affichés sont des simulations locales : les valeurs tarifaires et SLA
            officiels d’OLIVIA sont marqués « à définir » dans le PRD/TRD.
          </p>
          <button
            onClick={resetDemo}
            className="mt-4 inline-flex items-center gap-1.5 text-xs border border-[#FAF8F5]/25 rounded-full px-3.5 py-2 hover:bg-[#FAF8F5]/10 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Réinitialiser la démo
          </button>
        </div>
      </div>

      <div className="border-t border-[#FAF8F5]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#FAF8F5]/55">
          <span>© OLIVIA — Mode de luxe de seconde main</span>
          <span className="inline-flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5" /> France · EUR / GBP / USD
          </span>
        </div>
      </div>
    </footer>
  );
}
