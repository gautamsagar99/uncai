import React from 'react';
import { Check, Zap, X, Crown, Infinity } from 'lucide-react';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpgrade: () => void;
}

const PricingModal: React.FC<PricingModalProps> = ({ isOpen, onClose, onUpgrade }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-zinc-900/80 dark:bg-black/90 backdrop-blur-sm transition-opacity animate-in fade-in duration-300" 
        onClick={onClose}
      ></div>

      {/* Modal Container */}
      <div className="relative w-full max-w-5xl bg-surface-50 dark:bg-[#0F0F11] rounded-t-[32px] sm:rounded-[40px] shadow-2xl border-t sm:border border-zinc-200 dark:border-white/10 overflow-hidden animate-in slide-in-from-bottom-10 sm:zoom-in-95 duration-300 max-h-[90vh] sm:h-auto sm:max-h-[85vh] flex flex-col lg:flex-row">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full bg-white/80 dark:bg-white/10 hover:bg-zinc-100 dark:hover:bg-white/20 text-zinc-900 dark:text-white transition-colors z-50 backdrop-blur-md"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Layout Grid */}
        <div className="flex flex-col lg:grid lg:grid-cols-12 w-full overflow-hidden">
          
          {/* Sidebar (Marketing) */}
          <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-center bg-white dark:bg-black relative shrink-0 border-b lg:border-b-0 lg:border-r border-zinc-100 dark:border-white/5">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-vibrant/5 to-transparent pointer-events-none"></div>
            <div className="relative z-10 mt-8 lg:mt-0">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 text-xs font-bold uppercase tracking-wider w-fit mb-6">
                  <Crown className="w-3 h-3 fill-current" />
                  Limit Reached
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-zinc-900 dark:text-white mb-4 lg:mb-6 leading-[1.1]">
                  Unlock the full<br/> power of UncAI.
                </h2>
                <p className="text-zinc-500 dark:text-zinc-400 text-base sm:text-lg font-light leading-relaxed">
                  Upgrade to access premium models, unlimited scouting, and commercial licenses.
                </p>
            </div>
          </div>

          {/* Plans List - Scrollable Area */}
          <div className="lg:col-span-7 bg-surface-50 dark:bg-[#151517] overflow-y-auto custom-scrollbar">
             <div className="p-6 lg:p-10 flex flex-col justify-center min-h-full">
               <div className="space-y-4 max-w-md mx-auto w-full pb-8 lg:pb-0">
                  
                  {/* Starter Plan */}
                  <div className="group p-5 sm:p-6 rounded-[24px] border border-zinc-200 dark:border-white/5 bg-white dark:bg-white/5 transition-colors cursor-default">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-bold text-lg text-zinc-900 dark:text-white">Starter</h3>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">10 Free Lifetime Scouts</p>
                      </div>
                      <span className="text-xl font-bold text-zinc-900 dark:text-white">$0</span>
                    </div>
                  </div>

                  {/* Pro Plan (Highlighted) */}
                  <div className="relative p-[2px] rounded-[28px] bg-gradient-to-r from-primary-vibrant via-purple-600 to-cyan-500 shadow-xl shadow-primary-vibrant/10">
                    <div className="bg-white dark:bg-[#1C1C1E] rounded-[26px] p-6 h-full relative overflow-hidden">
                       <div className="absolute top-0 right-0 bg-primary-vibrant text-white text-[10px] font-bold uppercase px-3 py-1.5 rounded-bl-xl shadow-sm">
                          Most Popular
                       </div>
                      
                      <div className="flex justify-between items-start mb-5">
                        <div>
                          <h3 className="font-display font-bold text-2xl text-zinc-900 dark:text-white flex items-center gap-2">
                            Pro
                            <Zap className="w-5 h-5 text-amber-500 fill-current" />
                          </h3>
                          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 font-medium">For daily builders</p>
                        </div>
                        <div className="text-right mt-1">
                          <span className="text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">$19</span>
                          <span className="text-zinc-500 dark:text-zinc-400 text-xs font-medium block">/mo</span>
                        </div>
                      </div>
                      
                      <div className="space-y-3 mb-8">
                           <div className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-200 font-semibold">
                              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-500 text-white flex items-center justify-center"><Check className="w-3 h-3 stroke-[3]" /></div>
                              100 Scouts / Day
                          </div>
                          <div className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-200 font-semibold">
                              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-500 text-white flex items-center justify-center"><Check className="w-3 h-3 stroke-[3]" /></div>
                              Deep Research Mode
                          </div>
                      </div>

                      <button 
                        onClick={onUpgrade}
                        className="w-full py-4 rounded-full bg-primary-vibrant hover:bg-indigo-600 text-white font-bold text-sm transition-all hover:shadow-lg hover:shadow-primary-vibrant/25 hover:scale-[1.02] active:scale-[0.98]"
                      >
                        Upgrade to Pro
                      </button>
                    </div>
                  </div>

                  {/* Ultimate Plan */}
                  <div className="p-5 sm:p-6 rounded-[24px] border border-zinc-200 dark:border-white/5 bg-white dark:bg-white/5 hover:border-zinc-300 dark:hover:border-white/10 transition-colors">
                    <div className="flex justify-between items-center mb-3">
                      <div>
                        <h3 className="font-bold text-lg text-zinc-900 dark:text-white flex items-center gap-2">
                          Ultimate
                          <Infinity className="w-4 h-4 text-primary-vibrant" />
                        </h3>
                      </div>
                      <span className="text-2xl font-bold text-zinc-900 dark:text-white">$49</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 mb-5 font-medium">
                          <Check className="w-4 h-4 text-green-500" />
                          Unlimited Scouts + API Access
                    </div>
                    <button 
                      onClick={onUpgrade}
                      className="w-full py-3.5 rounded-full border border-zinc-200 dark:border-white/10 bg-transparent hover:bg-zinc-50 dark:hover:bg-white/10 text-zinc-900 dark:text-white font-bold text-sm transition-colors"
                    >
                      Select Ultimate
                    </button>
                  </div>

               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingModal;