import { motion } from 'motion/react';
import { Play, Headphones, Clock } from 'lucide-react';
import { AIAssistant } from '../components/AIAssistant';

export default function Podcasts() {
  const podcasts = [
    {
      title: "L'Œil Écoute",
      description: "Conversations avec des acteurs du changement social",
      episodes: 24,
      duration: "45 min",
      cover: "https://images.unsplash.com/photo-1760782926423-50ee782ef076?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudGFyeSUyMGZpbG1tYWtpbmclMjBjYW1lcmF8ZW58MXx8fHwxNzczMzEwNTczfDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      title: "Paroles Citoyennes",
      description: "Des citoyens racontent leur engagement",
      episodes: 18,
      duration: "30 min",
      cover: "https://images.unsplash.com/photo-1761001316264-66da0d239771?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2xpdGljYWwlMjBwcm90ZXN0JTIwYWN0aXZpc218ZW58MXx8fHwxNzczMzEwNTc0fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      title: "Décryptage",
      description: "Analyses approfondies de l'actualité",
      episodes: 32,
      duration: "60 min",
      cover: "https://images.unsplash.com/photo-1573757056004-065ad36e2cf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwaW5ub3ZhdGlvbiUyMGZ1dHVyZXxlbnwxfHx8fDE3NzMyMzQxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      title: "Récits du terrain",
      description: "Reportages audio immersifs",
      episodes: 15,
      duration: "40 min",
      cover: "https://images.unsplash.com/photo-1719743441581-632023e3d2ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjB3aWxkbGlmZSUyMGRvY3VtZW50YXJ5fGVufDF8fHx8MTc3MzMxMDU3NXww&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  return (
    <main className="pt-32 px-6 lg:px-12 pb-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 text-center max-w-3xl mx-auto"
      >
        <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <Headphones className="w-10 h-10 text-[#0a1628]" />
        </div>
        <h1 className="text-5xl font-black text-white mb-4">
          Podcasts
        </h1>
        <p className="text-xl text-gray-400">
          Écoutez nos contenus audio où que vous soyez
        </p>
      </motion.div>

      {/* Podcast Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {podcasts.map((podcast, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="group cursor-pointer"
          >
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl overflow-hidden border border-white/10 hover:border-amber-500/50 transition-all">
              <div className="flex flex-col sm:flex-row gap-6 p-6">
                {/* Cover */}
                <div className="relative w-full sm:w-48 h-48 flex-shrink-0 rounded-xl overflow-hidden">
                  <img
                    src={podcast.cover}
                    alt={podcast.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center">
                      <Play className="w-8 h-8 text-[#0a1628] fill-[#0a1628] ml-1" />
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-black text-white mb-2 group-hover:text-amber-500 transition-colors">
                      {podcast.title}
                    </h3>
                    <p className="text-gray-400 mb-4">
                      {podcast.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-6 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <Headphones className="w-4 h-4" />
                      <span>{podcast.episodes} épisodes</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{podcast.duration}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Featured Episode */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-16 max-w-6xl mx-auto"
      >
        <h2 className="text-3xl font-black text-white mb-6">
          <span className="w-2 h-8 bg-amber-500 rounded-full inline-block mr-3"></span>
          Dernier épisode
        </h2>
        <div className="bg-gradient-to-r from-amber-500/10 to-transparent rounded-2xl p-8 border border-amber-500/20">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-64 h-64 rounded-xl overflow-hidden flex-shrink-0">
              <img
                src="https://images.unsplash.com/photo-1758273238203-c6148b9bebf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMHN0cmVldCUyMGN1bHR1cmUlMjB2aWRlb3xlbnwxfHx8fDE3NzMzMTA1NzN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Latest episode"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <div className="text-amber-500 font-bold text-sm mb-2">L'ŒIL ÉCOUTE - ÉPISODE 24</div>
              <h3 className="text-3xl font-black text-white mb-4">
                La jeunesse face aux défis climatiques
              </h3>
              <p className="text-gray-400 mb-6">
                Rencontre avec trois jeunes activistes qui ont décidé de s'engager pour le climat. 
                Ils nous racontent leur parcours, leurs actions et leur vision de l'avenir.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-amber-500 text-[#0a1628] font-bold rounded-full flex items-center gap-3 hover:bg-amber-400 transition-colors"
              >
                <Play className="w-5 h-5" />
                Écouter maintenant
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      <AIAssistant />
    </main>
  );
}