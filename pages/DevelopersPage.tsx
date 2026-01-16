
import React from 'react';
import { Code, Terminal, BookOpen, Cpu, Copy } from 'lucide-react';

const DevelopersPage: React.FC<{ navigateTo: (v: string) => void }> = ({ navigateTo }) => {
  const codeSnippet = `
import { SolnxAgent } from "@solnx/sdk";

const agent = new SolnxAgent({
  type: "orchestrator",
  goal: "Optimize supply chain routes",
  memory: true
});

await agent.launch();
  `.trim();

  return (
    <div className="pt-32 pb-24 bg-solnx-dark text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-20">
          {/* Main Content */}
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-solnx-cyan/10 border border-solnx-cyan/20 text-solnx-cyan text-xs font-bold uppercase mb-6">
              V2.5 Stable
            </div>
            <h1 className="text-5xl font-display font-bold mb-6">Build the Future of <span className="text-solnx-purple">Agency</span></h1>
            <p className="text-white/60 text-xl max-w-2xl mb-12">
              Solnx provides the infrastructure, orchestration layers, and memory engines to build production-ready agentic systems in minutes.
            </p>

            <div className="grid sm:grid-cols-2 gap-8 mb-16">
              {[
                { title: "Universal SDK", desc: "Available for TypeScript, Python, and Rust.", icon: <Terminal className="w-6 h-6" /> },
                { title: "Agent Memory", desc: "Long-term persistent storage for reasoning.", icon: <Cpu className="w-6 h-6" /> },
                { title: "Orchestration", desc: "Multi-agent task distribution and planning.", icon: <BookOpen className="w-6 h-6" /> },
                { title: "Open API", desc: "RESTful endpoints for custom integrations.", icon: <Code className="w-6 h-6" /> }
              ].map((item, i) => (
                <div key={i} className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-solnx-cyan/30 transition-all">
                  <div className="text-solnx-cyan mb-4">{item.icon}</div>
                  <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                  <p className="text-white/40 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>

            <button 
              onClick={() => navigateTo('start-building')}
              className="px-10 py-4 rounded-full bg-solnx-cyan text-solnx-dark font-bold text-lg hover:scale-105 transition-transform"
            >
              Get API Key
            </button>
          </div>

          {/* Code Preview */}
          <div className="lg:w-[450px] shrink-0">
            <div className="bg-[#010101] rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
              <div className="px-6 py-4 bg-white/5 flex items-center justify-between">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                </div>
                <div className="text-xs text-white/30 font-mono">main.ts</div>
                <Copy className="w-4 h-4 text-white/20 cursor-pointer hover:text-white transition-colors" />
              </div>
              <div className="p-8 font-mono text-sm">
                <pre className="text-solnx-cyan">
                  {codeSnippet}
                </pre>
              </div>
            </div>
            
            <div className="mt-8 p-6 rounded-3xl bg-gradient-to-br from-solnx-purple/20 to-transparent border border-solnx-purple/20">
              <h5 className="font-bold mb-2">Join the Community</h5>
              <p className="text-white/40 text-sm mb-4">Discuss patterns with 10k+ engineers in our Discord.</p>
              <button className="text-sm font-bold text-solnx-purple hover:underline">Join Discord Server →</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DevelopersPage;
