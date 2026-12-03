import React from 'react';
import { BookOpen, Cpu, FileSpreadsheet, X, ArrowRight } from 'lucide-react';
import { AppModule } from '../types/electrical';

interface WelcomeModalProps {
  isOpen: boolean;
  onSelectModule: (module: AppModule) => void;
  onClose: () => void;
}

export const WelcomeModal: React.FC<WelcomeModalProps> = ({
  isOpen,
  onSelectModule,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04070D]/88 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-modal-title"
    >
      <div className="relative w-full max-w-4xl bg-[#0D1320] border border-slate-700/80 rounded-xl shadow-2xl overflow-hidden my-auto">
        {/* Subtle CAD Blueprint Header Strip */}
        <div className="relative cad-blueprint-grid border-b border-slate-800 px-6 py-7 sm:px-10 sm:py-9">
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana de bienvenida"
            className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-amber-400 tracking-wide mb-3">
              <span>NORMA IEC 60617 / AUTOCAD ELECTRICAL</span>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <span className="text-sky-400">MCOASAC ELECTRIC</span>
            </div>

            <h1
              id="welcome-modal-title"
              className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight [text-wrap:balance]"
            >
              Suite de Automatización y Simbología Eléctrica Industrial
            </h1>

            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Plataforma integral de ingeniería para consulta técnica normalizada, lectura de planos de fuerza y mando, y diseño interactivo de automatismos eléctricos con simulación en tiempo real.
            </p>

            {/* Author & Owner Highlight */}
            <div className="mt-6 pt-5 border-t border-slate-800/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs text-slate-400">Autor y Propietario Principal</p>
                <p className="text-base sm:text-lg font-semibold text-white tracking-wide">
                  Óscar Aníbal Mejía Castillo
                </p>
              </div>
              <div className="text-xs font-mono text-slate-400">
                <span>Automatización Industrial</span>
                <span className="mx-2 text-slate-600" aria-hidden="true">/</span>
                <span className="text-amber-400">Control Eléctrico</span>
              </div>
            </div>
          </div>
        </div>

        {/* Direct Access Modules */}
        <div className="p-6 sm:p-10 bg-[#0B101B]">
          <p className="text-xs font-mono text-slate-400 mb-4">
            Seleccione un módulo de trabajo para comenzar
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Button 1: Ver Simbologías */}
            <button
              type="button"
              onClick={() => onSelectModule('catalog')}
              className="group text-left flex flex-col justify-between p-5 rounded-lg bg-[#111929] border border-slate-700/80 hover:border-sky-500/80 hover:bg-[#141E32] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400 mb-4">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-semibold text-white group-hover:text-sky-300 transition-colors">
                  Ver Simbologías
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                  Catálogo técnico completo con símbolo IEC/AutoCAD, ilustración 3D del componente y función en tablero.
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between text-xs font-medium text-sky-400">
                <span>Abrir catálogo</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            {/* Button 2: Esquemas Eléctricos */}
            <button
              type="button"
              onClick={() => onSelectModule('schematics')}
              className="group text-left flex flex-col justify-between p-5 rounded-lg bg-[#111929] border border-slate-700/80 hover:border-amber-500/80 hover:bg-[#161E2E] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-4">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-semibold text-white group-hover:text-amber-300 transition-colors">
                  Esquemas Eléctricos
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                  Galería de planos normalizados en alta resolución con zoom y pantalla completa, incluyendo arranque directo.
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between text-xs font-medium text-amber-400">
                <span>Explorar planos</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            {/* Button 3: Dibujar Esquema (CAD / Simulador) */}
            <button
              type="button"
              onClick={() => onSelectModule('editor')}
              className="group text-left flex flex-col justify-between p-5 rounded-lg bg-blue-600/15 border border-blue-500/60 hover:border-blue-400 hover:bg-blue-600/25 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white mb-4">
                  <Cpu className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-semibold text-white group-hover:text-blue-200 transition-colors">
                  Dibujar Esquema (CAD / Simulador)
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Editor fluido tipo CADe SIMU con cuadrícula de trabajo, cableado de fuerza/mando y simulación activa en vivo.
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between text-xs font-medium text-blue-300">
                <span>Iniciar editor CAD</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
