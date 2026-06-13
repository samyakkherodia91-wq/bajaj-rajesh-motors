import React, { useState } from 'react';
import { Vehicle } from '../types';
import { Check, HelpCircle } from 'lucide-react';
import { WHATSAPP_PHONE } from '../data';

interface ComparisonSuiteProps {
  selectedList: Vehicle[];
  onRemoveFromCompare: (vehicle: Vehicle) => void;
  onClearCompare: () => void;
}

export default function ComparisonSuite({ selectedList, onRemoveFromCompare, onClearCompare }: ComparisonSuiteProps) {
  const [showTable, setShowTable] = useState<boolean>(false);

  // Find the winning metric indices to highlight them with custom gold/neon badges
  const getWinnerIndex = (metric: 'onRoadPrice' | 'topSpeed' | 'mileageNumeric') => {
    if (selectedList.length < 2) return -1;
    
    // Convert mileage to average number for comparison
    const parsedMileageValues = selectedList.map(v => {
      const match = v.mileage.match(/\d+/);
      return match ? parseInt(match[0]) : 0;
    });

    if (metric === 'onRoadPrice') {
      // Lowest price wins
      const prices = selectedList.map(v => v.onRoadPrice);
      const minPrice = Math.min(...prices);
      return prices.indexOf(minPrice);
    } else if (metric === 'topSpeed') {
      // Highest top speed wins
      const speeds = selectedList.map(v => v.topSpeed);
      const maxSpeed = Math.max(...speeds);
      return speeds.indexOf(maxSpeed);
    } else if (metric === 'mileageNumeric') {
      // Highest mileage wins
      const maxMil = Math.max(...parsedMileageValues);
      return parsedMileageValues.indexOf(maxMil);
    }
    return -1;
  };

  const priceWinnerIdx = getWinnerIndex('onRoadPrice');
  const speedWinnerIdx = getWinnerIndex('topSpeed');
  const mileageWinnerIdx = getWinnerIndex('mileageNumeric');

  const getWhatsAppLink = (vehicle: Vehicle) => {
    const msg = `Hello Bajaj Rajesh Motors! I am highly interested in booking the premium version of ${vehicle.name} under comparison. Please share the out-on-road pricing for Vallabhnagar Rajasthan and guide my order booking.`;
    return `https://wa.me/9413849311?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section id="compare" className="py-20 px-4 md:px-8 bg-[#050505] relative border-t border-white/10">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-neon-cyan/3 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 space-y-2">
          <h2 className="text-3xl md:text-4xl font-sans font-black text-white tracking-tight uppercase">
            COMPARISON <span className="text-neon-cyan neon-glow-cyan">SUITE</span>
          </h2>
          <div className="h-[2px] w-16 bg-neon-cyan mx-auto mt-2 rounded-full"></div>
          <p className="text-white/50 text-xs md:text-sm mt-3 max-w-2xl mx-auto font-sans">
            Instantly benchmark technical superiority. Select up to 3 cars/bikes from the fleet above to unlock side-by-side telemetry breakdown.
          </p>
        </div>

        {/* Selection List and Status */}
        <div className="max-w-4xl mx-auto glass-panel rounded-3xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8 pb-6 border-b border-white/10">
            <div>
              <h3 className="text-lg font-bold text-white">Compare Queue</h3>
              <p className="text-xs text-white/40">Need 2 or 3 vehicles to calculate recommendations</p>
            </div>
            {selectedList.length > 0 && (
              <button 
                onClick={onClearCompare}
                className="text-xs text-neon-cyan hover:underline font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Clear Selected Stack ({selectedList.length})
              </button>
            )}
          </div>

          {/* Slots Cards layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[0, 1, 2].map((slotIndex) => {
              const vehicle = selectedList[slotIndex];
              return (
                <div 
                  key={slotIndex}
                  className={`relative h-44 rounded-2xl flex flex-col justify-between p-5 border transition-all duration-300 ${
                    vehicle 
                      ? 'bg-white/3 border-white/10' 
                      : 'bg-white/1 border-dashed border-white/10 flex items-center justify-center'
                  }`}
                >
                  {vehicle ? (
                    <>
                      <button 
                        onClick={() => onRemoveFromCompare(vehicle)}
                        className="absolute top-3 right-3 text-white/50 hover:text-white bg-black/60 p-1.5 rounded-full text-xs transition duration-200 cursor-pointer"
                        title="Remove"
                      >
                        ✕
                      </button>
                      <div>
                        <span className="text-[9px] font-mono text-neon-cyan uppercase tracking-widest">{vehicle.segment}</span>
                        <h4 className="text-base font-bold text-white mt-1 line-clamp-1">{vehicle.name}</h4>
                        <p className="text-[10px] text-white/60 font-medium tracking-wide mt-0.5 uppercase">{vehicle.variant.substring(0, 22)}...</p>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <span className="text-white/40 text-[10px] font-mono">ON-ROAD PRICE</span>
                        <span className="text-white font-extrabold text-sm">₹{vehicle.onRoadPrice.toLocaleString('en-IN')}</span>
                      </div>
                    </>
                  ) : (
                    <div className="text-center p-3">
                      <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center mx-auto text-white/30 mb-2 font-mono text-sm font-bold">
                        {slotIndex + 1}
                      </div>
                      <span className="text-xs text-white/30 font-medium">Empty Slot</span>
                      <p className="text-[10px] text-white/20 mt-0.5">Please check "Add to Compare" above</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Trigger button */}
          <div className="text-center">
            <button
              onClick={() => setShowTable(true)}
              disabled={selectedList.length < 2}
              id="compare-analytical-trigger"
              className={`px-8 py-4 rounded-full font-black uppercase tracking-widest text-[10px] transition-all pointer-events-auto cursor-pointer block w-full text-center ${
                selectedList.length >= 2
                  ? 'neon-bg text-black hover:opacity-90 shadow-lg shadow-cyan-950/20 neon-glow'
                  : 'bg-white/5 text-white/20 border border-white/5 cursor-not-allowed'
              }`}
            >
              Find the Best Bike
            </button>
          </div>
        </div>

        {/* Diagnostic Interactive Table details */}
        {showTable && selectedList.length >= 2 && (
          <div className="max-w-5xl mx-auto mt-12 glass-panel rounded-3xl overflow-hidden animate-slide-up">
            <div className="p-6 bg-white/3 border-b border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-white font-sans uppercase tracking-widest">Side-By-Side Spec Matrix</h3>
                <p className="text-xs text-white/50">Winning specs are automatically highlighted for elite purchasing efficiency</p>
              </div>
              <button 
                onClick={() => setShowTable(false)}
                className="text-white/60 hover:text-white text-[10px] font-black uppercase tracking-wider border border-white/10 hover:border-white/30 rounded-full px-4 py-2 transition duration-200 cursor-pointer"
              >
                Collapse Matrix
              </button>
            </div>

            {/* Overflow wrapper */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs md:text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/2">
                    <th className="p-4 font-mono text-white/40 uppercase tracking-widest text-[10px]">SPECIFICATIONS</th>
                    {selectedList.map((vehicle, idx) => (
                      <th key={vehicle.id} className="p-4 align-top w-1/4">
                        <div className="font-sans font-black text-white text-base uppercase tracking-wider">{vehicle.name}</div>
                        <div className="text-[9px] text-white/50 font-mono tracking-wider mt-1 uppercase">{vehicle.variant}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {/* Category */}
                  <tr>
                    <td className="p-4 font-mono text-white/60 bg-white/2 font-bold uppercase text-[10px] tracking-wider">SEGMENT CLASS</td>
                    {selectedList.map((vehicle) => (
                      <td key={vehicle.id} className="p-4">
                        <span className="px-2.5 py-1 bg-white/5 text-white font-bold tracking-wide rounded text-[10px] uppercase border border-white/10">
                          {vehicle.segment}
                        </span>
                      </td>
                    ))}
                  </tr>

                  {/* Engine CC */}
                  <tr>
                    <td className="p-4 font-mono text-white/60 bg-white/2 font-bold uppercase text-[10px] tracking-wider">ENGINE POWER</td>
                    {selectedList.map((vehicle) => (
                      <td key={vehicle.id} className="p-4 font-mono text-white/80">
                        {vehicle.engineCc}
                      </td>
                    ))}
                  </tr>

                  {/* On-Road Price */}
                  <tr>
                    <td className="p-4 font-mono text-white/60 bg-white/2 font-bold uppercase text-[10px] tracking-wider font-sans">VALLABHNAGAR PRICE</td>
                    {selectedList.map((vehicle, idx) => {
                      const isWinner = idx === priceWinnerIdx;
                      return (
                        <td key={vehicle.id} className={`p-4 font-bold ${isWinner ? 'text-neon-cyan bg-neon-cyan/5 border-l-2 border-neon-cyan/40' : 'text-white/80'}`}>
                          <div className="flex flex-col">
                            <span>₹{vehicle.onRoadPrice.toLocaleString('en-IN')}</span>
                            {isWinner && (
                              <span className="text-[9px] text-neon-cyan uppercase tracking-widest font-mono mt-1">
                                ★ Economical Selection
                              </span>
                            )}
                          </div>
                        </td>
                      );
                    })}
                  </tr>

                  {/* Top Speed */}
                  <tr>
                    <td className="p-4 font-mono text-white/60 bg-white/2 font-bold uppercase text-[10px] tracking-wider font-sans">MAX SPEED CAPACITY</td>
                    {selectedList.map((vehicle, idx) => {
                      const isWinner = idx === speedWinnerIdx;
                      return (
                        <td key={vehicle.id} className={`p-4 font-mono ${isWinner ? 'text-neon-cyan bg-neon-cyan/5 font-bold border-l-2 border-neon-cyan/40' : 'text-white/60'}`}>
                          <div className="flex flex-col">
                            <span>{vehicle.topSpeed} km/h</span>
                            {isWinner && (
                              <span className="text-[9px] text-neon-cyan uppercase tracking-widest font-mono mt-1">
                                ⚡ Highest Speed index
                              </span>
                            )}
                          </div>
                        </td>
                      );
                    })}
                  </tr>

                  {/* Mileage */}
                  <tr>
                    <td className="p-4 font-mono text-white/60 bg-white/2 font-bold uppercase text-[10px] tracking-wider font-sans">CERTIFIED MILEAGE</td>
                    {selectedList.map((vehicle, idx) => {
                      const isWinner = idx === mileageWinnerIdx;
                      return (
                        <td key={vehicle.id} className={`p-4 ${isWinner ? 'text-neon-cyan bg-neon-cyan/5 font-bold border-l-2 border-neon-cyan/40' : 'text-white/60'}`}>
                          <div className="flex flex-col">
                            <span>{vehicle.mileage}</span>
                            {isWinner && (
                              <span className="text-[9px] text-neon-cyan uppercase tracking-widest font-mono mt-1">
                                ☘ Best Mileage index
                              </span>
                            )}
                          </div>
                        </td>
                      );
                    })}
                  </tr>

                  {/* Fuel Type */}
                  <tr>
                    <td className="p-4 font-mono text-white/60 bg-white/2 font-bold uppercase text-[10px] tracking-wider">CONVENTIONAL FUEL</td>
                    {selectedList.map((vehicle) => (
                      <td key={vehicle.id} className="p-4 text-white/80 font-semibold font-mono">
                        {vehicle.fuelType}
                      </td>
                    ))}
                  </tr>

                  {/* Custom Tech Signature bullet lists */}
                  <tr className="align-top">
                    <td className="p-4 font-mono text-white/60 bg-white/2 font-bold uppercase text-[10px] tracking-wider">CORE TECH HIGHLIGHTS</td>
                    {selectedList.map((vehicle) => (
                      <td key={vehicle.id} className="p-4">
                        <ul className="space-y-1.5 text-xs text-white/60 list-none pl-0">
                          {vehicle.features.slice(0, 3).map((feat, idx) => (
                            <li key={idx} className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan inline-block"></span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>

                  {/* Interactive Instant Book column triggers */}
                  <tr>
                    <td className="p-4 font-mono text-white/60 bg-[#00F5FF]/1 font-bold uppercase text-[10px] tracking-wider">BOOK ONLINE</td>
                    {selectedList.map((vehicle) => (
                      <td key={vehicle.id} className="p-4">
                        <a
                          href={getWhatsAppLink(vehicle)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2.5 neon-bg text-black font-black text-[10px] rounded-full hover:opacity-90 active:scale-95 transition-all text-center block uppercase tracking-wider neon-glow"
                        >
                          Select {vehicle.name}
                        </a>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="p-5 bg-white/2 border-t border-white/10 text-center text-xs text-white/40 font-sans">
              Prices and technical indices compiled for <strong>313601, Rajasthan, Vallabhnagar, Near Bypass</strong> authorized dealership specifications. Contact showroom relations for official exact quotations.
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
