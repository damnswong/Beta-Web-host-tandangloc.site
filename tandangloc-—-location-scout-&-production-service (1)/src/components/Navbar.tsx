import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  onOpenDashboard: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDashboard }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-[100] flex justify-between items-center px-[5vw] transition-all duration-300 ${
        isScrolled ? 'bg-black/95 py-4' : 'bg-gradient-to-b from-black/95 to-transparent py-6'
      } backdrop-blur-[4px]`}
    >
      <a href="#" className="font-display text-[1.6rem] font-semibold tracking-[0.04em] text-white no-underline">
        Tandang<span className="text-amber">Loc</span>
      </a>
      
      <ul className="hidden md:flex gap-8 list-none">
        <li><a href="#services" className="font-cond text-[0.8rem] tracking-[0.18em] uppercase text-white/50 no-underline transition-colors hover:text-amber-light">Layanan</a></li>
        <li><a href="#coverage" className="font-cond text-[0.8rem] tracking-[0.18em] uppercase text-white/50 no-underline transition-colors hover:text-amber-light">Coverage</a></li>
        <li><a href="#landscape" className="font-cond text-[0.8rem] tracking-[0.18em] uppercase text-white/50 no-underline transition-colors hover:text-amber-light">Landscape</a></li>
        <li><a href="#faq" className="font-cond text-[0.8rem] tracking-[0.18em] uppercase text-white/50 no-underline transition-colors hover:text-amber-light">FAQ</a></li>
      </ul>

      <div className="flex gap-3 items-center">
        <button 
          onClick={onOpenDashboard}
          className="font-cond text-[0.75rem] tracking-[0.15em] uppercase text-amber bg-transparent border border-amber/40 px-[1.2rem] py-2 cursor-pointer transition-all hover:bg-amber/10 hover:border-amber"
        >
          ■ Dashboard
        </button>
        <a 
          href="#cta" 
          className="font-cond text-[0.75rem] tracking-[0.15em] uppercase text-black bg-amber px-[1.4rem] py-[0.55rem] no-underline transition-colors hover:bg-amber-light"
        >
          Konsultasi Gratis
        </a>
      </div>
    </nav>
  );
};
