import React, { useState } from 'react';
import { Vehicle } from '../types';
import { VEHICLES, WHATSAPP_PHONE } from '../data';
import { AlertCircle, Check, HelpCircle, Info, Maximize2, Percent, RefreshCw, ShoppingBag, Sliders, Sparkles } from 'lucide-react';

interface FleetSectionProps {
  onAddToCompare: (vehicle: Vehicle) => void;
  selectedCompareList: Vehicle[];
}

export default function FleetSection({ onAddToCompare, selectedCompareList }: FleetSectionProps) {
  // Filtering states
  const [selectedSegment, setSelectedSegment] = useState<string>('All');
  
  // Quickview modal state
  const [activeQuickview, setActiveQuickview] = useState<Vehicle | null>(null);



  // Segment Options
  const segments = ['All', 'Pulsar', 'Cruiser', 'Tourer', 'Eco Innovation', 'Electric Scooty'];

  // Filtered list
  const filteredVehicles = selectedSegment === 'All' 
    ? VEHICLES
    : VEHICLES.filter(v => v.segment === selectedSegment);

  // Toggle selection
  const handleCompareClick = (v: Vehicle) => {
    onAddToCompare(v);
  };

  // Check if compared
  const isCompared = (id: string) => {
    return selectedCompareList.some(item => item.id === id);
  };



  // Generate Smart Pre-Fill text message link
  const getWhatsAppLink = (vehicle: Vehicle) => {
    const message = `Hello Bajaj Rajesh Motors! I am highly interested in booking the premium ${vehicle.name} variant. Please share the out-on-road pricing for Vallabhnagar Rajasthan, available exchange offers, and schedule my test ride.`;
    return `https://wa.me/9413849311?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="fleet" className="py-20 px-4 md:px-8 bg-[#050505] relative border-t border-white/10">
      {/* Top Background Pattern */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-neon-cyan/3 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-neon-cyan/3 blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto">
        
        {/* CRITICAL HEADING REGULATION AND BOLD REQ */}
        <div className="text-center mb-16 space-y-2">
          <h2 className="text-3xl md:text-5xl font-sans font-black text-white tracking-tight uppercase">
            OUR <span className="text-neon-cyan neon-glow-cyan">FLEET</span>
          </h2>
          <div className="h-[2px] w-16 bg-neon-cyan mx-auto mt-2 rounded-full"></div>
          <p className="text-white/50 text-sm md:text-base mt-4 max-w-2xl mx-auto font-sans">
            Experience the full lineage of extreme performance. Filter by segment below and select models to construct side-by-side spec comparisons on the fly.
          </p>
        </div>

        {/* Category Pill Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-12">
          {segments.map((seg) => (
            <button
              key={seg}
              onClick={() => setSelectedSegment(seg)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 pointer-events-auto cursor-pointer ${
                selectedSegment === seg
                  ? 'neon-bg text-black shadow-lg shadow-cyan-950/20 font-black'
                  : 'bg-white/5 text-white/60 border border-white/10 hover:text-white hover:border-white/30'
              }`}
            >
              {seg}
            </button>
          ))}
        </div>

        {/* Comparison floating notice if any vehicle is selected */}
        {selectedCompareList.length > 0 && (
          <div className="mb-8 p-4 bg-zinc-950/95 border border-white/10 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4 max-w-4xl mx-auto animate-bounce-slow">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/5 text-neon-cyan rounded-lg">
                <RefreshCw className="w-5 h-5 animate-spin" style={{ animationDuration: '4s' }} />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-zinc-100">
                  Comparison Stack: <span className="text-neon-cyan font-bold">{selectedCompareList.length} of 3</span> selected
                </h4>
                <p className="text-xs text-white/50">
                  {selectedCompareList.map(v => v.name).join(' vs ')}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <a 
                href="#compare" 
                className="px-4 py-2 neon-bg text-black font-extrabold text-xs rounded-full hover:opacity-90 transition-all uppercase tracking-wider"
              >
                Compare Now ({selectedCompareList.length})
              </a>
            </div>
          </div>
        )}

        {/* Vehicle cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVehicles.map((vehicle) => {
            const isComp = isCompared(vehicle.id);
            return (
              <div 
                key={vehicle.id} 
                className="glass-panel hover:border-neon-cyan/30 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col group hover:shadow-2xl hover:shadow-black"
                id={`vehicle-card-${vehicle.id}`}
              >
                {/* Photo Header */}
                <div className="relative aspect-video w-full overflow-hidden bg-zinc-900">
                  {/* Absolute badging inside card */}
                  <div className="absolute top-3 left-3 z-10 bg-black/80 text-[10px] text-neon-cyan font-mono tracking-widest px-2.5 py-1.5 rounded-full border border-neon-cyan/20 uppercase flex items-center gap-1.5 backdrop-blur-sm">
                    <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse"></span>
                    {vehicle.segment}
                  </div>
                  <div className="absolute top-3 right-3 z-10 bg-white/10 text-white text-[10px] font-bold px-2.5 py-1.5 rounded-lg border border-white/20 backdrop-blur-sm">
                    {vehicle.fuelType}
                  </div>

                  <img 
                    src={vehicle.imageUrl} 
                    alt={vehicle.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Subtle black overlay fade */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent"></div>

                  <button 
                    onClick={() => setActiveQuickview(vehicle)}
                    id={`quick-view-${vehicle.id}`}
                    className="absolute bottom-3 right-3 bg-black/80 hover:bg-black p-2 rounded-lg text-white text-xs border border-white/10 flex items-center gap-1 transition-all opacity-0 group-hover:opacity-100 cursor-pointer backdrop-blur-sm hover:text-neon-cyan hover:border-neon-cyan/30"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Specs Detail</span>
                  </button>
                </div>

                {/* Card Info Details */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    {/* Model Title & Price */}
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="text-xl md:text-2xl font-sans font-black text-white tracking-widest uppercase group-hover:text-neon-cyan transition-colors">
                        {vehicle.name}
                      </h3>
                      <div className="text-right">
                        <span className="text-[9px] text-white/40 block font-mono">ON-ROAD VALLABHNAGAR</span>
                        <span className="font-sans font-extrabold text-neon-cyan text-lg">
                          ₹{vehicle.onRoadPrice.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-white/60 font-medium uppercase tracking-wider mb-2">
                      {vehicle.variant}
                    </p>

                    <p className="text-zinc-400 text-xs line-clamp-2 mb-4 leading-relaxed italic">
                      "{vehicle.tagline}"
                    </p>

                    {/* Specifications List */}
                    <div className="grid grid-cols-2 gap-3 p-3 bg-white/3 rounded-xl border border-white/5 mb-4 text-xs">
                      <div>
                        <span className="text-white/40 text-[9px] uppercase font-mono block">Power & Engine</span>
                        <span className="font-medium text-white/80">{vehicle.engineCc}</span>
                      </div>
                      <div>
                        <span className="text-white/40 text-[9px] uppercase font-mono block">Peak Power</span>
                        <span className="font-medium text-white/80">{vehicle.maxPower.split('@')[0]}</span>
                      </div>
                      <div>
                        <span className="text-white/40 text-[9px] uppercase font-mono block">Certified Mileage</span>
                        <span className="font-bold text-neon-cyan">{vehicle.mileage}</span>
                      </div>
                      <div>
                        <span className="text-white/40 text-[9px] uppercase font-mono block">Top Speed capability</span>
                        <span className="font-medium text-white/80">{vehicle.topSpeed} km/h</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Area */}
                  <div className="space-y-3">
                    {/* Compare Checkbox Trigger */}
                    <button
                      onClick={() => handleCompareClick(vehicle)}
                      id={`compare-btn-${vehicle.id}`}
                      className={`w-full py-2.5 rounded-xl border text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        isComp 
                          ? 'bg-neon-cyan/20 border-neon-cyan text-neon-cyan shadow shadow-cyan-950/40'
                          : 'bg-white/5 border-white/10 text-white/70 hover:text-white hover:border-white/30 hover:bg-white/10'
                      }`}
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isComp ? 'animate-spin' : ''}`} style={{ animationDuration: isComp ? '6s' : '0s' }} />
                      <span>{isComp ? 'Added to Comparison' : 'Add to Compare'}</span>
                    </button>

                    {/* Booking / WhatsApp pre-filled button */}
                    <a
                      href={getWhatsAppLink(vehicle)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full h-11 px-6 bg-gradient-to-r from-emerald-600 to-[#16a34a] text-white font-bold text-xs rounded-xl hover:opacity-90 active:scale-98 transition-all flex items-center justify-center gap-2 tracking-widest uppercase shadow-lg shadow-emerald-950/20"
                    >
                      <ShoppingBag className="w-4 h-4 text-white" />
                      <span>Book Instantly via WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Specifications Details Deep-Dive modal */}
      {activeQuickview && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-3xl p-6 md:p-8 animate-scale-up text-left">
            
            {/* Close button */}
            <button 
              onClick={() => setActiveQuickview(null)}
              className="absolute top-4 right-4 p-2 bg-zinc-900 hover:bg-zinc-800 rounded-full text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              ✕
            </button>

            {/* Modal Heading */}
            <div className="mb-4">
              <span className="text-orange-500 text-xs font-mono uppercase tracking-widest">{activeQuickview.segment} Segment</span>
              <h3 className="text-2xl md:text-3xl font-display font-extrabold text-white mt-1">
                {activeQuickview.name}
              </h3>
              <p className="text-[#00FFFF] text-xs font-mono font-bold mt-1 uppercase">{activeQuickview.variant}</p>
            </div>

            {/* Layout Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="aspect-video rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800 mb-4">
                  <img 
                    src={activeQuickview.imageUrl} 
                    alt={activeQuickview.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="bg-zinc-900/30 p-4 rounded-xl border border-zinc-900">
                  <h4 className="text-xs font-semibold text-zinc-400 uppercase mb-2">Available Palette</h4>
                  <div className="flex flex-wrap gap-2">
                    {activeQuickview.colors.map((color, idx) => (
                      <span key={idx} className="px-2.5 py-1 bg-zinc-900 text-zinc-300 text-[11px] rounded border border-zinc-800 font-medium">
                        {color}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {/* Tech specifications sheet */}
                <h4 className="text-xs font-semibold text-zinc-400 uppercase border-b border-zinc-900 pb-2">Technical Specifications</h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1 bg-zinc-900/40 px-2 rounded">
                    <span className="text-zinc-500">Engine Displacement</span>
                    <span className="text-zinc-200 font-semibold">{activeQuickview.engineCc}</span>
                  </div>
                  <div className="flex justify-between py-1 bg-zinc-900/40 px-2 rounded">
                    <span className="text-zinc-500">Maximum Power Output</span>
                    <span className="text-zinc-200 font-semibold">{activeQuickview.maxPower}</span>
                  </div>
                  <div className="flex justify-between py-1 bg-[#00FF66]/5 px-2 rounded text-[#00FF66]">
                    <span>Certified Mileage</span>
                    <span className="font-bold">{activeQuickview.mileage}</span>
                  </div>
                  <div className="flex justify-between py-1 bg-zinc-900/40 px-2 rounded">
                    <span className="text-zinc-500">Ex-Showroom Price</span>
                    <span className="text-zinc-200 font-semibold">₹{activeQuickview.exShowroomPrice.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between py-1 bg-zinc-900/40 px-2 rounded">
                    <span className="text-zinc-500">On-Road Rajasthan</span>
                    <span className="text-orange-400 font-bold">₹{activeQuickview.onRoadPrice.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Key Technologies bullet points */}
                <h4 className="text-xs font-semibold text-zinc-400 uppercase border-b border-zinc-900 pb-2">Signature Technologies</h4>
                <div className="grid grid-cols-2 gap-1.5 text-[11px] text-zinc-300">
                  {activeQuickview.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-[#00FF66] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Book Now Button inside Specs view */}
            <div className="mt-8 flex justify-end gap-3 border-t border-zinc-900 pt-5">
              <button 
                onClick={() => setActiveQuickview(null)}
                className="px-5 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-xl text-xs font-semibold uppercase cursor-pointer"
              >
                Close Spec Panel
              </button>
              <a 
                href={getWhatsAppLink(activeQuickview)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center gap-2"
              >
                Book This Variant
              </a>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
