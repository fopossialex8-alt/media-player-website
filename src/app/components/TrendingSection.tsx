import { motion } from 'motion/react';
import { TrendingUp, Flame } from 'lucide-react';

interface TrendingItemProps {
  rank: number;
  title: string;
  category: string;
  views: string;
}

function TrendingItem({ rank, title, category, views }: TrendingItemProps) {
  return (
    <motion.div
      whileHover={{ x: 5 }}
      className="flex items-start gap-4 p-3 rounded-lg hover:bg-white/5 cursor-pointer transition-colors group"
    >
      <div className={`text-2xl font-black ${
        rank === 1 ? 'text-yellow-500' :
        rank === 2 ? 'text-gray-400' :
        rank === 3 ? 'text-orange-700' :
        'text-gray-600'
      }`}>
        {rank}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-white font-bold text-sm line-clamp-2 group-hover:text-amber-500 transition-colors">
          {title}
        </h4>
        <div className="flex items-center gap-2 mt-1 text-xs text-gray-400">
          <span className="px-2 py-0.5 bg-amber-500/20 text-amber-500 rounded uppercase font-semibold">
            {category}
          </span>
          <span>•</span>
          <span>{views} vues</span>
        </div>
      </div>
    </motion.div>
  );
}

export function TrendingSection() {
  const trendingVideos = [
    {
      title: "L'art urbain qui transforme nos villes",
      category: "Culture",
      views: "125K"
    },
    {
      title: "Les coulisses d'un festival de musique électro",
      category: "Musique",
      views: "98K"
    },
    {
      title: "Skate culture : rencontre avec la nouvelle génération",
      category: "Sport",
      views: "87K"
    },
    {
      title: "Intelligence artificielle : enjeux et débats",
      category: "Tech",
      views: "76K"
    },
    {
      title: "Manifestations pour le climat : reportage",
      category: "Société",
      views: "65K"
    },
    {
      title: "La révolution du cinéma documentaire",
      category: "Culture",
      views: "54K"
    }
  ];

  return (
    <div className="bg-gradient-to-br from-zinc-900 to-black rounded-xl p-6 border border-white/10">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-lg flex items-center justify-center">
          <Flame className="w-6 h-6 text-[#0a1628]" />
        </div>
        <div>
          <h3 className="text-white text-xl font-black">Tendances</h3>
          <p className="text-gray-400 text-sm">Les vidéos les plus regardées</p>
        </div>
      </div>

      <div className="space-y-2">
        {trendingVideos.map((video, index) => (
          <TrendingItem
            key={index}
            rank={index + 1}
            title={video.title}
            category={video.category}
            views={video.views}
          />
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full mt-4 px-4 py-3 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-lg text-[#0a1628] font-bold flex items-center justify-center gap-2 hover:from-amber-400 hover:to-yellow-500 transition-all"
      >
        <TrendingUp className="w-5 h-5" />
        Voir tout le classement
      </motion.button>
    </div>
  );
}