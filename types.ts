
export interface User {
  id: string;
  username: string;
  displayName: string;
  email: string;
  avatar: string;
  bio: string;
  followersCount: number;
  followingCount: number;
  isVerified: boolean;
  isAdmin?: boolean;
  isProfessional?: boolean;
  isPrivate?: boolean;
  accountType: 'personal' | 'creator' | 'business';
  links?: string[];
  highlights?: Highlight[];
}

export interface Highlight {
  id: string;
  title: string;
  cover: string;
  stories: string[];
}

export interface Comment {
  id: string;
  userId: string;
  username: string;
  text: string;
  timestamp: string;
  likesCount: number;
  isPinned?: boolean;
}

export interface Post {
  id: string;
  userId: string;
  username: string;
  userAvatar: string;
  mediaUrl: string | string[]; // Suporte a carrossel
  mediaType: 'image' | 'video' | 'carousel';
  caption: string;
  likesCount: number;
  hasLiked: boolean;
  comments: Comment[];
  timestamp: string;
  location?: string;
  isPromoted?: boolean;
  isVerifiedUser?: boolean;
  isPinned?: boolean;
  isArchived?: boolean;
  collabWith?: string; // ID do usuário colaborador
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  type: 'text' | 'image' | 'audio';
}

export interface Chat {
  id: string;
  participants: User[];
  messages: Message[];
  lastMessage: string;
  unreadCount: number;
}

export type AppTab = 'feed' | 'explore' | 'create' | 'reels' | 'activity' | 'profile' | 'dm';
export type Screen = 'auth' | 'main' | 'userProfile' | 'settings' | 'professional_dashboard';
