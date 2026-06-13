import React from 'react';
import { Sparkles, ArrowRight, Zap, Trophy, ShieldCheck, Milestone } from 'lucide-react';
import { GENERAL_PHONE } from '../data';

interface HeroProps {
  onTourClick: () => void;
  onExploreClick: () => void;
}

export default function Hero({ onTourClick, onExploreClick }: HeroProps) {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-[#050505] py-20 px-4">
      {/* Absolute Ambient Background Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-neon-cyan/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[450px] h-[450px] rounded-full bg-neon-cyan/10 blur-[130px] pointer-events-none"></div>
      
      {/* Subtly textured background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none"></div>

      <div className="relative max-w-6xl mx-auto text-center z-10 space-y-6">
        
        {/* Flagship Badge Accent */}
        <div className="inline-flex items-center gap-2 glass-panel neon-border px-4 py-2 rounded-full text-neon-cyan font-mono text-xs tracking-wider uppercase mb-4 animate-fade-in">
          <Sparkles className="w-4 h-4 text-neon-cyan animate-spin" style={{ animationDuration: '8s' }} />
          <span>BAJAJ AUTHORISED FLAGSHIP DEALERSHIP VALLABHNAGAR</span>
        </div>

        {/* Brand Main Title */}
        <h1 className="font-sans font-black tracking-tighter text-white mb-2 text-4xl sm:text-6xl lg:text-7xl uppercase">
          The Pinnacle of <br className="hidden sm:inline" />
          <span className="text-neon-cyan neon-glow-cyan">
            AUTOMOTIVE ADRENALINE
          </span>
        </h1>

        {/* CRITICAL BRAND PHRASE HIGHLIGHT - MUST BE BOLD */}
        <div className="space-y-2">
          <span className="text-[10px] uppercase tracking-[0.3em] text-neon-cyan font-bold">Featured Masterpiece</span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl pulsar-font leading-tight text-white italic">
            "Pulsar definitely daring in cool look"
          </h2>
        </div>

        <p className="text-white/60 text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed font-sans mt-4">
          Welcome to <strong className="text-white">Bajaj Rajesh Motors</strong>. Experience engineering excellence and aggressive street-fighter aesthetics. Our luxury showroom carries the world's most aggressive sport bikes, classic cruisers, dynamic tourers, and revolutionary eco-hybrid/electric innovation in Vallabhnagar.
        </p>

        {/* Main CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={onExploreClick}
            id="hero-explore-cta"
            className="w-full sm:w-auto neon-bg px-8 py-4 text-xs font-black uppercase tracking-widest rounded-full neon-glow transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>Explore Our Fleet</span>
            <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1.5 transition-transform" />
          </button>
          
          <button
            onClick={onTourClick}
            id="hero-tour-cta"
            className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 font-semibold rounded-full tracking-wide transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Virtual Walkthrough</span>
            <Zap className="w-4 h-4 text-neon-cyan" />
          </button>
        </div>

        {/* Highlight Grid Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left border-t border-white/10 pt-12 max-w-4xl mx-auto">
          <div className="p-5 glass-panel rounded-2xl hover:border-white/20 transition duration-300">
            <div className="text-xs text-white/50 font-mono uppercase mb-1 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-neon-cyan" /> Authorized
            </div>
            <div className="text-lg font-black uppercase text-white">100% Genuine</div>
            <div className="text-[11px] text-white/40">Bajaj Parts & Certifications</div>
          </div>

          <div className="p-5 glass-panel rounded-2xl hover:border-white/20 transition duration-300">
            <div className="text-xs text-white/50 font-mono uppercase mb-1 flex items-center gap-1.5">
              <Trophy className="w-3.5 h-3.5 text-neon-cyan" /> Range
            </div>
            <div className="text-lg font-black uppercase text-white">12+ Variants</div>
            <div className="text-[11px] text-white/40">Including World's First CNG</div>
          </div>

          <div className="p-5 glass-panel rounded-2xl hover:border-white/20 transition duration-300">
            <div className="text-xs text-white/50 font-mono uppercase mb-1 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-neon-cyan" /> Finance
            </div>
            <div className="text-lg font-black uppercase text-white">Instant Approval</div>
            <div className="text-[11px] text-white/40">Lowest EMI interest rates</div>
          </div>

          <div className="p-5 glass-panel rounded-2xl hover:border-white/20 transition duration-300">
            <div className="text-xs text-white/50 font-mono uppercase mb-1 flex items-center gap-1.5">
              <Milestone className="w-3.5 h-3.5 text-neon-cyan" /> Value
            </div>
            <div className="text-lg font-black uppercase text-white">Top Exchange</div>
            <div className="text-[11px] text-white/40">Best valuation in Rajasthan</div>
          </div>
        </div>

      </div>
    </section>
  );
}
