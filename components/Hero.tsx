
import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, PlayCircle } from 'lucide-react';

const Stripe3DBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-[#050505]">
      {/* 3D Perspective Container */}
      <div className="absolute inset-0 flex items-center justify-center" style={{ perspective: '1200px' }}>
        <div 
          className="relative w-[200%] h-[200%] transition-transform duration-1000 ease-out"
          style={{ 
            transform: 'rotateX(55deg) rotateZ(-30deg) translateY(-10%)',
            transformStyle: 'preserve-3d'
          }}
        >
          {/* Glowing Floor Grid */}
          <div 
            className="absolute inset-0"
            style={{ 
              backgroundImage: `
                linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)
              `,
              backgroundSize: '80px 80px',
              maskImage: 'radial-gradient(circle at center, black 30%, transparent 70%)'
            }}
          ></div>

          {/* Animated Workflow Nodes (Floating in 3D) */}
          <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
            {/* Logic Node 1 */}
            <div className="absolute top-1/4 left-1/4 animate-float" style={{ transform: 'translateZ(100px)', animationDelay: '0s' }}>
              <div className="w-48 h-16 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center px-6 gap-4 shadow-2xl">
                <div className="w-8 h-8 rounded-lg bg-solnx-cyan/20 border border-solnx-cyan/30 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-solnx-cyan animate-pulse"></div>
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] font-bold text-solnx-cyan uppercase tracking-widest">Input</span>
                  <span className="text-[11px] font-bold text-white uppercase tracking-wider">Unstructured Data</span>
                </div>
              </div>
            </div>

            {/* Logic Node 2 (Center Reasoner) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-float" style={{ transform: 'translateZ(180px)', animationDelay: '1s' }}>
              <div className="w-64 h-24 bg-white/[0.08] backdrop-blur-2xl border border-white/20 rounded-[2rem] flex items-center justify-center gap-6 shadow-[0_0_50px_rgba(155,81,224,0.15)]">
                <div className="w-12 h-12 rounded-2xl bg-solnx-purple/20 border border-solnx-purple/40 flex items-center justify-center animate-spin-slow">
                   <div className="w-6 h-6 border-2 border-solnx-purple border-t-transparent rounded-full"></div>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-solnx-purple uppercase tracking-[0.3em] mb-1">Reasoning</span>
                  <span className="text-xs font-bold text-white uppercase tracking-widest">Autonomous Core</span>
                </div>
              </div>
            </div>

            {/* Logic Node 3 */}
            <div className="absolute bottom-1/4 right-1/4 animate-float" style={{ transform: 'translateZ(120px)', animationDelay: '2s' }}>
              <div className="w-56 h-20 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl flex items-center px-8 gap-5 shadow-2xl">
                <div className="w-10 h-10 rounded-xl bg-solnx-cyan/20 border border-solnx-cyan/30 flex items-center justify-center">
                   <div className="w-4 h-4 text-solnx-cyan">✓</div>
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Output</span>
                  <span className="text-[11px] font-bold text-white uppercase tracking-wider">Action Executed</span>
                </div>
              </div>
            </div>

            {/* 3D Connecting Lines with Flow Pulses */}
            <svg className="absolute inset-0 w-full h-full" style={{ overflow: 'visible', transform: 'translateZ(0px)' }}>
              <defs>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00A4FF" stopOpacity="0" />
                  <stop offset="50%" stopColor="#9B51E0" />
                  <stop offset="100%" stopColor="#00A4FF" stopOpacity="0" />
                </linearGradient>
              </defs>
              
              {/* Complex Path 1 */}
              <path 
                d="M 25% 25% Q 50% 20% 50% 50%" 
                fill="none" 
                stroke="white" 
                strokeOpacity="0.05" 
                strokeWidth="2" 
              />
              <path 
                d="M 25% 25% Q 50% 20% 50% 50%" 
                fill="none" 
                stroke="url(#lineGrad)" 
                strokeWidth="3" 
                strokeDasharray="20, 180"
                className="animate-flow"
              />

              {/* Complex Path 2 */}
              <path 
                d="M 50% 50% Q 50% 80% 75% 75%" 
                fill="none" 
                stroke="white" 
                strokeOpacity="0.05" 
                strokeWidth="2" 
              />
              <path 
                d="M 50% 50% Q 50% 80% 75% 75%" 
                fill="none" 
                stroke="url(#lineGrad)" 
                strokeWidth="3" 
                strokeDasharray="20, 180"
                className="animate-flow"
                style={{ animationDelay: '1.5s' }}
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Atmospheric Gradients */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-[#050505] to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#050505] to-transparent"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,transparent_0%,#050505_80%)]"></div>
      </div>
    </div>
  );
};

interface HeroProps {
  navigateTo: (view: string) => void;
}

const Hero: React.FC<HeroProps> = ({ navigateTo }) => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-solnx-dark">
      {/* Stripe-style 3D Workflow Background */}
      <Stripe3DBackground />

      {/* Content Overlay */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <div className={`inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-zinc-400 text-[10px] font-bold uppercase tracking-[0.5em] mb-12 transition-all duration-1000 transform ${loaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95'}`}>
          <span className="w-2 h-2 rounded-full bg-solnx-cyan animate-pulse shadow-[0_0_10px_#00A4FF]"></span>
          Intelligence In Production
        </div>
        
        <h1 className={`text-6xl md:text-8xl lg:text-9xl font-display font-bold text-white tracking-tighter leading-[0.85] mb-12 transition-all duration-1000 delay-200 transform ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}>
          Engineering <br />
          <span className="text-zinc-500">The New</span> <br />
          Standard
        </h1>

        <p className={`text-lg md:text-xl text-zinc-400 mb-16 max-w-2xl font-sans font-light leading-relaxed transition-all duration-1000 delay-400 transform ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          Solnx AI architects the autonomous backbone of the modern enterprise. We build specialized reasoning agents that integrate into your core logic.
        </p>

        <div className={`flex flex-col sm:flex-row gap-6 justify-center transition-all duration-1000 delay-600 transform ${loaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-95'}`}>
          <button 
            onClick={() => navigateTo('start-building')}
            className="group px-14 py-6 rounded-full bg-white text-black font-bold text-[11px] uppercase tracking-[0.4em] flex items-center justify-center gap-5 hover:bg-solnx-cyan hover:text-white transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-solnx-cyan/20"
          >
            Deploy Engine
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button 
            onClick={() => navigateTo('use-cases')}
            className="px-14 py-6 rounded-full border border-white/10 text-white font-bold text-[11px] uppercase tracking-[0.4em] flex items-center justify-center gap-5 hover:bg-white/5 transition-all backdrop-blur-xl active:scale-95 group"
          >
            <PlayCircle className="w-5 h-5 text-zinc-500 group-hover:text-solnx-purple transition-colors" />
            Watch Demo
          </button>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className={`absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6 transition-all duration-1000 delay-1000 ${loaded ? 'opacity-20' : 'opacity-0'}`}>
        <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-white/50 [writing-mode:vertical-lr]">Scroll</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
