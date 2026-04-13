import React, { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy, addDoc, serverTimestamp, updateDoc, doc, increment } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType, auth } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';

interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorRole: string;
  region: string;
  body: string;
  likes: number;
  createdAt: any;
}

export const CommunityPanel: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const { user, profile } = useAuth();
  const [newPost, setNewPost] = useState({ body: '', region: '', role: '' });

  useEffect(() => {
    const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const postsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Post));
      setPosts(postsData);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'posts');
    });
    return () => unsubscribe();
  }, []);

  const handleSubmit = async () => {
    if (!user) {
      alert('Silakan login untuk memposting!');
      return;
    }
    if (!newPost.body || !newPost.region) {
      alert('Lengkapi wilayah dan isi post ya!');
      return;
    }

    try {
      await addDoc(collection(db, 'posts'), {
        authorId: user.uid,
        authorName: user.displayName || 'Anonymous',
        authorRole: newPost.role || profile?.role || 'Member',
        region: newPost.region,
        body: newPost.body,
        likes: 0,
        createdAt: serverTimestamp(),
      });
      setNewPost({ body: '', region: '', role: '' });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'posts');
    }
  };

  const handleLike = async (postId: string) => {
    try {
      await updateDoc(doc(db, 'posts', postId), {
        likes: increment(1)
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `posts/${postId}`);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] h-full">
      <div className="p-10 overflow-y-auto">
        <div className="font-display text-[1.8rem] font-light text-white mb-6">
          Ngobrol <em className="italic text-amber-light not-italic">Sesama Kreator</em>
        </div>
        
        <div className="flex flex-col gap-4">
          {posts.map(post => (
            <div key={post.id} className="bg-surface border border-white/10 p-6 transition-colors hover:border-amber/30">
              <div className="flex items-start justify-between mb-3">
                <div className="w-9 h-9 bg-amber/15 border border-amber/30 flex items-center justify-center font-cond text-[0.75rem] font-semibold text-amber shrink-0">
                  {post.authorName.split(' ').map(w => w[0]).join('').slice(0, 2)}
                </div>
                <div className="flex-1 pl-3">
                  <div className="font-cond text-[0.85rem] font-semibold tracking-[0.05em] text-white">{post.authorName}</div>
                  <div className="font-cond text-[0.68rem] tracking-[0.1em] uppercase text-amber">{post.authorRole}</div>
                </div>
                <div className="text-[0.75rem] text-white/20">
                  {post.createdAt?.toDate().toLocaleDateString() || 'Baru saja'}
                </div>
              </div>
              <div className="text-[0.88rem] text-white/50 leading-[1.8] mb-3">{post.body}</div>
              <span className="inline-block font-cond text-[0.65rem] tracking-[0.12em] uppercase px-[0.6rem] py-[0.2rem] bg-amber/10 text-amber border border-amber/25">
                {post.region}
              </span>
              <div className="flex gap-4 mt-3">
                <button 
                  onClick={() => handleLike(post.id)}
                  className="font-cond text-[0.68rem] tracking-[0.1em] uppercase text-white/20 bg-transparent border-none cursor-pointer p-0 transition-colors hover:text-amber"
                >
                  ♡ {post.likes} Suka
                </button>
                <button className="font-cond text-[0.68rem] tracking-[0.1em] uppercase text-white/20 bg-transparent border-none cursor-pointer p-0 transition-colors hover:text-amber">
                  ▸ Balas
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-l border-white/10 p-8 overflow-y-auto">
        <div className="font-cond text-[0.68rem] tracking-[0.2em] uppercase text-amber mb-5">◆ Buat Post Baru</div>
        
        <label className="font-cond text-[0.62rem] tracking-[0.18em] uppercase text-white/50 block mb-1">Role / Profesi</label>
        <select 
          value={newPost.role}
          onChange={e => setNewPost({...newPost, role: e.target.value})}
          className="w-full bg-surface border border-white/10 text-white font-body text-[0.85rem] font-light p-[0.65rem_0.9rem] outline-none transition-colors focus:border-amber mb-3"
        >
          <option value="">Pilih role</option>
          <option>Director</option>
          <option>Cinematographer / DOP</option>
          <option>Producer</option>
          <option>Art Director</option>
          <option>Fotografer</option>
          <option>Content Creator</option>
          <option>Event Organizer</option>
          <option>Lainnya</option>
        </select>

        <label className="font-cond text-[0.62rem] tracking-[0.18em] uppercase text-white/50 block mb-1">Wilayah</label>
        <select 
          value={newPost.region}
          onChange={e => setNewPost({...newPost, region: e.target.value})}
          className="w-full bg-surface border border-white/10 text-white font-body text-[0.85rem] font-light p-[0.65rem_0.9rem] outline-none transition-colors focus:border-amber mb-3"
        >
          <option value="">Pilih wilayah</option>
          <option>Pasuruan</option><option>Probolinggo</option><option>Lumajang</option>
          <option>Jember</option><option>Bondowoso</option><option>Situbondo</option>
          <option>Banyuwangi</option>
        </select>

        <label className="font-cond text-[0.62rem] tracking-[0.18em] uppercase text-white/50 block mb-1">Ceritakan pengalamanmu</label>
        <textarea 
          value={newPost.body}
          onChange={e => setNewPost({...newPost, body: e.target.value})}
          className="w-full bg-surface border border-white/10 text-white font-body text-[0.85rem] font-light p-[0.65rem_0.9rem] outline-none transition-colors focus:border-amber mb-3 min-h-[100px] resize-y"
          placeholder="Bagikan tips, pengalaman scouting, info lokasi, atau pertanyaan..."
        />
        
        <button 
          onClick={handleSubmit}
          className="w-full font-cond text-[0.75rem] tracking-[0.18em] uppercase text-black bg-amber border-none p-3 cursor-pointer transition-colors hover:bg-amber-light"
        >
          Posting →
        </button>

        <div className="mt-8 border-top border-white/10 pt-6">
          <div className="font-cond text-[0.68rem] tracking-[0.2em] uppercase text-amber mb-4">◆ Statistik Komunitas</div>
          <div className="flex justify-between py-2 border-b border-white/10 text-[0.82rem]">
            <span className="text-white/50 font-cond text-[0.72rem] tracking-[0.08em] uppercase">Total Post</span>
            <span className="text-amber-light font-display text-[1rem]">{posts.length}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/10 text-[0.82rem]">
            <span className="text-white/50 font-cond text-[0.72rem] tracking-[0.08em] uppercase">Member Aktif</span>
            <span className="text-amber-light font-display text-[1rem]">24</span>
          </div>
        </div>
      </div>
    </div>
  );
};
