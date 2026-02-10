
// Removed Story import as it is not exported from types.ts
import { Post, User } from './types';

export const ADMIN_CREDENTIALS = {
  email: 'jcodogn@gmail.com',
  password: 'Pedro12@'
};

export const MOCK_USERS: User[] = [
  {
    id: 'admin',
    username: 'jp_admin',
    displayName: 'João Paulo (Admin)',
    email: 'jcodogn@gmail.com',
    avatar: 'https://picsum.photos/seed/admin/200',
    bio: 'Administrador Geral da JPVano Labs ⚡',
    followersCount: 15000,
    followingCount: 10,
    isVerified: true,
    isAdmin: true,
    // Added required accountType property
    accountType: 'business'
  },
  {
    id: 'u2',
    username: 'ana_dev',
    displayName: 'Ana Paula',
    email: 'ana@example.com',
    avatar: 'https://picsum.photos/seed/ana/200',
    bio: 'UI/UX Designer & Coffee Lover ☕',
    followersCount: 1240,
    followingCount: 450,
    isVerified: true,
    // Added required accountType property
    accountType: 'creator'
  },
  {
    id: 'u3',
    username: 'marcos_tech',
    displayName: 'Marcos Silva',
    email: 'marcos@example.com',
    avatar: 'https://picsum.photos/seed/marcos/200',
    bio: 'Fullstack Developer | React Native expert',
    followersCount: 890,
    followingCount: 1100,
    isVerified: false,
    // Added required accountType property
    accountType: 'personal'
  }
];

export const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    userId: 'u2',
    username: 'ana_dev',
    userAvatar: 'https://picsum.photos/seed/ana/200',
    mediaUrl: 'https://picsum.photos/seed/design/800',
    mediaType: 'image',
    caption: 'Explorando novas interfaces para o JPVano! #design #social',
    likesCount: 342,
    hasLiked: false,
    comments: [
      // Added required likesCount property to Comment
      { id: 'c1', userId: 'admin', username: 'jp_admin', text: 'Excelente trabalho!', timestamp: '2h', likesCount: 0 }
    ],
    timestamp: '2h'
  },
  {
    id: 'p2',
    userId: 'u3',
    username: 'marcos_tech',
    userAvatar: 'https://picsum.photos/seed/marcos/200',
    mediaUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    mediaType: 'video',
    caption: 'Testando o player de vídeo nativo. Performance nota 10! 🚀',
    likesCount: 120,
    hasLiked: true,
    comments: [],
    timestamp: '5h'
  }
];