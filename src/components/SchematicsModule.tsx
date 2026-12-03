import React, { useState } from 'react';
import { ZoomIn, ZoomOut, Maximize2, RotateCcw, X, FolderPlus, FileCheck2 } from 'lucide-react';
import { DirectStartSchematicSvg } from './DirectStartSchematicSvg';
import { AppModule, SavedSchematicSlot } from '../types/electrical';

interface SchematicsModuleProps {
  customSlots: SavedSchematicSlot[];
  onOpenInEditor: (preset?: 'dol' | 'reversing') => void;
  onNavigateModule: (module: AppModule) => void;
}

const FUTURE_SLOTS: SavedSchematicSlot[] = [
  {
    id: 'slot-el-002',
    code: 'EL-002',
    title: 'Slot disponible para próximos planos',
    subtitle: 'Espacio reservado para esquema de Inversión de Giro o Estrella-Triángulo.',
    standard: 'IEC 60617',
    isAvailableSlot: true,
  },
  {
    id: 'slot-el-003',
    code: 'EL-003',
    title: 'Slot disponible para próximos planos',
    subtitle: 'Espacio reservado para arranque secuencial de bombas alternadas.',
    standard: 'IEC 60617',
    isAvailableSlot: true,
  },
  {
    id: 'slot-el-004',
    code: 'EL-004',
    title: 'Slot disponible para próximos planos',
    subtitle: 'Espacio reservado para tablero de control con PLC y variador VFD.',
    standard: 'IEC 60617',
    isAvailableSlot: true,
  },
];

