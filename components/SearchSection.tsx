import React, { useState } from 'react';
import { ArrowUp, Search, Sparkles, Lock } from 'lucide-react';

interface SearchSectionProps {
  onSearch: (query: string) => void;
  isSearching: boolean;
  compact: boolean;
  searchCount: number;
  maxFree: number;
  isPremium: boolean;
}

const SearchSection: React.FC<SearchSectionProps> = ({ 
  onSearch, 
  isSearching, 
  compact,
  searchCount,
  maxFree,
  isPremium
}) => {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  
  const limitReached = !isPremium && searchCount >= maxFree;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && !isSearching) {
      onSearch(query);
    }
  };

  const suggestions = [
    { label: "Mobile App Builder", query: "No-code tools to build a mobile app" },
    { label: "Generative Video", query: "Best AI video generation models" },
    { label: "NextJS UI Kits", query: "Modern UI libraries for NextJS" },
  ];

  return (
    <div className={`w-full max-w-3xl mx-auto transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${compact ? 'mt-4 mb-4' : 'mt-24 md:mt-36 mb-12'}`}>
      
      {/* Hero Text */}
      <div className={`text-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden ${compact ? 'max-h-0 opacity-0 mb-0 scale-95' : 'max-h-[600px] opacity-100 mb-10 scale-100'}`}>
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 backdrop-blur-sm text-zinc-600 dark:text-zinc-300 text-xs font-semibold mb-8 shadow-sm">
          <Sparkles className="w-3 h-3 text-primary-vibrant" />
          <span>The Neural Engine for Builders</span>
        </div>
        
        <h2 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-[1.1] text-zinc-900 dark:text-white tracking-tight">
          Uncover the <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-vibrant via-purple-500 to-cyan-400 animate-shimmer bg-[length:200%_auto]">
             Future Stack
          </span>
        </h2>
        <p className="text-zinc-500 dark:text-zinc-400 text-lg md:text-xl max-w-lg mx-auto leading-relaxed font-light">
          Your personal intelligent scout for the AI ecosystem.
        </p>
      </div>

      {/* Search Input Area */}
      <form onSubmit={handleSubmit} className="relative group z-20 mx-auto w-full">
        {/* Glow Backing */}
        <div className={`absolute inset-0 bg-gradient-to-r from-primary-vibrant via-purple-600 to-cyan-500 rounded-full blur-xl opacity-20 transition-all duration-500 ${focused ? 'opacity-40 scale-105' : 'group-hover:opacity-30'}`}></div>
        
        {/* The Pill */}
        <div className={`relative flex items-center bg-white dark:bg-[#151517] rounded-full border border-zinc-200 dark:border-white/10 shadow-2xl transition-all duration-300 ${focused ? 'ring-2 ring-primary-vibrant/30 scale-[1.01]' : ''}`}>
          
          <div className="pl-6 text-zinc-400 dark:text-zinc-500">
            <Search className={`w-6 h-6 transition-colors ${focused ? 'text-primary-vibrant' : ''}`} />
          </div>

          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Scout for tools..."
            className={`w-full bg-transparent text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none px-4 py-5 md:py-6 font-sans text-lg md:text-xl rounded-full`}
            disabled={isSearching}
          />

          {/* Floating Action Button (FAB) inside the pill */}
          <div className="pr-2">
            <button
              type="submit"
              disabled={!query.trim() || isSearching}
              className={`
                w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center transition-all duration-300
                ${!query.trim() || isSearching 
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-400 cursor-not-allowed scale-90 opacity-80' 
                  : limitReached 
                    ? 'bg-indigo-600 text-white hover:scale-110 shadow-lg shadow-indigo-600/30' 
                    : 'bg-zinc-900 dark:bg-white text-white dark:text-black hover:scale-110 shadow-lg shadow-black/20 dark:shadow-white/20'}
              `}
            >
              {isSearching ? (
                <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
              ) : limitReached ? (
                <Lock className="w-5 h-5" />
              ) : (
                <ArrowUp className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Suggestions Pills */}
      <div className={`mt-8 flex flex-wrap gap-3 justify-center transition-all duration-500 ease-out ${compact ? 'opacity-0 max-h-0 overflow-hidden mt-0 scale-90' : 'opacity-100 max-h-32 scale-100'}`}>
        {suggestions.map((item, idx) => (
          <button 
            key={idx}
            onClick={() => onSearch(item.query)} 
            className="px-5 py-2.5 rounded-full bg-white dark:bg-surface-dark hover:bg-surface-100 dark:hover:bg-surface-dark/80 border border-zinc-200 dark:border-white/5 text-zinc-600 dark:text-zinc-400 text-sm font-medium transition-all hover:scale-105 active:scale-95 shadow-sm"
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchSection;