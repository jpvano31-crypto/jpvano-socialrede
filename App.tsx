
import React, { useState, useEffect } from 'react';
import { Home, Search, PlusSquare, Heart, User as UserIcon, Send, MessageCircle, Bookmark, Settings, BarChart2, Tv } from 'lucide-react';
import { AppTab, Post, User, Screen } from './types';
import { MOCK_POSTS, MOCK_USERS, ADMIN_CREDENTIALS } from './constants';
import FeedView from './components/FeedView';
import ExploreView from './components/ExploreView';
import ProfileView from './components/ProfileView';
import CreatePostView from './components/CreatePostView';
import SplashScreen from './components/SplashScreen';
import LoginView from './components/LoginView';
import EditProfileView from './components/EditProfileView';
import NotificationView from './components/NotificationView';
import StoryModal from './components/StoryModal';
import DMView from './components/DMView';
import ReelsView from './components/ReelsView';
import SettingsView from './components/SettingsView';
import ProfessionalDashboard from './components/ProfessionalDashboard';

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('auth');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<AppTab>('feed');
  const [isLoading, setIsLoading] = useState(true);
  
  // Estados Persistentes com carregamento seguro
  const [users, setUsers] = useState<User[]>(() => {
    try {
      const saved = localStorage.getItem('jp_users');
      return saved ? JSON.parse(saved) : MOCK_USERS;
    } catch { return MOCK_USERS; }
  });

  const [posts, setPosts] = useState<Post[]>(() => {
    try {
      const saved = localStorage.getItem('jp_posts');
      return saved ? JSON.parse(saved) : MOCK_POSTS;
    } catch { return MOCK_POSTS; }
  });

  const [savedPostIds, setSavedPostIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('jp_saved_ids');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [followingIds, setFollowingIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('jp_following_ids');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [selectedProfileId, setSelectedProfileId] = useState<string | null>(null);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [activeStory, setActiveStory] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('jp_theme') === 'dark';
  });

  // Persistência automática via Efeitos
  useEffect(() => {
    try {
      localStorage.setItem('jp_users', JSON.stringify(users));
      if (currentUser) {
        localStorage.setItem('jp_current_user', JSON.stringify(currentUser));
      }
    } catch (e) {
      console.warn("Falha ao persistir usuários (limite de espaço atingido)");
    }
  }, [users, currentUser]);

  useEffect(() => {
    try {
      localStorage.setItem('jp_posts', JSON.stringify(posts));
    } catch (e) {
      console.warn("Falha ao persistir posts");
    }
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('jp_saved_ids', JSON.stringify(savedPostIds));
  }, [savedPostIds]);

  useEffect(() => {
    localStorage.setItem('jp_following_ids', JSON.stringify(followingIds));
  }, [followingIds]);

  // Carregamento inicial de sessão
  useEffect(() => {
    const savedUser = localStorage.getItem('jp_current_user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        const latestUser = users.find(u => u.id === parsed.id) || parsed;
        setCurrentUser(latestUser);
        setScreen('main');
      } catch {
        localStorage.removeItem('jp_current_user');
      }
    }
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
      localStorage.setItem('jp_theme', 'dark');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('jp_theme', 'light');
    }
  }, [isDarkMode]);

  if (isLoading) return <SplashScreen />;

  const handleLogin = (email: string, pass: string) => {
    let userToLogin: User | null = null;
    if (email === ADMIN_CREDENTIALS.email && pass === ADMIN_CREDENTIALS.password) {
      userToLogin = users.find(u => u.id === 'admin') || null;
    } else {
      userToLogin = users.find(u => u.email === email || u.username === email) || null;
    }

    if (userToLogin) {
      setCurrentUser(userToLogin);
      setScreen('main');
    } else {
      alert("ERRO: USUÁRIO OU SENHA INCORRETOS.");
    }
  };

  const handleRegister = (name: string, username: string, email: string, pass: string) => {
    const normalizedUsername = username.toLowerCase().replace(/\s/g, '');
    const normalizedEmail = email.toLowerCase().trim();

    if (users.find(u => u.email === normalizedEmail || u.username === normalizedUsername)) {
      alert("ERRO: ESTE USUÁRIO OU E-MAIL JÁ EXISTE.");
      return;
    }

    const newUser: User = {
      id: `u-${Date.now()}`,
      username: normalizedUsername,
      displayName: name.toUpperCase(),
      email: normalizedEmail,
      avatar: `https://picsum.photos/seed/${normalizedUsername}/200`,
      bio: 'BEM-VINDO AO JPVANO.',
      followersCount: 0,
      followingCount: 0,
      isVerified: false,
      accountType: 'personal',
      isProfessional: false
    };

    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    setScreen('main');
  };

  const handleLogout = () => {
    localStorage.removeItem('jp_current_user');
    setCurrentUser(null);
    setScreen('auth');
    setActiveTab('feed');
  };

  const handleLike = (postId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const hasLiked = !p.hasLiked;
        return { ...p, hasLiked, likesCount: hasLiked ? p.likesCount + 1 : p.likesCount - 1 };
      }
      return p;
    }));
  };

  const handleComment = (postId: string, text: string) => {
    if (!text.trim() || !currentUser) return;
    const newComment = {
      id: `c-${Date.now()}`,
      userId: currentUser.id,
      username: currentUser.username,
      text: text,
      timestamp: 'Agora',
      likesCount: 0
    };
    setPosts(prev => prev.map(p => p.id === postId ? { ...p, comments: [...p.comments, newComment] } : p));
  };

  const handleToggleSave = (postId: string) => {
    setSavedPostIds(prev => prev.includes(postId) ? prev.filter(id => id !== postId) : [...prev, postId]);
  };

  const handleUpdatePost = (updatedPost: Post) => {
    setPosts(prev => prev.map(p => p.id === updatedPost.id ? updatedPost : p));
  };

  const renderContent = () => {
    if (screen === 'settings') return (
      <SettingsView 
        onBack={() => setScreen('main')} 
        onToggleTheme={() => setIsDarkMode(!isDarkMode)} 
        isDarkMode={isDarkMode} 
        onLogout={handleLogout}
      />
    );
    if (screen === 'professional_dashboard') return <ProfessionalDashboard onBack={() => setScreen('main')} />;

    switch (activeTab) {
      case 'feed':
        return <FeedView 
          posts={posts.filter(p => !p.isArchived)} 
          currentUserId={currentUser?.id}
          savedPostIds={savedPostIds}
          onProfileClick={(id) => { setSelectedProfileId(id); setScreen('userProfile'); }} 
          onStoryClick={(id) => setActiveStory(id)}
          onDeletePost={(id) => setPosts(prev => prev.filter(p => p.id !== id))}
          onToggleSave={handleToggleSave}
          onUpdatePost={handleUpdatePost}
          onLike={handleLike}
          onComment={handleComment}
        />;
      case 'explore': return <ExploreView />;
      case 'create': return <CreatePostView onCreated={(p) => { setPosts([p, ...posts]); setActiveTab('feed'); }} currentUser={currentUser!} />;
      case 'reels': return <ReelsView />;
      case 'activity': return <NotificationView />;
      case 'profile':
        if (isEditingProfile) return (
          <EditProfileView 
            user={currentUser!} 
            onSave={(updated) => {
              setUsers(prev => prev.map(u => u.id === updated.id ? updated : u));
              setCurrentUser(updated);
              setIsEditingProfile(false);
            }} 
            onCancel={() => setIsEditingProfile(false)} 
          />
        );
        return <ProfileView 
          user={currentUser!} 
          posts={posts.filter(p => p.userId === currentUser?.id)} 
          savedPosts={posts.filter(p => savedPostIds.includes(p.id))}
          isOwnProfile 
          onEditClick={() => setIsEditingProfile(true)}
          onSettingsClick={() => setScreen('settings')}
          onDashboardClick={() => setScreen('professional_dashboard')}
        />;
      default: return null;
    }
  };

  if (screen === 'auth') return <LoginView onLogin={handleLogin} onRegister={handleRegister} />;

  return (
    <div className={`flex flex-col h-screen max-w-md mx-auto bg-white relative overflow-hidden border-x-2 border-black ${isDarkMode ? 'dark-mode' : ''}`}>
      {/* Perfil de Outro Usuário */}
      {screen === 'userProfile' && (
        <div className="flex flex-col h-full animate-in slide-in-from-right duration-300 absolute inset-0 bg-white z-[60]">
          <header className="flex items-center p-4 border-b-2 border-black">
            <button onClick={() => setScreen('main')} className="text-black font-black text-[10px] uppercase border border-black px-3 py-1.5">Voltar</button>
            <h1 className="flex-1 text-center font-black uppercase text-xs tracking-widest">VISUALIZAR PERFIL</h1>
            <div className="w-16"></div>
          </header>
          <div className="flex-1 overflow-y-auto no-scrollbar pb-20">
            <ProfileView 
              user={users.find(u => u.id === selectedProfileId) || MOCK_USERS[0]} 
              posts={posts.filter(p => p.userId === selectedProfileId)} 
              isOwnProfile={false}
              isFollowing={followingIds.includes(selectedProfileId || '')}
              onFollowToggle={() => setFollowingIds(prev => prev.includes(selectedProfileId!) ? prev.filter(id => id !== selectedProfileId) : [...prev, selectedProfileId!])}
            />
          </div>
        </div>
      )}

      {/* Header App Principal */}
      {screen === 'main' && activeTab !== 'reels' && activeTab !== 'dm' && (
        <header className="flex items-center justify-between px-6 py-5 border-b-2 border-black bg-white sticky top-0 z-40">
          <h1 className="text-2xl font-black tracking-tighter text-black uppercase italic">JPVano</h1>
          <div className="flex items-center space-x-6">
            <button onClick={() => setScreen('professional_dashboard')}><BarChart2 className="w-6 h-6" /></button>
            <button onClick={() => setActiveTab('dm')} className="relative">
              <MessageCircle className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 bg-red-500 w-2 h-2 rounded-full"></span>
            </button>
          </div>
        </header>
      )}

      <main className="flex-1 overflow-y-auto no-scrollbar pb-16">
        {renderContent()}
      </main>

      {/* Nav */}
      {screen === 'main' && (
        <nav className="flex items-center justify-around py-4 bg-white border-t-2 border-black sticky bottom-0 z-50">
          <button onClick={() => setActiveTab('feed')} className={activeTab === 'feed' ? 'text-black' : 'text-gray-300'}><Home fill={activeTab === 'feed' ? 'currentColor' : 'none'} /></button>
          <button onClick={() => setActiveTab('explore')} className={activeTab === 'explore' ? 'text-black' : 'text-gray-300'}><Search /></button>
          <button onClick={() => setActiveTab('create')} className={activeTab === 'create' ? 'text-black' : 'text-gray-300'}><PlusSquare /></button>
          <button onClick={() => setActiveTab('reels')} className={activeTab === 'reels' ? 'text-black' : 'text-gray-300'}><Tv /></button>
          <button onClick={() => setActiveTab('profile')} className={activeTab === 'profile' ? 'text-black' : 'text-gray-300'}>
            <div className={`w-7 h-7 rounded-full overflow-hidden border-2 ${activeTab === 'profile' ? 'border-black' : 'border-transparent'}`}>
              <img src={currentUser?.avatar} className="w-full h-full object-cover" />
            </div>
          </button>
        </nav>
      )}

      {activeStory && <StoryModal storyId={activeStory} onClose={() => setActiveStory(null)} />}
    </div>
  );
};

export default App;
