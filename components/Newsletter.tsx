
import React from 'react';
import { Send } from 'lucide-react';

const Newsletter: React.FC = () => {
  return (
    <section className="py-32 bg-white border-t border-black/5">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative p-16 md:p-24 rounded-[4rem] bg-solnx-grey border border-zinc-100 overflow-hidden text-center shadow-sm">
          {/* Subtle Accent Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-solnx-purple/5 rounded-full blur-[140px] -z-10"></div>
          
          <div className="relative z-10">
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-solnx-dark tracking-tighter mb-8 leading-[0.9]">
              Stay Informed
            </h3>
            <p className="text-zinc-500 mb-12 max-w-lg mx-auto font-light leading-relaxed text-lg">
              Insights into the evolving world of multi-agent systems and autonomous orchestration.
            </p>
            
            <form className="w-full max-w-lg mx-auto flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="agent@studio.ai"
                className="flex-1 px-8 py-5 rounded-full bg-white border border-zinc-200 text-solnx-dark placeholder:text-zinc-400 focus:outline-none focus:border-solnx-purple transition-all text-sm shadow-sm"
                required
              />
              <button 
                type="submit"
                className="px-12 py-5 rounded-full bg-solnx-dark text-white font-bold uppercase tracking-widest text-[10px] flex items-center justify-center gap-3 hover:bg-solnx-purple transition-all active:scale-95 shadow-xl shadow-black/10"
              >
                Subscribe
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
            <p className="mt-10 text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400">Join the Intelligent Collective.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
