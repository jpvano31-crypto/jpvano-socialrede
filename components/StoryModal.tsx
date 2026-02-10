
import React, { useEffect, useState } from 'react';
import { X, MoreHorizontal, Send, Heart } from 'lucide-react';

interface StoryModalProps {
  storyId: string;
  onClose: () => void;
}

const StoryModal: React.FC<StoryModalProps> = ({ storyId, onClose }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          onClose();
          return 100;
        }
        return prev + 1;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [onClose]);

  const images = [
    'https://picsum.photos/seed/story1/800/1600',
    'https://picsum.photos/seed/story2/800/1600',
    'https://picsum.photos/seed/story3/800/1600'
  ];

  const randomImg = images[Math.floor(Math.random() * images.length)];

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col">
      {/* Progress Bars */}
      <div className="absolute top-4 inset-x-4 flex space-x-1 z-10">
        <div className="h-0.5 flex-1 bg-white/20 rounded-full overflow-hidden">
          <div className="h-full bg-white transition-all duration-75" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <header className="absolute top-10 inset-x-4 flex items-center justify-between z-10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full border border-white overflow-hidden p-[1px]">
             <img src={`https://picsum.photos/seed/${storyId}/100`} className="w-full h-full rounded-full object-cover" />
          </div>
          <div>
            <p className="text-white text-xs font-black uppercase tracking-widest">User_{storyId}</p>
            <p className="text-white/40 text-[9px] font-bold uppercase tracking-widest mt-0.5">2H AGO</p>
          </div>
        </div>
        <div className="flex items-center space-x-5">
           <MoreHorizontal className="text-white w-6 h-6" />
           <button onClick={onClose}><X className="text-white w-8 h-8" /></button>
        </div>
      </header>

      <div className="flex-1 relative bg-black flex items-center justify-center">
        <img src={randomImg} className="max-w-full max-h-full object-contain" />
      </div>

      <footer className="p-8 flex items-center space-x-6 bg-gradient-to-t from-black to-transparent">
        <div className="flex-1">
          <input 
            type="text" 
            placeholder="ENVIAR RESPOSTA..." 
            className="w-full bg-black/40 border border-white/20 rounded-none px-6 py-4 text-white text-[10px] font-black uppercase tracking-widest outline-none focus:border-white transition-all"
          />
        </div>
        <Heart className="text-white w-7 h-7" />
        <Send className="text-white w-7 h-7 -rotate-12" />
      </footer>
    </div>
  );
};

export default StoryModal;
