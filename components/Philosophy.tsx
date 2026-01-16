
import React from 'react';

const Philosophy: React.FC = () => {
  return (
    <section className="py-32 bg-hero-gradient relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
      
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <h2 className="text-solnx-cyan font-bold uppercase tracking-[0.3em] mb-8">Our Philosophy</h2>
        <h3 className="text-4xl md:text-6xl font-display font-bold text-solnx-white mb-10 leading-tight">
          The Future of Work is <span className="text-solnx-cyan italic">Autonomous</span>
        </h3>
        <p className="text-xl md:text-2xl text-white/80 font-light leading-relaxed mb-12">
          Solnx AI believes the next era of software will not wait for commands. 
          Systems will understand context, set goals, coordinate actions, and continuously improve. 
          We are building the systems that don't just follow—they lead.
        </p>
        <button className="px-10 py-4 rounded-full bg-solnx-white text-solnx-blue font-bold text-lg hover:scale-105 transition-transform shadow-2xl">
          Our Vision
        </button>
      </div>
    </section>
  );
};

export default Philosophy;
