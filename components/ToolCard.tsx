import React from 'react';
import { ExternalLink, Box, Zap, Layers, Code, Image as ImageIcon, Cpu, ArrowUpRight } from 'lucide-react';
import { ToolRecommendation } from '../types';

interface ToolCardProps {
  tool: ToolRecommendation;
  index: number;
}

const ToolCard: React.FC<ToolCardProps> = ({ tool, index }) => {
  const style = { animationDelay: `${index * 100}ms` };

  const getIcon = () => {
    const cat = tool.category.toLowerCase();
    const name = tool.name.toLowerCase();
    
    if (cat.includes('image') || name.includes('diffusion')) return <ImageIcon className="w-6 h-6 text-pink-500" />;
    if (cat.includes('code') || cat.includes('dev')) return <Code className="w-6 h-6 text-blue-500" />;
    if (cat.includes('audio') || cat.includes('speech')) return <Zap className="w-6 h-6 text-amber-500" />;
    if (cat.includes('llm') || cat.includes('gpt')) return <Cpu className="w-6 h-6 text-primary-vibrant" />;
    return <Layers className="w-6 h-6 text-indigo-500" />;
  };

  return (
    <div 
      className="group relative bg-white dark:bg-surface-dark rounded-[32px] border border-zinc-200 dark:border-white/5 p-7 flex flex-col h-full transition-all duration-300 hover:translate-y-[-4px] hover:shadow-2xl hover:shadow-black/10 dark:hover:shadow-black/40 animate-[fadeInUp_0.5s_ease-out_both_1]"
      style={style}
    >
      {/* Hover Gradient Overlay */}
      <div className="absolute inset-0 rounded-[32px] bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

      {/* Header */}
      <div className="flex justify-between items-start mb-6 relative z-10">
        <div className="p-4 rounded-2xl bg-surface-50 dark:bg-black border border-zinc-100 dark:border-white/5 text-zinc-900 dark:text-white shadow-inner">
          {getIcon()}
        </div>
        <div className="px-3 py-1 rounded-full bg-surface-100 dark:bg-white/5 border border-zinc-200 dark:border-white/5 text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          {tool.category}
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 relative z-10">
        <h3 className="text-xl font-display font-bold text-zinc-900 dark:text-white mb-3 leading-tight group-hover:text-primary-vibrant transition-colors">
          {tool.name}
        </h3>
        <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-6">
          {tool.description}
        </p>

        {/* Use Case Block */}
        <div className="p-4 rounded-2xl bg-surface-50 dark:bg-black/40 border border-zinc-100 dark:border-white/5">
          <p className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest mb-2">Smart Match</p>
          <p className="text-zinc-700 dark:text-zinc-300 text-sm font-medium">
            {tool.useCase}
          </p>
        </div>
      </div>

      {/* Footer Action */}
      <div className="mt-6 pt-2 relative z-10">
        <button 
          className="w-full py-4 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-black font-bold text-sm flex items-center justify-center gap-2 transition-transform group-hover:scale-[1.02] active:scale-[0.98]"
          onClick={() => window.open(`https://www.google.com/search?q=${encodeURIComponent(tool.name + " AI tool official site")}`, '_blank')}
        >
          <span>Open</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default ToolCard;