import React from 'react';
import { ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="sticky bottom-0 z-30 bg-[#0A0F1A]/95 backdrop-blur-md border-t border-slate-800/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-2.5">
        <div className="text-xs sm:text-sm text-slate-300 text-center sm:text-left">
          <span className="text-slate-400">Desarrollado y dirigido por </span>
          <strong className="text-white font-semibold">Óscar Aníbal Mejía Castillo</strong>
          <span className="hidden md:inline text-slate-600 mx-2" aria-hidden="true">·</span>
          <span className="hidden md:inline font-mono text-xs text-amber-400">MCOASAC Electric</span>
        </div>

        <a
          href="https://mcoasacelectric.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <span>Ir a la Página Principal</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </footer>
  );
};
