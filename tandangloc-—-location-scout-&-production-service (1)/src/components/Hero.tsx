import React from 'react';
import { motion } from 'motion/react';

export const Hero: React.FC = () => {
  const regions = [
    'Pasuruan', 'Probolinggo', 'Lumajang', 'Jember', 
    'Bondowoso', 'Situbondo', 'Banyuwangi'
  ];

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-end px-[5vw] pb-[8vh] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_60%_40%,rgba(200,134,26,0.07)_0%,transparent_70%),radial-gradient(ellipse_50%_80%_at_10%_90%,rgba(200,134,26,0.05)_0%,transparent_60%)]"></div>
      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(rgba(245,240,232,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(245,240,232,0.6)_1px,transparent_1px)] bg-[size:60px_60px]"></div>

      <div className="absolute right-[5vw] top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-[0.4rem]">
        {regions.map((region, i) => (
          <div key={region} className={`font-cond text-[0.68rem] tracking-[0.1em] flex items-center gap-[0.6rem] uppercase transition-colors ${i === 0 ? 'text-amber' : 'text-white/20 hover:text-amber'}`}>
            <span className={`w-[5px] height-[5px] rounded-full transition-colors ${i === 0 ? 'bg-amber' : 'bg-white/20'}`}></span>
            {region}
          </div>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="font-cond text-[0.72rem] tracking-[0.25em] uppercase text-amber mb-6 flex items-center gap-4"
      >
        <span className="block w-10 h-[1px] bg-amber"></span>
        Location Scout & Production Service — Tapal Kuda, Jawa Timur
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="font-display text-[clamp(4rem,12vw,9rem)] font-light leading-[0.9] tracking-[-0.01em] text-white mb-[0.2em]"
      >
        Temukan<br />
        Setiap <em className="italic text-amber-light not-italic">Frame</em><br />
        Terbaik
      </motion.h1>

      <motion.p 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="text-[clamp(0.85rem,1.5vw,1rem)] font-light text-white/50 max-w-[480px] leading-[1.8] mb-10"
      >
        Kami membantu produksi Film, TVC, dan Event menemukan lokasi terbaik di kawasan Tapal Kuda — dari pegunungan berapi hingga pantai selatan yang dramatis.
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="flex gap-4 items-center flex-wrap"
      >
        <a href="#cta" className="font-cond text-[0.8rem] tracking-[0.15em] uppercase text-black bg-amber px-[2.2rem] py-[0.85rem] no-underline transition-all hover:bg-amber-light hover:-translate-y-[1px] inline-block">Mulai Produksi</a>
        <a href="#services" className="font-cond text-[0.8rem] tracking-[0.15em] uppercase text-white/50 border border-white/10 px-[2.2rem] py-[0.85rem] no-underline transition-all hover:text-white hover:border-white/25 inline-block">Lihat Layanan</a>
      </motion.div>

      <div className="absolute right-[5vw] bottom-[4vh] flex flex-col items-center gap-2 font-cond text-[0.65rem] tracking-[0.2em] uppercase text-white/20">
        <div className="w-[1px] h-[60px] bg-gradient-to-b from-white/20 to-transparent animate-pulse"></div>
        Scroll
      </div>
    </section>
  );
};
