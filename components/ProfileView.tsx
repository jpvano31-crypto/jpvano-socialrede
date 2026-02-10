
import React, { useState } from 'react';
import { User, Post, Highlight } from '../types';
import { Grid, Tv, CheckCircle2, Heart, MoreHorizontal, MessageCircle, Briefcase, Bookmark, Settings, BarChart2, Link as LinkIcon, Pin } from 'lucide-react';

interface ProfileViewProps {
  user: User;
  posts: Post[];
  savedPosts?: Post[];
  isOwnProfile?: boolean;
  onEditClick?: () => void;
  onSettingsClick?: () => void;
  onDashboardClick?: () => void;
  isFollowing?: boolean;
  onFollowToggle?: () => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ 
  user, posts = [], savedPosts = [], isOwnProfile, onEditClick, onSettingsClick, onDashboardClick, isFollowing, onFollowToggle 
}) => {
  const [activeTab, setActiveTab] = useState<'posts' | 'reels' | 'saved'>('posts');

  if (!user) return <div className="p-20 text-center font-black uppercase text-xs">Carregando Perfil...</div>;

  const mockHighlights: Highlight[] = [
    { id: 'h1', title: 'Work', cover: 'https://picsum.photos/seed/h1/200', stories: [] },
    { id: 'h2', title: 'Travel', cover: 'https://picsum.photos/seed/h2/200', stories: [] },
  ];

  const displayedPosts = activeTab === 'saved' ? savedPosts : posts;

  return (
    <div className="flex flex-col bg-white min-h-full">
      <div className="p-8 flex flex-col items-center">
        {isOwnProfile && (
          <div className="w-full flex justify-between mb-4">
             <button onClick={onDashboardClick}><BarChart2 className="w-6 h-6" /></button>
             <button onClick={onSettingsClick}><Settings className="w-6 h-6" /></button>
          </div>
        )}

        <div className="relative mb-6">
          <div className={`w-24 h-24 rounded-full p-[2px] ${user.isAdmin ? 'bg-black' : 'story-gradient'}`}>
            <div className="w-full h-full rounded-full bg-white p-[2px]">
              <img src={user.avatar || 'https://via.placeholder.com/150'} className="w-full h-full rounded-full object-cover" />
            </div>
          </div>
          {user.isProfessional && (
            <div className="absolute -bottom-1 -right-1 bg-black text-white p-1 rounded-full border-2 border-white"><Briefcase className="w-3 h-3" /></div>
          )}
        </div>

        <div className="text-center mb-6">
          <div className="flex items-center justify-center space-x-1.5">
            <h2 className="text-2xl font-black uppercase tracking-tighter">{user.displayName || 'SEM NOME'}</h2>
            {user.isVerified && <CheckCircle2 className="w-5 h-5 text-black fill-black" />}
          </div>
          <p className="text-gray-300 text-[10px] font-black uppercase tracking-[0.2em] mt-1">@{user.username || 'usuario'}</p>
          <div className="mt-4 px-4 space-y-2">
             <p className="text-xs text-gray-800 font-bold uppercase tracking-wider leading-relaxed whitespace-pre-wrap">{user.bio || 'SEM DESCRIÇÃO.'}</p>
             <div className="flex items-center justify-center space-x-2 text-black">
                <LinkIcon className="w-3 h-3" />
                <span className="text-[9px] font-black uppercase underline">jpvano.social/@{user.username}</span>
             </div>
          </div>
        </div>

        <div className="flex w-full justify-around py-6 border-y border-gray-100">
          <div className="text-center">
            <p className="font-black text-lg">{posts.length}</p>
            <p className="text-[9px] text-gray-300 uppercase font-black">Publicações</p>
          </div>
          <div className="text-center">
            <p className="font-black text-lg">{(user.followersCount || 0).toLocaleString()}</p>
            <p className="text-[9px] text-gray-300 uppercase font-black">Seguidores</p>
          </div>
          <div className="text-center">
            <p className="font-black text-lg">{(user.followingCount || 0).toLocaleString()}</p>
            <p className="text-[9px] text-gray-300 uppercase font-black">Seguindo</p>
          </div>
        </div>

        <div className="w-full mt-6 flex space-x-3">
          {isOwnProfile ? (
            <>
              <button onClick={onEditClick} className="flex-1 bg-black text-white py-4 font-black text-[10px] uppercase active:scale-95 transition-all">Editar Perfil</button>
              <button className="bg-gray-100 px-4 active:bg-gray-200 transition-colors"><MoreHorizontal className="w-5 h-5" /></button>
            </>
          ) : (
            <>
              <button onClick={onFollowToggle} className={`flex-1 py-4 font-black text-[10px] uppercase transition-all ${isFollowing ? 'border-2 border-black' : 'bg-black text-white'}`}>{isFollowing ? 'Seguindo' : 'Seguir'}</button>
              <button className="flex-1 border-2 border-black py-4 font-black text-[10px] uppercase">Mensagem</button>
            </>
          )}
        </div>
      </div>

      <div className="flex border-t border-gray-100 bg-white sticky top-0 z-10">
        <button onClick={() => setActiveTab('posts')} className={`flex-1 py-4 border-t-2 ${activeTab === 'posts' ? 'border-black' : 'border-transparent text-gray-300'}`}><Grid className="w-5 h-5 mx-auto" /></button>
        <button onClick={() => setActiveTab('reels')} className={`flex-1 py-4 border-t-2 ${activeTab === 'reels' ? 'border-black' : 'border-transparent text-gray-300'}`}><Tv className="w-5 h-5 mx-auto" /></button>
        {isOwnProfile && <button onClick={() => setActiveTab('saved')} className={`flex-1 py-4 border-t-2 ${activeTab === 'saved' ? 'border-black' : 'border-transparent text-gray-300'}`}><Bookmark className="w-5 h-5 mx-auto" /></button>}
      </div>

      <div className="grid grid-cols-3 gap-[1px] bg-gray-100 pb-20">
        {displayedPosts.length > 0 ? displayedPosts.map(post => (
          <div key={post.id} className="aspect-square bg-white relative group">
            <img src={Array.isArray(post.mediaUrl) ? post.mediaUrl[0] : (post.mediaUrl as string)} className="w-full h-full object-cover" />
            {post.isPinned && <Pin className="absolute top-2 right-2 w-3 h-3 text-white fill-white rotate-45" />}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white space-x-4 transition-opacity">
               <div className="flex items-center space-x-1"><Heart className="w-4 h-4 fill-white" /><span className="text-[10px] font-black">{post.likesCount}</span></div>
               <div className="flex items-center space-x-1"><MessageCircle className="w-4 h-4 fill-white" /><span className="text-[10px] font-black">{post.comments.length}</span></div>
            </div>
          </div>
        )) : (
          <div className="col-span-3 py-20 text-center opacity-20 font-black uppercase text-[10px] tracking-[0.4em]">Nenhuma publicação</div>
        )}
      </div>
    </div>
  );
};

export default ProfileView;
