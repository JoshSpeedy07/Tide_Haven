import { motion } from "motion/react";
import { ArrowLeft, Twitter, Github, Disc as Discord, Youtube, Instagram, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const SOCIALS = [
  { name: "Discord", icon: Discord, link: "#", color: "hover:text-[#5865F2]", description: "Community, feedback, and playtesting" },
  { name: "Twitter / X", icon: Twitter, link: "#", color: "hover:text-[#1DA1F2]", description: "Daily updates and announcements" },
  { name: "YouTube", icon: Youtube, link: "#", color: "hover:text-[#FF0000]", description: "Trailers and development logs" },
  { name: "Instagram", icon: Instagram, link: "#", color: "hover:text-[#E4405F]", description: "Behind the scenes and character art" },
  { name: "TikTok", icon: MessageSquare, link: "#", color: "hover:text-[#000000]", description: "Gameplay clips and short form updates" },
];

export default function AboutUs() {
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

          <div className="mb-24">
            <h1 className="font-display text-6xl md:text-9xl uppercase tracking-tighter mb-6">ABOUT // US</h1>
            <p className="text-gray-500 font-mono italic">// THE WAVEWARE ORIGIN STORY</p>
          </div>

          {/* Our Story Box */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-32 p-12 bg-white/[0.02] border border-white/5 rounded-sm relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 font-mono text-[10rem] select-none pointer-events-none line-clamp-1">WAVEWARE</div>
            <div className="relative z-10 max-w-3xl">
                <h2 className="font-display text-4xl uppercase mb-8 border-b border-brand-primary/30 pb-4 inline-block">OUR STORY</h2>
                <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
                    <p>
                        Waveware began as a dream shared by a teacher at Devon Preparatory School—an idea rooted in problem-solving, curiosity, and creativity, and the belief that students, too, could build something truly meaningful.
                    </p>
                    <p>
                        What started as Mr. Eric Shimpeno teaching students game development through Unreal Engine, Blender, Mixamo, and FL Studio became a lesson in much more. He wasn’t just teaching us how to build a video game; he was showing us how to navigate failure and work with resilience under pressure.
                    </p>
                    <p>
                        Our studio has always been built on teamwork and community. In the classroom, we learned much more than just code and design. We learned patience when things didn't work out, resilience when we hit obstacles, and joy when we finally succeeded. Every line of code, every hour spent in Canva, and every late afternoon spent solving an "impossible" problem became part of a larger mission.
                    </p>
                    <p>
                        As our knowledge evolved, so did our ambition. What began as a learning experience grew into a shared vision: to prove what we were capable of, not just to ourselves, but to everyone who doubted us. Our future classmates won't just be following instructions; they will be creating new worlds, telling new stories, and discovering their true potential.
                    </p>
                    <p>
                        From those early days, the foundation of our company grew from community, innovation, and the belief that spectacular things emerge when people are given the opportunity to create.
                    </p>
                </div>
            </div>
          </motion.div>

          <div className="mb-12">
            <h2 className="font-display text-3xl uppercase mb-8 border-l-4 border-brand-primary pl-6">CONNECT WITH US</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SOCIALS.map((social, i) => (
                <motion.a
                    key={social.name}
                    href={social.link}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={`group p-8 bg-white/[0.02] border border-white/5 rounded-sm flex flex-col gap-6 transition-all hover:bg-white/[0.05] hover:border-brand-primary/30 ${social.color}`}
                >
                    <div className="flex justify-between items-start">
                    <social.icon size={48} strokeWidth={1} />
                    <ArrowLeft size={20} className="rotate-135 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div>
                    <h3 className="font-display text-2xl uppercase mb-2">{social.name}</h3>
                    <p className="text-gray-500 text-sm font-mono uppercase tracking-widest leading-relaxed">
                        {social.description}
                    </p>
                    </div>
                </motion.a>
                ))}
            </div>
          </div>

          <div className="mt-32 p-12 border border-white/5 bg-white/[0.01] rounded-sm text-center">
            <h2 className="font-display text-3xl uppercase mb-4">Need Support?</h2>
            <p className="text-gray-500 mb-8 max-w-lg mx-auto">
              For technical issues, bug reports, or business inquiries, please reach out via our Discord tickets or email us directly at:
            </p>
            <a href="mailto:contact@waveware.com" className="text-brand-primary font-mono text-xl hover:underline underline-offset-8">
              CONTACT@WAVEWARE.COM
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
