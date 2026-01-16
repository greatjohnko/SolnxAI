
import React from 'react';
import { Target, Heart, Users, Zap } from 'lucide-react';

const CompanyPage: React.FC<{ navigateTo: (v: string) => void }> = ({ navigateTo }) => {
  return (
    <div className="pt-40 pb-32 bg-solnx-dark min-h-screen text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mb-32">
          <h1 className="text-7xl md:text-9xl font-display font-bold tracking-tighter mb-12 leading-[0.9]">
            Systems <br />that <span className="text-solnx-purple">lead</span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-500 leading-relaxed font-light max-w-3xl">
            Founded in 2024 to transition software from a "passive utility" to an "autonomous partner". 
            We are a collective of researchers and engineers architecting the future of agency.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-24 mb-40">
          <div className="relative aspect-[4/3] rounded-[3.5rem] overflow-hidden bg-white/5 border border-white/5 group">
            <img 
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200" 
              alt="Neural background" 
              className="w-full h-full object-cover grayscale opacity-30 group-hover:opacity-60 transition-opacity duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-solnx-dark via-transparent to-transparent flex items-end p-12">
              <div>
                <h4 className="text-3xl font-display font-bold mb-2">Studio HQ</h4>
                <p className="text-zinc-500 text-sm uppercase tracking-widest">Distributed Engineering</p>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col justify-center space-y-16">
            {[
              { title: "Our Mission", text: "Democratize autonomous intelligence for resilient organizations.", icon: <Target className="w-5 h-5" /> },
              { title: "Our Vision", text: "A world where workflows execute with human-like reasoning at scale.", icon: <Heart className="w-5 h-5" /> },
              { title: "The Team", text: "A remote-first squad of builders from the top AI labs.", icon: <Users className="w-5 h-5" /> }
            ].map((item, i) => (
              <div key={i} className="flex gap-8 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-solnx-purple shrink-0 group-hover:border-solnx-cyan/50 transition-colors">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-3 tracking-tight">{item.title}</h4>
                  <p className="text-zinc-500 leading-relaxed font-light text-sm">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-[4rem] p-16 md:p-24 flex flex-col items-center text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-glow-gradient"></div>
          <div className="w-20 h-20 rounded-full bg-solnx-purple/10 flex items-center justify-center text-solnx-purple mb-10 border border-solnx-purple/20 relative">
            <Zap className="w-8 h-8" />
          </div>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 tracking-tight">Engineer the Agency</h2>
          <p className="text-zinc-500 max-w-2xl mb-12 text-lg font-light leading-relaxed">
            Join an ambitious studio obsessed with building the next era of computing.
          </p>
          <button className="px-12 py-5 rounded-full bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-solnx-cyan hover:text-white transition-all shadow-2xl">
            Open Positions
          </button>
        </div>
      </div>
    </div>
  );
};

export default CompanyPage;
