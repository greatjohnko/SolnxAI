
import React from 'react';
import { Calendar, Mail, MessageSquare, CheckCircle } from 'lucide-react';

const DemoPage: React.FC<{ navigateTo: (v: string) => void }> = ({ navigateTo }) => {
  return (
    <div className="pt-40 pb-32 bg-solnx-dark min-h-screen text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-24 items-start">
          <div className="flex-1">
            <h1 className="text-7xl md:text-8xl font-display font-bold tracking-tighter mb-12">The <br /><span className="text-zinc-600">Protocol</span></h1>
            <p className="text-xl text-zinc-400 mb-16 leading-relaxed font-light max-w-xl">
              Collaborate with our solution architects to transform your organizational workflows into autonomous systems.
            </p>

            <div className="space-y-12">
              {[
                { title: "Bespoke Architecture", text: "Custom reasoning loops designed for your unique logic.", icon: <Calendar className="w-5 h-5 text-solnx-cyan" /> },
                { title: "Technical Integration", text: "Deep dives into SDK, memory, and orchestration.", icon: <MessageSquare className="w-5 h-5 text-solnx-purple" /> },
                { title: "Value Projection", text: "Quantifiable metrics on operational autonomy.", icon: <CheckCircle className="w-5 h-5 text-zinc-400" /> }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-white/20 transition-all">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold tracking-tight mb-2">{item.title}</h4>
                    <p className="text-sm text-zinc-500 font-light leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-[550px] shrink-0 w-full">
            <div className="bg-white/[0.02] p-12 md:p-16 rounded-[4rem] border border-white/5 shadow-3xl">
              <h3 className="text-3xl font-display font-bold mb-10 tracking-tight">Request Protocol</h3>
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-600 ml-4">Given Name</label>
                    <input type="text" className="w-full px-8 py-5 rounded-2xl bg-black/40 border border-white/5 focus:border-solnx-purple outline-none transition-all text-sm" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-600 ml-4">Surname</label>
                    <input type="text" className="w-full px-8 py-5 rounded-2xl bg-black/40 border border-white/5 focus:border-solnx-purple outline-none transition-all text-sm" />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-600 ml-4">Corporate Email</label>
                  <input type="email" className="w-full px-8 py-5 rounded-2xl bg-black/40 border border-white/5 focus:border-solnx-purple outline-none transition-all text-sm" />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-600 ml-4">Description of Agency</label>
                  <textarea className="w-full px-8 py-5 rounded-2xl bg-black/40 border border-white/5 focus:border-solnx-purple outline-none transition-all h-40 text-sm"></textarea>
                </div>
                <button className="w-full py-6 rounded-full bg-white text-black font-bold uppercase tracking-widest text-[10px] hover:bg-solnx-cyan hover:text-white transition-all shadow-2xl mt-4">
                  Request Access
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DemoPage;
