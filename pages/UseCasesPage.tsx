
import React from 'react';
import { USE_CASES } from '../constants';
import { ArrowUpRight, BarChart, Globe, ShieldCheck } from 'lucide-react';

const UseCasesPage: React.FC<{ navigateTo: (v: string) => void }> = ({ navigateTo }) => {
  const categories = [
    { name: "Financial Services", icon: <ShieldCheck className="w-5 h-5 text-solnx-cyan" />, items: ["Automated Auditing", "Risk Assessment", "Fraud Detection"] },
    { name: "Content & Media", icon: <Globe className="w-5 h-5 text-solnx-purple" />, items: ["Dynamic Gen", "Social Orchestration", "Brand Alignment"] },
    { name: "Enterprise Ops", icon: <BarChart className="w-5 h-5 text-zinc-400" />, items: ["Supply Optimization", "HR Onboarding", "Infrastructure Monitoring"] }
  ];

  return (
    <div className="pt-40 pb-32 bg-solnx-dark min-h-screen text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-24 text-center md:text-left">
          <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter mb-10">Practical <br /><span className="text-zinc-600">Autonomy</span></h1>
          <p className="text-xl text-zinc-400 max-w-2xl leading-relaxed font-light">
            Real-world impact across every vertical. Engineering the systems that redefine strategic operational efficiency.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-32">
          {USE_CASES.map((uc, i) => (
            <div key={i} className="group bg-white/[0.02] p-10 rounded-[3rem] border border-white/5 hover:border-solnx-cyan/20 transition-all duration-500">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-solnx-purple mb-8 group-hover:scale-110 transition-transform">
                {uc.icon}
              </div>
              <h3 className="text-2xl font-display font-bold mb-4 tracking-tight">{uc.title}</h3>
              <p className="text-zinc-500 mb-10 text-sm leading-relaxed font-light">
                Implementing context-aware autonomous workflows that eliminate manual overhead in {uc.title.toLowerCase()} environments.
              </p>
              <button className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-solnx-purple group-hover:text-solnx-cyan transition-colors">
                Case Study
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-16">
          {categories.map((cat, i) => (
            <div key={i}>
              <div className="flex items-center gap-4 mb-10">
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">{cat.icon}</div>
                <h4 className="text-lg font-bold tracking-tight">{cat.name}</h4>
              </div>
              <ul className="space-y-4">
                {cat.items.map((item) => (
                  <li key={item} className="p-5 rounded-2xl bg-white/[0.01] border border-white/5 flex justify-between items-center group cursor-pointer hover:bg-white/[0.03] hover:border-white/10 transition-all">
                    <span className="text-zinc-400 text-sm font-medium">{item}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all translate-y-1 group-hover:translate-y-0" />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UseCasesPage;
