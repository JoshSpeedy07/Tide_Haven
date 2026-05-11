import { motion } from "motion/react";
import { ArrowLeft, Scroll, ShieldCheck, Globe, Users, Map as MapIcon, Gem } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function GameInfo() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-brand-dark pt-32 pb-24">
        <div className="container mx-auto px-4">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-brand-primary font-mono text-xs uppercase tracking-widest mb-12 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} /> RETURN HOME
          </Link>

          {/* Hero Section */}
          <div className="mb-24">
              <h1 className="font-display text-6xl md:text-9xl uppercase tracking-tighter mb-6">DATABASE // TIDE_HAVEN</h1>
              <p className="text-gray-500 font-mono italic">// INTEL, ASSETS, AND SURVIVAL DATA</p>
          </div>

          <div className="space-y-32">
            {/* 1. Lore Section */}
            <section id="lore">
              <div className="flex items-center gap-4 mb-12 border-l-4 border-brand-primary pl-6">
                <Scroll size={32} className="text-brand-primary" />
                <h2 className="font-display text-4xl uppercase tracking-tight">THE LORE</h2>
              </div>
              <div className="grid lg:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <p className="text-gray-400 text-lg leading-relaxed">
                    Tide Haven was once a sanctuary, a peak reaching above the toxic rising tides. But when the rift occurred, the mountain's core vanished, leaving fragments suspended in a semi-stable void.
                  </p>
                  <div className="p-6 bg-white/[0.02] border border-white/5 rounded-sm">
                    <h4 className="text-brand-primary font-mono text-xs uppercase tracking-widest mb-4">// THE COLLAPSE</h4>
                    <p className="text-gray-500 text-sm italic">
                      "We didn't fall to the water. We fell to the nothingness between the atoms." — Unknown Archivist
                    </p>
                  </div>
                </div>
                <div className="aspect-video bg-white/5 rounded-sm overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000">
                   <img src="https://picsum.photos/seed/lore-void/800/450" alt="Void Concept" className="w-full h-full object-cover opacity-60" referrerPolicy="no-referrer" />
                </div>
              </div>
            </section>

            {/* 2. Characters Section */}
            <section id="characters">
              <div className="flex items-center gap-4 mb-12 border-l-4 border-brand-primary pl-6">
                <Users size={32} className="text-brand-primary" />
                <h2 className="font-display text-4xl uppercase tracking-tight">RUNNERS</h2>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { name: "NOX", bio: "Former technician of the Haven. Uses specialized kinetic boots for extended air-time.", type: "LIGHTWEIGHT" },
                  { name: "VESPER", bio: "A scavenger from the low-peaks. Knows the cracks in reality better than anyone.", type: "AGILITY" },
                  { name: "REDACTED", bio: "Information unavailable. Trace atoms suggest high-velocity background.", type: "UNKNOWN" }
                ].map((char, i) => (char.name !== "REDACTED") ? (
                  <motion.div 
                    key={char.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group flex flex-col bg-white/[0.02] border border-white/5 p-8 rounded-sm hover:border-brand-primary/30 transition-colors"
                  >
                    <div className="aspect-[3/4] bg-white/5 mb-6 overflow-hidden rounded-sm relative">
                        <img src={`https://picsum.photos/seed/${char.name.toLowerCase()}/400/533`} alt={char.name} className="w-full h-full object-cover opacity-40 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 grayscale" referrerPolicy="no-referrer" />
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark to-transparent" />
                        <div className="absolute top-4 right-4 bg-brand-primary/20 text-brand-primary font-mono text-[10px] px-2 py-1 rounded-sm">{char.type}</div>
                    </div>
                    <h3 className="font-display text-2xl uppercase mb-2">{char.name}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{char.bio}</p>
                  </motion.div>
                ) : (
                    <div key={char.name} className="flex flex-col bg-brand-dark border border-white/5 p-8 rounded-sm items-center justify-center border-dashed opacity-50">
                        <span className="font-mono text-xs uppercase tracking-[0.4em] text-gray-700">LOCKED_BY_SYSTEM</span>
                    </div>
                ))}
              </div>
            </section>

            {/* 3. Map Section */}
            <section id="map">
              <div className="flex items-center gap-4 mb-12 border-l-4 border-brand-primary pl-6">
                <MapIcon size={32} className="text-brand-primary" />
                <h2 className="font-display text-4xl uppercase tracking-tight">THE SECTORS</h2>
              </div>
              <div className="bg-white/[0.02] border border-white/5 p-8 rounded-sm">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="relative aspect-square md:aspect-video bg-black rounded-sm overflow-hidden shadow-2xl">
                        {/* Map HUD UI */}
                        <div className="absolute inset-0 p-8 flex flex-col justify-between pointer-events-none z-10">
                            <div className="flex justify-between items-start">
                                <span className="font-mono text-[10px] text-brand-primary bg-brand-primary/10 px-2 py-1">SIGNAL: STABLE</span>
                                <span className="font-mono text-[10px] text-gray-600">SECTOR_07_SCAN</span>
                            </div>
                            <div className="flex justify-between items-end">
                                <div className="space-y-1">
                                    <span className="block font-mono text-[8px] text-gray-700 uppercase">LAT: 04.12.92</span>
                                    <span className="block font-mono text-[8px] text-gray-700 uppercase">LNG: 88.01.23</span>
                                </div>
                                <div className="w-12 h-12 border border-brand-primary/20 flex items-center justify-center">
                                    <div className="w-2 h-2 bg-brand-primary animate-pulse" />
                                </div>
                            </div>
                        </div>
                        <img 
                            src="https://picsum.photos/seed/tide-map/1200/800" 
                            alt="Map Overview" 
                            className="w-full h-full object-cover opacity-30 grayscale blur-[2px]" 
                            referrerPolicy="no-referrer"
                        />
                    </div>
                    <div className="space-y-8">
                        <div>
                            <h3 className="font-display text-2xl uppercase mb-4">SECTOR 07: THE PEAKS</h3>
                            <p className="text-gray-400">The primary simulation area. A series of vertical rock shards suspended over a gravity rift. High density of relics, but extreme wind instability.</p>
                        </div>
                        <div>
                            <h3 className="font-display text-2xl uppercase mb-4">THE LOW-TIDE RUINS</h3>
                            <p className="text-gray-500 italic text-sm">// EXPLORATION PENDING // SYSTEM OFFLINE</p>
                        </div>
                    </div>
                </div>
              </div>
            </section>

            {/* 4. Relics Section */}
            <section id="relics">
              <div className="flex items-center gap-4 mb-12 border-l-4 border-brand-primary pl-6">
                <Gem size={32} className="text-brand-primary" />
                <h2 className="font-display text-4xl uppercase tracking-tight">ANCIENT RELICS</h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {[...Array(10)].map((_, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="aspect-square bg-white/[0.02] border border-white/5 rounded-sm p-4 flex flex-col items-center justify-center group relative cursor-help"
                  >
                    <div className="w-full h-full border border-brand-primary/10 flex items-center justify-center relative overflow-hidden">
                        <img src={`https://picsum.photos/seed/relic-${i}/100/100`} alt="Relic" className="w-full h-full object-contain opacity-40 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0" referrerPolicy="no-referrer" />
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-brand-dark/90 p-4 text-center">
                        <span className="font-mono text-[8px] text-brand-primary uppercase tracking-tighter">DATA CORRUPT // RELIC_{i+100}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
              <p className="mt-8 text-center text-gray-600 font-mono text-[10px] uppercase tracking-widest">
                // THERE ARE 100 RELICS TOTAL. COLLECT THEM ALL TO UNLOCK THE ARCHIVE.
              </p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
