import React, { useState } from 'react';
import { ExtractedColor } from '../utils/colorUtils';
import { Copy, Check } from 'lucide-react';

interface PaletteDisplayProps {
  colors: ExtractedColor[];
}

export default function PaletteDisplay({ colors }: PaletteDisplayProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopy = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  const getWcagBadge = (contrast: number) => {
    if (contrast >= 7) return <span className="bg-green-500/10 text-green-400 border border-green-500/20 px-2 py-0.5 rounded text-[10px] font-bold select-text">AAA</span>;
    if (contrast >= 4.5) return <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded text-[10px] font-bold select-text">AA</span>;
    return <span className="bg-red-500/10 text-red-400 border border-red-500/20 px-2 py-0.5 rounded text-[10px] font-bold select-text">FAIL</span>;
  };

  if (!colors || colors.length === 0) return null;

  return (
    <div className="w-full">
      <h2 className="text-xl font-semibold text-zinc-100 mb-6 flex items-center gap-2">
        Extracted Palette
      </h2>
      
      <div className="grid grid-cols-2 gap-4">
        {colors.map((color, idx) => (
          <div 
            key={`${color.hex}-${idx}`}
            className="group bg-zinc-800/50 rounded-xl overflow-hidden ring-1 ring-white/5 hover:ring-indigo-500/50 transition-all duration-300"
          >
            {/* Color Swatch */}
            <div 
              className="h-24 w-full relative flex items-center justify-center transition-transform group-hover:scale-[1.02]"
              style={{ backgroundColor: color.hex }}
            >
              <button
                onClick={() => handleCopy(color.hex)}
                className="absolute inset-0 w-full h-full opacity-0 group-hover:opacity-100 flex items-center justify-center bg-black/20 backdrop-blur-[2px] transition-all"
              >
                <div className="bg-zinc-900/90 text-white p-2 rounded-full shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-all duration-200">
                  {copiedHex === color.hex ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                </div>
              </button>
            </div>
            
            {/* Details */}
            <div className="p-4">
              <div className="flex justify-between items-center mb-1">
                <span className="font-mono font-bold text-zinc-100 text-sm tracking-wide select-text">{color.hex}</span>
              </div>
              <div className="font-mono text-zinc-500 text-[11px] mb-4 select-text">
                rgb({color.rgb.r}, {color.rgb.g}, {color.rgb.b})
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs select-text">
                  <span className="text-zinc-400 flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-sm bg-white border border-zinc-700"></div>
                    on White
                  </span>
                  {getWcagBadge(color.contrastWhite)}
                </div>
                <div className="flex justify-between items-center text-xs select-text">
                  <span className="text-zinc-400 flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-sm bg-black border border-zinc-700"></div>
                    on Black
                  </span>
                  {getWcagBadge(color.contrastBlack)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
