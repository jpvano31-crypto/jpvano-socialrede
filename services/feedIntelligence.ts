
import { Post } from '../types';

/**
 * JPVano Feed Intelligence (v1.0)
 * 
 * Este serviço simula o comportamento de um algoritmo de rede social escalável.
 * No futuro, será integrado ao Gemini para análise semântica de mídia e 
 * personalização extrema do feed.
 */

export const rankPosts = (posts: Post[], userPreferences: any): Post[] => {
  return [...posts].sort((a, b) => {
    // 1. Priorizar Patrocinados (Monetização)
    if (a.isPromoted && !b.isPromoted) return -1;
    if (!a.isPromoted && b.isPromoted) return 1;

    // 2. Priorizar usuários verificados
    if (a.isVerifiedUser && !b.isVerifiedUser) return -1;
    if (!a.isVerifiedUser && b.isVerifiedUser) return 1;

    // 3. Popularidade (Interações)
    const scoreA = a.likesCount + (a.comments.length * 5);
    const scoreB = b.likesCount + (b.comments.length * 5);
    
    return scoreB - scoreA;
  });
};

export const getAIGeneratedCaptionIdeas = async (prompt: string): Promise<string[]> => {
  // Mock logic: Em uma implementação real, usaríamos ai.models.generateContent
  return [
    `Explorando o novo JPVano! ✨ #jpvano #social`,
    `Momento especial capturado. 📸`,
    `Vivendo cada segundo intensamente. 🚀`
  ];
};
