import React, { useState } from 'react';
import { motion } from 'motion/react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

export const CTA: React.FC = () => {
  const [form, setForm] = useState({ name: '', contact: '', type: '', region: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async () => {
    if (!form.name || !form.message || !form.contact) {
      alert('Lengkapi nama, kontak, dan pesan ya!');
      return;
    }

    try {
      await addDoc(collection(db, 'briefs'), {
        name: form.name,
        contact: form.contact,
        productionType: form.type,
        targetRegion: form.region,
        description: form.message,
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setIsSent(true);
      setForm({ name: '', contact: '', type: '', region: '', message: '' });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'briefs');
    }
  };

  return (
    <section id="cta" className="relative text-center p-[10rem_5vw] overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[clamp(6rem,20vw,18rem)] font-light text-amber/5 whitespace-nowrap pointer-events-none tracking-[-0.02em]">
        TANDANGLOC
      </div>

      <div className="font-cond text-[0.7rem] tracking-[0.25em] uppercase text-amber mb-[1.2rem] flex justify-center items-center gap-[0.8rem]">
        <span className="block w-7 h-[1px] bg-amber"></span>
        Mulai Sekarang
      </div>
      <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-light leading-[1.1] text-white mb-6">
        Punya Brief?<br /><em className="italic text-amber-light not-italic">Ayo Kita Bicara.</em>
      </h2>
      <p className="text-[0.92rem] text-white/50 mb-12 max-w-[440px] mx-auto">
        Ceritakan kebutuhan produksi Anda — kami akan bantu temukan lokasi terbaik dan tim yang tepat di Tapal Kuda.
      </p>

      <div className="max-w-[560px] mx-auto text-left">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div className="flex flex-col gap-1">
            <label className="font-cond text-[0.68rem] tracking-[0.18em] uppercase text-white/50">Nama</label>
            <input 
              type="text" 
              value={form.name}
              onChange={e => setForm({...form, name: e.target.value})}
              className="bg-surface border border-white/10 text-white font-body text-[0.9rem] font-light p-[0.75rem_1rem] outline-none transition-colors focus:border-amber w-full" 
              placeholder="Nama Anda" 
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-cond text-[0.68rem] tracking-[0.18em] uppercase text-white/50">Nomor / WhatsApp</label>
            <input 
              type="text" 
              value={form.contact}
              onChange={e => setForm({...form, contact: e.target.value})}
              className="bg-surface border border-white/10 text-white font-body text-[0.9rem] font-light p-[0.75rem_1rem] outline-none transition-colors focus:border-amber w-full" 
              placeholder="+62 ..." 
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div className="flex flex-col gap-1">
            <label className="font-cond text-[0.68rem] tracking-[0.18em] uppercase text-white/50">Jenis Produksi</label>
            <select 
              value={form.type}
              onChange={e => setForm({...form, type: e.target.value})}
              className="bg-surface border border-white/10 text-white font-body text-[0.9rem] font-light p-[0.75rem_1rem] outline-none transition-colors focus:border-amber w-full"
            >
              <option value="">Pilih format</option>
              <option>Film / Short Film</option>
              <option>TVC / Iklan</option>
              <option>Event</option>
              <option>Music Video</option>
              <option>Dokumenter</option>
              <option>Wedding Film</option>
              <option>Lainnya</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-cond text-[0.68rem] tracking-[0.18em] uppercase text-white/50">Wilayah Target</label>
            <select 
              value={form.region}
              onChange={e => setForm({...form, region: e.target.value})}
              className="bg-surface border border-white/10 text-white font-body text-[0.9rem] font-light p-[0.75rem_1rem] outline-none transition-colors focus:border-amber w-full"
            >
              <option value="">Pilih wilayah</option>
              <option>Pasuruan</option><option>Probolinggo</option><option>Lumajang</option>
              <option>Jember</option><option>Bondowoso</option><option>Situbondo</option>
              <option>Banyuwangi</option><option>Seluruh Tapal Kuda</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-1 mb-4">
          <label className="font-cond text-[0.68rem] tracking-[0.18em] uppercase text-white/50">Ceritakan kebutuhan produksi Anda</label>
          <textarea 
            value={form.message}
            onChange={e => setForm({...form, message: e.target.value})}
            className="bg-surface border border-white/10 text-white font-body text-[0.9rem] font-light p-[0.75rem_1rem] outline-none transition-colors focus:border-amber w-full min-h-[110px] resize-y" 
            placeholder="Deskripsikan proyek Anda — genre, mood visual, jumlah hari syuting, dsb."
          />
        </div>

        <button 
          onClick={handleSubmit}
          disabled={isSent}
          className={`w-full font-cond text-[0.82rem] tracking-[0.2em] uppercase border-none p-4 cursor-pointer transition-colors ${
            isSent ? 'bg-green-800 text-white' : 'bg-amber text-black hover:bg-amber-light'
          }`}
        >
          {isSent ? 'Terkirim! Kami akan segera menghubungi Anda ✓' : 'Kirim Brief →'}
        </button>
      </div>
    </section>
  );
};
