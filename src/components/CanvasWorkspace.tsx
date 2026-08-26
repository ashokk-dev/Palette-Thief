import React, { useEffect, useRef, useState, useCallback } from 'react';
import { extractColors, analyzeColor, ExtractedColor } from '../utils/colorUtils';
import { Pipette } from 'lucide-react';

interface CanvasWorkspaceProps {
  imageSrc: string;
  onColorsExtracted: (colors: ExtractedColor[]) => void;
}

export default function CanvasWorkspace({ imageSrc, onColorsExtracted }: CanvasWorkspaceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoverColor, setHoverColor] = useState<ExtractedColor | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  
  const drawImageAndExtractColors = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = "Anonymous";
    
    img.onload = () => {
      // Set canvas size to match container width while maintaining aspect ratio
      const container = containerRef.current;
      if (!container) return;
      
      const maxWidth = container.clientWidth;
      const scale = maxWidth / img.width;
      const scaledWidth = img.width * scale;
      const scaledHeight = img.height * scale;

      canvas.width = scaledWidth;
      canvas.height = scaledHeight;

      // Draw original image scaled down
      ctx.drawImage(img, 0, 0, scaledWidth, scaledHeight);

      // Now extract colors. 
      // We'll create a smaller offscreen canvas to speed up processing
      const smallCanvas = document.createElement('canvas');
      const MAX_DIM = 200;
      const scaleDown = Math.min(MAX_DIM / img.width, MAX_DIM / img.height, 1);
      smallCanvas.width = img.width * scaleDown;
      smallCanvas.height = img.height * scaleDown;
      const smallCtx = smallCanvas.getContext('2d');
      if (smallCtx) {
        smallCtx.drawImage(img, 0, 0, smallCanvas.width, smallCanvas.height);
        const imageData = smallCtx.getImageData(0, 0, smallCanvas.width, smallCanvas.height);
        
        const extracted = extractColors(imageData, 8);
        onColorsExtracted(extracted);
      }
    };
    img.src = imageSrc;
  }, [imageSrc, onColorsExtracted]);

  useEffect(() => {
    drawImageAndExtractColors();
    window.addEventListener('resize', drawImageAndExtractColors);
    return () => window.removeEventListener('resize', drawImageAndExtractColors);
  }, [drawImageAndExtractColors]);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x: e.clientX, y: e.clientY });
    
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    
    // Ensure bounds
    if (x >= 0 && x < canvas.width && y >= 0 && y < canvas.height) {
      const pixel = ctx.getImageData(x, y, 1, 1).data;
      if (pixel[3] > 0) { // Not fully transparent
        const color = analyzeColor(pixel[0], pixel[1], pixel[2]);
        setHoverColor(color);
      }
    }
  };

  const handleClick = () => {
    if (hoverColor) {
      navigator.clipboard.writeText(hoverColor.hex);
      // We could trigger a toast here
    }
  };

  return (
    <div className="w-full relative" ref={containerRef}>
      <div className="bg-zinc-900 rounded-xl overflow-hidden ring-1 ring-white/10 shadow-2xl">
        <div className="bg-zinc-800 px-4 py-3 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center gap-2 text-zinc-400 text-sm font-medium">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <Pipette className="w-4 h-4" />
            Hover to inspect, click to copy HEX
          </div>
        </div>
        
        <div className="relative w-full overflow-hidden cursor-crosshair bg-[url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAADVJREFUKFNjZCASMDKgC/xHwQDikOQx0B3JzMyMrgC3A2E80h0J45HuSBjn0d2RMM6juyNhHAB2GgcKL2F4oQAAAABJRU5ErkJggg==')] bg-repeat"
             onMouseEnter={() => setIsHovering(true)}
             onMouseLeave={() => setIsHovering(false)}
        >
          <canvas 
            ref={canvasRef} 
            onMouseMove={handleMouseMove}
            onClick={handleClick}
            className="block w-full h-auto"
          />
        </div>
      </div>

      {/* Eyedropper Magnifier / Tooltip */}
      {isHovering && hoverColor && (
        <div 
          className="fixed pointer-events-none z-50 transform -translate-x-1/2 -translate-y-full pb-4"
          style={{ left: mousePos.x, top: mousePos.y }}
        >
          <div className="bg-zinc-800 rounded-lg shadow-2xl ring-1 ring-white/10 p-2 flex items-center gap-3 backdrop-blur-xl animate-in fade-in zoom-in duration-200">
            <div 
              className="w-10 h-10 rounded-md shadow-inner ring-1 ring-black/20"
              style={{ backgroundColor: hoverColor.hex }}
            ></div>
            <div className="pr-2">
              <div className="text-white font-mono text-sm font-bold">{hoverColor.hex}</div>
              <div className="text-zinc-400 font-mono text-xs">rgb({hoverColor.rgb.r}, {hoverColor.rgb.g}, {hoverColor.rgb.b})</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
