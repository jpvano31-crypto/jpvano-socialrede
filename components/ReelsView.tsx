
import React, { useState } from 'react';
import { Camera, Music, Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from 'lucide-react';

const ReelsView: React.FC = () => {
  const [activeReel, setActiveReel] = useState(0);

  const reels = [
    { id: 1, user: 'ana_dev', video: 'https://www.w3schools.com/html/mov_bbb.mp4', caption: 'Novo workflow de UI Design no JPVano! #design #uiux', likes: '1.2M', comments: '12K', audio: 'Original Audio - ana_dev' },
    { id: 2, user: 'marcos_tech', video: 'https://www.w3schools.com/html/movie.mp4', caption: 'Testando transições em 4K no mobile 🚀 #tech #performance', likes: '850K', comments: '5K', audio: 'Cyberpunk Mix - Techno Beats' },
  ];

  return (
    <div className="h-full bg-black relative snap-y snap-mandatory overflow-y-auto no-scrollbar">
      {reels.map((reel, i) => (
        <div key={reel.id} className="h-full w-full snap-start relative flex flex-col justify-end bg-black">
          <video src={reel.video} className="absolute inset-0 w-full h-full object-cover" autoPlay muted loop />
          
          <div className="absolute inset-0 reels-overlay pointer-events-none"></div>

          <header className="absolute top-0 inset-x-0 p-6 flex items-center justify-between text-white z-20">
            <h2 className="text-xl font-black uppercase italic">Reels</h2>
            <Camera className="w-7 h-7" />
          </header>

          <div className="relative z-10 p-6 flex items-end justify-between">
            <div className="flex-1 space-y-4 pr-12">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                   <img src={`https://picsum.photos/seed/${reel.user}/100`} className="w-full h-full object-cover" />
                </div>
                <span className="text-[10px] font-black uppercase text-white">@{reel.user}</span>
                <button className="border border-white px-3 py-1 text-[8px] font-black uppercase text-white rounded-none">Seguir</button>
              </div>
              <p className="text-[10px] font-bold text-white uppercase leading-relaxed line-clamp-2">{reel.caption}</p>
              <div className="flex items-center space-x-2 text-white">
                <Music className="w-3 h-3" />
                <span className="text-[9px] font-black uppercase tracking-widest">{reel.audio}</span>
              </div>
            </div>

            <div className="flex flex-col items-center space-y-6 text-white pb-4">
              <div className="flex flex-col items-center">
                <Heart className="w-8 h-8 mb-1" strokeWidth={2.5} />
                <span className="text-[9px] font-black uppercase">{reel.likes}</span>
              </div>
              <div className="flex flex-col items-center">
                <MessageCircle className="w-8 h-8 mb-1" strokeWidth={2.5} />
                <span className="text-[9px] font-black uppercase">{reel.comments}</span>
              </div>
              <Send className="w-8 h-8" strokeWidth={2.5} />
              <Bookmark className="w-8 h-8" strokeWidth={2.5} />
              <MoreHorizontal className="w-8 h-8" strokeWidth={2.5} />
              <div className="w-8 h-8 rounded-lg border-2 border-white overflow-hidden p-[1px] animate-spin">
                 <img src={`https://picsum.photos/seed/music/50`} className="w-full h-full object-cover rounded" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ReelsView;
