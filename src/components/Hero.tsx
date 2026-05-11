import { motion } from "motion/react";
import { Timer, Zap, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 pt-20 bg-black">
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0 text-white overflow-hidden">
        <img 
          src="/tide-haven-bg.png" 
          alt="Island at night under starry sky" 
          className="w-full h-full object-cover opacity-100"
          onError={(e) => {
            // Fallback for preview until user uploads the file
            (e.target as HTMLImageElement).src = "https://picsum.photos/seed/starry-night-island/1920/1080";
            (e.target as HTMLImageElement).className = "w-full h-full object-cover opacity-60";
          }}
          referrerPolicy="no-referrer"
        />
        {/* Subtle overlays to help text pop without killing the art */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
      </div>

      <div className="container mx-auto relative z-10 text-center">
        {/* We removed the "Tide Haven" text div because it's built into the background image you uploaded! */}
        
        <div className="pt-24 mt-32 md:mt-48 lg:mt-64">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-brand-primary/30 bg-brand-primary/5 text-brand-primary text-xs font-mono mb-8 uppercase tracking-widest backdrop-blur-sm"
          >
            <Zap size={14} className="fill-current" />
            FAST-PACED ARCADE ADVENTURE
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
            className="font-display text-7xl md:text-9xl lg:text-[12rem] leading-[0.8] mb-6 tracking-tighter uppercase gaming-shadow"
          >
            TIDE HAVEN
          </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-4xl mx-auto text-sm md:text-base text-white/80 font-bold mb-10 leading-none uppercase tracking-[0.2em] whitespace-nowrap"
        >
          A 5 minute parkour game to collect as many relics as you can.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="group relative px-8 py-4 bg-brand-primary text-brand-dark font-bold text-xl rounded-sm overflow-hidden transition-transform active:scale-95">
            <span className="relative z-10">START YOUR RUN</span>
            <div className="absolute inset-0 bg-white/20 translate-x-full group-hover:translate-x-0 transition-transform duration-300 skew-x-12" />
          </button>
          
          <button className="px-8 py-4 border border-white/20 hover:bg-white/5 font-bold text-xl rounded-sm transition-colors">
            WATCH GAMEPLAY
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 grid grid-cols-3 gap-8 max-w-3xl mx-auto border-t border-white/10 pt-8"
        >
          <div className="flex flex-col items-center">
            <Timer className="text-brand-secondary mb-2" />
            <span className="text-xs font-mono uppercase text-gray-500">Time Limit</span>
            <span className="font-bold">5:00</span>
          </div>
          <div className="flex flex-col items-center border-x border-white/10">
            <MapPin className="text-brand-primary mb-2" />
            <span className="text-xs font-mono uppercase text-gray-500">Terrain</span>
            <span className="font-bold">DIVERSE</span>
          </div>
          <div className="flex flex-col items-center">
            <Zap className="text-brand-secondary mb-2" />
            <span className="text-xs font-mono uppercase text-gray-500">Goal</span>
            <span className="font-bold">COLLECT</span>
          </div>
        </motion.div>
      </div>
     </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-mono uppercase tracking-[0.2em]">Scroll to Explore</span>
        <div className="w-px h-12 bg-gradient-to-b from-brand-primary to-transparent" />
      </motion.div>
    </section>
  );
}
