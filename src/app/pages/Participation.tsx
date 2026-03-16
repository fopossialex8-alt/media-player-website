import { motion } from 'motion/react';
import { MessageSquare, Video, Mic, Send, Heart, TrendingUp } from 'lucide-react';

export default function Participation() {
  const contributions = [
    {
      author: "Marie L.",
      type: "Témoignage vidéo",
      title: "Mon quartier face à la gentrification",
      likes: 234,
      date: "Il y a 3 heures"
    },
    {
      author: "Thomas B.",
      type: "Opinion",
      title: "Pourquoi je crois encore en la démocratie participative",
      likes: 187,
      date: "Il y a 5 heures"
    },
    {
      author: "Amina K.",
      type: "Témoignage audio",
      title: "Récit d'une mobilisation citoyenne réussie",
      likes: 412,
      date: "Il y a 1 jour"
    },
    {
      author: "Lucas M.",
      type: "Proposition",
      title: "Enquête sur les transports dans ma ville",
      likes: 156,
      date: "Il y a 2 jours"
    }
  ];

  return (
    <main className="pt-32 px-6 lg:px-12 pb-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 text-center max-w-4xl mx-auto"
      >
        <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <MessageSquare className="w-10 h-10 text-[#0a1628]" />
        </div>
        <h1 className="text-5xl font-black text-white mb-4">
          Participation citoyenne
        </h1>
        <p className="text-xl text-gray-400 mb-8">
          Votre voix compte. Partagez vos témoignages, opinions et propositions de sujets.
        </p>
      </motion.div>

      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contribution Form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl p-8 border border-white/10 mb-8"
            >
              <h2 className="text-2xl font-black text-white mb-6">
                Contribuer à Œil du Public
              </h2>

              {/* Contribution Type */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-4 rounded-xl bg-amber-500/10 border-2 border-amber-500 text-amber-500 flex flex-col items-center gap-2 hover:bg-amber-500/20 transition-colors"
                >
                  <Video className="w-6 h-6" />
                  <span className="text-sm font-bold">Vidéo</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-4 rounded-xl bg-white/5 border-2 border-white/10 text-gray-400 flex flex-col items-center gap-2 hover:bg-white/10 transition-colors"
                >
                  <Mic className="w-6 h-6" />
                  <span className="text-sm font-bold">Audio</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-4 rounded-xl bg-white/5 border-2 border-white/10 text-gray-400 flex flex-col items-center gap-2 hover:bg-white/10 transition-colors"
                >
                  <MessageSquare className="w-6 h-6" />
                  <span className="text-sm font-bold">Texte</span>
                </motion.button>
              </div>

              {/* Form Fields */}
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-semibold mb-2">
                    Titre de votre contribution
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Mon expérience de..."
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-amber-500 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">
                    Catégorie
                  </label>
                  <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:border-amber-500 focus:outline-none transition-colors">
                    <option>Société</option>
                    <option>Politique</option>
                    <option>Environnement</option>
                    <option>Culture</option>
                    <option>Économie</option>
                    <option>Autre</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">
                    Votre témoignage
                  </label>
                  <textarea
                    rows={6}
                    placeholder="Partagez votre histoire, votre point de vue ou votre proposition..."
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-amber-500 focus:outline-none transition-colors resize-none"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="terms"
                    className="w-4 h-4 rounded border-white/10"
                  />
                  <label htmlFor="terms" className="text-sm text-gray-400">
                    J'accepte que ma contribution soit publiée et modérée par l'équipe d'Œil du Public
                  </label>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-6 py-4 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-full text-[#0a1628] font-bold flex items-center justify-center gap-3 hover:from-amber-400 hover:to-yellow-500 transition-all"
                >
                  <Send className="w-5 h-5" />
                  Envoyer ma contribution
                </motion.button>
              </div>
            </motion.div>

            {/* Recent Contributions */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-2xl font-black text-white mb-6">
                <span className="w-2 h-6 bg-amber-500 rounded-full inline-block mr-3"></span>
                Contributions récentes
              </h2>

              <div className="space-y-4">
                {contributions.map((contribution, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    whileHover={{ x: 5 }}
                    className="bg-gradient-to-br from-slate-800/30 to-slate-900/30 rounded-xl p-6 border border-white/10 hover:border-amber-500/30 transition-all cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="text-amber-500 font-bold text-sm mb-1">
                          {contribution.type}
                        </div>
                        <h3 className="text-white font-bold text-lg">
                          {contribution.title}
                        </h3>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="flex items-center gap-2 text-gray-400 hover:text-amber-500 transition-colors"
                      >
                        <Heart className="w-5 h-5" />
                        <span className="font-semibold">{contribution.likes}</span>
                      </motion.button>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-500">
                      <span className="font-semibold text-gray-400">{contribution.author}</span>
                      <span>•</span>
                      <span>{contribution.date}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <aside>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-amber-500/10 to-yellow-600/10 rounded-2xl p-6 border border-amber-500/20 mb-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="w-6 h-6 text-amber-500" />
                <h3 className="text-xl font-black text-white">Top sujets</h3>
              </div>
              <div className="space-y-3">
                {["Crise du logement", "Climat et action locale", "Transports publics", "Éducation"].map((topic, i) => (
                  <div
                    key={i}
                    className="px-4 py-2 bg-white/5 rounded-lg text-white text-sm font-semibold hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    {topic}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl p-6 border border-white/10"
            >
              <h3 className="text-xl font-black text-white mb-4">
                Pourquoi participer ?
              </h3>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">•</span>
                  <span>Votre voix est entendue par notre communauté</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">•</span>
                  <span>Inspirez nos prochaines enquêtes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">•</span>
                  <span>Connectez-vous avec d'autres citoyens engagés</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">•</span>
                  <span>Les meilleures contributions peuvent être mises en avant</span>
                </li>
              </ul>
            </motion.div>
          </aside>
        </div>
      </div>
    </main>
  );
}
