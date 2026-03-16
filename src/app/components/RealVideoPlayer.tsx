import { motion } from 'motion/react';
import { useState } from 'react';
import { Share2, Heart, MessageCircle, Eye, ThumbsUp } from 'lucide-react';

interface RealVideoPlayerProps {
  videoId: string;
  type?: 'youtube' | 'vimeo';
  title: string;
  category: string;
  views?: string;
  likes?: string;
  autoplay?: boolean;
  featured?: boolean;
}

export function RealVideoPlayer({
  videoId,
  type = 'youtube',
  title,
  category,
  views = '0',
  likes = '0',
  autoplay = false,
  featured = false
}: RealVideoPlayerProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const embedUrl = type === 'youtube'
    ? `https://www.youtube.com/embed/${videoId}${autoplay ? '?autoplay=1&mute=1' : ''}`
    : `https://player.vimeo.com/video/${videoId}${autoplay ? '?autoplay=1&muted=1' : ''}`;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`relative ${featured ? 'mb-8' : 'mb-6'}`}
    >
      {/* Video Container */}
      <div className={`relative ${featured ? 'aspect-[21/9]' : 'aspect-video'} rounded-2xl overflow-hidden bg-black group`}>
        <iframe
          src={embedUrl}
          className="absolute inset-0 w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />

        {/* Category Badge */}
        <div className="absolute top-4 left-4 px-3 py-1 bg-amber-500 text-[#0a1628] text-xs font-bold uppercase z-10">
          {category}
        </div>

        {/* Action Buttons Overlay */}
        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-amber-500 hover:text-[#0a1628] transition-colors"
          >
            <Share2 className="w-5 h-5" />
          </motion.button>
        </div>
      </div>

      {/* Video Info */}
      <div className={`${featured ? 'mt-6' : 'mt-4'}`}>
        <h2 className={`${featured ? 'text-3xl' : 'text-xl'} font-black text-white mb-3`}>
          {title}
        </h2>

        <div className="flex items-center justify-between flex-wrap gap-4">
          {/* Stats */}
          <div className="flex items-center gap-6 text-gray-400">
            <div className="flex items-center gap-2">
              <Eye className="w-5 h-5" />
              <span className="font-semibold">{views} vues</span>
            </div>
            <div className="flex items-center gap-2">
              <ThumbsUp className="w-5 h-5" />
              <span className="font-semibold">{likes}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsLiked(!isLiked)}
              className={`px-4 py-2 rounded-full font-bold flex items-center gap-2 transition-all ${
                isLiked
                  ? 'bg-amber-500 text-[#0a1628]'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <ThumbsUp className={`w-5 h-5 ${isLiked ? 'fill-[#0a1628]' : ''}`} />
              J'aime
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsSaved(!isSaved)}
              className={`px-4 py-2 rounded-full font-bold flex items-center gap-2 transition-all ${
                isSaved
                  ? 'bg-amber-500 text-[#0a1628]'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <Heart className={`w-5 h-5 ${isSaved ? 'fill-[#0a1628]' : ''}`} />
              Sauvegarder
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 rounded-full font-bold bg-white/10 text-white hover:bg-white/20 transition-all flex items-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              Commenter
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
