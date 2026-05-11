import { Github, Twitter, Disc as Discord } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="py-16 bg-black border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6 hover:opacity-80 transition-opacity">
              <div className="w-6 h-6 bg-brand-primary rounded-sm rotate-45 shrink-0" />
              <span className="font-display text-2xl tracking-tighter uppercase">Waveware</span>
            </Link>
            <p className="text-gray-500 max-w-sm mb-8 italic font-mono text-xs uppercase tracking-tighter">
              // 5 MINUTES. 100 SPHERES. ONE EXIT. 
              // NO HAND-HOLDING. JUST RUN.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-brand-primary hover:text-brand-dark transition-all">
                <Twitter size={20} />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-brand-primary hover:text-brand-dark transition-all">
                <Discord size={20} />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-brand-primary hover:text-brand-dark transition-all">
                <Github size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-display text-lg uppercase mb-6">Game</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><Link to="/game-info" className="hover:text-brand-primary transition-colors">Game Info (Lore/Intel)</Link></li>
              <li><Link to="/about-us" className="hover:text-brand-primary transition-colors">About Us</Link></li>
              <li><Link to="/squad" className="hover:text-brand-primary transition-colors">The Squad (Credits)</Link></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Download</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg uppercase mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-brand-primary transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="text-xs font-mono text-gray-600 uppercase tracking-widest">
            © 2026 WAVEWARE. ALL RIGHTS RESERVED.
          </span>
          <div className="flex items-center gap-4">
            <img src="https://picsum.photos/seed/pegi/40/40" alt="Rating" className="h-8 grayscale opacity-50" referrerPolicy="no-referrer" />
            <img src="https://picsum.photos/seed/engine/80/40" alt="Engine" className="h-6 grayscale opacity-50" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>
    </footer>
  );
}
