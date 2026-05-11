import { motion } from "motion/react";
import { ArrowLeft, Users, History } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Squad() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-brand-dark pt-32 pb-24">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-brand-primary font-mono text-xs uppercase tracking-widest mb-12 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} /> RETURN TO SURFACE
          </Link>

          {/* Hero Section */}
          <div className="mb-24">
            <h1 className="font-display text-6xl md:text-9xl uppercase tracking-tighter mb-6">THE SQUAD</h1>
            <p className="text-gray-500 font-mono italic">// THE MINDS BEHIND WAVEWARE</p>
          </div>

          <div className="max-w-4xl">
            <div className="bg-white/[0.02] border border-white/5 p-8 md:p-12 rounded-sm">
              <div className="space-y-16">
                {/* Dev Team */}
                <div>
                  <h3 className="font-display text-3xl uppercase mb-8 text-white border-b border-white/10 pb-4">Waveware Team</h3>
                  <div className="grid gap-6">
                    {[
                      { name: "Eric Shimpeno", username: null, role: "the Mentor" },
                      { name: "Sean Triebenbacher", username: "RoomySkt1", role: "Lead Programmer" },
                      { name: "Max Disanto", username: "______", role: "Gameplay Engineer" },
                      { name: "David Greco", username: "________", role: "Level/ UI designer" },
                      { name: "Charlie Ranieri", username: "_________", role: "Lead Level Designer" },
                      { name: "Joshua Rick", username: "JoshSpeedy07", role: "World/Character Design" },
                      { name: "Jack Gress", username: "eDark", role: "QA Lead/ Character Design" },
                      { name: "Grant Lewis", username: "________", role: "Lead Modeler" },
                      { name: "Nate Weir", username: "Yamatoman", role: "Sound Designer" },
                      { name: "Mac Morrow", username: "Mackeypoo", role: "Narrative Writer/_____" },
                    ].map((member, i) => (
                      <motion.div 
                        key={i} 
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                        className="flex flex-col md:flex-row md:items-center justify-between gap-1 border-b border-white/5 pb-4 group hover:border-brand-primary/30 transition-colors"
                      >
                        <div className="flex items-baseline gap-3">
                          <span className="text-white font-bold tracking-tight uppercase text-lg group-hover:text-brand-primary transition-colors">{member.name}</span>
                          {member.username && (
                            <span className="text-brand-primary font-mono text-xs lowercase opacity-60">[{member.username}]</span>
                          )}
                        </div>
                        <span className="text-gray-500 font-mono text-[10px] uppercase tracking-[0.2em]">{member.role}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Testing Unit */}
                <div>
                  <h3 className="font-display text-3xl uppercase mb-8 text-white border-b border-white/10 pb-4">The Testing Unit</h3>
                  <div className="grid gap-6">
                    {[
                      { name: "Jake Hirst", username: "McTurtle13", role: "Lead Tester" },
                      { name: "Willem Dekker", username: "Person", role: "Tester" },
                    ].map((member, i) => (
                      <motion.div 
                        key={i} 
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                        className="flex flex-col md:flex-row md:items-center justify-between gap-1 border-b border-white/5 pb-4 group hover:border-brand-primary/30 transition-colors"
                      >
                         <div className="flex items-baseline gap-3">
                          <span className="text-white font-bold tracking-tight uppercase text-lg group-hover:text-brand-primary transition-colors">{member.name}</span>
                          <span className="text-brand-primary font-mono text-xs lowercase opacity-60">[{member.username}]</span>
                        </div>
                        <span className="text-gray-500 font-mono text-[10px] uppercase tracking-[0.2em]">{member.role}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Status Footer */}
                <div className="pt-12 flex justify-between items-end border-t border-white/5">
                  <p className="text-gray-600 text-[10px] leading-relaxed uppercase font-mono max-w-xs">
                    // WAVEWARE REMAINS AN INDEPENDENT STUDIO. 
                    // ALL ASSETS CREATED IN-HOUSE OR BY LICENSED CONTRIBUTORS.
                  </p>
                  <div className="flex flex-col items-end">
                   <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-4">
                      <History size={24} className="text-brand-primary" />
                   </div>
                    <span className="text-[10px] font-mono text-gray-700 uppercase tracking-widest text-right">
                      ESTABLISHED 2026<br />// WAVEWARE PRODUCTION
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
