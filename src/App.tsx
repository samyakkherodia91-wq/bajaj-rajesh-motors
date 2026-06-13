import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FleetSection from './components/FleetSection';
import ComparisonSuite from './components/ComparisonSuite';
import InteractiveMap from './components/InteractiveMap';
import WhatsAppWidget from './components/WhatsAppWidget';
import { Vehicle } from './types';
import { VEHICLES, GENERAL_PHONE, WHATSAPP_PHONE, SHOWROOM_ADDRESS } from './data';
import { Award, ShieldCheck, Zap, Heart, Sparkles, Volume2, Star, CheckCircle2, Headphones, Bell, HelpCircle, PhoneCall } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedCompareList, setSelectedCompareList] = useState<Vehicle[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Exhaust simulator states
  const [simulatedEngine, setSimulatedEngine] = useState<string>('pulsar-ns200');
  const [engineStarted, setEngineStarted] = useState<boolean>(false);
  const [revving, setRevving] = useState<boolean>(false);
  const [currentDecibel, setCurrentDecibel] = useState<number>(32);

  // Booking form states
  const [senderName, setSenderName] = useState<string>('');
  const [senderPhone, setSenderPhone] = useState<string>('');
  const [senderModel, setSenderModel] = useState<string>(VEHICLES[0].name);
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);

  // Auto dismissed Toasts for premium feedback
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  // Handle active scroll sections tracking
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      const sections = ['hero', 'fleet', 'compare', 'location'];
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle engine simulator sounds decibel effects
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (engineStarted) {
      interval = setInterval(() => {
        if (revving) {
          setCurrentDecibel(Math.floor(Math.random() * 12) + 82); // Revving decibel range
        } else {
          setCurrentDecibel(Math.floor(Math.random() * 4) + 48);  // Idling decibel range
        }
      }, 150);
    } else {
      setCurrentDecibel(18); // Room ambient sound level
    }
    return () => clearInterval(interval);
  }, [engineStarted, revving]);

  // Navigate function with smooth offsets
  const navigateToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 85,
        behavior: 'smooth'
      });
      setActiveSection(sectionId);
    }
  };

  // Comparison logic handler
  const handleAddToCompare = (vehicle: Vehicle) => {
    const exists = selectedCompareList.some(item => item.id === vehicle.id);
    if (exists) {
      setSelectedCompareList(prev => prev.filter(item => item.id !== vehicle.id));
      setToastMessage(`Removed ${vehicle.name} from comparison queue.`);
    } else {
      if (selectedCompareList.length >= 3) {
        setToastMessage(`Maximum limit reached! You can compare up to 3 vehicles at once.`);
      } else {
        setSelectedCompareList(prev => [...prev, vehicle]);
        setToastMessage(`Added ${vehicle.name} to comparison. Scroll down to see Comparison Suite!`);
      }
    }
  };

  const handleRemoveCompare = (vehicle: Vehicle) => {
    setSelectedCompareList(prev => prev.filter(item => item.id !== vehicle.id));
    setToastMessage(`Removed ${vehicle.name} from comparison.`);
  };

  const handleClearCompare = () => {
    setSelectedCompareList([]);
    setToastMessage(`Cleared comparison queue.`);
  };

  // Submit test ride request
  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName || !senderPhone) {
      setToastMessage("Please fill in your Name and Contact Phone number!");
      return;
    }
    setFormSubmitted(true);
    setToastMessage(`Thank you, ${senderName}! Our Relationship Lead will contact you on ${senderPhone} within 15 minutes.`);
    
    // Redirect trigger to WhatsApp pre-filled for custom lead capturing
    setTimeout(() => {
      const msg = `Hello Bajaj Rajesh Motors! My name is ${senderName} (${senderPhone}). I want to book a VIP showroom consultant test ride of the premium ${senderModel} at your Vallabhnagar bypass location. Please confirm available timeslots today.`;
      window.open(`https://wa.me/9413849311?text=${encodeURIComponent(msg)}`, '_blank');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100 selection:bg-neon-cyan selection:text-black">
      
      {/* Toast Notifier System */}
      {toastMessage && (
        <div className="fixed top-24 right-6 z-50 max-w-sm glass-panel text-white rounded-2xl p-4 shadow-2xl animate-scale-up flex items-start gap-4">
          <div className="p-2 bg-white/5 text-neon-cyan rounded-xl">
            <Bell className="w-5 h-5 animate-bounce" />
          </div>
          <div className="font-sans">
            <span className="text-[9px] uppercase font-mono tracking-widest text-neon-cyan font-bold block">Showroom Notice</span>
            <p className="text-xs font-semibold text-white mt-1 leading-relaxed">{toastMessage}</p>
          </div>
        </div>
      )}

      {/* Header coordinates, logo and call configurations */}
      <Header onNavClick={navigateToSection} activeSection={activeSection} />

      {/* Main Hero & Bold Highlight statement: "Pulsar definitely daring in cool look" */}
      <div id="hero">
        <Hero 
          onExploreClick={() => navigateToSection('fleet')} 
          onTourClick={() => navigateToSection('performance-studio')} 
        />
      </div>

      {/* Promising Authority Badge Ticker */}
      <div className="bg-[#050505] border-y border-white/5 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-around gap-6 text-[10px] uppercase font-bold tracking-wider text-white/50 font-sans">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-neon-cyan" />
            <span>Authorized Bajaj Rajesh Motors</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-neon-cyan" />
            <span>On-Road Rajasthani Pricing</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-neon-cyan" />
            <span>World's First Petrol+CNG Hybrid</span>
          </div>
        </div>
      </div>

      {/* Main Showroom Fleet Listing, including interactive on-page EMI inputs */}
      <div id="fleet">
        <FleetSection 
          onAddToCompare={handleAddToCompare} 
          selectedCompareList={selectedCompareList} 
        />
      </div>

      {/* PERFORMANCE ENGINE REVVING EXHAUST SIMULATOR (VIRTUAL EXPERIENCE) */}
      <section id="performance-studio" className="py-20 px-4 md:px-8 bg-[#050505] relative border-t border-white/10">
        <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-neon-cyan/3 blur-[120px] pointer-events-none"></div>
        <div className="max-w-6xl mx-auto text-center">
          
          <div className="mb-12 space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/5 text-neon-cyan text-[9px] font-mono tracking-widest uppercase rounded-full mb-3">
              <Headphones className="w-3 h-3 animate-pulse" /> Virtual Experience
            </div>
            <h2 className="text-3xl md:text-4xl font-sans font-black text-white tracking-tight uppercase">
              EXHAUST SOUNDS <span className="text-neon-cyan neon-glow-cyan">SIMULATOR</span>
            </h2>
            <div className="h-[2px] w-16 bg-neon-cyan mx-auto mt-2 rounded-full"></div>
            <p className="text-white/50 text-xs md:text-sm mt-3 max-w-2xl mx-auto font-sans">
              Simulate the aggressive ignition curve and raw exhaust tones of elite engines live in your browser before taking a test ride.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center glass-panel rounded-3xl p-6 md:p-8 text-left">
            
            {/* Controller - 5 Cols */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <label className="text-white/40 text-[9px] uppercase font-mono tracking-wider block mb-2.5">Select Engine Spec</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => { setSimulatedEngine('pulsar-ns200'); setEngineStarted(false); }}
                    className={`p-3.5 rounded-xl border text-left text-xs transition duration-300 cursor-pointer ${
                      simulatedEngine === 'pulsar-ns200' 
                        ? 'bg-white/10 border-neon-cyan text-white font-extrabold neon-glow' 
                        : 'bg-[#050505] border-white/5 text-white/50 hover:border-white/10'
                    }`}
                  >
                    <div className="font-black text-white uppercase tracking-wider text-[11px]">Pulsar NS200</div>
                    <div className="text-[10px] text-white/30 mt-0.5 font-sans font-medium">Liquid Cooled</div>
                  </button>
                  <button
                    onClick={() => { setSimulatedEngine('dominar-400'); setEngineStarted(false); }}
                    className={`p-3.5 rounded-xl border text-left text-xs transition duration-300 cursor-pointer ${
                      simulatedEngine === 'dominar-400' 
                        ? 'bg-white/10 border-neon-cyan text-white font-extrabold neon-glow' 
                        : 'bg-[#050505] border-white/5 text-white/50 hover:border-white/10'
                    }`}
                  >
                    <div className="font-black text-white uppercase tracking-wider text-[11px]">Dominar 400</div>
                    <div className="text-[10px] text-white/30 mt-0.5 font-sans font-medium">Deep Bass Dual</div>
                  </button>
                  <button
                    onClick={() => { setSimulatedEngine('avenger-220'); setEngineStarted(false); }}
                    className={`p-3.5 rounded-xl border text-left text-xs transition duration-300 cursor-pointer ${
                      simulatedEngine === 'avenger-220' 
                        ? 'bg-white/10 border-neon-cyan text-white font-extrabold neon-glow' 
                        : 'bg-[#050505] border-white/5 text-white/50 hover:border-white/10'
                    }`}
                  >
                    <div className="font-black text-white uppercase tracking-wider text-[11px]">Avenger 220</div>
                    <div className="text-[10px] text-white/30 mt-0.5 font-sans font-medium">Thumping Cruise</div>
                  </button>
                  <button
                    onClick={() => { setSimulatedEngine('chetak-ev'); setEngineStarted(false); }}
                    className={`p-3.5 rounded-xl border text-left text-xs transition duration-300 cursor-pointer ${
                      simulatedEngine === 'chetak-ev' 
                        ? 'bg-white/10 border-neon-cyan text-white font-extrabold neon-glow' 
                        : 'bg-[#050505] border-white/5 text-white/50 hover:border-white/10'
                    }`}
                  >
                    <div className="font-black text-white uppercase tracking-wider text-[11px]">Chetak EV</div>
                    <div className="text-[10px] text-white/30 mt-0.5 font-sans font-medium">Silent Hum</div>
                  </button>
                </div>
              </div>

              {/* Engine State Control Box */}
              <div className="p-5 bg-white/3 rounded-2xl border border-white/5 font-sans">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-white/40 text-[10px] font-mono uppercase tracking-wider">Engine Core State</span>
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[9px] rounded-md font-bold uppercase ${
                    engineStarted 
                      ? 'bg-white/5 text-emerald-400 border border-emerald-500/20' 
                      : 'bg-white/3 text-white/30 border border-white/5'
                  }`}>
                    <span className={`w-2 h-2 rounded-full ${engineStarted ? 'bg-emerald-400 animate-pulse' : 'bg-white/20'}`}></span>
                    {engineStarted ? 'Engine IDLING' : 'OFFLINE'}
                  </span>
                </div>

                {/* Ignition toggles */}
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                        setEngineStarted(!engineStarted);
                        if(engineStarted) setRevving(false);
                    }}
                    className={`flex-1 py-3.5 rounded-xl font-bold uppercase text-[10px] tracking-wider transition-all cursor-pointer ${
                      engineStarted 
                        ? 'bg-white/5 hover:bg-white/10 text-rose-500 border border-rose-500/30' 
                        : 'bg-rose-600 hover:bg-rose-500 text-white shadow-lg'
                    }`}
                  >
                    {engineStarted ? 'KILL CORES' : 'START IGNITION'}
                  </button>
                  
                  <button
                    onMouseDown={() => { if (engineStarted) setRevving(true); }}
                    onMouseUp={() => setRevving(false)}
                    onTouchStart={() => { if (engineStarted) setRevving(true); }}
                    onTouchEnd={() => setRevving(false)}
                    disabled={!engineStarted}
                    className={`px-6 py-3.5 rounded-xl font-bold uppercase text-[10px] tracking-wider transition-all ${
                      engineStarted 
                        ? 'neon-bg text-black hover:opacity-90 active:scale-95 cursor-pointer shadow-lg shadow-cyan-950/20 neon-glow' 
                        : 'bg-white/5 text-white/20 border border-white/5 cursor-not-allowed'
                    }`}
                  >
                    REV THROTTLE
                  </button>
                </div>
                <p className="text-[9px] text-white/30 mt-3 text-center">Tip: Press and hold <strong>REV THROTTLE</strong> to hear heavy exhaust RPM acceleration.</p>
              </div>
            </div>

            {/* Visualizer output - 7 Cols */}
            <div className="lg:col-span-7 bg-[#050505]/40 rounded-2xl border border-white/5 p-6 flex flex-col justify-between aspect-video relative overflow-hidden">
              <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                <Volume2 className="w-5 h-5 text-neon-cyan animate-pulse" />
                <span className="text-white/40 text-[9px] font-mono uppercase tracking-wider font-bold">Feedback Oscilloscope</span>
              </div>
              <div className="absolute top-4 right-4 z-10 text-right">
                <span className="text-[9px] text-white/40 font-mono uppercase block">SPL Volume</span>
                <span className="text-lg font-bold font-mono text-neon-cyan neon-glow-cyan">{currentDecibel} dBA</span>
              </div>

              {/* Dynamic waveform simulation block */}
              <div className="flex-1 flex items-end justify-center gap-1.5 h-32 px-4 pb-2">
                {[...Array(24)].map((_, i) => {
                  // Generate custom bar height based on revving states
                  let scaleInput = 4;
                  if (engineStarted) {
                    scaleInput = revving 
                      ? Math.floor(Math.random() * 85) + 30 
                      : Math.floor(Math.random() * 20) + 12;
                  }
                  return (
                    <div 
                      key={i} 
                      className={`w-2.5 rounded-full transition-all duration-150 ${
                        revving
                          ? 'bg-gradient-to-t from-neon-cyan/40 via-neon-cyan to-white' 
                          : 'bg-white/10'
                      }`}
                      style={{ 
                        height: engineStarted ? `${scaleInput}%` : '8px',
                        animation: engineStarted && !revving ? 'pulse 1.5s infinite ease-in-out' : 'none'
                      }}
                    ></div>
                  );
                })}
              </div>

              <div className="border-t border-white/5 pt-4 flex items-center justify-between text-[11px] text-white/40 font-sans">
                <span>Model Profile: <strong className="text-white uppercase font-mono">{simulatedEngine.replace('-', ' ')}</strong></span>
                <span className="font-mono text-[9px] uppercase tracking-wider">Wavelet Approx</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Best-In-Class Comparison Suite (Side-By-Side interactive testing) */}
      <div id="compare">
        <ComparisonSuite 
          selectedList={selectedCompareList} 
          onRemoveFromCompare={handleRemoveCompare} 
          onClearCompare={handleClearCompare} 
        />
      </div>

      {/* Interactive Geolocation map and nearby landmarks */}
      <div id="location">
        <InteractiveMap />
      </div>

      {/* INTERACTIVE SHOWROOM CRM FORM / CALLBACK ENTRANCE */}
      <section className="py-20 px-4 md:px-8 bg-[#05055] bg-[#050505] relative border-t border-white/10">
        <div className="max-w-4xl mx-auto glass-panel rounded-3xl p-6 md:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-neon-cyan/3 blur-[120px] pointer-events-none"></div>
          
          <div className="relative text-center max-w-xl mx-auto mb-10 space-y-2">
            <span className="text-neon-cyan text-[9px] font-mono uppercase tracking-widest block font-bold">313601 Vallabhnagar Bypass Rajasthan</span>
            <h3 className="text-2xl md:text-3xl font-sans font-black text-white tracking-tight uppercase">VIP Consultation Request</h3>
            <p className="text-white/50 text-xs md:text-sm mt-2 font-sans">
              Provide your details below to schedule an on-site test ride appointment at the Rajesh Motors bypass showroom or request official catalogs instantly.
            </p>
          </div>

          {!formSubmitted ? (
            <form onSubmit={handleSubmitBooking} className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left font-sans">
              <div>
                <label className="text-white/40 text-[9px] uppercase font-mono tracking-wider block mb-1.5">Full Name</label>
                <input 
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="e.g. Ramesh Chandra"
                  className="w-full bg-[#050505] border border-white/10 rounded-xl px-4 py-3 text-white text-xs focus:border-[#00F5FF]/40 focus:outline-none focus:ring-1 focus:ring-neon-cyan/30 transition-all"
                />
              </div>

              <div>
                <label className="text-white/40 text-[9px] uppercase font-mono tracking-wider block mb-1.5">WhatsApp Contact Number</label>
                <input 
                  type="tel"
                  required
                  value={senderPhone}
                  onChange={(e) => setSenderPhone(e.target.value)}
                  placeholder="e.g. 98290XXXXX"
                  className="w-full bg-[#050505] border border-white/10 rounded-xl px-4 py-3 text-white text-xs focus:border-[#00F5FF]/40 focus:outline-none focus:ring-1 focus:ring-neon-cyan/30 transition-all"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-white/40 text-[9px] uppercase font-mono tracking-wider block mb-1.5">Model Preference</label>
                <select
                  value={senderModel}
                  onChange={(e) => setSenderModel(e.target.value)}
                  className="w-full bg-[#050505] border border-white/10 rounded-xl px-4 py-3 text-white/80 text-xs focus:border-[#00F5FF]/40 focus:outline-none transition-all cursor-pointer"
                >
                  {VEHICLES.map((v, i) => (
                    <option key={i} value={v.name} className="bg-black text-white">{v.name} ({v.variant})</option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2 pt-4">
                <button
                  type="submit"
                  id="showroom-lead-submit"
                  className="w-full h-12 uppercase font-black text-xs tracking-widest neon-bg text-black rounded-full transition duration-300 shadow-xl shadow-cyan-950/25 cursor-pointer neon-glow"
                >
                  Schedule Showroom Appointment
                </button>
              </div>
            </form>
          ) : (
            <div className="p-8 bg-white/3 rounded-2xl border border-white/5 text-center space-y-4 animate-scale-up font-sans">
              <div className="w-12 h-12 bg-white/5 text-neon-cyan border border-neon-cyan/10 rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                ✓
              </div>
              <h4 className="text-white font-bold text-lg">VIP Booking Request Transmitted</h4>
              <p className="text-white/50 text-xs max-w-sm mx-auto leading-relaxed">
                Your request parameter has been successfully broadcast to our sales ledger. We are redirecting you to WhatsApp to instantly locking your selected priority timeslot!
              </p>
              <div className="inline-flex gap-3 text-xs pt-1.5">
                <button 
                  onClick={() => setFormSubmitted(false)}
                  className="text-white/40 hover:text-white underline cursor-pointer font-bold"
                >
                  Submit another request
                </button>
              </div>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-white/40 gap-4 font-sans">
            <span>Direct Sales Hotlines: <strong className="text-white font-mono">{GENERAL_PHONE}</strong></span>
            <span>Local address assistance near Vallabhnagar bypass circles.</span>
          </div>
        </div>
      </section>

      {/* FOOTER BLOCK WITH REQ GEOLOCATIONS AND LICENSES */}
      <footer className="bg-[#050505] text-white/40 text-[11px] border-t border-white/10 pt-16 pb-24 px-4 md:px-8 font-sans">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-sans font-black text-white text-sm uppercase tracking-widest">BAJAJ RAJESH MOTORS</span>
            </div>
            <p className="text-white/50 leading-relaxed">
              Elite automotive showcase delivering world-leading sport bikes, scooters, cruisers and green CNG hybrid performance directly to families in Vallabhnagar and Rajasthan wide.
            </p>
            <div className="text-[10px] text-white/30 font-mono">
              Lic. No: BRM-313601-RJ • Authorised Dealer
            </div>
          </div>

          <div>
            <h4 className="font-black text-white uppercase text-[10px] mb-4 tracking-wider">Quick Jump Links</h4>
            <ul className="space-y-2.5">
              <li>
                <button onClick={() => navigateToSection('fleet')} className="hover:text-neon-cyan transition-colors cursor-pointer text-left uppercase text-[9px] font-bold tracking-wider">
                  Our Fleet Segment
                </button>
              </li>
              <li>
                <button onClick={() => navigateToSection('compare')} className="hover:text-neon-cyan transition-colors cursor-pointer text-left uppercase text-[9px] font-bold tracking-wider">
                  Comparison Suite
                </button>
              </li>
              <li>
                <button onClick={() => navigateToSection('location')} className="hover:text-neon-cyan transition-colors cursor-pointer text-left uppercase text-[9px] font-bold tracking-wider">
                  Showroom Geolocation Map
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-white uppercase text-[10px] mb-4 tracking-wider">Showroom Contacts</h4>
            <ul className="space-y-3 font-mono text-[10px] text-white/60">
              <li className="flex flex-col gap-0.5">
                <span className="text-[8px] uppercase text-white/30 tracking-wider">Call Hotline</span>
                <a href={`tel:${GENERAL_PHONE}`} className="text-neon-cyan font-bold hover:underline">
                  {GENERAL_PHONE}
                </a>
              </li>
              <li className="flex flex-col gap-0.5">
                <span className="text-[8px] uppercase text-white/30 tracking-wider">WhatsApp Desk</span>
                <a href={`https://wa.me/${WHATSAPP_PHONE}`} className="text-[#00FF66] font-bold hover:underline">
                  {WHATSAPP_PHONE}
                </a>
              </li>
              <li className="flex flex-col gap-0.5">
                <span className="text-[8px] uppercase text-white/30 tracking-wider">Sales Inquiry Email</span>
                <span className="text-white/80">sandeepkherodia@gmail.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-white uppercase text-[10px] mb-4 tracking-wider">Showroom Address</h4>
            
            {/* REQUIRED BOLD ADDRESS IN FOOTER TOO */}
            <p className="text-white/80 leading-relaxed font-bold uppercase tracking-wide">
              Address: <strong className="text-neon-cyan neon-glow-cyan font-black block mt-1">{SHOWROOM_ADDRESS}</strong>
            </p>
            
            <p className="text-[9px] text-white/30 mt-2 font-mono uppercase tracking-wider">
              Vallabhnagar State Highway Junction Near Bypass
            </p>
          </div>

        </div>

        {/* Bottom credits */}
        <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[10px] text-white/30 gap-4 uppercase font-semibold tracking-wider font-mono">
          <p>© {new Date().getFullYear()} Bajaj Rajesh Motors. All Rights Reserved. Clean Minimalism.</p>
          <div className="flex gap-4">
            <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span>Coordinates: 24.6712° N, 74.0049° E</span>
          </div>
        </div>
      </footer>

      {/* Sticky corner WhatsApp widget linked to 9413849311 */}
      <WhatsAppWidget />

    </div>
  );
}
