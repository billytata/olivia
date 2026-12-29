import React from 'react';
import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function EditorialModal() {
  const { selectedArticle, setSelectedArticle } = useStore();
  if (!selectedArticle) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#171614]/55 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={() => setSelectedArticle(null)}
    >
      <article
        className="bg-[#FAF8F5] w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-sm border border-[#E4DFD6] animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-center justify-between px-5 py-3.5 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E4DFD6]">
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#3D4A3A] font-medium">
            Journal OLIVIA · {selectedArticle.tag}
          </span>
          <button
            onClick={() => setSelectedArticle(null)}
            className="p-1.5 rounded-full hover:bg-[#F3EFE8] cursor-pointer"
            aria-label="Fermer l'article"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <img src={selectedArticle.image} alt={selectedArticle.title} className="w-full h-64 object-cover" />
        <div className="p-6 sm:p-8 space-y-4">
          <h2 className="font-editorial text-3xl sm:text-4xl leading-tight">{selectedArticle.title}</h2>
          <p className="text-sm text-[#6B655C] italic">{selectedArticle.excerpt}</p>
          <div className="border-t border-[#E4DFD6] pt-4 space-y-3 text-sm leading-relaxed text-[#171614]/85">
            {selectedArticle.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
