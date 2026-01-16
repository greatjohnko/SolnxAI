
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, SolnxLogo } from '../constants';

interface NavbarProps {
  navigateTo: (view: string) => void;
  currentView: string;
}

const Navbar: React.FC<NavbarProps> = ({ navigateTo, currentView }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    const view = href.replace('#', '');
    navigateTo(view);
    setIsOpen(false);
  };

  // Determine if we should use dark text (on light bg) or white text (on dark hero)
  const isDarkBg = !scrolled && currentView === 'home';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass-nav py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <button onClick={() => navigateTo('home')} className="flex items-center gap-2.5 focus:outline-none group">
            <SolnxLogo className="w-8 h-8 transition-transform group-hover:scale-105" />
            <span className={`text-lg font-display font-bold tracking-tight transition-colors duration-300 ${isDarkBg ? 'text-white' : 'text-solnx-dark'}`}>
              Solnx <span className="text-solnx-purple">AI</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {NAV_ITEMS.map((item) => (
              <button 
                key={item.label} 
                onClick={() => handleNavClick(item.href)}
                className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-300 ${
                  currentView === item.href.replace('#', '') 
                    ? 'text-solnx-purple' 
                    : isDarkBg ? 'text-zinc-400 hover:text-white' : 'text-zinc-500 hover:text-solnx-dark'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* CTAs */}
          <div className="hidden md:flex items-center gap-5">
            <button 
              onClick={() => navigateTo('demo')}
              className={`px-6 py-2 text-[11px] font-bold uppercase tracking-widest rounded-full border transition-all duration-300 ${
                isDarkBg 
                  ? 'border-white/10 text-white hover:border-white/30' 
                  : 'border-black/5 text-solnx-dark hover:bg-black/5'
              }`}
            >
              Demo
            </button>
            <button 
              onClick={() => navigateTo('get-started')}
              className={`px-6 py-2 text-[11px] font-bold uppercase tracking-widest rounded-full transition-all duration-300 ${
                isDarkBg
                  ? 'bg-white text-black hover:bg-solnx-cyan hover:text-white'
                  : 'bg-solnx-dark text-white hover:bg-solnx-purple shadow-lg shadow-black/10'
              }`}
            >
              Get Started
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className={isDarkBg ? 'text-white' : 'text-solnx-dark'}>
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className={`md:hidden absolute top-full left-0 w-full p-6 shadow-2xl transition-all duration-300 ${isDarkBg ? 'bg-solnx-dark border-t border-white/5' : 'bg-white border-t border-black/5'}`}>
          <div className="flex flex-col gap-6">
            {NAV_ITEMS.map((item) => (
              <button 
                key={item.label} 
                onClick={() => handleNavClick(item.href)}
                className={`text-sm font-bold uppercase tracking-widest py-2 text-left ${isDarkBg ? 'text-zinc-400' : 'text-zinc-500'}`}
              >
                {item.label}
              </button>
            ))}
            <div className="flex flex-col gap-3 pt-4 border-t border-black/5">
              <button onClick={() => navigateTo('get-started')} className="w-full py-4 rounded-xl bg-solnx-dark text-white font-bold uppercase tracking-widest text-[10px]">
                Get Started
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