export const SchematicsModule: React.FC<SchematicsModuleProps> = ({
  customSlots,
  onOpenInEditor,
}) => {
  const [zoom, setZoom] = useState(1);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);

  const handleZoomIn = () => setZoom((z) => Math.min(2.2, Number((z + 0.2).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(0.6, Number((z - 0.2).toFixed(2))));
  const handleResetZoom = () => setZoom(1);

  const displaySlots = FUTURE_SLOTS.map((slot, index) => customSlots[index] ?? slot);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="text-xs font-mono text-amber-400 mb-2">
            GALERÍA TÉCNICA DE INGENIERÍA · ALTA RESOLUCIÓN
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Esquemas Eléctricos Guardados
          </h2>
          <p className="mt-2 text-sm text-slate-400 max-w-2xl">
            Planos unifilares y multifilares normalizados bajo IEC 60617 con circuitos de fuerza, mando, protección térmica y señalización.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenInEditor('dol')}
            className="px-4 py-2 text-xs font-medium bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            Simular este circuito en Editor CAD
          </button>
        </div>
      </div>

      {/* Featured Blueprint Card: EL-001 */}
      <div className="mt-8 bg-[#0D1320] border border-slate-800 rounded-xl overflow-hidden">
        {/* Blueprint Toolbar */}
        <div className="px-5 py-3.5 bg-[#111929] border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <FileCheck2 className="w-5 h-5 text-sky-400 shrink-0" />
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                <span className="text-amber-400 font-semibold">EL-001</span>
                <span aria-hidden="true">·</span>
                <span>IEC 60617</span>
                <span aria-hidden="true">·</span>
                <span>400V / 220V</span>
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-white truncate">
                Arranque Directo de Motor Trifásico (Fuerza y Mando)
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleZoomOut}
              aria-label="Alejar plano"
              className="p-2 rounded-lg bg-[#0B101B] border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="px-2.5 text-xs font-mono text-slate-300 min-w-[54px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={handleZoomIn}
              aria-label="Acercar plano"
              className="p-2 rounded-lg bg-[#0B101B] border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleResetZoom}
              aria-label="Restablecer zoom"
              className="p-2 rounded-lg bg-[#0B101B] border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setFullscreenOpen(true)}
              className="ml-1 px-3 py-2 rounded-lg bg-blue-600/20 border border-blue-500/50 text-blue-300 hover:bg-blue-600/30 hover:text-white text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Pantalla Completa</span>
            </button>
          </div>
        </div>

        {/* Interactive Zoomable Blueprint Viewport */}
        <div className="overflow-auto bg-[#060C18] p-4 sm:p-6 max-h-[620px]">
          <div
            style={{
              width: `${zoom * 100}%`,
              minWidth: '680px',
              transition: 'width 150ms ease-out',
            }}
            className="mx-auto"
          >
            <DirectStartSchematicSvg className="w-full h-auto rounded shadow-xl" />
          </div>
        </div>

        {/* Technical Breakdown Strip */}
        <div className="px-5 py-4 bg-[#0B101B] border-t border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-300">
          <div>
            <span className="font-mono text-sky-400 block mb-1">CIRCUITO DE POTENCIA</span>
            Alimentación L1-L2-L3 + PE, disyuntor Q1, contactor principal KM1 (polos 1-2, 3-4, 5-6), relé térmico F2 y motor M1.
          </div>
          <div>
            <span className="font-mono text-amber-400 block mb-1">CIRCUITO DE MANDO</span>
            Protección Q2, contacto térmico NC F2 (95-96), paro S0 (1-2), marcha S1 (3-4) con auto-retención KM1 (13-14) y bobina A1-A2.
          </div>
          <div>
            <span className="font-mono text-emerald-400 block mb-1">SEÑALIZACIÓN DE ESTADO</span>
            Piloto verde H1 conectado en paralelo a KM1 para indicar marcha, y piloto ámbar H2 en contacto 97-98 de F2 para alarma de sobrecarga.
          </div>
        </div>
      </div>

      {/* Reserved & Custom Saved Schematic Slots */}
      <div className="mt-10">
        <h3 className="text-lg font-semibold text-white mb-4">
          Repositorio de Planos y Slots Preparados
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {displaySlots.map((slot) => (
            <div
              key={slot.id}
              className="bg-[#0D1320] border border-dashed border-slate-700/90 rounded-xl p-5 flex flex-col justify-between min-h-[210px]"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-slate-500 mb-3">
                  <span className="text-amber-400/90">{slot.code}</span>
                  <span>{slot.standard}</span>
                </div>
                <div className="h-24 cad-blueprint-grid border border-slate-800 rounded-lg flex flex-col items-center justify-center mb-4 px-3 text-center">
                  <FolderPlus className="w-6 h-6 text-slate-500 mb-1.5" />
                  <span className="text-xs font-mono text-slate-400">
                    {slot.isAvailableSlot ? 'Slot disponible para próximos planos' : `${slot.components?.length ?? 0} componentes guardados`}
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-slate-200">{slot.title}</h4>
                <p className="mt-1 text-xs text-slate-400 leading-relaxed">{slot.subtitle}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-800/80 flex justify-end">
                <button
                  type="button"
                  onClick={() => onOpenInEditor('reversing')}
                  className="text-xs font-medium text-sky-400 hover:text-sky-300 transition-colors"
                >
                  Diseñar plano en Editor CAD →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Schematic Modal */}
      {fullscreenOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#04070D]/95 flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Visor de plano en pantalla completa"
        >
          <div className="px-6 py-3.5 bg-[#0D1320] border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-amber-400">EL-001</span>
              <span className="text-sm sm:text-base font-semibold text-white">
                Arranque Directo de Motor Trifásico (Fuerza y Mando)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleZoomOut}
                className="p-2 rounded-lg bg-[#111929] border border-slate-700 text-slate-200 hover:text-white"
                aria-label="Alejar"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-slate-300 min-w-[48px] text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={handleZoomIn}
                className="p-2 rounded-lg bg-[#111929] border border-slate-700 text-slate-200 hover:text-white"
                aria-label="Acercar"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setFullscreenOpen(false)}
                className="ml-2 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-medium flex items-center gap-1.5"
              >
                <X className="w-4 h-4" />
                <span>Cerrar</span>
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-auto p-4 sm:p-8 flex items-start justify-center">
            <div style={{ width: `${zoom * 100}%`, maxWidth: '1500px', minWidth: '820px' }}>
              <DirectStartSchematicSvg className="w-full h-auto rounded-lg shadow-2xl" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
