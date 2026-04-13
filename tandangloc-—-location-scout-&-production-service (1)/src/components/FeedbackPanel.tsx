import React, { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';

interface Review {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  body: string;
  createdAt: any;
}

export const FeedbackPanel: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const { user } = useAuth();
  const [newReview, setNewReview] = useState({ name: '', role: '', location: '', rating: 5, body: '' });

  useEffect(() => {
    const q = query(collection(db, 'reviews'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const reviewsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Review));
      setReviews(reviewsData);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'reviews');
    });
    return () => unsubscribe();
  }, []);

  const handleSubmit = async () => {
    if (!newReview.name || !newReview.body || !newReview.location) {
      alert('Lengkapi nama, lokasi, dan ulasan ya!');
      return;
    }

    try {
      await addDoc(collection(db, 'reviews'), {
        ...newReview,
        createdAt: serverTimestamp(),
      });
      setNewReview({ name: '', role: '', location: '', rating: 5, body: '' });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'reviews');
    }
  };

  const avgRating = reviews.length > 0 
    ? (reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length).toFixed(1)
    : '0.0';

  const ratingCounts = [0, 0, 0, 0, 0];
  reviews.forEach(r => ratingCounts[r.rating - 1]++);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] h-full">
      <div className="p-10 overflow-y-auto">
        <div className="font-display text-[1.8rem] font-light text-white mb-2">
          Ulasan <em className="italic text-amber-light not-italic">Klien & Tim</em>
        </div>
        
        <div className="flex gap-8 items-center p-6 bg-surface border border-white/10 mb-6">
          <div>
            <div className="font-display text-[3.5rem] font-light text-amber-light leading-none">{avgRating}</div>
            <div className="flex gap-[3px] my-2">
              {[1, 2, 3, 4, 5].map(i => (
                <span key={i} className={`text-[1rem] ${i <= Math.round(Number(avgRating)) ? 'text-amber' : 'text-white/10'}`}>★</span>
              ))}
            </div>
            <div className="text-[0.8rem] text-white/50">dari {reviews.length} ulasan</div>
          </div>
          <div className="flex-1">
            {[5, 4, 3, 2, 1].map(i => (
              <div key={i} className="flex items-center gap-3 mb-1">
                <span className="font-cond text-[0.65rem] text-white/50 w-3 text-right shrink-0">{i}</span>
                <div className="flex-1 h-1 bg-white/10 relative">
                  <div 
                    className="h-full bg-amber" 
                    style={{ width: `${reviews.length > 0 ? (ratingCounts[i-1] / reviews.length) * 100 : 0}%` }}
                  ></div>
                </div>
                <span className="font-cond text-[0.62rem] text-white/20 w-7">{ratingCounts[i-1]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {reviews.map(review => (
            <div key={review.id} className="bg-surface border border-white/10 p-5">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <div className="font-cond text-[0.78rem] font-semibold text-white mb-[0.15rem]">{review.name}</div>
                  <div className="font-cond text-[0.65rem] tracking-[0.1em] uppercase text-amber">{review.role}</div>
                </div>
                <div className="text-right">
                  <div className="flex gap-[2px]">
                    {[1, 2, 3, 4, 5].map(i => (
                      <span key={i} className={`text-[0.8rem] ${i <= review.rating ? 'text-amber' : 'text-white/10'}`}>★</span>
                    ))}
                  </div>
                  <div className="text-[0.72rem] text-white/20">{review.createdAt?.toDate().toLocaleDateString() || 'Baru saja'}</div>
                </div>
              </div>
              <div className="text-[0.85rem] text-white/50 leading-[1.7] mt-2">{review.body}</div>
              <span className="inline-block mt-2 font-cond text-[0.62rem] tracking-[0.1em] uppercase px-2 py-[0.18rem] border border-amber/20 text-amber/70">
                {review.location}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="border-l border-white/10 p-8 overflow-y-auto">
        <div className="font-cond text-[0.68rem] tracking-[0.2em] uppercase text-amber mb-5">◆ Tinggalkan Ulasan</div>
        
        <label className="font-cond text-[0.62rem] tracking-[0.18em] uppercase text-white/50 block mb-1">Rating</label>
        <div className="flex gap-2 mb-3">
          {[1, 2, 3, 4, 5].map(i => (
            <button 
              key={i}
              onClick={() => setNewReview({...newReview, rating: i})}
              className={`text-[1.4rem] bg-transparent border-none cursor-pointer transition-all p-0 ${i <= newReview.rating ? 'text-amber scale-110' : 'text-white/10'}`}
            >
              ★
            </button>
          ))}
        </div>

        <label className="font-cond text-[0.62rem] tracking-[0.18em] uppercase text-white/50 block mb-1">Nama</label>
        <input 
          type="text" 
          value={newReview.name}
          onChange={e => setNewReview({...newReview, name: e.target.value})}
          className="w-full bg-surface border border-white/10 text-white font-body text-[0.85rem] font-light p-[0.65rem_0.9rem] outline-none transition-colors focus:border-amber mb-3"
          placeholder="Nama Anda"
        />

        <label className="font-cond text-[0.62rem] tracking-[0.18em] uppercase text-white/50 block mb-1">Peran dalam Produksi</label>
        <select 
          value={newReview.role}
          onChange={e => setNewReview({...newReview, role: e.target.value})}
          className="w-full bg-surface border border-white/10 text-white font-body text-[0.85rem] font-light p-[0.65rem_0.9rem] outline-none transition-colors focus:border-amber mb-3"
        >
          <option value="">Pilih peran</option>
          <option>Director</option><option>Producer</option><option>DOP</option>
          <option>Art Director</option><option>Client / Brand</option><option>Fotografer</option><option>Lainnya</option>
        </select>

        <label className="font-cond text-[0.62rem] tracking-[0.18em] uppercase text-white/50 block mb-1">Lokasi yang Dikunjungi</label>
        <select 
          value={newReview.location}
          onChange={e => setNewReview({...newReview, location: e.target.value})}
          className="w-full bg-surface border border-white/10 text-white font-body text-[0.85rem] font-light p-[0.65rem_0.9rem] outline-none transition-colors focus:border-amber mb-3"
        >
          <option value="">Pilih wilayah</option>
          <option>Pasuruan</option><option>Probolinggo</option><option>Lumajang</option>
          <option>Jember</option><option>Bondowoso</option><option>Situbondo</option><option>Banyuwangi</option>
        </select>

        <label className="font-cond text-[0.62rem] tracking-[0.18em] uppercase text-white/50 block mb-1">Ulasan Anda</label>
        <textarea 
          value={newReview.body}
          onChange={e => setNewReview({...newReview, body: e.target.value})}
          className="w-full bg-surface border border-white/10 text-white font-body text-[0.85rem] font-light p-[0.65rem_0.9rem] outline-none transition-colors focus:border-amber mb-3 min-h-[100px] resize-y"
          placeholder="Ceritakan pengalaman bekerja bersama TandangLoc..."
        />
        
        <button 
          onClick={handleSubmit}
          className="w-full font-cond text-[0.75rem] tracking-[0.18em] uppercase text-black bg-amber border-none p-3 cursor-pointer transition-colors hover:bg-amber-light"
        >
          Kirim Ulasan →
        </button>
      </div>
    </div>
  );
};
