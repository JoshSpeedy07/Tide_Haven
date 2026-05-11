import { motion } from "motion/react";
import { Sparkles, Atom, Eye } from "lucide-react";

const relics = [
  {
    icon: <Sparkles className="text-brand-primary" size={32} />,
    name: "Sunshard Crystal",
    era: "First Era (Pre-Void)",
    description: "A pulsating fragment of the ancient star that once lit the peaks before the abyss took hold.",
    rarity: "LEGENDARY"
  },
  {
    icon: <Atom className="text-brand-primary" size={32} />,
    name: "Void Chronometer",
    era: "Era of Stasis",
    description: "A mechanical device found in the deepest cliffs. It measures time in a way that doesn't exist anymore.",
    rarity: "MYTHIC"
  },
  {
    icon: <Eye className="text-brand-primary" size={32} />,
    name: "The Gazer's Lens",
    era: "Ancient Unseen",
    description: "A lens carved from frozen void-matter. Legend says it can see the parkour paths of the ones who came before.",
    rarity: "RARE"
  }
];

export default function ArtifactGallery() {
  return (
    <section className="py-24 bg-brand-dark/50 border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="mb-16">
          <span className="text-brand-primary font-mono text-sm uppercase tracking-widest mb-2 block">// ABYSSAL ARCHIVE</span>
          <h2 className="font-display text-4xl md:text-8xl uppercase tracking-tighter">ANCIENT RELICS</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {relics.map((relic, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all group"
            >
              <div className="mb-6 p-4 w-fit rounded-full bg-brand-primary/5 group-hover:bg-brand-primary/20 transition-colors">
                {relic.icon}
              </div>
              <div className="mb-4">
                <span className="text-[10px] font-mono text-brand-primary uppercase tracking-widest">{relic.era}</span>
                <h3 className="font-display text-2xl uppercase mt-1">{relic.name}</h3>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                {relic.description}
              </p>
              <span className="px-3 py-1 border border-white/10 text-[10px] font-mono text-gray-500 rounded-full">
                {relic.rarity}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
