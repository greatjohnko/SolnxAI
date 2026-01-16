
import React, { useRef } from 'react';
import { USE_CASES } from '../constants';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const UseCases: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section id="use-cases" className="py-32 bg-solnx-grey border-t border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-[10px] font-bold text-solnx-purple uppercase tracking-[0.5em] mb-6">Applications</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-solnx-dark tracking-tight">Enterprise Success</h3>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => scroll('left')}
              className="p-5 rounded-full border border-zinc-200 bg-white text-zinc-400 hover:text-solnx-dark hover:border-zinc-400 transition-all shadow-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="p-5 rounded-full border border-zinc-200 bg-white text-zinc-400 hover:text-solnx-dark hover:border-zinc-400 transition-all shadow-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex gap-8 overflow-x-auto pb-12 snap-x snap-mandatory scrollbar-hide no-scrollbar"
          style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
        >
          {USE_CASES.map((uc, i) => (
            <div 
              key={i}
              className="min-w-[320px] md:min-w-[420px] snap-center p-12 rounded-[3.5rem] bg-white border border-zinc-100 hover:border-solnx-cyan/20 transition-all duration-500 group shadow-sm hover:shadow-xl hover:shadow-black/5"
            >
              <div className="w-14 h-14 rounded-2xl bg-zinc-50 text-solnx-purple flex items-center justify-center mb-10 border border-zinc-100 group-hover:scale-110 transition-transform">
                {uc.icon}
              </div>
              <h4 className="text-2xl font-display font-bold text-solnx-dark mb-4 tracking-tight">{uc.title}</h4>
              <p className="text-zinc-500 text-base leading-relaxed mb-12 font-light">
                Engineering specialized decision-loops and context-aware agents for {uc.title.toLowerCase()} environments.
              </p>
              <div className="h-0.5 w-12 bg-zinc-100 rounded-full group-hover:w-full group-hover:bg-solnx-cyan transition-all duration-700"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
