import { motion } from "motion/react";
import { Play } from "lucide-react";

export default function GameplayHook() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/tide-ocean-night/1920/1080" 
          alt="Atmospheric Ocean Background" 
          className="w-full h-full object-cover opacity-20 grayscale brightness-50"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/40 to-brand-dark" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-video rounded-xl overflow-hidden border border-white/10 shadow-2xl shadow-brand-primary/10 group cursor-pointer"
          >
            <img 
              src="https://picsum.photos/seed/tidehaven/1280/720" 
              alt="Gameplay Preview" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-brand-primary flex items-center justify-center text-brand-dark shadow-lg shadow-brand-primary/50 group-hover:scale-110 transition-transform">
                <Play size={32} fill="currentColor" />
              </div>
            </div>
            
            {/* HUD Overlay Simulation */}
            <div className="absolute top-4 left-4 font-mono text-xs text-brand-primary bg-black/60 px-3 py-1 rounded border border-brand-primary/30">
              ELAPSED: 04:12
            </div>
            <div className="absolute top-4 right-4 font-mono text-xs text-brand-secondary bg-black/60 px-3 py-1 rounded border border-brand-secondary/30">
              COLLECTED: 87/100
            </div>
          </motion.div>

          <div className="mt-12 text-center">
            <h2 className="font-display text-4xl md:text-8xl uppercase mb-6 tracking-tighter">THE FLOW</h2>
            <p className="text-xl text-gray-400 leading-snug mb-8 max-w-2xl mx-auto uppercase font-mono text-sm">
              // NO STOPPING. MOVE OR FAIL. 
              DASH QUICK. BE EFFICIENT. COLLECT ALL RELICS.
            </p>
            <div className="flex flex-wrap justify-center gap-12">
              <div className="text-center group">
                <span className="block font-display text-4xl text-brand-primary group-hover:scale-110 transition-transform">---</span>
                <span className="text-[10px] font-mono uppercase text-gray-600 tracking-widest">PENDING DATA</span>
              </div>
              <div className="text-center group">
                <span className="block font-display text-4xl text-brand-primary group-hover:scale-110 transition-transform">03</span>
                <span className="text-[10px] font-mono uppercase text-gray-600 tracking-widest">HIDDEN LEVELS</span>
              </div>
              <div className="text-center group">
                <span className="block font-display text-4xl text-brand-primary group-hover:scale-110 transition-transform">--:--</span>
                <span className="text-[10px] font-mono uppercase text-gray-600 tracking-widest">FASTEST TIME</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
