import { motion } from 'motion/react';
import { Play, Eye } from 'lucide-react';
import { useState } from 'react';

interface VideoCardProps {
  thumbnail: string;
  title: string;
  category: string;
  duration: string;
  views: string;
  date: string;
  onClick?: () => void;
}

export function VideoCard({ 
  thumbnail, 
  title, 
  category, 
  duration, 
  views,
  date,
  onClick 
}: VideoCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      className="cursor-pointer group"
    >
      {/* Thumbnail */}
      <div className="relative overflow-hidden rounded-lg bg-black aspect-video mb-3">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Overlay */}
        <motion.div
          initial={false}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 bg-black/60 flex items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: isHovered ? 1 : 0.5, opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.2 }}
            className="w-16 h-16 flex items-center justify-center bg-amber-500 rounded-full"
          >
            <Play className="w-8 h-8 text-[#0a1628] fill-[#0a1628] ml-1" />
          </motion.div>
        </motion.div>

        {/* Category Badge */}
        <div className="absolute top-2 left-2 px-2 py-1 bg-amber-500 text-[#0a1628] text-xs font-bold uppercase">
          {category}
        </div>

        {/* Duration */}
        <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/90 text-white text-xs font-semibold">
          {duration}
        </div>
      </div>

      {/* Info */}
      <div className="space-y-1">
        <h3 className="text-white font-bold line-clamp-2 group-hover:text-amber-500 transition-colors leading-tight">
          {title}
        </h3>
        <div className="flex items-center gap-2 text-gray-400 text-sm">
          <div className="flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" />
            <span>{views}</span>
          </div>
          <span>•</span>
          <span>{date}</span>
        </div>
      </div>
    </motion.div>
  );
}