import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import SearchSection from './components/SearchSection';
import ToolCard from './components/ToolCard';
import GroundingSources from './components/GroundingSources';
import PricingModal from './components/PricingModal';
import { scoutTools } from './services/geminiService';
import { SearchResult, SearchStatus } from './types';
import { Loader2, AlertCircle, Sparkles, Grid } from 'lucide-react';

const App: React.FC = () => {
  const [status, setStatus] = useState<SearchStatus>(SearchStatus.IDLE);
  const [result, setResult] = useState<SearchResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [hasSearched, setHasSearched] = useState(false);
  
  // Subscription State
  const MAX_FREE_SEARCHES = 10;
  const [searchCount, setSearchCount] = useState(0);
  const [isPremium, setIsPremium] = useState(false);
  const [showPricing, setShowPricing] = useState(false);

  // Initialize theme and load user data
  useEffect(() => {
    // Theme logic
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Load persistence
    const storedCount = localStorage.getItem('velynx_search_count');
    if (storedCount) setSearchCount(parseInt(storedCount, 10));

    const storedPremium = localStorage.getItem('velynx_premium');
    if (storedPremium === 'true') setIsPremium(true);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleUpgrade = () => {
    // Simulation of payment process
    setIsPremium(true);
    localStorage.setItem('velynx_premium', 'true');
    setShowPricing(false);
  };

  const handleSearch = async (query: string) => {
    // Check Limits
    if (!isPremium && searchCount >= MAX_FREE_SEARCHES) {
      setShowPricing(true);
      return;
    }

    // Increment Count
    const newCount = searchCount + 1;
    setSearchCount(newCount);
    localStorage.setItem('velynx_search_count', newCount.toString());

    setHasSearched(true);
    setStatus(SearchStatus.SEARCHING);
    setError(null);
    setResult(null);

    try {
      const data = await scoutTools(query);
      setResult(data);
      setStatus(SearchStatus.COMPLETE);
    } catch (err) {
      console.error(err);
      setError("Failed to scout tools. Please check your internet connection or API key and try again.");
      setStatus(SearchStatus.ERROR);
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden font-sans transition-colors duration-500 selection:bg-primary-vibrant/30 selection:text-white">
      {/* Ambient Background - Material You Style */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
         {/* Dynamic Gradient Mesh */}
         <div className="absolute top-[-20%] left-[10%] w-[60vw] h-[60vw] bg-primary-vibrant/10 dark:bg-primary-vibrant/15 rounded-full blur-[150px] animate-pulse-slow"></div>
         <div className="absolute bottom-[-20%] right-[10%] w-[50vw] h-[50vw] bg-cyan-500/10 dark:bg-cyan-500/10 rounded-full blur-[150px] animate-pulse-slow" style={{animationDelay: '2s'}}></div>
         
         {/* Noise Texture for Texture */}
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] dark:opacity-[0.04] mix-blend-overlay"></div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header 
          toggleTheme={toggleTheme} 
          isDarkMode={theme === 'dark'}
          searchCount={searchCount}
          maxFree={MAX_FREE_SEARCHES}
          isPremium={isPremium}
          onUpgradeClick={() => setShowPricing(true)}
        />
        
        <main className="flex-grow flex flex-col items-center pb-24 w-full px-4 sm:px-6">
          <SearchSection 
            onSearch={handleSearch} 
            isSearching={status === SearchStatus.SEARCHING}
            compact={hasSearched} 
            searchCount={searchCount}
            maxFree={MAX_FREE_SEARCHES}
            isPremium={isPremium}
          />

          {/* Loading State - Material Design Spinner */}
          {status === SearchStatus.SEARCHING && (
            <div className="mt-16 flex flex-col items-center text-center animate-in fade-in zoom-in duration-500">
              <div className="relative mb-8">
                <div className="absolute inset-0 bg-primary-vibrant/30 blur-xl rounded-full animate-pulse"></div>
                <div className="relative w-16 h-16 rounded-full border-4 border-surface-200 dark:border-surface-dark border-t-primary-vibrant animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-primary-vibrant animate-pulse" />
                </div>
              </div>
              <h3 className="font-display text-2xl font-bold text-zinc-900 dark:text-white mb-2">Scouting Ecosystem</h3>
              <p className="text-zinc-500 dark:text-zinc-400 max-w-xs">
                Analyzing models, parsing docs, and verifying sources...
              </p>
            </div>
          )}

          {/* Error State */}
          {status === SearchStatus.ERROR && (
            <div className="mt-12 p-6 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-500/20 rounded-[24px] flex items-center gap-4 text-red-600 dark:text-red-400 animate-in slide-in-from-bottom-4 max-w-xl">
              <div className="p-3 bg-red-100 dark:bg-red-500/20 rounded-full">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-lg">Connection Error</p>
                <p className="text-sm opacity-90 mt-1">{error}</p>
              </div>
            </div>
          )}

          {/* Results Grid */}
          {status === SearchStatus.COMPLETE && result && (
            <div className="w-full max-w-7xl mx-auto mt-8 animate-in fade-in slide-in-from-bottom-12 duration-700">
              <div className="flex items-center justify-between mb-8 px-2">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-primary-vibrant/10 text-primary-vibrant">
                    <Grid className="w-5 h-5" />
                  </div>
                  <h2 className="text-2xl font-display font-bold text-zinc-900 dark:text-white">Top Recommendations</h2>
                </div>
                <div className="px-4 py-2 rounded-full bg-surface-100 dark:bg-surface-dark border border-surface-200 dark:border-white/5 text-sm font-medium text-zinc-600 dark:text-zinc-400">
                  {result.recommendations.length} Results
                </div>
              </div>

              {result.recommendations.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {result.recommendations.map((tool, idx) => (
                    <ToolCard key={idx} tool={tool} index={idx} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-24 rounded-[32px] bg-surface-50 dark:bg-surface-darker border border-zinc-200 dark:border-white/5">
                  <p className="mb-6 text-zinc-500">No structured tools found. Here is the raw intelligence:</p>
                  <div className="mx-auto max-w-3xl p-8 bg-white dark:bg-black rounded-[24px] border border-zinc-200 dark:border-white/10 text-left whitespace-pre-wrap text-zinc-700 dark:text-zinc-300 font-mono text-sm shadow-sm">
                    {result.rawText}
                  </div>
                </div>
              )}

              <GroundingSources sources={result.groundingSources} />
            </div>
          )}
        </main>

        <footer className="py-8 text-center text-zinc-400 dark:text-zinc-600 text-xs">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-100 dark:bg-surface-dark mb-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
              <span>v1.0.5 Stable</span>
           </div>
           <p className="mt-2">© {new Date().getFullYear()} UncAI Inc.</p>
        </footer>

        <PricingModal 
          isOpen={showPricing} 
          onClose={() => setShowPricing(false)} 
          onUpgrade={handleUpgrade}
        />
      </div>
    </div>
  );
};

export default App;