
import React from 'react';
import { AUDIENCE_PANELS } from '../constants';
import { ArrowUpRight } from 'lucide-react';

const Audience: React.FC = () => {
  return (
    <section className="py-32 bg-solnx-grey border-y border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20 text-center md:text-left reveal">
          <h2 className="text-[10px] font-bold text-solnx-cyan uppercase tracking-[0.5em] mb-6">Verticals</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-solnx-dark tracking-tight">Built for Production</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {AUDIENCE_PANELS.map((panel, i) => (
            <div 
              key={panel.title}
              className="group relative p-10 rounded-[3rem] bg-white border border-zinc-100 hover:border-solnx-purple/20 transition-all duration-700 flex flex-col justify-between h-[300px] shadow-sm reveal"
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-zinc-50 flex items-center justify-center text-solnx-cyan group-hover:bg-solnx-cyan group-hover:text-white transition-all duration-500">
                    {panel.icon}
                  </div>
                  <h4 className="text-2xl font-display font-bold text-solnx-dark group-hover:translate-x-1 transition-transform duration-500">{panel.title}</h4>
                </div>
                <p className="text-zinc-500 leading-relaxed max-w-sm font-light">
                  {panel.description}
                </p>
              </div>

              <button className="mt-8 self-start flex items-center gap-2 px-8 py-3.5 rounded-full bg-solnx-dark text-white font-bold text-[10px] uppercase tracking-widest hover:bg-solnx-purple hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-black/5 active:scale-95">
                {panel.cta}
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Audience;
