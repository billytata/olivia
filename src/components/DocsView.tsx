import React, { useEffect, useState } from 'react';
import { Download, FileText } from 'lucide-react';

export function DocsView() {
  const [doc, setDoc] = useState<'PRD' | 'TRD'>('PRD');
  const [content, setContent] = useState<string>('Chargement du document…');

  useEffect(() => {
    let cancelled = false;
    setContent('Chargement du document…');
    fetch(`./docs/${doc}.md`)
      .then((res) => (res.ok ? res.text() : Promise.reject()))
      .then((txt) => {
        if (!cancelled) setContent(txt);
      })
      .catch(() => {
        if (!cancelled) setContent(`Impossible de charger ${doc}.md en mode hors ligne.`);
      });
    return () => {
      cancelled = true;
    };
  }, [doc]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fade-in">
      <div className="pb-6 border-b border-[#E4DFD6] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#3D4A3A] font-medium">
            Documentation Produit & Technique
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl mt-1">PRD & TRD — OLIVIA</h1>
        </div>
        <a
          href={`./docs/${doc}.md`}
          download
          className="border border-[#171614] px-4 py-2 text-xs uppercase tracking-[0.14em] inline-flex items-center gap-1.5 hover:bg-[#171614] hover:text-white transition"
        >
          <Download className="w-3.5 h-3.5" /> Télécharger {doc}.md
        </a>
      </div>

      <div className="mt-6 flex gap-2">
        {(['PRD', 'TRD'] as const).map((d) => (
          <button
            key={d}
            onClick={() => setDoc(d)}
            className={`px-5 py-2 text-xs uppercase tracking-[0.14em] rounded-full border inline-flex items-center gap-1.5 cursor-pointer ${
              doc === d ? 'bg-[#171614] text-white border-[#171614]' : 'bg-white border-[#E4DFD6] text-[#6B655C]'
            }`}
          >
            <FileText className="w-3.5 h-3.5" /> {d === 'PRD' ? 'Partie 1 — PRD' : 'Partie 2 — TRD'}
          </button>
        ))}
      </div>

      <div className="mt-6 border border-[#E4DFD6] bg-white p-5 sm:p-8 rounded-sm overflow-x-auto">
        <pre className="whitespace-pre-wrap break-words font-mono text-xs sm:text-[13px] leading-relaxed text-[#171614]/90">
          {content}
        </pre>
      </div>
    </div>
  );
}
