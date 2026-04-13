import React from 'react';
import { motion } from 'motion/react';

export const Why: React.FC = () => {
  const pillars = [
    { num: '01', title: 'Local Knowledge', desc: 'Kami tahu lokasi mana yang aksesibel di musim apa, kondisi cuaca terbaik untuk setiap spot, dan jalur logistik tercepat menuju lokasi.' },
    { num: '02', title: 'Jaringan Kru Profesional', desc: 'Database tenaga ahli produksi lokal yang telah terseleksi — dari sinematografer berpengalaman hingga art director yang paham estetika regional.' },
    { num: '03', title: 'Satu Pintu, Semua Kebutuhan', desc: 'Location, equipment, crew, permit, logistik — semuanya bisa dikordinasi melalui TandangLoc, sehingga produksi Anda berjalan efisien.' },
  ];

  const formats = [
    'Feature Film', 'Short Film', 'TVC / Iklan', 'Konten Digital',
    'Dokumenter', 'Reality Show', 'Wedding Film', 'Fashion Shoot',
    'Corporate Video', 'Music Video', 'Travel Content', 'Event Coverage'
  ];

  return (
    <section id="why" className="grid grid-cols-1 lg:grid-cols-2 p-0">
      <div className="p-[8rem_5vw] border-r border-white/10">
        <div className="font-cond text-[0.7rem] tracking-[0.25em] uppercase text-amber mb-[1.2rem]">Mengapa TandangLoc</div>
        <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-light leading-[1.05] text-white mb-6">
          Lokal &<br /><em className="italic text-amber-light not-italic">Kompeten</em>
        </h2>
        <p className="text-[0.95rem] text-white/50 max-w-[480px] leading-[1.9]">
          Kami bukan hanya jasa sewa — kami partner produksi yang memahami geografi, budaya, dan ritme kerja di Tapal Kuda.
        </p>

        <div className="mt-12">
          {pillars.map((pillar, i) => (
            <motion.div 
              key={pillar.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex gap-6 py-[1.8rem] border-b border-white/10 first:border-t"
            >
              <div className="font-cond text-[0.7rem] tracking-[0.1em] text-amber shrink-0 pt-[0.2rem]">{pillar.num}</div>
              <div>
                <div className="font-cond text-[0.95rem] font-semibold tracking-[0.1em] uppercase text-white mb-2">{pillar.title}</div>
                <div className="text-[0.88rem] text-white/50 leading-[1.8]">{pillar.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="p-[8rem_5vw] bg-surface">
        <div className="font-cond text-[0.7rem] tracking-[0.25em] uppercase text-amber mb-[1.2rem]">Format Produksi</div>
        <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-light leading-[1.05] text-white mb-6">
          Kami Cover<br /><em className="italic text-amber-light not-italic">Semua Format</em>
        </h2>
        <p className="text-[0.95rem] text-white/50 max-w-[480px] leading-[1.9] mb-0">
          TandangLoc siap mendukung berbagai format dan skala produksi.
        </p>

        <div className="grid grid-cols-2 gap-[1px] bg-white/10 border border-white/10 mt-12">
          {formats.map(format => (
            <div key={format} className="bg-surface p-[1.3rem_1.5rem] font-cond text-[0.82rem] tracking-[0.1em] uppercase text-white/50 transition-all hover:text-amber-light hover:bg-surface2">
              {format}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
