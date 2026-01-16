
import React from 'react';
import { BUILD_CARDS } from '../constants';
import { ChevronRight } from 'lucide-react';

const WhatWeBuild: React.FC = () => {
  return (
    <section id="solutions" className="py-32 bg-solnx-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24 reveal">
          <h2 className="text-[10px] font-bold text-solnx-purple uppercase tracking-[0.5em] mb-6">Capabilities</h2>
          <h3 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-solnx-dark tracking-tighter mb-8 leading-none">Engineering <br /> Autonomous Scale</h3>
          <p className="text-zinc-500 max-w-2xl mx-auto font-light leading-relaxed text-lg">
            We architect the infrastructure that allows intelligence to move from prompt-response to planning-execution.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {BUILD_CARDS.map((card, i) => (
            <div 
              key={card.id} 
              className="group p-10 rounded-[2.5rem] bg-white border border-zinc-100 shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_80px_rgb(0,0,0,0.08)] hover:-translate-y-3 transition-all duration-700 reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="w-16 h-16 rounded-2xl bg-zinc-50 flex items-center justify-center mb-10 border border-zinc-100 group-hover:border-solnx-cyan/30 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500">
                {card.icon}
              </div>
              <h4 className="text-xl font-display font-bold text-solnx-dark mb-4 tracking-tight">{card.title}</h4>
              <p className="text-zinc-400 text-sm leading-relaxed mb-10 font-light">
                {card.description}
              </p>
              <button className="flex items-center gap-2 text-[10px] font-bold text-zinc-300 uppercase tracking-[0.2em] group-hover:text-solnx-purple transition-all">
                Explore Logic
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeBuild;
