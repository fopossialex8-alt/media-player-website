import { motion } from 'motion/react';
import { User, Video, Headphones, Heart, Bell, Settings, LogOut } from 'lucide-react';

export default function Profile() {
  const watchedVideos = [
    {
      thumbnail: "https://images.unsplash.com/photo-1761001316264-66da0d239771?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2xpdGljYWwlMjBwcm90ZXN0JTIwYWN0aXZpc218ZW58MXx8fHwxNzczMzEwNTc0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Mobilisation citoyenne",
      progress: 75
    },
    {
      thumbnail: "https://images.unsplash.com/photo-1573757056004-065ad36e2cf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwaW5ub3ZhdGlvbiUyMGZ1dHVyZXxlbnwxfHx8fDE3NzMyMzQxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Surveillance numérique",
      progress: 100
    },
    {
      thumbnail: "https://images.unsplash.com/photo-1719743441581-632023e3d2ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjB3aWxkbGlmZSUyMGRvY3VtZW50YXJ5fGVufDF8fHx8MTc3MzMxMDU3NXww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Écologie citoyenne",
      progress: 45
    }
  ];

  return (
    <main className="pt-32 px-6 lg:px-12 pb-12">
      <div className="max-w-6xl mx-auto">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl p-8 border border-white/10 mb-8"
        >
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <div className="w-32 h-32 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-full flex items-center justify-center text-[#0a1628] flex-shrink-0">
              <User className="w-16 h-16" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-black text-white mb-2">
                Citoyen Engagé
              </h1>
              <p className="text-gray-400 mb-4">
                Membre depuis Mars 2026
              </p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-sm">
                <div className="text-center">
                  <div className="text-2xl font-black text-amber-500">42</div>
                  <div className="text-gray-500">Vidéos vues</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-black text-amber-500">18</div>
                  <div className="text-gray-500">Podcasts écoutés</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-black text-amber-500">5</div>
                  <div className="text-gray-500">Contributions</div>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 bg-white/5 rounded-full text-gray-400 hover:text-amber-500 hover:bg-white/10 transition-colors"
              >
                <Settings className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 bg-white/5 rounded-full text-gray-400 hover:text-red-500 hover:bg-white/10 transition-colors"
              >
                <LogOut className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Continue Watching */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h2 className="text-2xl font-black text-white mb-4 flex items-center gap-3">
                <Video className="w-6 h-6 text-amber-500" />
                Continuer à regarder
              </h2>
              <div className="space-y-4">
                {watchedVideos.map((video, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    whileHover={{ x: 5 }}
                    className="bg-gradient-to-br from-slate-800/30 to-slate-900/30 rounded-xl overflow-hidden border border-white/10 hover:border-amber-500/30 transition-all cursor-pointer"
                  >
                    <div className="flex gap-4">
                      <div className="w-48 h-28 flex-shrink-0 relative">
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                          <div
                            className="h-full bg-amber-500"
                            style={{ width: `${video.progress}%` }}
                          />
                        </div>
                      </div>
                      <div className="flex-1 py-4 pr-4">
                        <h3 className="text-white font-bold mb-2">{video.title}</h3>
                        <p className="text-sm text-gray-400">
                          {video.progress === 100 ? 'Terminé' : `${video.progress}% regardé`}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Saved Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-2xl font-black text-white mb-4 flex items-center gap-3">
                <Heart className="w-6 h-6 text-amber-500" />
                Contenu sauvegardé
              </h2>
              <div className="bg-gradient-to-br from-slate-800/30 to-slate-900/30 rounded-xl p-8 border border-white/10 text-center">
                <Heart className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">
                  Vous n'avez pas encore sauvegardé de contenu
                </p>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Preferences */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl p-6 border border-white/10"
            >
              <h3 className="text-xl font-black text-white mb-4 flex items-center gap-2">
                <Bell className="w-5 h-5 text-amber-500" />
                Notifications
              </h3>
              <div className="space-y-3">
                <label className="flex items-center justify-between cursor-pointer group">
                  <span className="text-gray-400 group-hover:text-white transition-colors">
                    Nouvelles enquêtes
                  </span>
                  <div className="relative">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
                  </div>
                </label>
                <label className="flex items-center justify-between cursor-pointer group">
                  <span className="text-gray-400 group-hover:text-white transition-colors">
                    Nouveaux podcasts
                  </span>
                  <div className="relative">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
                  </div>
                </label>
                <label className="flex items-center justify-between cursor-pointer group">
                  <span className="text-gray-400 group-hover:text-white transition-colors">
                    Réponses à mes contributions
                  </span>
                  <div className="relative">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
                  </div>
                </label>
              </div>
            </motion.div>

            {/* Interests */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-br from-amber-500/10 to-yellow-600/10 rounded-2xl p-6 border border-amber-500/20"
            >
              <h3 className="text-xl font-black text-white mb-4">
                Centres d'intérêt
              </h3>
              <div className="flex flex-wrap gap-2">
                {["Société", "Politique", "Environnement", "Culture", "Tech"].map((interest) => (
                  <div
                    key={interest}
                    className="px-3 py-1.5 bg-amber-500/20 text-amber-500 rounded-full text-sm font-semibold border border-amber-500/30"
                  >
                    {interest}
                  </div>
                ))}
              </div>
            </motion.div>
          </aside>
        </div>
      </div>
    </main>
  );
}
