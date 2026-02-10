
import React, { useState } from 'react';
import { ChevronLeft, Mail, Lock, User, ArrowRight, CheckCircle } from 'lucide-react';

interface LoginViewProps {
  onLogin: (email: string, pass: string) => void;
  onRegister: (name: string, username: string, email: string, pass: string) => void;
}

type AuthMode = 'login' | 'register' | 'recovery';

const LoginView: React.FC<LoginViewProps> = ({ onLogin, onRegister }) => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleAction = () => {
    if (mode === 'login') {
      if (!email || !password) {
        alert("POR FAVOR, PREENCHA TODOS OS CAMPOS.");
        return;
      }
      onLogin(email, password);
    } else if (mode === 'recovery') {
      if (email.includes('@')) {
        setIsSent(true);
      } else {
        alert('POR FAVOR, INSIRA UM EMAIL VÁLIDO.');
      }
    } else {
      // Validação de Cadastro
      if (!name || !username || !email || !password) {
        alert("PREENCHA TODOS OS CAMPOS PARA CRIAR SUA CONTA.");
        return;
      }
      onRegister(name, username, email, password);
    }
  };

  const renderRecovery = () => (
    <div className="w-full space-y-6 animate-in fade-in duration-500">
      {!isSent ? (
        <>
          <div className="space-y-2">
            <h2 className="text-xl font-black uppercase tracking-tighter">Recuperar Acesso</h2>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-relaxed">
              INSIRA SEU EMAIL E ENVIAREMOS UM LINK PARA REDEFINIR SUA SENHA.
            </p>
          </div>
          <div className="space-y-4">
            <input 
              type="email" 
              placeholder="EMAIL DE CADASTRO" 
              className="w-full px-4 py-4 rounded-none bg-white border-b-2 border-black focus:outline-none transition-all placeholder:text-gray-200 text-xs font-bold uppercase tracking-widest"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button 
              onClick={handleAction}
              className="w-full bg-black text-white py-5 rounded-none font-black text-xs uppercase tracking-[0.2em] active:bg-gray-800 transition-all flex items-center justify-center space-x-2"
            >
              <span>Enviar Link</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </>
      ) : (
        <div className="text-center py-10 space-y-6">
          <div className="flex justify-center">
            <CheckCircle className="w-16 h-16 text-black" strokeWidth={1} />
          </div>
          <div className="space-y-2">
            <h2 className="text-lg font-black uppercase tracking-widest">Email Enviado</h2>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-relaxed px-6">
              VERIFIQUE SUA CAIXA DE ENTRADA ({email}) PARA CONTINUAR A REDEFINIÇÃO.
            </p>
          </div>
          <button 
            onClick={() => { setMode('login'); setIsSent(false); }}
            className="text-black font-black text-xs uppercase tracking-widest underline underline-offset-8 decoration-2"
          >
            Voltar ao Login
          </button>
        </div>
      )}
    </div>
  );

  const renderLogin = () => (
    <div className="w-full space-y-6 animate-in fade-in duration-500">
      <div className="space-y-4">
        <input 
          type="text" 
          placeholder="EMAIL OU USUÁRIO" 
          className="w-full px-4 py-4 rounded-none bg-white border-b-2 border-black focus:outline-none transition-all placeholder:text-gray-200 text-xs font-bold uppercase tracking-widest"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input 
          type="password" 
          placeholder="SENHA" 
          className="w-full px-4 py-4 rounded-none bg-white border-b-2 border-black focus:outline-none transition-all placeholder:text-gray-200 text-xs font-bold uppercase tracking-widest"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        
        <button 
          onClick={() => setMode('recovery')}
          className="w-full text-right text-[9px] text-black font-black uppercase tracking-[0.2em] py-1 opacity-60 hover:opacity-100"
        >
          Esqueceu a senha?
        </button>

        <button 
          onClick={handleAction}
          className="w-full bg-black text-white py-5 rounded-none font-black text-xs uppercase tracking-[0.2em] active:bg-gray-800 transition-all"
        >
          Entrar na Conta
        </button>
      </div>
    </div>
  );

  const renderRegister = () => (
    <div className="w-full space-y-4 animate-in fade-in duration-500 overflow-y-auto max-h-[60vh] no-scrollbar px-1">
      <input 
        type="text" 
        placeholder="NOME COMPLETO" 
        className="w-full px-4 py-4 rounded-none bg-white border-b-2 border-black focus:outline-none transition-all placeholder:text-gray-200 text-xs font-bold uppercase tracking-widest"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input 
        type="text" 
        placeholder="NOME DE USUÁRIO (SEM ESPAÇOS)" 
        className="w-full px-4 py-4 rounded-none bg-white border-b-2 border-black focus:outline-none transition-all placeholder:text-gray-200 text-xs font-bold uppercase tracking-widest"
        value={username}
        onChange={(e) => setUsername(e.target.value.replace(/\s/g, ''))}
      />
      <input 
        type="email" 
        placeholder="EMAIL" 
        className="w-full px-4 py-4 rounded-none bg-white border-b-2 border-black focus:outline-none transition-all placeholder:text-gray-200 text-xs font-bold uppercase tracking-widest"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input 
        type="password" 
        placeholder="CRIAR SENHA" 
        className="w-full px-4 py-4 rounded-none bg-white border-b-2 border-black focus:outline-none transition-all placeholder:text-gray-200 text-xs font-bold uppercase tracking-widest"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button 
        onClick={handleAction}
        className="w-full bg-black text-white py-5 rounded-none font-black text-xs uppercase tracking-[0.2em] active:bg-gray-800 transition-all mt-4"
      >
        Criar Perfil
      </button>
      <p className="text-[8px] text-gray-400 font-bold uppercase tracking-widest text-center px-4 leading-relaxed mt-4">
        AO SE CADASTRAR, VOCÊ CONCORDA COM OS TERMOS DE USO E POLÍTICA DE DADOS DA VANO LABS.
      </p>
    </div>
  );

  return (
    <div className="flex flex-col h-screen bg-white px-10 relative overflow-hidden">
      {/* Botão Voltar */}
      {mode !== 'login' && (
        <button 
          onClick={() => { setMode('login'); setIsSent(false); }}
          className="absolute top-10 left-6 p-2 text-black hover:bg-gray-50 rounded-full transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="mb-14 text-center">
          <h1 className="text-7xl font-black text-black tracking-tighter pb-1 uppercase italic select-none">JPVano</h1>
          <div className="h-[2px] w-12 bg-black mx-auto"></div>
          <p className="text-gray-400 font-black text-[9px] uppercase tracking-[0.4em] mt-4">Interface V.2.5</p>
        </div>
        
        <div className="w-full max-w-sm">
          {mode === 'login' && renderLogin()}
          {mode === 'register' && renderRegister()}
          {mode === 'recovery' && renderRecovery()}
        </div>

        {mode === 'login' && (
          <div className="mt-12 text-center space-y-8 w-full max-w-sm">
            <div className="flex items-center space-x-3 text-[10px] text-gray-200">
              <div className="h-[1px] flex-1 bg-gray-100"></div>
              <span className="font-black uppercase tracking-widest">Sincronização Social</span>
              <div className="h-[1px] flex-1 bg-gray-100"></div>
            </div>

            <button className="flex items-center justify-center space-x-3 text-[10px] text-black font-black uppercase tracking-[0.2em] border-2 border-black w-full py-4 hover:bg-black hover:text-white transition-all">
              <Mail className="w-4 h-4" />
              <span>Conectar via Google</span>
            </button>
          </div>
        )}
      </div>

      <div className="py-10 border-t border-gray-50 w-full text-center">
        {mode === 'login' ? (
          <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">
            NOVO POR AQUI? <span onClick={() => setMode('register')} className="text-black font-black cursor-pointer underline underline-offset-4 decoration-2">CRIAR CONTA</span>
          </p>
        ) : mode === 'register' ? (
          <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">
            JÁ POSSUI CONTA? <span onClick={() => setMode('login')} className="text-black font-black cursor-pointer underline underline-offset-4 decoration-2">ENTRAR</span>
          </p>
        ) : null}
      </div>
    </div>
  );
};

export default LoginView;
