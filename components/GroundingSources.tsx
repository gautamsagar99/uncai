import React from 'react';
import { Globe } from 'lucide-react';
import { GroundingSource } from '../types';

interface GroundingSourcesProps {
  sources: GroundingSource[];
}

const GroundingSources: React.FC<GroundingSourcesProps> = ({ sources }) => {
  if (sources.length === 0) return null;

  return (
    <div className="mt-12 border-t border-zinc-200 dark:border-zinc-800 pt-8">
      <h3 className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 mb-4 flex items-center gap-2">
        <Globe className="w-4 h-4" />
        Verified Sources
      </h3>
      <div className="flex flex-wrap gap-3">
        {sources.map((source, idx) => (
          <a
            key={idx}
            href={source.uri}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-2 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-600 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all text-xs text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 max-w-[300px] truncate shadow-sm dark:shadow-none"
            title={source.title}
          >
            <img 
              src={`https://www.google.com/s2/favicons?domain=${new URL(source.uri).hostname}&sz=32`} 
              alt="favicon" 
              className="w-3 h-3 rounded-sm opacity-70"
            />
            <span className="truncate">{source.title}</span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default GroundingSources;