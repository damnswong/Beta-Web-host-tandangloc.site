import React from 'react';
import { motion } from 'motion/react';
import { Search, Video, Users, Briefcase, Heart, FileText } from 'lucide-react';

export const Services: React.FC = () => {
  const services = [
    {
      num: '01',
      icon: <Search className="w-[18px] h-[18px] text-amber" />,
      name: 'Scouting Location',
      desc: 'Riset dan kurasi lokasi terbaik sesuai kebutuhan visual produksi Anda — kami survei langsung sebelum hari syuting.',
      list: ['Site survey & dokumentasi visual', 'Analisis pencahayaan & akses', 'Laporan lokasi lengkap', 'Alternatif backup lokasi']
    },
    {
      num: '02',
      icon: <Video className="w-[18px] h-[18px] text-amber" />,
      name: 'Produksi Film & TVC',
      desc: 'Support penuh produksi film panjang, film pendek, iklan televisi, dan konten digital dengan standar profesional.',
      list: ['Feature film & short film', 'TVC & iklan digital', 'Dokumenter & reality show', 'Corporate video & profil']
    },
    {
      num: '03',
      icon: <Users className="w-[18px] h-[18px] text-amber" />,
      name: 'Event Production',
      desc: 'Pengelolaan venue dan dukungan teknis untuk event berskala kecil hingga besar di seluruh wilayah Tapal Kuda.',
      list: ['Venue scouting & perizinan', 'Technical production support', 'Outdoor & indoor events', 'Wedding & fashion shoot']
    },
    {
      num: '04',
      icon: <Briefcase className="w-[18px] h-[18px] text-amber" />,
      name: 'Equipment Rental',
      desc: 'Penyewaan perlengkapan produksi mulai dari kamera, lighting, grip, hingga drone — siap antar ke lokasi shooting.',
      list: ['Kamera & lensa cinema', 'Lighting professional', 'Drone & aerial shot', 'Audio & wireless']
    },
    {
      num: '05',
      icon: <Heart className="w-[18px] h-[18px] text-amber" />,
      name: 'Tenaga Ahli',
      desc: 'Jaringan kru profesional lokal — dari sinematografer, gaffer, art director, hingga runner dan fixer lapangan.',
      list: ['Cinematographer & DOP', 'Gaffer & lighting crew', 'Art director & set designer', 'Production assistant & fixer']
    },
    {
      num: '06',
      icon: <FileText className="w-[18px] h-[18px] text-amber" />,
      name: 'Perizinan & Logistik',
      desc: 'Pengurusan izin lokasi, akomodasi, transportasi, dan katering — kami tangani semua agar Anda fokus berkarya.',
      list: ['Izin lokasi & instansi terkait', 'Transportasi & akomodasi', 'Katering on-location', 'Keamanan & crowd control']
    }
  ];

  return (
    <section id="services" className="bg-deep p-[8rem_5vw]">
      <div className="font-cond text-[0.7rem] tracking-[0.25em] uppercase text-amber mb-[1.2rem] flex items-center gap-[0.8rem]">
        <span className="block w-7 h-[1px] bg-amber"></span>
        Apa yang Kami Lakukan
      </div>
      <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-light leading-[1.05] text-white mb-6">
        Solusi Produksi<br /><em className="italic text-amber-light not-italic">End-to-End</em>
      </h2>
      <p className="text-[0.95rem] text-white/50 max-w-[480px] leading-[1.9]">
        Dari riset lokasi pertama hingga hari terakhir produksi, kami hadir sebagai mitra lokal yang memahami setiap sudut wilayah Tapal Kuda.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-white/10 border border-white/10 mt-16">
        {services.map((service, i) => (
          <motion.div 
            key={service.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
            className="bg-deep p-10 relative transition-colors hover:bg-surface"
          >
            <div className="font-display text-4xl font-light text-amber/15 leading-none absolute top-6 right-8">{service.num}</div>
            <div className="w-9 h-9 border border-amber mb-6 flex items-center justify-center">
              {service.icon}
            </div>
            <div className="font-cond text-[1.1rem] font-semibold tracking-[0.1em] uppercase text-white mb-[0.8rem]">{service.name}</div>
            <div className="text-[0.88rem] text-white/50 leading-[1.8]">{service.desc}</div>
            <ul className="mt-[1.2rem] list-none">
              {service.list.map(item => (
                <li key={item} className="font-cond text-[0.78rem] tracking-[0.08em] text-white/20 py-[0.35rem] border-b border-white/10 flex items-center gap-[0.6rem] last:border-none">
                  <span className="w-1 h-1 bg-amber shrink-0"></span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
