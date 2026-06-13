import React from 'react';
import { Phone, MapPin, Zap, Compass, RefreshCw, Calculator, MessageSquare, Award } from 'lucide-react';
import { GENERAL_PHONE, SHOWROOM_ADDRESS } from '../data';

interface HeaderProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
}

export default function Header({ onNavClick, activeSection }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-white/10 px-4 py-4 lg:px-8 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand Logo & Name */}
        <div 
          className="flex items-center gap-4 cursor-pointer group"
          onClick={() => onNavClick('hero')}
        >
          <div>
            <div className="flex items-center gap-2">
              <span className="font-sans font-black tracking-tighter uppercase text-xl lg:text-2xl text-white">
                BAJAJ <span className="neon-accent">RAJESH MOTORS</span>
              </span>
            </div>
            <div className="flex items-center gap-1 text-[10px] text-white/50 tracking-widest uppercase">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-neon-cyan animate-pulse"></span>
              Elite Showroom | Vallabhnagar
            </div>
          </div>
        </div>

        {/* Navigation Desktop Navigation */}
        <nav className="flex flex-wrap items-center justify-center gap-4 lg:gap-6 text-xs md:text-sm font-semibold uppercase tracking-wider">
          <button 
            onClick={() => onNavClick('fleet')} 
            className={`flex items-center gap-1.5 cursor-pointer py-1 px-1 transition-colors ${
              activeSection === 'fleet' ? 'text-neon-cyan border-b-2 border-neon-cyan' : 'text-white/60 hover:text-white'
            }`}
          >
            <Compass className="w-4 h-4" />
            Our Fleet
          </button>
          
          <button 
            onClick={() => onNavClick('compare')} 
            className={`flex items-center gap-1.5 cursor-pointer py-1 px-1 transition-colors ${
              activeSection === 'compare' ? 'text-neon-cyan border-b-2 border-neon-cyan' : 'text-white/60 hover:text-white'
            }`}
          >
            <RefreshCw className="w-4 h-4" />
            Comparison Suite
          </button>

          <button 
            onClick={() => onNavClick('location')} 
            className={`flex items-center gap-1.5 cursor-pointer py-1 px-1 transition-colors ${
              activeSection === 'location' ? 'text-neon-cyan border-b-2 border-neon-cyan' : 'text-white/60 hover:text-white'
            }`}
          >
            <MapPin className="w-4 h-4" />
            Address & Map
          </button>
        </nav>

        {/* Call to Action Button */}
        <div className="flex items-center gap-3">
          <a
            href={`tel:${GENERAL_PHONE}`}
            id="call-now-header"
            className="flex items-center gap-2 text-sm font-semibold hover:text-neon-cyan transition-colors"
          >
            <Phone className="w-4 h-4 text-neon-cyan animate-bounce" />
            <span className="text-white/60 hidden sm:inline">Call Relations:</span>
            <span className="text-white font-bold">{GENERAL_PHONE}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
