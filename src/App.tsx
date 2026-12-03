/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AppModule, SavedSchematicSlot } from './types/electrical';
import { WelcomeModal } from './components/WelcomeModal';
import { CatalogModule } from './components/CatalogModule';
import { SchematicsModule } from './components/SchematicsModule';
import { CadEditorModule } from './components/CadEditorModule';
import { Footer } from './components/Footer';

export default function App() {
  const [welcomeOpen, setWelcomeOpen] = useState(true);
  const [activeModule, setActiveModule] = useState<AppModule>('catalog');
  const [editorPreset, setEditorPreset] = useState<'dol' | 'reversing'>('dol');
  const [customSlots, setCustomSlots] = useState<SavedSchematicSlot[]>([]);

  const handleSelectFromWelcome = (mod: AppModule) => {
    setActiveModule(mod);
    setWelcomeOpen(false);
  };

  const handleOpenInEditor = (preset: 'dol' | 'reversing' = 'dol') => {
    setEditorPreset(preset);
    setActiveModule('editor');
  };

  const handleSaveToGallery = (slot: SavedSchematicSlot) => {
    setCustomSlots((prev) => [slot, ...prev.slice(0, 2)]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#080C14] text-slate-100">
      {/* Top Navigation Bar (Strict 3-Zone Contract) */}
      <header className="sticky top-0 z-30 bg-[#0A0F1A]/95 backdrop-blur-md border-b border-slate-800/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => setWelcomeOpen(true)}
            className="text-sm sm:text-base font-display font-bold tracking-tight text-white hover:text-sky-300 transition-colors whitespace-nowrap shrink-0 truncate max-w-[210px] sm:max-w-none"
          >
            MCOASAC · Suite Eléctrica
          </button>

          {/* Zone 2: Concise Single-line Nav Links */}
          <nav
            aria-label="Módulos principales"
            className="flex items-center gap-4 sm:gap-7 text-xs sm:text-sm font-medium"
          >
            <button
              type="button"
              onClick={() => setActiveModule('catalog')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                activeModule === 'catalog'
                  ? 'border-sky-400 text-white'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Simbologías
            </button>
            <button
              type="button"
              onClick={() => setActiveModule('schematics')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                activeModule === 'schematics'
                  ? 'border-amber-400 text-white'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Esquemas
            </button>
            <button
              type="button"
              onClick={() => setActiveModule('editor')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                activeModule === 'editor'
                  ? 'border-blue-500 text-white'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Editor CAD
            </button>
          </nav>

          {/* Zone 3: Primary Action */}
          <div className="hidden sm:flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setWelcomeOpen(true)}
              className="px-4 py-1.5 rounded-lg bg-[#111929] border border-slate-700 hover:border-sky-500 text-xs font-medium text-slate-200 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Inicio
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Workspace */}
      <main className="flex-1">
        {activeModule === 'catalog' && <CatalogModule />}
        {activeModule === 'schematics' && (
          <SchematicsModule
            customSlots={customSlots}
            onOpenInEditor={handleOpenInEditor}
            onNavigateModule={setActiveModule}
          />
        )}
        {activeModule === 'editor' && (
          <CadEditorModule
            initialPreset={editorPreset}
            onSaveToGallery={handleSaveToGallery}
          />
        )}
      </main>

      {/* Persistent Engineering Footer */}
      <Footer />

      {/* Welcome Splash Modal */}
      <WelcomeModal
        isOpen={welcomeOpen}
        onSelectModule={handleSelectFromWelcome}
        onClose={() => setWelcomeOpen(false)}
      />
    </div>
  );
}
