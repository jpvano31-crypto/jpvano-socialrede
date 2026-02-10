
import React from 'react';
import { ArrowLeft, TrendingUp, Users, Eye, BarChart, DollarSign, Target } from 'lucide-react';

interface ProfessionalDashboardProps {
  onBack: () => void;
}

const ProfessionalDashboard: React.FC<ProfessionalDashboardProps> = ({ onBack }) => {
  const metrics = [
    { label: 'Alcance', value: '14.2K', change: '+12%', icon: Target },
    { label: 'Impressões', value: '45.8K', change: '+5.4%', icon: Eye },
    { label: 'Engajamento', value: '8.2%', change: '-1.2%', icon: TrendingUp },
    { label: 'Cliques no Link', value: '234', change: '+20%', icon: BarChart },
  ];

  return (
    <div className="flex flex-col h-full bg-white animate-in slide-in-from-bottom duration-300">
      <header className="px-6 py-6 border-b-2 border-black flex items-center space-x-4 sticky top-0 bg-white z-10">
        <button onClick={onBack}><ArrowLeft className="w-6 h-6" /></button>
        <h2 className="text-xs font-black uppercase tracking-widest">Painel Profissional</h2>
      </header>

      <div className="p-6 space-y-8 overflow-y-auto">
        <div className="space-y-4">
          <h3 className="text-[10px] font-black uppercase text-gray-400">Visão Geral (Últimos 30 dias)</h3>
          <div className="grid grid-cols-2 gap-4">
            {metrics.map((m, i) => (
              <div key={i} className="p-4 border-2 border-black">
                <m.icon className="w-5 h-5 mb-2" />
                <p className="text-[9px] font-black uppercase text-gray-400">{m.label}</p>
                <div className="flex items-baseline space-x-2">
                  <span className="text-lg font-black">{m.value}</span>
                  <span className={`text-[8px] font-black ${m.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>{m.change}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-[10px] font-black uppercase text-gray-400">Ferramentas</h3>
          <div className="space-y-3">
            <button className="w-full p-4 border-2 border-black flex items-center justify-between hover:bg-black hover:text-white transition-all">
              <div className="flex items-center space-x-3">
                <DollarSign className="w-5 h-5" />
                <span className="text-[10px] font-black uppercase">Monetização</span>
              </div>
              <span className="text-[9px] font-black opacity-40">➔</span>
            </button>
            <button className="w-full p-4 border-2 border-black flex items-center justify-between hover:bg-black hover:text-white transition-all">
              <div className="flex items-center space-x-3">
                <Target className="w-5 h-5" />
                <span className="text-[10px] font-black uppercase">Promoções</span>
              </div>
              <span className="text-[9px] font-black opacity-40">➔</span>
            </button>
          </div>
        </div>

        <div className="bg-black text-white p-8 space-y-4">
          <h4 className="text-xl font-black uppercase leading-tight italic">Otimize seu conteúdo com IA</h4>
          <p className="text-[9px] font-bold uppercase text-gray-400 leading-relaxed">Baseado em seus dados recentes, postar Reels entre 18h e 20h aumenta o alcance em até 25%.</p>
          <button className="w-full bg-white text-black py-4 font-black text-[10px] uppercase">Agendar Conteúdo</button>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalDashboard;
