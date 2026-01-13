import React from 'react';
import { Download, Info, Monitor, Smartphone } from 'lucide-react';
import { GeneratedResult } from '../types';

interface ResultSectionProps {
  horizontalImages: GeneratedResult[];
  verticalImages: GeneratedResult[];
}

export const ResultSection: React.FC<ResultSectionProps> = ({ horizontalImages, verticalImages }) => {
  
  const handleDownload = (url: string, label: string, index: number) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = `beast-${label.replace(/\s+/g, '-').toLowerCase()}-v${index + 1}-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const renderGrid = (items: GeneratedResult[], title: string, icon: React.ReactNode, aspectClass: string) => (
    <div className="space-y-6">
       <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
          {icon}
          <h3 className="text-xl font-bold uppercase tracking-wider text-slate-200">{title}</h3>
          <span className="text-slate-500 text-sm ml-auto bg-slate-900 px-2 py-1 rounded-full border border-slate-800">{items.length} Variations</span>
       </div>
       
       <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`}>
          {items.map((item, index) => (
            <div 
              key={index} 
              className={`relative group rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-slate-800 bg-slate-900 transition-all hover:scale-[1.02] hover:shadow-cyan-900/20 hover:border-cyan-500/30`}
            >
              {/* Image Container */}
              <div className={`${aspectClass} w-full bg-slate-950 relative`}>
                <img 
                  src={item.url} 
                  alt={`${title} Variant ${index + 1}`} 
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Overlay Actions */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-between items-end">
                  <div className="text-white/90 text-xs font-bold bg-black/40 px-2 py-1 rounded backdrop-blur-md uppercase border border-white/10 shadow-sm">
                    {item.style}
                  </div>
                  <button 
                    onClick={() => handleDownload(item.url, item.style, index)}
                    className="flex items-center gap-2 bg-white text-slate-900 px-3 py-1.5 rounded-lg font-bold text-sm hover:bg-cyan-50 transition-colors shadow-lg"
                  >
                    <Download size={16} className="text-cyan-600" />
                    Download
                  </button>
              </div>
            </div>
          ))}
       </div>
    </div>
  );

  return (
    <div className="w-full max-w-6xl mt-12 animate-in fade-in slide-in-from-bottom-8 duration-700 space-y-16">
      
      <div className="flex items-center justify-center gap-2 text-slate-500">
        <Info size={16} className="text-cyan-400" />
        <span className="text-sm uppercase tracking-widest font-semibold">Generated {horizontalImages.length + verticalImages.length} Total Variations</span>
      </div>

      {horizontalImages.length > 0 && 
        renderGrid(
          horizontalImages, 
          "Horizontal (4:3)", 
          <Monitor className="text-cyan-400" />, 
          "aspect-[4/3]"
        )
      }

      {verticalImages.length > 0 && 
        renderGrid(
          verticalImages, 
          "Vertical (3:4)", 
          <Smartphone className="text-purple-400" />, 
          "aspect-[3/4]"
        )
      }
      
      <div className="text-center pb-8">
         <p className="text-slate-600 text-sm">Images generated at 2K resolution.</p>
      </div>
    </div>
  );
};