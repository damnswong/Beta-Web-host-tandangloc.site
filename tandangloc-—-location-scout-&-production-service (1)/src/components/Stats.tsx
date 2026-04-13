import React from 'react';
import { motion } from 'motion/react';

export const Stats: React.FC = () => {
  const stats = [
    { num: '7', label: 'Wilayah Coverage' },
    { num: '50+', label: 'Titik Lokasi Terkurasi' },
    { num: '3', label: 'Format Produksi' },
    { num: '1', label: 'Tim Lokal Terpercaya' },
  ];

  return (
    <div className="flex flex-col md:flex-row border-y border-white/10">
      {stats.map((stat, i) => (
        <motion.div 
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="flex-1 p-[2.5rem_5vw] border-b md:border-b-0 md:border-r border-white/10 last:border-none"
        >
          <div className="font-display text-[clamp(2rem,4vw,3rem)] font-light text-amber-light leading-none mb-[0.3rem]">{stat.num}</div>
          <div className="font-cond text-[0.72rem] tracking-[0.15em] uppercase text-white/50">{stat.label}</div>
        </motion.div>
      ))}
    </div>
  );
};
