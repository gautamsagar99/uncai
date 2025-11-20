import React from 'react';
import { Hexagon, Moon, Sun, Crown, User, Menu } from 'lucide-react';

interface HeaderProps {
  toggleTheme: () => void;
  isDarkMode: boolean;
  searchCount: number;
  maxFree: number;
  isPremium: boolean;
  onUpgradeClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ 
  toggleTheme, 
  isDarkMode, 
  searchCount, 
  maxFree, 
  isPremium,
  onUpgradeClick 
}) => {
  const percentUsed = Math.min((searchCount / maxFree) * 100, 100);

  return (
    <div className="sticky top-4 z-50 w-full flex justify-center px-4 mb-4 md:mb-0">
      <header className="w-full max-w-5xl glass-panel rounded-full py-3 pl-5 pr-3 flex items-center justify-between shadow-xl shadow-black/5 dark:shadow-black/20 transition-all duration-300">
        
        {/* Logo Area */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-8 h-8 bg-zinc-900 dark:bg-white rounded-full shadow-lg">
            <Hexagon className="w-4 h-4 text-white dark:text-black fill-current" />
            <div className="absolute inset-0 bg-primary-vibrant/50 blur-lg rounded-full opacity-0 hover:opacity-100 transition-opacity"></div>
          </div>
          <h1 className="text-xl font-display font-bold tracking-tight text-zinc-900 dark:text-white hidden sm:block">
            UncAI
          </h1>
        </div>
        
        {/* Actions Area */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Usage Meter (Pill) */}
          {!isPremium && (
            <div className="hidden md:flex items-center gap-3 px-4 py-1.5 bg-surface-100 dark:bg-white/5 rounded-full border border-zinc-200 dark:border-white/5">
              <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                {searchCount} / {maxFree}
              </span>
              <div className="w-16 h-1.5 bg-zinc-200 dark:bg-white/10 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${percentUsed > 80 ? 'bg-red-500' : 'bg-primary-vibrant'}`} 
                  style={{ width: `${percentUsed}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* Upgrade / Status */}
          {isPremium ? (
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-full border border-amber-500/20 text-xs font-bold uppercase tracking-wider">
              <Crown className="w-3 h-3 fill-current" />
              PRO
            </div>
          ) : (
            <button 
              onClick={onUpgradeClick}
              className="flex items-center gap-2 px-4 py-2 bg-zinc-900 dark:bg-white text-white dark:text-black text-xs font-bold uppercase tracking-wider rounded-full hover:scale-105 transition-transform active:scale-95 shadow-md"
            >
              Upgrade
            </button>
          )}

          {/* Separator */}
          <div className="w-px h-6 bg-zinc-200 dark:bg-white/10 mx-1 hidden sm:block"></div>

          {/* Theme Toggle - Circle Button */}
          <button 
            onClick={toggleTheme}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-surface-100 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-white/10 transition-colors"
            aria-label="Toggle Theme"
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Profile Avatar */}
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-vibrant to-purple-600 flex items-center justify-center text-white shadow-inner cursor-pointer">
            <User className="w-4 h-4" />
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;