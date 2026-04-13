import React from 'react';
import { motion } from 'motion/react';

export const Landscape: React.FC = () => {
  const landscapes = [
    { label: 'Volcanic', title: 'Kaldera &\nLautan Pasir', desc: 'Bromo, Tengger, Ijen — dramatis untuk film epik, iklan otomotif, atau konten sinematik bertema kekuatan alam.' },
    { label: 'Coastal', title: 'Pantai &\nPesisir Liar', desc: 'Dari Pantai Pulau Merah Banyuwangi hingga teluk-teluk tersembunyi di Situbondo — sempurna untuk TVC, fashion editorial, dan film drama.' },
    { label: 'Tropical', title: 'Hutan &\nSavana Tropis', desc: 'Taman Nasional Alas Purwo, Baluran — "Afrika-nya Jawa" yang luar biasa untuk dokumenter satwa dan film petualangan.' },
    { label: 'Highland', title: 'Perkebunan &\nDataran Tinggi', desc: 'Perkebunan kopi dan teh di Bondowoso dan Jember memberikan visual tenang, hijau, dan sinematik untuk berbagai genre.' },
    { label: 'Cultural', title: 'Heritage &\nBudaya Lokal', desc: 'Arsitektur heritage kolonial, kampung adat Osing, serta tradisi Tengger yang kaya untuk konten dokumenter dan editorial.' },
    { label: 'Urban', title: 'Kota &\nInfrastruktur', desc: 'Pusat kota Jember, Pasuruan, dan Banyuwangi menawarkan latar urban autentik untuk TVC produk dan film drama kontemporer.' },
  ];

  return (
    <section id="landscape" className="bg-surface p-[8rem_5vw]">
      <div className="font-cond text-[0.7rem] tracking-[0.25em] uppercase text-amber mb-[1.2rem] flex items-center gap-[0.8rem]">
        <span className="block w-7 h-[1px] bg-amber"></span>
        Potensi Landscape
      </div>
      <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-light leading-[1.05] text-white mb-6">
        Setiap Genre,<br /><em className="italic text-amber-light not-italic">Ada Lokasinya</em>
      </h2>
      <p className="text-[0.95rem] text-white/50 max-w-[480px] leading-[1.9]">
        Kawasan Tapal Kuda menyimpan kekayaan lanskap yang mampu memenuhi hampir semua kebutuhan visual produksi modern.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-white/10 border border-white/10 mt-16">
        {landscapes.map((item, i) => (
          <motion.div 
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
            className="bg-surface p-[2rem_1.8rem_1.8rem] relative overflow-hidden min-h-[180px] transition-colors hover:bg-surface2 group"
          >
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-amber scale-x-0 origin-left transition-transform duration-400 group-hover:scale-x-100"></div>
            <div className="font-cond text-[0.7rem] tracking-[0.2em] uppercase text-amber mb-2">{item.label}</div>
            <div className="font-display text-[1.4rem] font-normal text-white leading-[1.2] mb-3 whitespace-pre-line">{item.title}</div>
            <div className="text-[0.82rem] text-white/50 leading-[1.7]">{item.desc}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
