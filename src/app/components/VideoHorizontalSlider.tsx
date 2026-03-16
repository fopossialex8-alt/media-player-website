import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Play, Clock } from 'lucide-react';
import { useRef } from 'react';

interface Video {
  id: string;
  thumbnail: string;
  title: string;
  duration: string;
  views: string;
  category: string;
}

interface VideoHorizontalSliderProps {
  title: string;
  videos: Video[];
  accent?: boolean;
}

export function VideoHorizontalSlider({ title, videos, accent = false }: VideoHorizontalSliderProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-black text-white flex items-center gap-3"
        >
          <span className={`w-2 h-8 rounded-full ${accent ? 'bg-gradient-to-b from-amber-500 to-yellow-600' : 'bg-amber-500'}`}></span>
          {title}
        </motion.h2>

        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => scroll('left')}
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-amber-500 hover:text-[#0a1628] transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => scroll('right')}
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-amber-500 hover:text-[#0a1628] transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 scroll-smooth"
        style={{ scrollbarWidth: 'none' }}
      >
        {videos.map((video, index) => (
          <motion.div
            key={video.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="flex-shrink-0 w-80 cursor-pointer group"
          >
            <div className="relative rounded-xl overflow-hidden mb-3 bg-gradient-to-br from-slate-800 to-slate-900">
              <div className="aspect-video relative">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 1 }}
                    className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <Play className="w-8 h-8 text-[#0a1628] fill-[#0a1628] ml-1" />
                  </motion.div>
                </div>

                {/* Duration */}
                <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/80 rounded text-white text-xs font-bold flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {video.duration}
                </div>

                {/* Category */}
                <div className="absolute top-3 left-3 px-2 py-1 bg-amber-500 text-[#0a1628] text-xs font-bold uppercase">
                  {video.category}
                </div>
              </div>
            </div>

            {/* Info */}
            <h3 className="text-white font-bold line-clamp-2 mb-2 group-hover:text-amber-500 transition-colors">
              {video.title}
            </h3>
            <div className="text-gray-400 text-sm">
              {video.views} vues
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
