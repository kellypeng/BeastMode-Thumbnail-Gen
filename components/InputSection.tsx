
import React, { useState, useRef } from 'react';
import { Upload, X, Sparkles, Type, Smile, Settings, ChevronDown, ChevronUp, Layout, Image as ImageIcon } from 'lucide-react';

interface InputSectionProps {
  prompt: string;
  setPrompt: (s: string) => void;
  overlayText: string;
  setOverlayText: (s: string) => void;
  emotion: string;
  setEmotion: (s: string) => void;
  selfie: string | null;
  setSelfie: (s: string | null) => void;
  designRef: string | null;
  setDesignRef: (s: string | null) => void;
  advancedStyle: string;
  setAdvancedStyle: (s: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

const PRESET_EMOTIONS = [
  "Shocked",
  "Radiant Smile",
  "Skeptical",
  "Speechless",
  "Determined",
  "Excited",
  "Confused",
  "Triumphant"
];

export const InputSection: React.FC<InputSectionProps> = ({
  prompt,
  setPrompt,
  overlayText,
  setOverlayText,
  emotion,
  setEmotion,
  selfie,
  setSelfie,
  designRef,
  setDesignRef,
  advancedStyle,
  setAdvancedStyle,
  onGenerate,
  isLoading,
}) => {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isCustomEmotion, setIsCustomEmotion] = useState(false);
  const selfieInputRef = useRef<HTMLInputElement>(null);
  const designInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>, setter: (s: string | null) => void) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setter(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-full max-w-4xl bg-slate-900/40 border border-slate-800/50 rounded-3xl p-6 md:p-8 shadow-2xl backdrop-blur-xl space-y-8">
      
      {/* 1. Emotion Selection */}
      <div className="space-y-4">
        <label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
          <Smile size={14} className="text-yellow-400" />
          Subject Emotion
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
          {PRESET_EMOTIONS.map((emo) => (
            <button
              key={emo}
              onClick={() => { setEmotion(emo); setIsCustomEmotion(false); }}
              className={`text-xs font-bold py-2 px-3 rounded-xl border transition-all
                ${!isCustomEmotion && emotion === emo 
                  ? 'bg-yellow-400 text-slate-950 border-yellow-400' 
                  : 'bg-slate-800/40 border-slate-800 text-slate-400 hover:border-slate-600'}`}
            >
              {emo}
            </button>
          ))}
          <button
            onClick={() => { setIsCustomEmotion(true); setEmotion(""); }}
            className={`text-xs font-bold py-2 px-3 rounded-xl border transition-all
              ${isCustomEmotion 
                ? 'bg-yellow-400 text-slate-950 border-yellow-400' 
                : 'bg-slate-800/40 border-slate-800 text-slate-400 hover:border-slate-600'}`}
          >
            Custom...
          </button>
        </div>
        {isCustomEmotion && (
          <input
            type="text"
            value={emotion}
            onChange={(e) => setEmotion(e.target.value)}
            placeholder="Describe specific expression (e.g. Sarcastic Smirk, Crying Happy)"
            className="w-full bg-slate-950/50 border border-slate-800 text-white rounded-xl p-3 focus:ring-1 focus:ring-yellow-400/50 outline-none text-sm transition-all"
          />
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Thumbnail Text */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
            <Type size={14} className="text-cyan-400" />
            Thumbnail Text
          </label>
          <input
            type="text"
            value={overlayText}
            onChange={(e) => setOverlayText(e.target.value)}
            placeholder="e.g. I WON $1,000,000"
            className="w-full bg-slate-950/50 border border-slate-800 text-white rounded-xl p-3 focus:ring-1 focus:ring-cyan-400/50 outline-none font-bold placeholder:text-slate-700"
          />
        </div>
        {/* Context */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
            <Sparkles size={14} className="text-purple-400" />
            Topic / Background
          </label>
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g. In a luxury space station"
            className="w-full bg-slate-950/50 border border-slate-800 text-white rounded-xl p-3 focus:ring-1 focus:ring-purple-400/50 outline-none font-bold placeholder:text-slate-700"
          />
        </div>
      </div>

      {/* Uploads */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-3">
          <label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
            <ImageIcon size={14} className="text-emerald-400" />
            1. Face Reference (Selfie)
          </label>
          <div 
            onClick={() => selfieInputRef.current?.click()}
            className={`relative h-32 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all overflow-hidden
              ${selfie ? 'border-emerald-500/50 bg-emerald-950/10' : 'border-slate-800 hover:border-emerald-500/40 bg-slate-950/20'}`}
          >
            <input type="file" ref={selfieInputRef} onChange={(e) => handleFileChange(e, setSelfie)} className="hidden" accept="image/*" />
            {selfie ? (
              <img src={selfie} className="w-full h-full object-cover opacity-80" />
            ) : (
              <div className="text-slate-600 flex flex-col items-center gap-1">
                <Upload size={20} />
                <span className="text-[10px]">Upload Face</span>
              </div>
            )}
            {selfie && <button onClick={(e) => { e.stopPropagation(); setSelfie(null); }} className="absolute top-2 right-2 p-1 bg-black/50 rounded-full text-white"><X size={12}/></button>}
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
            <Layout size={14} className="text-blue-400" />
            2. Style Reference (Sample Cover)
          </label>
          <div 
            onClick={() => designInputRef.current?.click()}
            className={`relative h-32 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all overflow-hidden
              ${designRef ? 'border-blue-500/50 bg-blue-950/10' : 'border-slate-800 hover:border-blue-500/40 bg-slate-950/20'}`}
          >
            <input type="file" ref={designInputRef} onChange={(e) => handleFileChange(e, setDesignRef)} className="hidden" accept="image/*" />
            {designRef ? (
              <img src={designRef} className="w-full h-full object-cover opacity-80" />
            ) : (
              <div className="text-slate-600 flex flex-col items-center gap-1">
                <Upload size={20} />
                <span className="text-[10px]">Upload Sample</span>
              </div>
            )}
            {designRef && <button onClick={(e) => { e.stopPropagation(); setDesignRef(null); }} className="absolute top-2 right-2 p-1 bg-black/50 rounded-full text-white"><X size={12}/></button>}
          </div>
        </div>
      </div>

      {/* Advanced */}
      <div className="space-y-3">
        <button onClick={() => setShowAdvanced(!showAdvanced)} className="flex items-center gap-2 text-[10px] font-bold uppercase text-slate-500 hover:text-white transition-colors">
          <Settings size={12} /> Advanced Style Overrides {showAdvanced ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
        </button>
        {showAdvanced && (
          <textarea
            value={advancedStyle}
            onChange={(e) => setAdvancedStyle(e.target.value)}
            placeholder="e.g. Use a specific hex color #FF00FF for highlights, or 'Make it extra shiny'."
            className="w-full bg-slate-950/50 border border-slate-800 text-slate-300 rounded-xl p-3 text-sm min-h-[80px] outline-none focus:ring-1 focus:ring-blue-500/30"
          />
        )}
      </div>

      <button
        onClick={onGenerate}
        disabled={!prompt.trim() || !overlayText.trim() || !emotion || isLoading}
        className={`w-full py-4 rounded-xl font-black text-lg uppercase tracking-widest transition-all
          ${isLoading 
            ? 'bg-slate-800 text-slate-600' 
            : 'bg-gradient-to-r from-cyan-500 via-purple-500 to-rose-500 text-white hover:scale-[1.01] hover:shadow-2xl shadow-purple-500/20'}`}
      >
        {isLoading ? "Generating 6 Masterpieces..." : "Generate 6 Versions"}
      </button>

    </div>
  );
};
