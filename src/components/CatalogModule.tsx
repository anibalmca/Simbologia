import React, { useMemo, useState } from 'react';
import { Search, X, Info, Wrench, Layers } from 'lucide-react';
import { CATALOG_COMPONENTS, CATALOG_SECTIONS } from '../data/catalogData';
import { CatalogComponentItem, CatalogSectionId } from '../types/electrical';
import { IecSymbolSvg } from './svg/IecSymbolSvg';
import { Physical3DSvg } from './svg/Physical3DSvg';

export const CatalogModule: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSectionFilter, setActiveSectionFilter] = useState<CatalogSectionId | 'all'>('all');
  const [selectedItem, setSelectedItem] = useState<CatalogComponentItem | null>(null);

  const filteredComponents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOG_COMPONENTS.filter((item) => {
      const matchesSection =
        activeSectionFilter === 'all' || item.sectionId === activeSectionFilter;
      if (!matchesSection) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.shortCode.toLowerCase().includes(q) ||
        item.iecRef.toLowerCase().includes(q) ||
        item.whatIsIt.toLowerCase().includes(q) ||
        item.panelPurpose.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, activeSectionFilter]);

  const sectionsToRender = useMemo(() => {
    return CATALOG_SECTIONS.filter((sec) => {
      if (activeSectionFilter !== 'all' && sec.id !== activeSectionFilter) return false;
      return filteredComponents.some((c) => c.sectionId === sec.id);
    });
  }, [activeSectionFilter, filteredComponents]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header & Search Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-800">
        <div>
          <div className="text-xs font-mono text-amber-400 mb-2">
            NORMATIVA IEC 60617 · ESTILO CADe SIMU
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Catálogo Técnico de Simbología Eléctrica Industrial
          </h2>
          <p className="mt-2 text-sm text-slate-400 max-w-2xl">
            Cada tarjeta muestra en su parte superior el componente físico real de tablero y en su parte inferior el símbolo normalizado CADe SIMU / IEC. Haga clic sobre cualquier componente para ver su definición y función.
          </p>
        </div>

        {/* Quick Search Input */}
        <div className="w-full lg:w-96 shrink-0">
          <label htmlFor="catalog-search" className="sr-only">
            Buscar componente o norma IEC
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="catalog-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar contactor, ITM, relé, KM1, IEC..."
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#0F1623] border border-slate-700 rounded-lg text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpiar búsqueda"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Section Filter Tabs */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setActiveSectionFilter('all')}
          className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
            activeSectionFilter === 'all'
              ? 'bg-blue-600 border-blue-500 text-white'
              : 'bg-[#0F1623] border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
          }`}
        >
          Todas las Secciones ({CATALOG_COMPONENTS.length})
        </button>
        {CATALOG_SECTIONS.map((sec) => (
          <button
            key={sec.id}
            type="button"
            onClick={() => setActiveSectionFilter(sec.id)}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
              activeSectionFilter === sec.id
                ? 'bg-blue-600 border-blue-500 text-white'
                : 'bg-[#0F1623] border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
            }`}
          >
            {sec.number}. {sec.title}
          </button>
        ))}
      </div>

      {/* Empty Search State */}
      {sectionsToRender.length === 0 ? (
        <div className="mt-12 p-10 text-center bg-[#0D1320] border border-slate-800 rounded-xl">
          <p className="text-base font-medium text-slate-200">
            No se encontraron componentes para "{searchQuery}"
          </p>
          <p className="mt-1 text-sm text-slate-400">
            Intente buscar por nombre (ej. Contactor, Guardamotor, Pulsador) o código (KM1, Q1, F2).
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveSectionFilter('all');
            }}
            className="mt-4 px-4 py-2 text-xs font-medium bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors"
          >
            Mostrar todo el catálogo
          </button>
        </div>
      ) : (
        <div className="mt-10 space-y-16">
          {sectionsToRender.map((section) => {
            const items = filteredComponents.filter((c) => c.sectionId === section.id);
            return (
              <section key={section.id} aria-labelledby={`sec-${section.id}`}>
                {/* Large Clear Section Header Above Each Group */}
                <div className="mb-7 pb-4 border-b border-slate-800 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <div className="text-xs font-mono text-sky-400 mb-1">
                      SECCIÓN {section.number}
                    </div>
                    <h3
                      id={`sec-${section.id}`}
                      className="text-2xl sm:text-3xl font-bold text-white tracking-tight"
                    >
                      {section.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">{section.subtitle}</p>
                  </div>
                  <span className="text-xs font-mono text-slate-400 whitespace-nowrap">
                    {items.length} componentes
                  </span>
                </div>

                {/* Strict 3-Column Square Grid on Desktop, responsive on mobile/tablet */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      className="group text-left bg-[#0F1623] border border-slate-800 hover:border-blue-500 rounded-xl overflow-hidden transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 flex flex-col"
                    >
                      {/* Top-to-Bottom Dual Showcase inside Square Card */}
                      <div className="flex flex-col w-full">
                        {/* Top Half: Realistic Physical Industrial Component */}
                        <div className="relative h-44 bg-gradient-to-b from-[#172133] to-[#0E1523] border-b border-slate-800 p-3 flex items-center justify-center">
                          <span className="absolute top-2.5 left-3 text-[10px] font-mono text-amber-400/90">
                            Componente Físico Real
                          </span>
                          <span className="absolute top-2.5 right-3 text-[10px] font-mono text-slate-400">
                            {item.shortCode}
                          </span>
                          <Physical3DSvg
                            componentId={item.id}
                            className="w-full h-full max-h-34 transition-transform duration-150 group-hover:scale-105"
                          />
                        </div>

                        {/* Bottom Half: Exact Normalized CADe SIMU / IEC Symbol */}
                        <div className="relative h-40 cad-blueprint-grid border-b border-slate-800 p-3 flex items-center justify-center">
                          <span className="absolute top-2 left-3 text-[10px] font-mono text-sky-400/90">
                            Símbolo CADe SIMU / IEC
                          </span>
                          <span className="absolute bottom-2 right-3 text-[10px] font-mono text-slate-400">
                            {item.terminals}
                          </span>
                          <IecSymbolSvg
                            componentId={item.id}
                            className="w-full h-full max-h-30 transition-transform duration-150 group-hover:scale-105"
                          />
                        </div>
                      </div>

                      {/* Card Footer Title */}
                      <div className="p-4 flex-1 flex flex-col justify-between w-full bg-[#0C121E]">
                        <h4 className="text-base font-semibold text-slate-100 group-hover:text-sky-300 transition-colors leading-snug">
                          {item.name}
                        </h4>
                        <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                          <span className="font-mono truncate">{item.iecRef}</span>
                          <span className="text-amber-400 font-medium whitespace-nowrap ml-2 group-hover:underline">
                            ¿Qué es y para qué sirve?
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Technical Detail Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-modal-title"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-3xl bg-[#0D1320] border border-slate-700 rounded-xl shadow-2xl overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-6 py-4 bg-[#111929] border-b border-slate-800 flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-mono text-slate-400 flex flex-wrap items-center gap-2">
                  <span className="text-sky-400 font-semibold">{selectedItem.shortCode}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedItem.iecRef}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-amber-400">Bornes: {selectedItem.terminals}</span>
                </div>
                <h3 id="detail-modal-title" className="mt-1 text-xl font-bold text-white">
                  {selectedItem.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Cerrar ficha técnica"
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Dual Visual Split */}
            <div className="grid grid-cols-1 sm:grid-cols-2 border-b border-slate-800">
              <div className="bg-gradient-to-b from-[#172133] to-[#0E1523] p-6 flex flex-col items-center justify-center border-b sm:border-b-0 sm:border-r border-slate-800">
                <span className="text-xs font-mono text-amber-400 mb-2">
                  Componente Físico Real de Tablero
                </span>
                <div className="w-48 h-40">
                  <Physical3DSvg componentId={selectedItem.id} />
                </div>
              </div>
              <div className="cad-blueprint-grid p-6 flex flex-col items-center justify-center">
                <span className="text-xs font-mono text-sky-400 mb-2">
                  Símbolo Normalizado CADe SIMU / IEC
                </span>
                <div className="w-48 h-40">
                  <IecSymbolSvg componentId={selectedItem.id} />
                </div>
              </div>
            </div>

            {/* Technical Explanation */}
            <div className="p-6 space-y-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-sky-400 mb-1.5">
                  <Info className="w-4 h-4" />
                  <span>QUÉ ES ESTE COMPONENTE</span>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {selectedItem.whatIsIt}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800">
                <div className="flex items-center gap-2 text-xs font-mono text-amber-400 mb-1.5">
                  <Wrench className="w-4 h-4" />
                  <span>PARA QUÉ SIRVE EN UN TABLERO DE AUTOMATIZACIÓN INDUSTRIAL</span>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {selectedItem.panelPurpose}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-1.5">
                  <Layers className="w-4 h-4" />
                  <span>NOTAS DE INGENIERÍA Y MONTAJE</span>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {selectedItem.technicalNotes}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
