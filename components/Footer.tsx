
import React from 'react';
import { SolnxLogo } from '../constants';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

interface FooterProps {
  navigateTo: (view: string) => void;
}

const Footer: React.FC<FooterProps> = ({ navigateTo }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-solnx-dark pt-32 pb-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-16 mb-24">
          {/* Logo Column */}
          <div className="col-span-2 lg:col-span-2">
            <button onClick={() => navigateTo('home')} className="flex items-center gap-3 mb-8 focus:outline-none group">
              <SolnxLogo className="w-9 h-9 transition-transform group-hover:rotate-12" />
              <span className="text-xl font-display font-bold text-white tracking-tight">
                Solnx <span className="text-solnx-purple">AI</span>
              </span>
            </button>
            <p className="text-zinc-500 max-w-xs mb-10 leading-relaxed text-sm">
              Engineering autonomous systems that reason, act, and scale. The future of intelligence is decentralized and agentic.
            </p>
            <div className="flex gap-4">
              {[Twitter, Linkedin, Github, Mail].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-zinc-500 hover:text-white hover:border-white/20 transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {[
            { title: "Platform", links: ["AI Automation", "Agentic AI", "Custom Tools", "Infrastructure"] },
            { title: "Resources", links: ["Academy", "Docs", "API Reference", "Status"] },
            { title: "Studio", links: ["Our Story", "Vision", "Careers", "Support"] }
          ].map((col, i) => (
            <div key={i}>
              <h5 className="text-[10px] font-bold text-white uppercase tracking-[0.3em] mb-8">{col.title}</h5>
              <ul className="space-y-4">
                {col.links.map((link) => (
                  <li key={link}>
                    <button 
                      onClick={() => navigateTo(link.toLowerCase().replace(' ', '-'))} 
                      className="text-sm text-zinc-500 hover:text-solnx-cyan transition-colors"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-bold uppercase tracking-widest text-zinc-600">
          <p>© {currentYear} Solnx AI Studio. All rights reserved.</p>
          <div className="flex gap-12">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
