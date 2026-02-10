
import React, { useState } from 'react';
import { MoreHorizontal, Heart, MessageCircle, Send, Bookmark, CheckCircle2, X, Trash2, Pin, Archive, Edit3, ChevronLeft, ChevronRight } from 'lucide-react';
import { Post } from '../types';

interface FeedViewProps {
  posts: Post[];
  currentUserId?: string;
  savedPostIds?: string[];
  onProfileClick: (userId: string) => void;
  onLike: (postId: string) => void;
  onComment: (postId: string, text: string) => void;
  onStoryClick: (id: string) => void;
  onDeletePost: (postId: string) => void;
  onToggleSave: (postId: string) => void;
  onUpdatePost: (post: Post) => void;
}

const FeedView: React.FC<FeedViewProps> = ({ 
  posts, currentUserId, savedPostIds = [], onProfileClick, onLike, onComment, onStoryClick, onDeletePost, onToggleSave, onUpdatePost 
}) => {
  const [commentingOn, setCommentingOn] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');
  const [menuOpenFor, setMenuOpenFor] = useState<string | null>(null);
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [editCaption, setEditCaption] = useState('');
  const [carouselIndex, setCarouselIndex] = useState<Record<string, number>>({});

  const handleCarouselNext = (postId: string, max: number) => {
    setCarouselIndex(prev => ({ ...prev, [postId]: Math.min((prev[postId] || 0) + 1, max - 1) }));
  };

  const handleCarouselPrev = (postId: string) => {
    setCarouselIndex(prev => ({ ...prev, [postId]: Math.max((prev[postId] || 0) - 1, 0) }));
  };

  const handleSaveEdit = (post: Post) => {
    onUpdatePost({ ...post, caption: editCaption });
    setEditingPostId(null);
  };

  const handleShare = async (post: Post) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'JPVano Post',
          text: `Confira este post de @${post.username} no JPVano: ${post.caption}`,
          url: window.location.href,
        });
      } catch (err) {
        console.error('Erro ao compartilhar', err);
      }
    } else {
      alert("Link copiado para a área de transferência!");
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const submitComment = (postId: string) => {
    if (commentText.trim()) {
      onComment(postId, commentText);
      setCommentText('');
      setCommentingOn(null);
    }
  };

  return (
    <div className="flex flex-col bg-white">
      <div className="flex flex-col space-y-2 py-2">
        {posts.map((post) => (
          <article key={post.id} className="bg-white border-b border-gray-100 pb-6 relative">
            {/* Header do Post */}
            <div className="flex items-center justify-between px-4 py-4">
              <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onProfileClick(post.userId)}>
                <img src={post.userAvatar} className="w-8 h-8 rounded-full border border-black p-[1px]" />
                <div className="flex items-center space-x-1">
                  <span className="text-xs font-black uppercase">{post.username}</span>
                  {post.isVerifiedUser && <CheckCircle2 className="w-3.5 h-3.5 text-black fill-black" />}
                  {post.isPinned && <Pin className="w-3 h-3 text-gray-400 rotate-45" />}
                </div>
              </div>
              
              <div className="relative">
                <button onClick={() => setMenuOpenFor(menuOpenFor === post.id ? null : post.id)}><MoreHorizontal className="w-5 h-5" /></button>
                {menuOpenFor === post.id && (
                  <div className="absolute right-0 top-8 bg-white border-2 border-black z-50 w-44 shadow-2xl overflow-hidden animate-in zoom-in duration-150">
                    {post.userId === currentUserId && (
                      <>
                        <button onClick={() => { setEditingPostId(post.id); setEditCaption(post.caption); setMenuOpenFor(null); }} className="w-full px-4 py-3 text-left text-[10px] font-black uppercase flex items-center space-x-2 active:bg-gray-50"><Edit3 className="w-3 h-3" /> <span>Editar</span></button>
                        <button onClick={() => { onUpdatePost({ ...post, isPinned: !post.isPinned }); setMenuOpenFor(null); }} className="w-full px-4 py-3 text-left text-[10px] font-black uppercase flex items-center space-x-2 active:bg-gray-50"><Pin className="w-3 h-3" /> <span>{post.isPinned ? 'Desafixar' : 'Fixar no topo'}</span></button>
                        <button onClick={() => { onUpdatePost({ ...post, isArchived: true }); setMenuOpenFor(null); }} className="w-full px-4 py-3 text-left text-[10px] font-black uppercase flex items-center space-x-2 active:bg-gray-50"><Archive className="w-3 h-3" /> <span>Arquivar</span></button>
                        <button onClick={() => { onDeletePost(post.id); setMenuOpenFor(null); }} className="w-full px-4 py-3 text-left text-[10px] font-black uppercase text-red-600 flex items-center space-x-2 active:bg-red-50"><Trash2 className="w-3 h-3" /> <span>Excluir</span></button>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Mídia */}
            <div className="aspect-square bg-gray-50 relative overflow-hidden group">
              {Array.isArray(post.mediaUrl) ? (
                <>
                  <div className="flex transition-transform duration-300 h-full" style={{ transform: `translateX(-${(carouselIndex[post.id] || 0) * 100}%)` }}>
                    {post.mediaUrl.map((url, i) => (
                      <img key={i} src={url} className="w-full h-full object-cover flex-shrink-0" />
                    ))}
                  </div>
                  {post.mediaUrl.length > 1 && (
                    <div className="absolute inset-0 flex items-center justify-between px-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => handleCarouselPrev(post.id)} className="bg-black/50 text-white p-1 rounded-full"><ChevronLeft /></button>
                      <button onClick={() => handleCarouselNext(post.id, post.mediaUrl.length)} className="bg-black/50 text-white p-1 rounded-full"><ChevronRight /></button>
                    </div>
                  )}
                </>
              ) : post.mediaType === 'video' ? (
                <video src={post.mediaUrl as string} className="w-full h-full object-cover" controls autoPlay muted loop />
              ) : (
                <img src={post.mediaUrl as string} className="w-full h-full object-cover" />
              )}
            </div>

            {/* Ações */}
            <div className="px-4 pt-4 flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <button onClick={() => onLike(post.id)} className="active:scale-125 transition-transform">
                  <Heart className={`w-6 h-6 ${post.hasLiked ? 'fill-black text-black' : ''}`} />
                </button>
                <button onClick={() => setCommentingOn(commentingOn === post.id ? null : post.id)}>
                  <MessageCircle className="w-6 h-6" />
                </button>
                <button onClick={() => handleShare(post)}>
                  <Send className="w-6 h-6" />
                </button>
              </div>
              <button onClick={() => onToggleSave(post.id)} className="active:scale-125 transition-transform">
                <Bookmark className={`w-6 h-6 ${savedPostIds.includes(post.id) ? 'fill-black text-black' : ''}`} />
              </button>
            </div>

            {/* Conteúdo */}
            <div className="px-4 mt-3">
              <p className="text-xs font-black uppercase">{post.likesCount.toLocaleString()} interações</p>
              <div className="text-sm mt-2 leading-relaxed">
                <span className="font-black mr-2 uppercase text-xs">{post.username}</span>
                <span className="text-gray-800">{post.caption}</span>
              </div>
              
              {/* Comentários */}
              {post.comments.length > 0 && (
                <div className="mt-3 space-y-1">
                  {post.comments.slice(-2).map(c => (
                    <p key={c.id} className="text-[11px] leading-tight">
                      <span className="font-black uppercase mr-2">{c.username}</span>
                      <span className="text-gray-600">{c.text}</span>
                    </p>
                  ))}
                  {post.comments.length > 2 && (
                    <button className="text-[10px] text-gray-400 font-black uppercase mt-1">Ver todos os {post.comments.length} comentários</button>
                  )}
                </div>
              )}
              
              <p className="text-[9px] text-gray-300 font-bold uppercase mt-2">{post.timestamp}</p>
            </div>

            {/* Input de Comentário */}
            {commentingOn === post.id && (
              <div className="px-4 mt-4 animate-in slide-in-from-bottom-2 duration-200">
                <div className="flex items-center border-2 border-black p-1">
                  <input 
                    type="text" 
                    placeholder="ADICIONAR COMENTÁRIO..." 
                    className="flex-1 px-3 py-2 text-[10px] font-black uppercase outline-none"
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && submitComment(post.id)}
                    autoFocus
                  />
                  <button 
                    onClick={() => submitComment(post.id)}
                    className="bg-black text-white px-4 py-2 text-[9px] font-black uppercase"
                  >
                    Postar
                  </button>
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
};

export default FeedView;
