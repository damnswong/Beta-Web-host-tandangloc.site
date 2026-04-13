import React from 'react';
import { motion } from 'motion/react';

export const Coverage: React.FC = () => {
  const regions = [
    { name: 'Pasuruan', info: 'Pegunungan · Perkebunan\nGunung Bromo akses barat' },
    { name: 'Probolinggo', info: 'Bromo · Tengger · Semeru\nLautan pasir ikonik' },
    { name: 'Lumajang', info: 'Pantai Watu Ulo · Semeru\nSavana & padang lawang' },
    { name: 'Jember', info: 'Pantai · Perkebunan kopi\nJember Fashion Carnaval' },
    { name: 'Bondowoso', info: 'Kawah Ijen · Dataran tinggi\nPerkebunan teh & kopi' },
    { name: 'Situbondo', info: 'Pantai utara · Taman Nasional\nBaluran — Afrika-nya Jawa' },
    { name: 'Banyuwangi', info: 'Ijen · Pantai Pulau Merah\nHutan tropis & TNAP' },
  ];

  return (
    <section id="coverage" className="relative overflow-hidden p-[8rem_5vw]">
      <div className="font-cond text-[0.7rem] tracking-[0.25em] uppercase text-amber mb-[1.2rem] flex items-center gap-[0.8rem]">
        <span className="block w-7 h-[1px] bg-amber"></span>
        Area Jangkauan
      </div>
      <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-light leading-[1.05] text-white mb-6">
        Tapal Kuda,<br /><em className="italic text-amber-light not-italic">Dari Ujung ke Ujung</em>
      </h2>
      <p className="text-[0.95rem] text-white/50 max-w-[480px] leading-[1.9]">
        Kami beroperasi di 7 kabupaten/kota dalam kawasan Tapal Kuda — wilayah paling kaya lanskap dramatik di Jawa Timur.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start mt-16">
        <ul className="list-none">
          {regions.map((region, i) => (
            <motion.li 
              key={region.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex items-center justify-between py-[1.2rem] border-b border-white/10 group cursor-default transition-all hover:pl-2"
            >
              <span className="font-display text-[1.6rem] font-light text-white tracking-[0.02em] group-hover:text-amber-light">{region.name}</span>
              <span className="font-cond text-[0.7rem] tracking-[0.12em] uppercase text-white/20 text-right whitespace-pre-line">{region.info}</span>
            </motion.li>
          ))}
        </ul>

        <div className="sticky top-32 hidden lg:block">
          <div className="relative w-full pb-[100%] border border-white/10">
            <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full">
              <defs>
                <radialGradient id="glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#c8861a" stopOpacity="0.15"/>
                  <stop offset="100%" stopColor="#c8861a" stopOpacity="0"/>
                </radialGradient>
              </defs>

              <rect width="400" height="400" fill="#111009"/>
              <circle cx="200" cy="200" r="180" fill="url(#glow)"/>

              <path d="M 90 320 Q 60 200 90 110 Q 130 50 200 40 Q 270 50 310 110 Q 340 200 310 320"
                    fill="none" stroke="#c8861a" strokeWidth="1" strokeDasharray="4 4" opacity="0.4"/>

              <circle cx="105" cy="285" r="5" fill="#c8861a" opacity="0.8"/>
              <text x="118" y="289" fill="#f5f0e8" fontFamily="'Barlow Condensed', sans-serif" fontSize="10" letterSpacing="1" opacity="0.7">PASURUAN</text>

              <circle cx="88" cy="220" r="5" fill="#c8861a" opacity="0.8"/>
              <text x="100" y="224" fill="#f5f0e8" fontFamily="'Barlow Condensed', sans-serif" fontSize="10" letterSpacing="1" opacity="0.7">PROBOLINGGO</text>

              <circle cx="105" cy="160" r="5" fill="#c8861a" opacity="0.8"/>
              <text x="118" y="164" fill="#f5f0e8" fontFamily="'Barlow Condensed', sans-serif" fontSize="10" letterSpacing="1" opacity="0.7">LUMAJANG</text>

              <circle cx="200" cy="68" r="6" fill="#e8a832" opacity="1"/>
              <text x="212" y="72" fill="#e8a832" fontFamily="'Barlow Condensed', sans-serif" fontSize="11" letterSpacing="1" fontWeight="600">JEMBER</text>

              <circle cx="295" cy="160" r="5" fill="#c8861a" opacity="0.8"/>
              <text x="175" y="156" fill="#f5f0e8" fontFamily="'Barlow Condensed', sans-serif" fontSize="10" letterSpacing="1" opacity="0.7" textAnchor="end">BONDOWOSO</text>
              <line x1="190" y1="158" x2="293" y2="160" stroke="#c8861a" strokeWidth="0.5" opacity="0.3"/>

              <circle cx="312" cy="220" r="5" fill="#c8861a" opacity="0.8"/>
              <text x="240" y="218" fill="#f5f0e8" fontFamily="'Barlow Condensed', sans-serif" fontSize="10" letterSpacing="1" opacity="0.7" textAnchor="end">SITUBONDO</text>
              <line x1="255" y1="220" x2="310" y2="220" stroke="#c8861a" strokeWidth="0.5" opacity="0.3"/>

              <circle cx="295" cy="285" r="5" fill="#c8861a" opacity="0.8"/>
              <text x="255" y="291" fill="#f5f0e8" fontFamily="'Barlow Condensed', sans-serif" fontSize="10" letterSpacing="1" opacity="0.7" textAnchor="end">BANYUWANGI</text>

              <text x="200" y="205" fill="#c8861a" fontFamily="'Cormorant Garamond', serif" fontSize="14" textAnchor="middle" opacity="0.6" fontStyle="italic">Tapal Kuda</text>
              <text x="200" y="222" fill="#f5f0e8" fontFamily="'Barlow Condensed', sans-serif" fontSize="9" textAnchor="middle" opacity="0.3" letterSpacing="2">JAWA TIMUR</text>
            </svg>
          </div>
          <p className="font-cond text-[0.68rem] tracking-[0.15em] uppercase text-white/20 mt-4 text-center">Peta coverage wilayah TandangLoc</p>
        </div>
      </div>
    </section>
  );
};
