
import React, { useState, useEffect, useCallback } from 'react';
import { Mountain, Palette, Heart, Star, Sparkles, RefreshCcw, Quote } from 'lucide-react';
import { Tribute } from './types';
import { generateMoreTributes } from './services/geminiService';

// Fallback initial data
const INITIAL_TRIBUTES: Tribute[] = [
  {
    id: '1',
    from: 'Elena',
    message: "Sue, your blue mountain painting captures the same quiet strength and depth you have shared with me as a mentor.",
    icon: 'mountain'
  },
  {
    id: '2',
    from: 'Marcus',
    message: "Looking at your painting, I see the vast horizons you've taught me to reach for; your art is as inspiring as your wisdom.",
    icon: 'palette'
  },
  {
    id: '3',
    from: 'Sarah',
    message: "The way you layered the cerulean mist reminds me of the clarity you bring to every challenge; a truly beautiful masterpiece.",
    icon: 'heart'
  }
];

const TributeCard: React.FC<{ tribute: Tribute }> = ({ tribute }) => {
  const IconComponent = () => {
    switch (tribute.icon) {
      case 'mountain': return <Mountain className="text-emerald-600 w-6 h-6" />;
      case 'palette': return <Palette className="text-amber-500 w-6 h-6" />;
      case 'star': return <Star className="text-yellow-500 w-6 h-6" />;
      default: return <Heart className="text-blue-500 w-6 h-6" fill="currentColor" />;
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4 transition-all hover:shadow-md hover:-translate-y-1">
      <div className="bg-slate-50 p-3 rounded-xl">
        <IconComponent />
      </div>
      <div className="flex-1">
        <span className="text-[10px] uppercase tracking-widest font-bold text-blue-600 mb-1 block font-inter">
          From {tribute.from}
        </span>
        <p className="text-slate-700 italic font-caveat text-xl leading-snug">
          "{tribute.message}"
        </p>
      </div>
    </div>
  );
};

// Robust Error Boundary Fallback
const ErrorFallback = () => (
  <div className="min-h-screen flex items-center justify-center p-4 bg-slate-50">
    <div className="text-center">
      <h2 className="text-2xl font-bold text-slate-800 mb-2">Something went wrong</h2>
      <p className="text-slate-600 mb-4">But our gratitude for Sue remains. Please refresh the page.</p>
      <button 
        onClick={() => window.location.reload()}
        className="px-6 py-2 bg-blue-600 text-white rounded-full font-semibold"
      >
        Refresh Gallery
      </button>
    </div>
  </div>
);

export default function App() {
  const [tributes, setTributes] = useState<Tribute[]>(INITIAL_TRIBUTES);
  const [loading, setLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    // Catch-all for component errors
    const handleError = (error: ErrorEvent) => {
      console.error("Runtime error:", error);
      setHasError(true);
    };
    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);

  const handleGenerateMore = async () => {
    setLoading(true);
    const newTributes = await generateMoreTributes();
    if (newTributes && newTributes.length > 0) {
      setTributes(prev => [...newTributes, ...prev]);
    } else {
      // If AI fails (no key or error), we just show a little toast-like notice or do nothing
      console.info("AI generation skipped or failed - using existing tributes.");
    }
    setLoading(false);
  };

  if (hasError) return <ErrorFallback />;

  return (
    <div className="min-h-screen bg-slate-50 font-inter pb-20">
      {/* Header Section */}
      <header className="pt-12 pb-8 text-center px-4 bg-white border-b border-slate-100">
        <h1 className="text-6xl md:text-7xl font-dancing text-slate-900 mb-2">
          Sue's Art Gallery
        </h1>
        <p className="text-slate-500 italic font-inter font-light tracking-wide text-lg">
          "Paint the mountains you saw..."
        </p>
      </header>

      <main className="max-w-7xl mx-auto px-4 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Canva Embed */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="relative w-full max-w-[600px] aspect-[4/5] bg-slate-900 p-4 rounded-lg shadow-2xl border-[12px] border-slate-900">
            {/* Canva Responsive Embed Container */}
            <div className="w-full h-full bg-white rounded overflow-hidden">
               <div style={{ position: 'relative', width: '100%', height: '100%', paddingBottom: '0', boxShadow: '0 2px 8px 0 rgba(63,69,81,0.16)', marginTop: '0', marginBottom: '0', overflow: 'hidden', borderRadius: '8px', willChange: 'transform' }}>
                <iframe 
                  loading="lazy" 
                  style={{ position: 'absolute', width: '100%', height: '100%', top: 0, left: 0, border: 'none', padding: 0, margin: 0 }}
                  src="https://www.canva.com/design/DAG-DRbNmTc/view?embed" 
                  allowFullScreen 
                  allow="fullscreen"
                ></iframe>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Tributes */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <h2 className="text-3xl font-bold text-slate-800 flex items-center gap-2">
              Gallery Tributes
            </h2>
            <button 
              onClick={handleGenerateMore}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-semibold hover:bg-blue-100 transition-colors disabled:opacity-50"
            >
              {loading ? <RefreshCcw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              {loading ? 'Reflecting...' : 'AI Reflections'}
            </button>
          </div>

          <div className="flex flex-col gap-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
            {tributes.map((tribute) => (
              <TributeCard key={tribute.id + tribute.from} tribute={tribute} />
            ))}
          </div>

          {/* Featured Quote / Meta-Reflection Card */}
          <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] relative overflow-hidden mt-4 group">
            <Quote className="absolute -top-4 -left-4 w-24 h-24 text-white/5 rotate-12 transition-transform group-hover:scale-110" />
            <p className="text-2xl font-caveat relative z-10 leading-relaxed text-center">
              "Sue, your art helps us see the beauty in the struggle. Thank you for being the guide through our own mountains."
            </p>
          </div>
        </div>
      </main>

      {/* Floating Action for Mobile Accessibility */}
      <div className="fixed bottom-6 right-6 lg:hidden">
        <button 
          onClick={handleGenerateMore}
          className="p-4 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-all flex items-center justify-center"
        >
          <Sparkles className="w-6 h-6" />
        </button>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #cbd5e1;
        }
      `}} />
    </div>
  );
}
