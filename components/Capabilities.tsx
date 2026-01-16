
import React from 'react';
import { CheckCircle2, Workflow, ArrowUpRight, Cpu, Zap, Layers } from 'lucide-react';

const Capabilities: React.FC = () => {
  const points = [
    "Autonomous decision loops",
    "Self-correcting agent chains",
    "Multi-modal reasoning layers",
    "Persistent memory engines",
    "Semantic knowledge graphs",
    "Real-time orchestration"
  ];

  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-24 items-center">
          
          {/* Left: Enhanced Animated Workflow Visual */}
          <div className="flex-1 w-full reveal">
            <div className="relative aspect-square max-w-lg mx-auto bg-solnx-grey rounded-[4.5rem] border border-zinc-100 shadow-2xl shadow-black/[0.02] flex items-center justify-center p-12 overflow-hidden group">
              {/* Background accent */}
              <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] group-hover:scale-110 transition-transform duration-1000"></div>
              
              {/* SVG Engine */}
              <svg viewBox="0 0 400 400" className="w-full h-full relative z-10 drop-shadow-2xl">
                <defs>
                  <linearGradient id="flowGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00A4FF" stopOpacity="0" />
                    <stop offset="50%" stopColor="#9B51E0" />
                    <stop offset="100%" stopColor="#00A4FF" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Main Hub Ring */}
                <circle cx="200" cy="200" r="140" fill="none" stroke="#F3F4F6" strokeWidth="1" strokeDasharray="10 10" className="animate-[spin_60s_linear_infinite]" />
                <circle cx="200" cy="200" r="100" fill="none" stroke="#E5E7EB" strokeWidth="1" strokeDasharray="5 5" className="animate-[spin_40s_linear_infinite_reverse]" />

                {/* Connections */}
                <path d="M200 60 L 200 340" stroke="#E5E7EB" strokeWidth="0.5" />
                <path d="M60 200 L 340 200" stroke="#E5E7EB" strokeWidth="0.5" />
                
                {/* Data Pulses */}
                <circle r="4" fill="#9B51E0" className="animate-[ping_3s_infinite]">
                  <animateMotion dur="3s" repeatCount="indefinite" path="M200 60 L 200 340" />
                </circle>
                <circle r="4" fill="#00A4FF" className="animate-[ping_4s_infinite_delay-1000]">
                  <animateMotion dur="4s" repeatCount="indefinite" path="M60 200 L 340 200" />
                </circle>

                {/* Floating Agent Nodes */}
                <g className="animate-float">
                  <rect x="170" y="30" width="60" height="60" rx="20" fill="white" stroke="#F3F4F6" strokeWidth="1" />
                  <foreignObject x="185" y="45" width="30" height="30">
                    <div className="text-solnx-purple"><Cpu className="w-full h-full" /></div>
                  </foreignObject>
                </g>

                <g className="animate-float" style={{ animationDelay: '1s' }}>
                  <rect x="170" y="310" width="60" height="60" rx="20" fill="white" stroke="#F3F4F6" strokeWidth="1" />
                  <foreignObject x="185" y="325" width="30" height="30">
                    <div className="text-solnx-cyan"><Zap className="w-full h-full" /></div>
                  </foreignObject>
                </g>

                {/* Central Engine */}
                <g className="animate-pulse-slow">
                  <rect x="150" y="150" width="100" height="100" rx="30" fill="white" stroke="#F3F4F6" strokeWidth="1" className="shadow-2xl" />
                  <foreignObject x="170" y="170" width="60" height="60">
                    <div className="flex items-center justify-center h-full w-full text-solnx-dark">
                      <Layers className="w-full h-full" />
                    </div>
                  </foreignObject>
                </g>
              </svg>

              <div className="absolute top-12 left-12 px-5 py-2.5 rounded-full bg-white border border-zinc-100 shadow-sm text-[9px] font-bold uppercase tracking-[0.3em] text-zinc-400 backdrop-blur-sm">
                Reasoning Protocol: Active
              </div>
              <div className="absolute bottom-12 right-12 px-5 py-2.5 rounded-full bg-solnx-dark border border-white/5 shadow-2xl text-[9px] font-bold uppercase tracking-[0.3em] text-white">
                Execution Lattice: Validated
              </div>
            </div>
          </div>

          {/* Right: Text content */}
          <div className="flex-1 reveal" style={{ transitionDelay: '0.2s' }}>
            <h2 className="text-[10px] font-bold text-solnx-purple uppercase tracking-[0.5em] mb-8">Architectural Depth</h2>
            <h3 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-solnx-dark mb-12 leading-[0.9] tracking-tighter">
              A Living Core <br /> For <span className="text-zinc-400">Autonomous Flow</span>
            </h3>
            
            <div className="grid sm:grid-cols-2 gap-y-8 gap-x-12 mb-16">
              {points.map((point, i) => (
                <div key={point} className="flex items-center gap-5 reveal" style={{ transitionDelay: `${0.3 + i * 0.1}s` }}>
                  <div className="w-6 h-6 rounded-full bg-solnx-cyan/10 flex items-center justify-center border border-solnx-cyan/10 shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5 text-solnx-cyan" />
                  </div>
                  <span className="text-zinc-500 text-sm font-medium tracking-tight">{point}</span>
                </div>
              ))}
            </div>

            <button className="group px-12 py-6 rounded-full bg-solnx-dark text-white font-bold text-[11px] uppercase tracking-[0.3em] flex items-center justify-center gap-4 hover:bg-solnx-purple transition-all shadow-2xl shadow-black/10 active:scale-95">
              Access Core API
              <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
