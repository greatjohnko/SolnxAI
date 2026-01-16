
import React from 'react';
import { BUILD_CARDS } from '../constants';
import { ArrowRight, Check } from 'lucide-react';

const SolutionsPage: React.FC<{ navigateTo: (v: string) => void }> = ({ navigateTo }) => {
  return (
    <div className="pt-40 pb-32 bg-solnx-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-32 reveal">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold text-solnx-dark tracking-tighter mb-10 leading-[0.85]">
            Enterprise <br /> <span className="text-zinc-300">Intelligence</span>
          </h1>
          <p className="text-xl text-zinc-500 max-w-2xl mx-auto font-light leading-relaxed">
            Specialized autonomous ecosystems designed for high-stakes operational reasoning and multi-step execution.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 mb-32">
          {BUILD_CARDS.map((card, i) => (
            <div key={i} className="group p-12 rounded-[4rem] bg-white border border-zinc-100 hover:border-solnx-purple/30 transition-all duration-700 shadow-[0_8px_40px_rgb(0,0,0,0.02)] hover:shadow-2xl hover:shadow-black/5 reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="flex items-start gap-10 mb-12">
                <div className="w-16 h-16 rounded-2xl bg-zinc-50 border border-zinc-100 flex items-center justify-center text-solnx-cyan shadow-sm group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shrink-0">
                  {card.icon}
                </div>
                <div>
                  <h2 className="text-3xl font-display font-bold text-solnx-dark mb-4 tracking-tight group-hover:translate-x-1 transition-transform duration-500">{card.title}</h2>
                  <p className="text-zinc-500 leading-relaxed font-light text-lg">{card.description}</p>
                </div>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-6 mb-12">
                {["Context-aware logic", "Full API Integration", "Dynamic Reasoning", "Self-Optimizing"].map((feature, idx) => (
                  <div key={feature} className="flex items-center gap-4 transition-all duration-500 hover:translate-x-1" style={{ transitionDelay: `${idx * 0.05}s` }}>
                    <div className="w-6 h-6 rounded-full bg-solnx-purple/10 flex items-center justify-center border border-solnx-purple/10">
                      <Check className="w-3 h-3 text-solnx-purple" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">{feature}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => navigateTo('start-building')}
                className="w-full py-6 rounded-full bg-solnx-dark text-white font-bold uppercase tracking-widest text-[10px] flex items-center justify-center gap-3 hover:bg-solnx-purple transition-all shadow-xl shadow-black/10 active:scale-95"
              >
                Deploy Solution
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="p-16 md:p-24 rounded-[4rem] bg-solnx-dark border border-white/5 text-center relative overflow-hidden group reveal">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-solnx-cyan/5 blur-[120px] transition-all duration-1000 group-hover:bg-solnx-purple/10"></div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-8 tracking-tight relative z-10">Request a Custom Build</h2>
          <p className="text-zinc-500 mb-12 text-lg max-w-xl mx-auto font-light leading-relaxed relative z-10">
            Our engineering team architects bespoke multi-agent systems for complex, high-consequence environments.
          </p>
          <button 
            onClick={() => navigateTo('demo')}
            className="px-12 py-5 rounded-full bg-white text-black font-bold uppercase tracking-widest text-[10px] hover:scale-105 transition-all duration-500 relative z-10 shadow-2xl active:scale-95"
          >
            Engineering Consultation
          </button>
        </div>
      </div>
    </div>
  );
};

export default SolutionsPage;
