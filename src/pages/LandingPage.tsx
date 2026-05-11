import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Terminal, Zap, BookOpen } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import tideHavenThumb from "./Tide Haven 2.png";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-brand-dark pt-32 pb-24">
        {/* Studio Hero */}
        <section className="container mx-auto px-4 mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <h1 className="font-display text-7xl md:text-[12rem] uppercase leading-[0.8] tracking-tighter mb-8 bg-gradient-to-br from-white to-white/20 bg-clip-text text-transparent">
              WAVEWARE
            </h1>
            <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12 group">
                <div className="h-0.5 w-24 bg-brand-primary hidden md:block" />
                <p className="text-gray-500 font-mono text-sm uppercase tracking-[0.3em] group-hover:text-white transition-colors duration-500">
                    // INDEPENDENT INTERACTIVE SIMULATIONS // EST. 2026
                </p>
            </div>
          </motion.div>
        </section>

        {/* Games Showcase */}
        <section id="active-projects" className="container mx-auto px-4 mb-48">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-white/5 pb-6 gap-6">
            <div>
              <span className="text-brand-primary font-mono text-[10px] uppercase tracking-widest mb-2 block">// SIMULATION_LIBRARY</span>
              <h2 className="font-display text-4xl uppercase">OUR_GAMES</h2>
            </div>
            
            <div className="flex gap-4">
              <button className="px-6 py-2 bg-brand-primary text-brand-dark font-black italic text-xs uppercase rounded-sm cursor-default">
                Tide Haven
              </button>
              <button className="px-6 py-2 bg-white/5 text-gray-500 font-bold text-xs uppercase rounded-sm hover:bg-white/10 transition-colors cursor-not-allowed group relative">
                Project Echo
                <span className="absolute -top-2 -right-2 bg-brand-primary text-[8px] px-1 text-brand-dark font-black">SOON</span>
              </button>
              <button className="px-6 py-2 bg-white/5 text-gray-500 font-bold text-xs uppercase rounded-sm hover:bg-white/10 transition-colors cursor-not-allowed opacity-40">
                Next_Gen
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-7 relative group overflow-hidden bg-white/5 rounded-sm aspect-video md:aspect-auto"
            >
              <img 
                src={tideHavenThumb} 
                alt="Tide Haven" 
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8">
                <h3 className="font-display text-6xl uppercase mb-2">TIDE HAVEN</h3>
                <div className="flex items-center gap-4">
                  <span className="px-2 py-1 bg-brand-primary/10 border border-brand-primary/20 text-brand-primary font-mono text-[10px] uppercase">OUT NOW</span>
                  <span className="text-gray-400 font-mono text-[10px] uppercase tracking-widest">PARKOUR SURVIVAL</span>
                </div>
              </div>
            </motion.div>

            <div className="lg:col-span-5 space-y-8">
                <p className="text-gray-400 leading-relaxed font-light text-lg">
                    Humanity's last stand isn't on land—it's in the abyss. Navigate the floating peaks, collect the relics, and escape before the void reclaims sector 7. Experience movement-first gameplay in our debut simulation.
                </p>
                <div className="grid grid-cols-2 gap-4 pb-8">
                  <div className="border-l border-white/10 pl-4 py-2">
                    <span className="block text-white font-bold text-xl uppercase font-display tracking-tight">UE5</span>
                    <span className="block text-gray-600 font-mono text-[10px] uppercase">ENGINE</span>
                  </div>
                  <div className="border-l border-white/10 pl-4 py-2">
                    <span className="block text-white font-bold text-xl uppercase font-display tracking-tight">120+</span>
                    <span className="block text-gray-600 font-mono text-[10px] uppercase">FPS_TARGET</span>
                  </div>
                </div>
                <Link 
                    to="/tide-haven" 
                    className="inline-flex items-center gap-4 bg-white text-brand-dark px-8 py-4 font-black italic uppercase text-sm group hover:bg-brand-primary transition-colors"
                >
                    ENTER SIMULATION
                    <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                </Link>
            </div>
          </div>
        </section>

        {/* Studio Statistics */}
        <section className="container mx-auto px-4 mb-48">
          <div className="p-12 bg-white/[0.02] border border-white/5 rounded-sm grid md:grid-cols-4 gap-12 text-center md:text-left">
            <div>
              <span className="block font-display text-6xl text-white mb-2">12,492</span>
              <span className="block text-gray-500 font-mono text-xs uppercase tracking-widest">ACTIVE_RUNNERS</span>
            </div>
            <div>
              <span className="block font-display text-6xl text-brand-primary mb-2">450K</span>
              <span className="block text-gray-500 font-mono text-xs uppercase tracking-widest">RELICS_RECLAIMED</span>
            </div>
            <div>
              <span className="block font-display text-6xl text-white mb-2">01+</span>
              <span className="block text-gray-500 font-mono text-xs uppercase tracking-widest">YEARS_ACTIVE</span>
            </div>
            <div>
              <span className="block font-display text-6xl text-brand-secondary mb-2">0%</span>
              <span className="block text-gray-500 font-mono text-xs uppercase tracking-widest">COMPROMISE_RATE</span>
            </div>
          </div>
        </section>

        {/* Updates and Subscription */}
        <section className="container mx-auto px-4">
            <div className="grid lg:grid-cols-12 gap-24">
                <div className="lg:col-span-4">
                    <h2 className="font-display text-3xl uppercase mb-6 flex items-center gap-3">
                        <Terminal size={24} className="text-brand-primary" />
                        SYSTEM_LOGS
                    </h2>
                    <p className="text-gray-500 text-sm leading-relaxed mb-12">
                        Technical summaries and studio announcements. Verifying stream data for incoming transmission.
                    </p>

                    <div className="p-8 border border-white/5 bg-brand-primary/5 rounded-sm">
                      <h4 className="font-display text-xl uppercase mb-4">JOIN THE FEED</h4>
                      <p className="text-xs text-gray-500 font-mono uppercase tracking-widest mb-6 leading-relaxed">
                        GET SUBSCRIBED FOR ALPHA INVITES AND UPDATES.
                      </p>
                      <div className="flex flex-col gap-2">
                        <input 
                          type="email" 
                          placeholder="USER@DOMAIN.XYZ" 
                          className="bg-brand-dark border border-white/10 px-4 py-3 text-xs font-mono text-white focus:border-brand-primary outline-none uppercase"
                        />
                        <button className="bg-white text-brand-dark py-3 text-xs font-black italic uppercase hover:bg-brand-primary transition-colors">
                          INITIATE_SYNC
                        </button>
                      </div>
                    </div>
                </div>
                
                <div className="lg:col-span-8 grid gap-6">
                    <motion.div 
                        whileHover={{ x: 10 }}
                        className="p-6 bg-white/[0.02] border border-white/5 rounded-sm flex justify-between items-center group cursor-pointer"
                    >
                        <div className="space-y-1">
                            <span className="text-brand-primary font-mono text-[10px] uppercase tracking-widest">APRIL 22, 2026</span>
                            <h4 className="text-white font-bold uppercase tracking-tight group-hover:text-brand-primary transition-colors">TIDE HAVEN // BUILD 0.9.4 DEPLOYED</h4>
                        </div>
                        <Zap size={16} className="text-gray-700 group-hover:text-brand-primary transition-colors" />
                    </motion.div>

                    <motion.div 
                        whileHover={{ x: 10 }}
                        className="p-6 bg-white/[0.02] border border-white/5 rounded-sm flex justify-between items-center group cursor-pointer"
                    >
                        <div className="space-y-1">
                            <span className="text-brand-primary font-mono text-[10px] uppercase tracking-widest">APRIL 20, 2026</span>
                            <h4 className="text-white font-bold uppercase tracking-tight group-hover:text-brand-primary transition-colors">STUDIO ARCHIVE INITIALIZED</h4>
                        </div>
                        <BookOpen size={16} className="text-gray-700 group-hover:text-brand-primary transition-colors" />
                    </motion.div>
                </div>
            </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
