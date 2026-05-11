import { motion } from "motion/react";

export default function FinalCTA() {
  return (
    <section className="py-32 bg-brand-dark text-brand-primary overflow-hidden relative border-t border-white/5">
      {/* Decorative background text */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none select-none">
        <span className="font-display text-[20vw] whitespace-nowrap uppercase text-white">TIDE HAVEN</span>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <h2 className="font-display text-7xl md:text-9xl lg:text-[12rem] uppercase mb-8 tracking-tighter gaming-shadow">
          READY?
        </h2>
        <p className="max-w-xl mx-auto text-xl md:text-2xl font-bold mb-12 uppercase tracking-tighter text-white">
          THE ABYSS AWAITS. STEP INTO THE VOID.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="group relative px-12 py-6 bg-brand-primary text-brand-dark font-bold text-3xl rounded-sm hover:scale-105 transition-all shadow-2xl shadow-brand-primary/20 overflow-hidden">
            <span className="relative z-10 uppercase italic">ENTER THE VOID</span>
            <div className="absolute inset-0 bg-brand-secondary translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </div>
        
        <p className="mt-8 text-sm font-mono uppercase tracking-widest opacity-60">
          Available on Windows, Mac, and Linux
        </p>
      </div>
    </section>
  );
}
