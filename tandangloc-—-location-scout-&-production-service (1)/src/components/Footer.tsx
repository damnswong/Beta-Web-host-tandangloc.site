import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-deep border-t border-white/10 p-[4rem_5vw_2.5rem]">
      <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-16 mb-12">
        <div>
          <div className="font-display text-[2rem] font-semibold mb-4 text-white">Tandang<span className="text-amber">Loc</span></div>
          <p className="text-[0.88rem] text-white/50 leading-[1.8] max-w-[320px]">
            Location Scout & Production Service untuk kawasan Tapal Kuda, Jawa Timur. Kami membantu produksi Film, TVC, dan Event menemukan potensi landscape terbaik di wilayah ini.
          </p>
        </div>

        <div>
          <div className="font-cond text-[0.7rem] tracking-[0.2em] uppercase text-amber mb-[1.2rem]">Layanan</div>
          <ul className="list-none">
            <li className="mb-[0.6rem]"><a href="#services" className="text-[0.88rem] text-white/50 no-underline transition-colors hover:text-white">Scouting Location</a></li>
            <li className="mb-[0.6rem]"><a href="#services" className="text-[0.88rem] text-white/50 no-underline transition-colors hover:text-white">Produksi Film & TVC</a></li>
            <li className="mb-[0.6rem]"><a href="#services" className="text-[0.88rem] text-white/50 no-underline transition-colors hover:text-white">Event Production</a></li>
            <li className="mb-[0.6rem]"><a href="#services" className="text-[0.88rem] text-white/50 no-underline transition-colors hover:text-white">Equipment Rental</a></li>
            <li className="mb-[0.6rem]"><a href="#services" className="text-[0.88rem] text-white/50 no-underline transition-colors hover:text-white">Tenaga Ahli</a></li>
            <li className="mb-[0.6rem]"><a href="#services" className="text-[0.88rem] text-white/50 no-underline transition-colors hover:text-white">Perizinan & Logistik</a></li>
          </ul>
        </div>

        <div>
          <div className="font-cond text-[0.7rem] tracking-[0.2em] uppercase text-amber mb-[1.2rem]">Coverage</div>
          <ul className="list-none">
            <li className="mb-[0.6rem]"><a href="#coverage" className="text-[0.88rem] text-white/50 no-underline transition-colors hover:text-white">Pasuruan</a></li>
            <li className="mb-[0.6rem]"><a href="#coverage" className="text-[0.88rem] text-white/50 no-underline transition-colors hover:text-white">Probolinggo</a></li>
            <li className="mb-[0.6rem]"><a href="#coverage" className="text-[0.88rem] text-white/50 no-underline transition-colors hover:text-white">Lumajang</a></li>
            <li className="mb-[0.6rem]"><a href="#coverage" className="text-[0.88rem] text-white/50 no-underline transition-colors hover:text-white">Jember</a></li>
            <li className="mb-[0.6rem]"><a href="#coverage" className="text-[0.88rem] text-white/50 no-underline transition-colors hover:text-white">Bondowoso</a></li>
            <li className="mb-[0.6rem]"><a href="#coverage" className="text-[0.88rem] text-white/50 no-underline transition-colors hover:text-white">Situbondo</a></li>
            <li className="mb-[0.6rem]"><a href="#coverage" className="text-[0.88rem] text-white/50 no-underline transition-colors hover:text-white">Banyuwangi</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 pt-8 flex justify-between items-center flex-wrap gap-4">
        <div className="font-cond text-[0.72rem] tracking-[0.1em] text-white/20 uppercase">© 2025 TandangLoc — Tapal Kuda, Jawa Timur</div>
        <ul className="flex gap-[1.2rem] list-none">
          <li><a href="#" className="font-cond text-[0.7rem] tracking-[0.15em] uppercase text-white/20 no-underline transition-colors hover:text-amber">Instagram</a></li>
          <li><a href="#" className="font-cond text-[0.7rem] tracking-[0.15em] uppercase text-white/20 no-underline transition-colors hover:text-amber">WhatsApp</a></li>
          <li><a href="#" className="font-cond text-[0.7rem] tracking-[0.15em] uppercase text-white/20 no-underline transition-colors hover:text-amber">YouTube</a></li>
          <li><a href="#" className="font-cond text-[0.7rem] tracking-[0.15em] uppercase text-white/20 no-underline transition-colors hover:text-amber">LinkedIn</a></li>
        </ul>
      </div>
    </footer>
  );
};
