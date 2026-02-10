
import React, { useState } from 'react';
import { ArrowLeft, Search, Camera, Edit, UserPlus, Send, Image as ImageIcon, Mic } from 'lucide-react';
import { MOCK_USERS } from '../constants';

interface DMViewProps {
  onBack: () => void;
}

const DMView: React.FC<DMViewProps> = ({ onBack }) => {
  const [selectedChat, setSelectedChat] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  const chats = MOCK_USERS.filter(u => u.id !== 'admin').map(u => ({
    id: u.id,
    user: u,
    lastMsg: 'Enviou uma publicação.',
    time: '2h',
    isUnread: Math.random() > 0.5
  }));

  if (selectedChat) {
    const chatUser = MOCK_USERS.find(u => u.id === selectedChat)!;
    return (
      <div className="flex flex-col h-full bg-white animate-in slide-in-from-right duration-300">
        <header className="px-4 py-5 border-b-2 border-black flex items-center justify-between bg-white sticky top-0 z-10">
          <div className="flex items-center space-x-4">
            <button onClick={() => setSelectedChat(null)}><ArrowLeft className="w-6 h-6" /></button>
            <div className="flex items-center space-x-3">
              <img src={chatUser.avatar} className="w-8 h-8 rounded-full" />
              <div>
                <p className="text-[10px] font-black uppercase">{chatUser.displayName}</p>
                <p className="text-[8px] font-bold uppercase text-green-600">Ativo agora</p>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button className="text-[10px] font-black uppercase border border-black px-2 py-1">Ligar</button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 flex flex-col-reverse">
          {/* Chat Placeholder */}
          <div className="flex flex-col space-y-4">
            <div className="self-end bg-black text-white p-4 max-w-[80%] text-[11px] font-bold uppercase tracking-wider">
              E aí, já viu o novo design do JPVano? Ficou insano! 🚀
            </div>
            <div className="self-start bg-gray-100 text-black p-4 max-w-[80%] text-[11px] font-bold uppercase tracking-wider border border-black">
              Sim! A performance está nota 10.
            </div>
          </div>
        </div>

        <div className="p-4 border-t-2 border-black bg-white flex items-center space-x-4 pb-10">
          <div className="bg-black p-2 rounded-full text-white"><Camera className="w-5 h-5" /></div>
          <div className="flex-1 relative">
            <input 
              type="text" 
              placeholder="MENSAGEM..." 
              className="w-full bg-white border-2 border-black p-3 pr-12 text-[10px] font-black uppercase outline-none"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2"><ImageIcon className="w-5 h-5 text-gray-400" /></button>
          </div>
          <button className="text-black font-black uppercase text-[10px]"><Mic className="w-6 h-6" /></button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white animate-in slide-in-from-right duration-300">
      <header className="px-6 py-5 border-b-2 border-black flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button onClick={onBack}><ArrowLeft className="w-6 h-6" /></button>
          <h2 className="text-xs font-black uppercase tracking-[0.2em]">Mensagens</h2>
        </div>
        <button><Edit className="w-6 h-6" /></button>
      </header>

      <div className="px-6 py-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="PESQUISAR CONVERSA..." 
            className="w-full bg-gray-50 border-2 border-black p-3 pl-10 text-[10px] font-black uppercase outline-none"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-6 space-y-8">
          {chats.map(chat => (
            <div key={chat.id} onClick={() => setSelectedChat(chat.id)} className="flex items-center justify-between cursor-pointer active:opacity-50 transition-opacity">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <img src={chat.user.avatar} className="w-14 h-14 rounded-full border border-black p-[2px]" />
                  {chat.isUnread && <div className="absolute top-0 right-0 w-4 h-4 bg-black border-2 border-white rounded-full"></div>}
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase">{chat.user.displayName}</p>
                  <p className={`text-[9px] font-bold uppercase mt-1 ${chat.isUnread ? 'text-black' : 'text-gray-400'}`}>{chat.lastMsg} · {chat.time}</p>
                </div>
              </div>
              <Camera className="w-6 h-6 text-gray-300" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DMView;
