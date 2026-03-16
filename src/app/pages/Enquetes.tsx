import { motion } from 'motion/react';
import { VideoCard } from '../components/VideoCard';
import { Search } from 'lucide-react';
import { AIAssistant } from '../components/AIAssistant';

export default function Enquetes() {
  const enquetes = [
    {
      thumbnail: "https://images.unsplash.com/photo-1761001316264-66da0d239771?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2xpdGljYWwlMjBwcm90ZXN0JTIwYWN0aXZpc218ZW58MXx8fHwxNzczMzEwNTc0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Mobilisation citoyenne : enquête sur les nouveaux modes d'action collective",
      category: "Enquête",
      duration: "25:18",
      views: "165K",
      date: "Il y a 2 jours"
    },
    {
      thumbnail: "https://images.unsplash.com/photo-1573757056004-065ad36e2cf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwaW5ub3ZhdGlvbiUyMGZ1dHVyZXxlbnwxfHx8fDE3NzMyMzQxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Surveillance de masse : les dessous d'une enquête de 6 mois",
      category: "Tech",
      duration: "34:05",
      views: "276K",
      date: "Il y a 1 semaine"
    },
    {
      thumbnail: "https://images.unsplash.com/photo-1719743441581-632023e3d2ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjB3aWxkbGlmZSUyMGRvY3VtZW50YXJ5fGVufDF8fHx8MTc3MzMxMDU3NXww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Crise écologique : 3 ans d'investigation sur les lobbies industriels",
      category: "Environnement",
      duration: "42:30",
      views: "412K",
      date: "Il y a 3 jours"
    },
    {
      thumbnail: "https://images.unsplash.com/photo-1758273238203-c6148b9bebf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMHN0cmVldCUyMGN1bHR1cmUlMjB2aWRlb3xlbnwxfHx8fDE3NzMzMTA1NzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Gentrification urbaine : enquête dans 5 métropoles européennes",
      category: "Société",
      duration: "38:45",
      views: "198K",
      date: "Il y a 5 jours"
    },
    {
      thumbnail: "https://images.unsplash.com/photo-1760782926423-50ee782ef076?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudGFyeSUyMGZpbG1tYWtpbmclMjBjYW1lcmF8ZW58MXx8fHwxNzczMzEwNTczfDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Médias alternatifs : plongée dans l'écosystème de l'information indépendante",
      category: "Média",
      duration: "29:15",
      views: "143K",
      date: "Il y a 1 semaine"
    },
    {
      thumbnail: "https://images.unsplash.com/photo-1672841821756-fc04525771c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwbXVzaWMlMjBmZXN0aXZhbCUyMGNyb3dkfGVufDF8fHx8MTc3MzI0NjY1OHww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Culture underground : économie et résistance des scènes alternatives",
      category: "Culture",
      duration: "31:22",
      views: "87K",
      date: "Il y a 2 semaines"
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
          <Search className="w-10 h-10 text-[#0a1628]" />
        </div>
        <h1 className="text-5xl font-black text-white mb-4">
          Enquêtes visuelles
        </h1>
        <p className="text-xl text-gray-400">
          Des investigations approfondies pour comprendre les enjeux de notre société
        </p>
      </motion.div>

      {/* Featured Investigation */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-16 rounded-2xl overflow-hidden bg-gradient-to-br from-slate-800/30 to-slate-900/30 border border-amber-500/20"
      >
        <div className="grid md:grid-cols-2 gap-0">
          <div className="relative h-64 md:h-auto">
            <img
              src="https://images.unsplash.com/photo-1761001316264-66da0d239771?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2xpdGljYWwlMjBwcm90ZXN0JTIwYWN0aXZpc218ZW58MXx8fHwxNzczMzEwNTc0fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Featured"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 px-3 py-1 bg-amber-500 text-[#0a1628] text-xs font-bold uppercase">
              Enquête exclusive
            </div>
          </div>
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <div className="text-amber-500 font-bold text-sm mb-3">À LA UNE</div>
            <h2 className="text-4xl font-black text-white mb-4">
              Démocratie participative : 10 ans de luttes citoyennes
            </h2>
            <p className="text-gray-400 mb-6 text-lg">
              Une enquête de 8 mois sur l'évolution des mobilisations citoyennes en France. 
              De la rue aux réseaux sociaux, comment les citoyens réinventent l'engagement politique.
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-8">
              <span>25:18 min</span>
              <span>•</span>
              <span>165K vues</span>
              <span>•</span>
              <span>Il y a 2 jours</span>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-amber-500 text-[#0a1628] font-bold rounded-full inline-flex items-center justify-center gap-3 hover:bg-amber-400 transition-colors w-fit"
            >
              Regarder l'enquête
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* All Investigations */}
      <div className="mb-8">
        <h2 className="text-3xl font-black text-white">
          <span className="w-2 h-8 bg-amber-500 rounded-full inline-block mr-3"></span>
          Toutes nos enquêtes
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {enquetes.map((enquete, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <VideoCard {...enquete} />
          </motion.div>
        ))}
      </div>

      <AIAssistant />
    </main>
  );
}