import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    { q: 'Apakah TandangLoc menyediakan scouting sebelum produksi dimulai?', a: 'Ya, kami selalu melakukan site survey dan dokumentasi visual sebelum hari H. Anda akan menerima laporan lengkap berisi foto, video referensi, analisis pencahayaan, akses kendaraan, dan kondisi lapangan — beserta pilihan lokasi alternatif jika diperlukan.' },
    { q: 'Seberapa jauh jangkauan wilayah TandangLoc?', a: 'Kami aktif beroperasi di 7 wilayah Tapal Kuda: Pasuruan, Probolinggo, Lumajang, Jember, Bondowoso, Situbondo, dan Banyuwangi. Untuk kebutuhan di luar area ini, silakan konsultasikan terlebih dahulu.' },
    { q: 'Bisakah kami menyewa equipment saja tanpa package lengkap?', a: 'Tentu bisa. Kami melayani penyewaan equipment secara parsial maupun penyediaan tenaga ahli saja. Namun untuk produksi berskala penuh, kami menyarankan paket terintegrasi agar koordinasi lebih efisien.' },
    { q: 'Berapa estimasi biaya scouting location?', a: 'Setiap produksi memiliki kebutuhan yang berbeda, sehingga tidak ada tarif tunggal. Biaya scouting dipengaruhi oleh jumlah titik lokasi, jangkauan wilayah, dan urgensi waktu. Isi formulir konsultasi kami untuk mendapat estimasi yang tepat.' },
    { q: 'Apakah TandangLoc membantu pengurusan izin lokasi?', a: 'Ya, kami memiliki jaringan dengan instansi daerah, dinas pariwisata, serta pengelola kawasan taman nasional. Kami siap membantu pengurusan perizinan agar proses produksi Anda berjalan legal dan lancar.' },
    { q: 'Seberapa cepat TandangLoc bisa digerakkan untuk produksi mendesak?', a: 'Untuk kebutuhan mendesak, kami bisa siap dalam 48–72 jam tergantung kompleksitas produksi. Kami menyarankan untuk menghubungi kami minimal 1–2 minggu sebelum jadwal syuting untuk hasil optimal.' },
  ];

  return (
    <section id="faq" className="bg-deep p-[8rem_5vw]">
      <div className="font-cond text-[0.7rem] tracking-[0.25em] uppercase text-amber mb-[1.2rem]">FAQ</div>
      <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] font-light leading-[1.05] text-white mb-6">
        Pertanyaan<br /><em className="italic text-amber-light not-italic">yang Sering Muncul</em>
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-24 mt-16">
        <div>
          <p className="text-[0.95rem] text-white/50 max-w-[480px] leading-[1.9]">
            Tidak menemukan jawaban yang Anda cari? Hubungi kami langsung — tim kami siap merespons dalam 24 jam kerja.
          </p>
          <br /><br />
          <a href="#cta" className="font-cond text-[0.8rem] tracking-[0.15em] uppercase text-black bg-amber px-[2.2rem] py-[0.85rem] no-underline transition-all hover:bg-amber-light inline-block">Tanya Langsung</a>
        </div>

        <div className="list-none">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-white/10">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className={`w-full bg-transparent border-none text-white font-body text-[0.95rem] font-normal text-left py-6 cursor-pointer flex justify-between items-center gap-4 transition-colors ${openIndex === i ? 'text-amber-light' : 'hover:text-amber-light'}`}
              >
                {faq.q}
                <ChevronDown className={`w-5 h-5 shrink-0 transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`} />
              </button>
              <div className={`text-[0.88rem] text-white/50 leading-[1.9] overflow-hidden transition-all duration-400 ease-in-out ${openIndex === i ? 'max-h-[400px] pb-6' : 'max-h-0'}`}>
                {faq.a}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
