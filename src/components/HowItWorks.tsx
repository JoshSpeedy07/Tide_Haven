import { motion } from "motion/react";
import { Compass, Target, Flag } from "lucide-react";

const steps = [
  {
    icon: <Compass className="w-12 h-12 text-brand-primary" />,
    title: "FLOW",
    description: "Move with purpose. Use parkour to navigate the complex void peaks with speed and grace.",
    number: "01"
  },
  {
    icon: <Target className="w-12 h-12 text-brand-primary" />,
    title: "COLLECT",
    description: "Gather 100 ancient artifacts. Scale the mountain faces and discover hidden paths in the abyss.",
    number: "02"
  },
  {
    icon: <Flag className="w-12 h-12 text-brand-secondary" />,
    title: "BANK",
    description: "Reach the extraction point before the timer runs out to secure your collection for the global leaderboard.",
    number: "03"
  }
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-brand-dark relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4 border-b border-white/5 pb-8">
          <div>
            <span className="text-brand-primary font-mono text-sm uppercase tracking-widest mb-2 block">Objective</span>
            <h2 className="font-display text-5xl md:text-8xl uppercase">THE MISSION</h2>
          </div>
          <p className="max-w-xs text-gray-500 font-mono text-xs uppercase tracking-tighter text-right">
            // WARNING: NO CHECKPOINTS. NO RESPAWNS. ONE RUN.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative p-8 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-colors overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 font-display text-6xl text-white/5 group-hover:text-brand-primary/10 transition-colors">
                {step.number}
              </div>
              
              <div className="mb-6 relative z-10">
                {step.icon}
              </div>
              
              <h3 className="font-display text-3xl mb-4 tracking-tight">{step.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {step.description}
              </p>

              <div className="mt-8 h-1 w-0 group-hover:w-full bg-brand-primary transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
