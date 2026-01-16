
import React from 'react';
import { ArrowRight, Rocket, UserPlus, Database, Cpu, Zap, Search } from 'lucide-react';

interface OnboardingPageProps {
  type: 'get-started' | 'start-building';
  navigateTo: (v: string) => void;
}

const OnboardingPage: React.FC<OnboardingPageProps> = ({ type, navigateTo }) => {
  const isStartBuilding = type === 'start-building';

  const templates = [
    { name: "Support Agent", icon: <UserPlus className="w-5 h-5" />, desc: "Context-aware helpdesk automation." },
    { name: "Data Extraction", icon: <Database className="w-5 h-5" />, desc: "Structured data from any source." },
    { name: "Code Assistant", icon: <Cpu className="w-5 h-5" />, desc: "Custom coding agent studio." }
  ];

  return (
    <div className="pt-40 pb-32 bg-solnx-white min-h-screen text-solnx-dark">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <div className="w-24 h-24 rounded-[2.5rem] bg-zinc-50 border border-zinc-200 flex items-center justify-center text-solnx-cyan mx-auto mb-10 shadow-sm">
            {isStartBuilding ? <Rocket className="w-10 h-10" /> : <UserPlus className="w-10 h-10" />}
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter mb-8 leading-none">
            {isStartBuilding ? "Launch Engine" : "Access Studio"}
          </h1>
          <p className="text-xl text-zinc-500 font-light max-w-lg mx-auto leading-relaxed">
            {isStartBuilding 
              ? "Deploy a production-ready template or engineer a custom reasoning loop." 
              : "Initialize your workspace and begin architecting intelligence."}
          </p>
        </div>

        {isStartBuilding ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {templates.map((t, i) => (
              <div key={i} className="group p-10 rounded-[3rem] bg-white border border-zinc-100 hover:border-solnx-purple hover:shadow-2xl hover:shadow-black/5 transition-all cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-zinc-50 flex items-center justify-center text-zinc-400 mb-10 group-hover:bg-solnx-purple group-hover:text-white transition-all border border-zinc-100">
                  {t.icon}
                </div>
                <h4 className="font-bold text-solnx-dark mb-3 text-lg">{t.name}</h4>
                <p className="text-[10px] text-zinc-400 mb-10 uppercase tracking-widest font-bold leading-relaxed">{t.desc}</p>
                <div className="flex items-center gap-3 text-[10px] font-bold text-solnx-purple uppercase tracking-[0.3em] group-hover:translate-x-1 transition-transform">
                  Initialize <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
            <div className="p-10 rounded-[3rem] border-2 border-dashed border-zinc-200 flex flex-col items-center justify-center text-center hover:border-solnx-cyan hover:bg-zinc-50 transition-all cursor-pointer group">
              <Zap className="w-10 h-10 text-zinc-200 group-hover:text-solnx-cyan transition-colors mb-6" />
              <h4 className="font-bold text-zinc-400 group-hover:text-solnx-dark transition-colors text-lg">Blank Engine</h4>
              <p className="text-[10px] text-zinc-300 uppercase tracking-widest mt-2 font-bold">Custom Build</p>
            </div>
          </div>
        ) : (
          <div className="bg-solnx-grey p-12 md:p-20 rounded-[4rem] border border-zinc-100 mb-20 shadow-sm max-w-2xl mx-auto">
            <div className="space-y-8">
              <div className="space-y-4">
                <label className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400 ml-4">Full Identity</label>
                <input type="text" placeholder="John Doe" className="w-full px-8 py-5 rounded-2xl bg-white border border-zinc-200 outline-none focus:border-solnx-purple transition-all text-sm placeholder:text-zinc-300" />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400 ml-4">Corporate Endpoint</label>
                <input type="email" placeholder="agent@studio.ai" className="w-full px-8 py-5 rounded-2xl bg-white border border-zinc-200 outline-none focus:border-solnx-purple transition-all text-sm placeholder:text-zinc-300" />
              </div>
              <button className="w-full py-6 rounded-full bg-solnx-dark text-white font-bold uppercase tracking-widest text-[10px] hover:bg-solnx-purple transition-all mt-6 shadow-xl shadow-black/5">
                Initialize Workspace
              </button>
            </div>
          </div>
        )}

        <div className="flex justify-center items-center gap-16 text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-300">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-solnx-cyan animate-pulse"></span>
            Lattice Node: Online
          </div>
          <div className="flex items-center gap-3">
            <Search className="w-3.5 h-3.5" />
            V2.5 API Sync Active
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;
