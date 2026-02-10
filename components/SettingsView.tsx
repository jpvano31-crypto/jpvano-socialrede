
import React from 'react';
import { ArrowLeft, Moon, Sun, Shield, Lock, Bell, HelpCircle, LogOut, Info, UserX } from 'lucide-react';

interface SettingsViewProps {
  onBack: () => void;
  onToggleTheme: () => void;
  isDarkMode: boolean;
  onLogout: () => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ onBack, onToggleTheme, isDarkMode, onLogout }) => {
  const sections = [
    { title: 'Conta', items: [
      { label: 'Privacidade da Conta', icon: Lock, value: 'Pública' },
      { label: 'Segurança e 2FA', icon: Shield },
      { label: 'Usuários Bloqueados', icon: UserX },
    ]},
    { title: 'Preferências', items: [
      { label: 'Notificações', icon: Bell },
      { label: 'Idioma', icon: Info, value: 'Português (BR)' },
    ]},
  ];

  return (
    <div className="flex flex-col h-full bg-white animate-in slide-in-from-right duration-300">
      <header className="px-6 py-6 border-b-2 border-black flex items-center space-x-4">
        <button onClick={onBack}><ArrowLeft className="w-6 h-6" /></button>
        <h2 className="text-xs font-black uppercase tracking-widest">Configurações</h2>
      </header>

      <div className="flex-1 overflow-y-auto pb-10">
        <div className="p-6 border-b-2 border-black flex items-center justify-between">
           <div className="flex items-center space-x-4">
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              <span className="text-[10px] font-black uppercase">Tema {isDarkMode ? 'Claro' : 'Escuro'}</span>
           </div>
           <button 
             onClick={onToggleTheme}
             className="w-12 h-6 border-2 border-black relative transition-all"
           >
             <div className={`absolute top-0.5 w-4 h-4 bg-black transition-all ${isDarkMode ? 'right-0.5' : 'left-0.5'}`}></div>
           </button>
        </div>

        {sections.map((sec, i) => (
          <div key={i} className="mt-8">
            <h3 className="px-6 text-[9px] font-black uppercase text-gray-400 mb-2">{sec.title}</h3>
            <div className="divide-y divide-gray-100 border-y border-gray-100">
              {sec.items.map((item, j) => (
                <button key={j} className="w-full px-6 py-5 flex items-center justify-between hover:bg-gray-50 active:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-4">
                    <item.icon className="w-5 h-5" />
                    <span className="text-[10px] font-black uppercase">{item.label}</span>
                  </div>
                  {item.value && <span className="text-[9px] font-bold text-gray-400 uppercase">{item.value}</span>}
                </button>
              ))}
            </div>
          </div>
        ))}

        <div className="mt-12 px-6 space-y-4">
          <button 
            onClick={onLogout}
            className="w-full py-5 text-red-600 font-black text-[10px] uppercase border-2 border-red-600 active:bg-red-50 transition-colors flex items-center justify-center space-x-2"
          >
            <LogOut className="w-4 h-4" />
            <span>Sair da Conta</span>
          </button>
          <p className="text-[8px] text-gray-400 font-black uppercase text-center tracking-[0.3em] mt-8">JPVano Labs v.3.0.0-PRO</p>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
