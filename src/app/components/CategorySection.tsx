import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { VideoCard } from './VideoCard';

interface CategorySectionProps {
  title: string;
  videos: Array<{
    thumbnail: string;
    title: string;
    category: string;
    duration: string;
    views: string;
    date: string;
  }>;
}

export function CategorySection({ title, videos }: CategorySectionProps) {
  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-black text-white flex items-center gap-3"
        >
          <span className="w-2 h-8 bg-amber-500 rounded-full"></span>
          {title}
        </motion.h2>
        
        <motion.button
          whileHover={{ x: 5 }}
          className="flex items-center gap-2 text-gray-400 hover:text-amber-500 transition-colors font-semibold"
        >
          Voir tout
          <ChevronRight className="w-5 h-5" />
        </motion.button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {videos.map((video, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <VideoCard {...video} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}