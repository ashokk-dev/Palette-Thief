/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Pipette } from 'lucide-react';
import Uploader from './components/Uploader';
import CanvasWorkspace from './components/CanvasWorkspace';
import PaletteDisplay from './components/PaletteDisplay';
import ExportPanel from './components/ExportPanel';
import PrivacyPolicy from './components/PrivacyPolicy';
import { ExtractedColor } from './utils/colorUtils';

function Home() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [colors, setColors] = useState<ExtractedColor[]>([]);

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-50 font-sans selection:bg-indigo-500/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Header */}
        <header className="flex flex-col items-center justify-center text-center mb-16 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-500/10 rounded-2xl ring-1 ring-indigo-500/20 mb-6 shadow-2xl shadow-indigo-500/10">
            <Pipette className="w-8 h-8 text-indigo-400" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-br from-white to-zinc-500">
            Palette Thief
          </h1>
          <p className="text-lg text-zinc-400 max-w-xl">
            Drop any UI screenshot to instantly extract its dominant color palette, typography styling, and generate ready-to-use CSS/Tailwind variables.
          </p>
        </header>

        {/* Main Content */}
        {!imageSrc ? (
          <Uploader onImageLoad={setImageSrc} />
        ) : (
          <div className="space-y-12 animate-in fade-in duration-700">
            
            <div className="flex justify-between items-end mb-4">
              <h2 className="text-xl font-semibold text-zinc-100">Workspace</h2>
              <button 
                onClick={() => {
                  setImageSrc(null);
                  setColors([]);
                }}
                className="text-sm text-zinc-400 hover:text-white transition-colors underline underline-offset-4"
              >
                Upload new image
              </button>
            </div>
            
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-8 w-full">
                <CanvasWorkspace imageSrc={imageSrc} onColorsExtracted={setColors} />
              </div>
              
              <div className="lg:col-span-4 w-full">
                <div className="sticky top-8">
                  {colors.length > 0 ? (
                    <PaletteDisplay colors={colors} />
                  ) : (
                    <div className="h-64 flex items-center justify-center border border-dashed border-zinc-800 rounded-xl text-zinc-500 bg-zinc-900/30">
                      Extracting colors...
                    </div>
                  )}
                </div>
              </div>
            </div>

            {colors.length > 0 && (
              <ExportPanel colors={colors} />
            )}
          </div>
        )}

        {/* Footer */}
        <footer className="mt-24 pb-8 text-center border-t border-white/5 pt-8">
          <Link to="/privacy-policy" className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors">
            Privacy Policy
          </Link>
        </footer>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      </Routes>
    </BrowserRouter>
  );
}
