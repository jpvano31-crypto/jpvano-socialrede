
import React from 'react';
import { Heart, UserPlus, MessageSquare, AtSign } from 'lucide-react';

const NotificationView: React.FC = () => {
  const notifications = [
    { id: 1, type: 'follow', user: 'marcos_tech', text: 'começou a seguir você.', time: '2MIN', avatar: 'https://picsum.photos/seed/marcos/100' },
    { id: 2, type: 'like', user: 'ana_dev', text: 'curtiu sua publicação.', time: '15MIN', avatar: 'https://picsum.photos/seed/ana/100', postPreview: 'https://picsum.photos/seed/design/100' },
    { id: 3, type: 'mention', user: 'joao_designer', text: 'mencionou você em um comentário.', time: '1H', avatar: 'https://picsum.photos/seed/joao/100' },
    { id: 4, type: 'follow', user: 'vitoria_br', text: 'começou a seguir você.', time: '3H', avatar: 'https://picsum.photos/seed/vitoria/100' },
    { id: 5, type: 'like', user: 'tech_expert', text: 'curtiu seu story.', time: '5H', avatar: 'https://picsum.photos/seed/tech/100' },
  ];

  return (
    <div className="bg-white min-h-full">
      <header className="px-6 py-6 border-b border-gray-100">
        <h2 className="text-xs font-black uppercase tracking-[0.3em]">Atividade Recente</h2>
      </header>
      
      <div className="divide-y divide-gray-50">
        {notifications.map(notif => (
          <div key={notif.id} className="flex items-center justify-between p-6 hover:bg-gray-50 transition-colors cursor-pointer">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <img src={notif.avatar} className="w-12 h-12 rounded-full object-cover border border-gray-100" />
                <div className={`absolute -bottom-1 -right-1 bg-black p-1 rounded-full border-2 border-white`}>
                  {notif.type === 'follow' && <UserPlus className="w-2.5 h-2.5 text-white" fill="currentColor" />}
                  {notif.type === 'like' && <Heart className="w-2.5 h-2.5 text-white" fill="currentColor" />}
                  {notif.type === 'mention' && <AtSign className="w-2.5 h-2.5 text-white" />}
                </div>
              </div>
              <div className="text-[10px]">
                <p className="uppercase tracking-widest"><span className="font-black text-black">{notif.user}</span> <span className="text-gray-500">{notif.text}</span></p>
                <p className="text-gray-300 font-black mt-1">{notif.time}</p>
              </div>
            </div>
            
            {notif.postPreview ? (
              <img src={notif.postPreview} className="w-10 h-10 rounded-none object-cover" />
            ) : (
              notif.type === 'follow' && (
                <button className="bg-black text-white text-[9px] font-black uppercase tracking-widest px-4 py-2">Seguir</button>
              )
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationView;
