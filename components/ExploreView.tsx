
import React from 'react';
import { Search, Play } from 'lucide-react';

const ExploreView: React.FC = () => {
  const gridItems = Array.from({ length: 24 }).map((_, i) => ({
    id: i,
    type: i % 7 === 0 ? 'video' : 'image',
    size: i % 11 === 0 ? 'large' : 'small',
    url: `https://picsum.photos/seed/explore-${i}/500`
  }));

  return (
    <div className="flex flex-col bg-white min-h-full">
      <div className="sticky top-0 z-10 px-4 py-4 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-black" />
          <input 
            type="text" 
            placeholder="PESQUISAR NO JPVANO..." 
            className="w-full bg-white border border-black rounded-none py-3 pl-12 pr-4 text-[10px] font-black uppercase tracking-widest focus:ring-0 outline-none placeholder:text-gray-200"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-[1px] bg-gray-100">
        {gridItems.map((item) => (
          <div 
            key={item.id} 
            className={`relative bg-white aspect-square overflow-hidden cursor-pointer active:opacity-70 transition-all ${item.size === 'large' ? 'row-span-2 col-span-2' : ''}`}
          >
            <img 
              src={item.url} 
              alt="Explore content" 
              className="w-full h-full object-cover"
              loading="lazy"
            />
            {item.type === 'video' && (
              <Play className="absolute top-3 right-3 w-5 h-5 text-white drop-shadow-xl" fill="currentColor" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExploreView;
