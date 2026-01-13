
import React, { useState, useEffect, useCallback } from 'react';
import { HeroHeader } from './components/HeroHeader';
import { InputSection } from './components/InputSection';
import { ResultSection } from './components/ResultSection';
import { generateBeastThumbnails } from './services/geminiService';
import { GenerationStatus, GeneratedResult } from './types';
import { AlertCircle, Lock } from 'lucide-react';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [overlayText, setOverlayText] = useState<string>('');
  const [emotion, setEmotion] = useState<string>('');
  const [selfie, setSelfie] = useState<string | null>(null);
  const [designRef, setDesignRef] = useState<string | null>(null);
  const [advancedStyle, setAdvancedStyle] = useState<string>('');
  
  const [horizontalImages, setHorizontalImages] = useState<GeneratedResult[]>([]);
  const [verticalImages, setVerticalImages] = useState<GeneratedResult[]>([]);
  
  const [status, setStatus] = useState<GenerationStatus>(GenerationStatus.IDLE);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [hasKey, setHasKey] = useState<boolean>(false);

  useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio?.hasSelectedApiKey) {
        setHasKey(await window.aistudio.hasSelectedApiKey());
      }
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    if (window.aistudio?.openSelectKey) {
      await window.aistudio.openSelectKey();
      setHasKey(true);
    }
  };

  const handleGenerate = useCallback(async () => {
    if (!hasKey) {
      setErrorMessage("Please connect your Google AI Studio account first.");
      return;
    }
    setStatus(GenerationStatus.LOADING);
    setErrorMessage(null);

    try {
      const [hImages, vImages] = await Promise.all([
        generateBeastThumbnails(prompt, overlayText, emotion, "4:3", selfie || undefined, designRef || undefined, advancedStyle),
        generateBeastThumbnails(prompt, overlayText, emotion, "3:4", selfie || undefined, designRef || undefined, advancedStyle)
      ]);
      
      setHorizontalImages(hImages);
      setVerticalImages(vImages);
      setStatus(GenerationStatus.SUCCESS);
    } catch (error: any) {
      setStatus(GenerationStatus.ERROR);
      setErrorMessage(error.message || "Failed to generate. Please check your inputs.");
    }
  }, [prompt, overlayText, emotion, selfie, designRef, hasKey, advancedStyle]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center px-4 pb-20 overflow-x-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_#1e1b4b_0%,_transparent_50%)] pointer-events-none" />
      
      <HeroHeader />

      {!hasKey ? (
        <div className="relative mt-12 bg-slate-900/60 p-12 rounded-[40px] border border-slate-800 text-center max-w-lg w-full backdrop-blur-3xl shadow-2xl">
          <Lock className="w-12 h-12 text-cyan-400 mx-auto mb-6" />
          <h2 className="text-3xl font-black mb-4">Ready to go Viral?</h2>
          <p className="text-slate-400 mb-8 font-medium">Connect your Google AI Studio account to unlock high-fidelity 2K generation.</p>
          <button onClick={handleSelectKey} className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black py-4 rounded-2xl transition-all shadow-lg shadow-cyan-900/40">
            Link AI Studio Key
          </button>
        </div>
      ) : (
        <>
          <InputSection
            prompt={prompt}
            setPrompt={setPrompt}
            overlayText={overlayText}
            setOverlayText={setOverlayText}
            emotion={emotion}
            setEmotion={setEmotion}
            selfie={selfie}
            setSelfie={setSelfie}
            designRef={designRef}
            setDesignRef={setDesignRef}
            advancedStyle={advancedStyle}
            setAdvancedStyle={setAdvancedStyle}
            onGenerate={handleGenerate}
            isLoading={status === GenerationStatus.LOADING}
          />

          {errorMessage && (
            <div className="mt-8 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-400 max-w-2xl w-full">
              <AlertCircle size={18} />
              <span className="text-sm font-semibold">{errorMessage}</span>
            </div>
          )}

          {status === GenerationStatus.SUCCESS && (
            <ResultSection 
              horizontalImages={horizontalImages} 
              verticalImages={verticalImages} 
            />
          )}
        </>
      )}
    </div>
  );
};

export default App;
