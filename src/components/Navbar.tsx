import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-dark/80 backdrop-blur-md border-b border-white/5">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 bg-brand-primary rounded-sm rotate-45 flex items-center justify-center shrink-0">
            <div className="w-4 h-4 bg-brand-dark rounded-sm -rotate-45" />
          </div>
          <span className="font-display text-2xl tracking-tighter uppercase">Waveware</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link 
            to="/#active-projects"
            className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500 hover:text-brand-primary transition-all underline decoration-brand-primary/0 hover:decoration-brand-primary/50 underline-offset-4"
            onClick={(e) => {
              if (window.location.pathname === '/') {
                e.preventDefault();
                document.getElementById('active-projects')?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            GAMES
          </Link>
          <Link 
            to="/game-info" 
            className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500 hover:text-brand-primary transition-all underline decoration-brand-primary/0 hover:decoration-brand-primary/50 underline-offset-4"
          >
            GAME INFO
          </Link>
          <Link 
            to="/about-us" 
            className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500 hover:text-brand-primary transition-all underline decoration-brand-primary/0 hover:decoration-brand-primary/50 underline-offset-4"
          >
            ABOUT US
          </Link>
          <Link 
            to="/squad" 
            className="text-xs font-mono uppercase tracking-[0.2em] text-gray-500 hover:text-brand-primary transition-all underline decoration-brand-primary/0 hover:decoration-brand-primary/50 underline-offset-4"
          >
            SQUAD
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-brand-dark border-b border-white/10 p-4 flex flex-col gap-4"
        >
          <Link 
            to="/#active-projects"
            className="text-lg font-display uppercase tracking-tight text-white py-2 border-b border-white/5"
            onClick={(e) => {
              setIsOpen(false);
              if (window.location.pathname === '/') {
                e.preventDefault();
                document.getElementById('active-projects')?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            GAMES
          </Link>
          <Link 
            to="/game-info" 
            className="text-lg font-display uppercase tracking-tight text-white py-2 border-b border-white/5"
            onClick={() => setIsOpen(false)}
          >
            GAME INFO
          </Link>
          <Link 
            to="/about-us" 
            className="text-lg font-display uppercase tracking-tight text-white py-2 border-b border-white/5"
            onClick={() => setIsOpen(false)}
          >
            ABOUT US
          </Link>
          <Link 
            to="/squad" 
            className="text-lg font-display uppercase tracking-tight text-white py-2 border-b border-white/5"
            onClick={() => setIsOpen(false)}
          >
            SQUAD
          </Link>
        </motion.div>
      )}
    </nav>
  );
}
