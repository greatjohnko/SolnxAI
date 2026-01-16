
import React from 'react';
import { Search, Book, Play, MessageCircle, ArrowRight } from 'lucide-react';

const ResourcesPage: React.FC<{ navigateTo: (v: string) => void }> = ({ navigateTo }) => {
  return (
    <div className="pt-40 pb-32 bg-solnx-dark min-h-screen text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
          <div className="max-w-2xl text-center md:text-left">
            <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter mb-10">Solnx <br /><span className="text-zinc-600">Academy</span></h1>
            <p className="text-xl text-zinc-400 font-light leading-relaxed">
              Technical guides, research papers, and implementation patterns for modern autonomous systems.
            </p>
          </div>
          <div className="w-full md:w-96 relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-600 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search collective knowledge..."
              className="w-full pl-14 pr-6 py-4 rounded-full bg-white/[0.03] border border-white/5 focus:outline-none focus:border-solnx-purple transition-all text-sm placeholder:text-zinc-700"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-32">
          {[
            { title: "Multi-Agent Protocols", tag: "Research", icon: <Book className="w-5 h-5" /> },
            { title: "Scaling Reasoning Engines", tag: "Technical", icon: <ArrowRight className="w-5 h-5" /> },
            { title: "The SDK Reference", tag: "Docs", icon: <Play className="w-5 h-5" /> },
            { title: "Memory and Context RAG", tag: "Engineering", icon: <MessageCircle className="w-5 h-5" /> },
            { title: "Enterprise Use-Cases", tag: "Business", icon: <ArrowRight className="w-5 h-5" /> },
            { title: "Visualizing Orchestration", tag: "Tutorial", icon: <Play className="w-5 h-5" /> }
          ].map((item, i) => (
            <div key={i} className="group p-10 rounded-[2.5rem] bg-white/[0.02] border border-white/5 hover:border-solnx-cyan/20 hover:bg-white/[0.04] transition-all duration-500">
              <span className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-8">{item.tag}</span>
              <h3 className="text-2xl font-display font-bold mb-6 tracking-tight group-hover:text-solnx-cyan transition-colors">{item.title}</h3>
              <p className="text-zinc-500 text-sm mb-10 leading-relaxed font-light">Deep architectural insights into performance metrics and node distribution.</p>
              <div className="text-zinc-700 group-hover:text-solnx-cyan transition-colors">
                {item.icon}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-16 p-12 md:p-20 rounded-[4rem] bg-white/[0.02] border border-white/5 items-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-solnx-cyan/5 blur-[100px]"></div>
          <div className="flex-1 relative z-10">
            <h2 className="text-4xl font-display font-bold mb-4">Join the Lab</h2>
            <p className="text-zinc-500 font-light text-lg">Weekly research delivered to the autonomous engineering community.</p>
          </div>
          <div className="flex w-full lg:w-auto gap-4 relative z-10">
            <input 
              type="email" 
              placeholder="Your email"
              className="flex-1 lg:w-72 px-8 py-5 rounded-full bg-black/40 border border-white/5 outline-none focus:border-solnx-cyan text-sm"
            />
            <button className="px-10 py-5 rounded-full bg-white text-black font-bold uppercase tracking-widest text-[10px] hover:scale-105 transition-transform">
              Join
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResourcesPage;
