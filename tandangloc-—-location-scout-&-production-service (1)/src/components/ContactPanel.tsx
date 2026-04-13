import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

export const ContactPanel: React.FC = () => {
  const [form, setForm] = useState({ name: '', contact: '', type: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async () => {
    if (!form.name || !form.message) {
      alert('Lengkapi nama dan pesan ya!');
      return;
    }

    try {
      await addDoc(collection(db, 'briefs'), {
        ...form,
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setIsSent(true);
      setForm({ name: '', contact: '', type: '', message: '' });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'briefs');
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 h-full">
      <div className="p-12 border-r border-white/10 overflow-y-auto">
        <div className="font-display text-[clamp(2rem,4vw,3.5rem)] font-light leading-[1.1] text-white mb-5">
          Hubungi<br /><em className="italic text-amber-light not-italic">TandangLoc</em>
        </div>
        <p className="text-[0.9rem] text-white/50 leading-[1.8] mb-10">
          Kami siap merespons pertanyaan, brief, maupun diskusi awal soal produksi Anda. Tim kami aktif di wilayah Tapal Kuda.
        </p>
        
        <ul className="list-none">
          <li className="flex items-start gap-4 py-5 border-b border-white/10">
            <div className="w-8 h-8 border border-amber/30 flex items-center justify-center shrink-0">
              <Phone className="w-[14px] h-[14px] text-amber" />
            </div>
            <div>
              <div className="font-cond text-[0.62rem] tracking-[0.15em] uppercase text-amber mb-[0.2rem]">WhatsApp</div>
              <div className="text-[0.9rem] text-white">+62 8xx xxxx xxxx</div>
            </div>
          </li>
          <li className="flex items-start gap-4 py-5 border-b border-white/10">
            <div className="w-8 h-8 border border-amber/30 flex items-center justify-center shrink-0">
              <Mail className="w-[14px] h-[14px] text-amber" />
            </div>
            <div>
              <div className="font-cond text-[0.62rem] tracking-[0.15em] uppercase text-amber mb-[0.2rem]">Email</div>
              <div className="text-[0.9rem] text-white">hello@tandangloc.id</div>
            </div>
          </li>
          <li className="flex items-start gap-4 py-5 border-b border-white/10">
            <div className="w-8 h-8 border border-amber/30 flex items-center justify-center shrink-0">
              <MapPin className="w-[14px] h-[14px] text-amber" />
            </div>
            <div>
              <div className="font-cond text-[0.62rem] tracking-[0.15em] uppercase text-amber mb-[0.2rem]">Base Operations</div>
              <div className="text-[0.9rem] text-white">Jember, Jawa Timur<br /><span className="text-white/50 text-[0.82rem]">Coverage: Pasuruan — Banyuwangi</span></div>
            </div>
          </li>
          <li className="flex items-start gap-4 py-5 border-b border-white/10">
            <div className="w-8 h-8 border border-amber/30 flex items-center justify-center shrink-0">
              <Clock className="w-[14px] h-[14px] text-amber" />
            </div>
            <div>
              <div className="font-cond text-[0.62rem] tracking-[0.15em] uppercase text-amber mb-[0.2rem]">Jam Operasional</div>
              <div className="text-[0.9rem] text-white">Senin — Sabtu, 08.00 – 20.00 WIB</div>
            </div>
          </li>
        </ul>
      </div>

      <div className="p-12 overflow-y-auto">
        <div className="font-cond text-[0.68rem] tracking-[0.2em] uppercase text-amber mb-6">◆ Kirim Pesan Langsung</div>
        
        <label className="font-cond text-[0.62rem] tracking-[0.18em] uppercase text-white/50 block mb-1">Nama Lengkap</label>
        <input 
          type="text" 
          value={form.name}
          onChange={e => setForm({...form, name: e.target.value})}
          className="w-full bg-surface border border-white/10 text-white font-body text-[0.85rem] font-light p-[0.65rem_0.9rem] outline-none transition-colors focus:border-amber mb-3"
          placeholder="Nama Anda"
        />

        <label className="font-cond text-[0.62rem] tracking-[0.18em] uppercase text-white/50 block mb-1">WhatsApp / Email</label>
        <input 
          type="text" 
          value={form.contact}
          onChange={e => setForm({...form, contact: e.target.value})}
          className="w-full bg-surface border border-white/10 text-white font-body text-[0.85rem] font-light p-[0.65rem_0.9rem] outline-none transition-colors focus:border-amber mb-3"
          placeholder="+62 / email@domain.com"
        />

        <label className="font-cond text-[0.62rem] tracking-[0.18em] uppercase text-white/50 block mb-1">Jenis Kebutuhan</label>
        <select 
          value={form.type}
          onChange={e => setForm({...form, type: e.target.value})}
          className="w-full bg-surface border border-white/10 text-white font-body text-[0.85rem] font-light p-[0.65rem_0.9rem] outline-none transition-colors focus:border-amber mb-3"
        >
          <option value="">Pilih kebutuhan</option>
          <option>Scouting Location</option>
          <option>Equipment Rental</option>
          <option>Tenaga Ahli / Crew</option>
          <option>Package Produksi Lengkap</option>
          <option>Konsultasi / Info</option>
          <option>Partnership / Kolaborasi</option>
        </select>

        <label className="font-cond text-[0.62rem] tracking-[0.18em] uppercase text-white/50 block mb-1">Pesan</label>
        <textarea 
          value={form.message}
          onChange={e => setForm({...form, message: e.target.value})}
          className="w-full bg-surface border border-white/10 text-white font-body text-[0.85rem] font-light p-[0.65rem_0.9rem] outline-none transition-colors focus:border-amber mb-3 min-h-[130px] resize-y"
          placeholder="Ceritakan kebutuhan atau pertanyaan Anda..."
        />
        
        <button 
          onClick={handleSubmit}
          disabled={isSent}
          className={`w-full font-cond text-[0.75rem] tracking-[0.18em] uppercase border-none p-3 cursor-pointer transition-colors ${
            isSent ? 'bg-green-800 text-white' : 'bg-amber text-black hover:bg-amber-light'
          }`}
        >
          {isSent ? 'Pesan Terkirim! Kami akan segera menghubungi Anda ✓' : 'Kirim Pesan →'}
        </button>
        <p className="text-[0.78rem] text-white/20 mt-4 text-center">Kami biasanya merespons dalam 1×24 jam kerja.</p>
      </div>
    </div>
  );
};
