import { motion } from "motion/react";
import { Zap, Target, Mountain, Trophy } from "lucide-react";

const features = [
  {
    icon: <Zap className="text-brand-primary" />,
    title: "MOMENTUM",
    description: "Dash quick. Chain jumps. Be efficient through the abyssal peaks."
  },
  {
    icon: <Mountain className="text-brand-primary" />,
    title: "THE VOID MOUNTAIN",
    description: "Navigate a floating peak suspended in the abyss. The verticality is your weapon."
  },
  {
    icon: <Target className="text-brand-primary" />, // Swapping building for target or mountain
    title: "FORGOTTEN RELICS",
    description: "Discover 100 ancient artifacts from an era that no longer exists in the present day."
  },
  {
    icon: <Trophy className="text-brand-primary" />,
    title: "SKILL RUNS",
    description: "Optimize your line through the void. Compete for the fastest completion."
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-black/40 border-y border-white/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-8xl uppercase mb-4 tracking-tighter">THE MECHANICS</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-1">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 bg-brand-dark/50 border border-white/5 hover:border-brand-primary/30 transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center mb-6 group-hover:bg-brand-primary group-hover:text-brand-dark transition-colors">
                {feature.icon}
              </div>
              <h3 className="font-display text-xl mb-3 tracking-tight">{feature.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed group-hover:text-gray-300 transition-colors">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
