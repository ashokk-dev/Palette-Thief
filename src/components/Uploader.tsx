import React, { useCallback, useState } from 'react';
import { UploadCloud, Image as ImageIcon } from 'lucide-react';

interface UploaderProps {
  onImageLoad: (src: string) => void;
}

const DEMO_IMAGES = [
  { name: 'SaaS Dashboard', url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070&ixlib=rb-4.0.3' },
  { name: 'Crypto Wallet', url: 'https://images.unsplash.com/photo-1621504450181-5d356f61d307?auto=format&fit=crop&q=80&w=1974&ixlib=rb-4.0.3' },
  { name: 'Minimalist Blog', url: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&q=80&w=2070&ixlib=rb-4.0.3' }
];

export default function Uploader({ onImageLoad }: UploaderProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDragIn = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      setIsDragging(true);
    }
  }, []);

  const handleDragOut = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        loadFileReader(file);
      }
      e.dataTransfer.clearData();
    }
  }, []);

  const loadFileReader = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        onImageLoad(e.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      loadFileReader(e.target.files[0]);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-12 animate-in fade-in zoom-in duration-500">
      <div 
        className={`relative border-2 border-dashed rounded-2xl p-12 transition-all duration-200 flex flex-col items-center justify-center text-center ${
          isDragging ? 'border-indigo-500 bg-indigo-500/10' : 'border-zinc-700 bg-zinc-800/30 hover:border-zinc-500 hover:bg-zinc-800/50'
        }`}
        onDragEnter={handleDragIn}
        onDragLeave={handleDragOut}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input 
          type="file" 
          accept="image/png, image/jpeg, image/webp" 
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={handleFileChange}
        />
        
        <div className="bg-zinc-800 p-4 rounded-full mb-6 shadow-xl ring-1 ring-white/10">
          <UploadCloud className="w-10 h-10 text-indigo-400" />
        </div>
        
        <h3 className="text-2xl font-semibold text-zinc-100 mb-2">Drop your UI screenshot here</h3>
        <p className="text-zinc-400 mb-8 max-w-sm">
          Upload any PNG, JPG, or WebP. We'll automatically extract the brand colors and generate CSS variables.
        </p>

        <div className="flex items-center gap-4 text-sm text-zinc-500 w-full max-w-md my-4">
          <div className="h-px bg-zinc-700 flex-1"></div>
          <span>or try a sample</span>
          <div className="h-px bg-zinc-700 flex-1"></div>
        </div>

        <div className="flex flex-wrap gap-4 justify-center relative z-10">
          {DEMO_IMAGES.map((demo, idx) => (
            <button
              key={idx}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                
                // Fetch image as blob to trigger same workflow
                fetch(demo.url)
                  .then(res => res.blob())
                  .then(blob => {
                    const reader = new FileReader();
                    reader.onload = (e) => {
                      if (e.target?.result) {
                        onImageLoad(e.target.result as string);
                      }
                    };
                    reader.readAsDataURL(blob);
                  });
              }}
              className="flex items-center gap-2 px-4 py-2 bg-zinc-800 rounded-lg text-sm text-zinc-300 hover:bg-zinc-700 hover:text-white transition-colors ring-1 ring-white/5"
            >
              <ImageIcon className="w-4 h-4 text-zinc-400" />
              {demo.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
