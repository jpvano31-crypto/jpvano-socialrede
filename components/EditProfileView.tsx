
import React, { useState, useRef } from 'react';
import { User } from '../types';
import { Camera, X, Briefcase, UserCircle, Loader2 } from 'lucide-react';

interface EditProfileViewProps {
  user: User;
  onSave: (user: User) => void;
  onCancel: () => void;
}

const EditProfileView: React.FC<EditProfileViewProps> = ({ user, onSave, onCancel }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    displayName: user.displayName || '',
    bio: user.bio || '',
    avatar: user.avatar || '',
    isProfessional: !!user.isProfessional
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Limite de 100MB solicitado
      const MAX_SIZE = 100 * 1024 * 1024; 
      if (file.size > MAX_SIZE) {
        alert("A foto excede o limite de 100MB! Por favor, escolha um arquivo menor.");
        return;
      }
      
      setIsProcessing(true);
      const reader = new FileReader();
      
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          // Redimensionamento para garantir que o localStorage suporte (evita tela branca)
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 500;
          const MAX_HEIGHT = 500;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            // Salva como JPEG com qualidade 0.8 para balanço ideal entre peso e qualidade
            const optimizedDataUrl = canvas.toDataURL('image/jpeg', 0.8);
            setFormData(prev => ({ ...prev, avatar: optimizedDataUrl }));
          }
          setIsProcessing(false);
        };
        img.src = event.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setIsSaving(true);
    // Pequeno delay para feedback visual e processamento final
    setTimeout(() => {
      onSave({
        ...user,
        displayName: formData.displayName,
        bio: formData.bio,
        avatar: formData.avatar,
        isProfessional: formData.isProfessional
      });
      setIsSaving(false);
    }, 600);
  };

  const toggleProfessional = () => {
    setFormData(prev => ({ ...prev, isProfessional: !prev.isProfessional }));
  };

  return (
    <div className="flex flex-col h-full bg-white animate-in fade-in duration-300">
      <header className="flex items-center justify-between px-4 py-4 border-b border-gray-100">
        <button onClick={onCancel} className="text-black p-2"><X className="w-5 h-5" /></button>
        <h2 className="text-xs font-black uppercase tracking-widest">Editar Perfil</h2>
        <button 
          onClick={handleSave} 
          disabled={isSaving || isProcessing}
          className="text-black font-black text-xs uppercase tracking-widest p-2 flex items-center disabled:opacity-30"
        >
          {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Salvar'}
        </button>
      </header>

      <div className="p-8 flex flex-col items-center space-y-8 overflow-y-auto no-scrollbar">
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          accept="image/*" 
          className="hidden" 
        />

        <div 
          className="relative group cursor-pointer" 
          onClick={() => !isProcessing && fileInputRef.current?.click()}
        >
          <div className={`p-1 rounded-full border-2 border-black transition-opacity ${isProcessing ? 'opacity-50' : 'opacity-100'}`}>
            <img src={formData.avatar || 'https://via.placeholder.com/150'} className="w-24 h-24 rounded-full object-cover bg-gray-50" />
          </div>
          <div className="absolute inset-0 bg-black/40 rounded-full flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
            {isProcessing ? <Loader2 className="w-6 h-6 animate-spin" /> : <Camera className="w-6 h-6" />}
          </div>
          <p className="text-center mt-4 text-black text-[10px] font-black uppercase tracking-widest">
            {isProcessing ? 'Processando 100MB...' : 'Alterar foto'}
          </p>
        </div>

        <div className="w-full space-y-8">
          <div className="space-y-2">
            <label className="text-[9px] text-gray-300 font-black uppercase tracking-[0.2em] ml-1">Nome de Exibição</label>
            <input 
              type="text" 
              value={formData.displayName} 
              onChange={(e) => setFormData({...formData, displayName: e.target.value})}
              className="w-full border-b border-gray-100 py-3 focus:border-black outline-none transition-all text-xs font-bold uppercase tracking-wider bg-transparent"
              placeholder="SEU NOME"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-[9px] text-gray-300 font-black uppercase tracking-[0.2em] ml-1">Biografia</label>
            <textarea 
              value={formData.bio} 
              onChange={(e) => setFormData({...formData, bio: e.target.value})}
              className="w-full border-b border-gray-100 py-3 focus:border-black outline-none transition-all h-24 resize-none text-xs font-bold uppercase tracking-wider leading-relaxed bg-transparent"
              placeholder="CONTE UM POUCO SOBRE VOCÊ..."
            />
          </div>

          <div className="space-y-2">
            <label className="text-[9px] text-gray-300 font-black uppercase tracking-[0.2em] ml-1">Status da Imagem (Limite: 100MB)</label>
            <div className="flex items-center space-x-2 py-3 border-b border-gray-100">
               <div className={`w-2 h-2 rounded-full ${formData.avatar ? 'bg-green-500' : 'bg-red-500'}`}></div>
               <span className="text-[8px] font-black uppercase text-gray-400">
                 {formData.avatar ? 'FOTO CARREGADA E OTIMIZADA' : 'NENHUMA FOTO SELECIONADA'}
               </span>
            </div>
          </div>
        </div>
        
        <div className="w-full pt-8 pb-10">
          <button 
            onClick={toggleProfessional}
            className={`w-full py-5 font-black text-[10px] uppercase tracking-widest border-2 border-black active:scale-95 transition-all flex items-center justify-center space-x-2 ${formData.isProfessional ? 'bg-white text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' : 'bg-black text-white'}`}
          >
            {formData.isProfessional ? (
              <>
                <UserCircle className="w-4 h-4" />
                <span>Mudar para conta Pessoal</span>
              </>
            ) : (
              <>
                <Briefcase className="w-4 h-4" />
                <span>Mudar para conta Profissional</span>
              </>
            )}
          </button>
          
          <div className="mt-12 p-6 bg-gray-50 border-2 border-black/5 rounded-none">
            <p className="text-[8px] text-gray-300 font-black uppercase text-center leading-loose tracking-[0.2em]">
              O JPVano suporta arquivos de até 100MB, otimizando-os automaticamente para garantir a melhor performance em dispositivos móveis.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfileView;
