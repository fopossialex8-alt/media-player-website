import { motion } from 'motion/react';
import { VideoCard } from '../components/VideoCard';
import { Filter, Play, TrendingUp } from 'lucide-react';
import { AIAssistant } from '../components/AIAssistant';

export default function Explorer() {
  const allVideos = [
    {
      thumbnail: "https://images.unsplash.com/photo-1765376232529-a1aff86c6b31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
      title: "Art contemporain et engagement citoyen",
      category: "Culture",
      duration: "8:32",
      views: "145K",
      date: "Il y a 2 heures"
    },
    {
      thumbnail: "https://images.unsplash.com/photo-1672841821756-fc04525771c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
      title: "Les festivals comme lieux de contestation sociale",
      category: "Société",
      duration: "12:15",
      views: "298K",
      date: "Il y a 5 heures"
    },
    {
      thumbnail: "https://images.unsplash.com/photo-1760782926423-50ee782ef076?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
      title: "Le journalisme citoyen en action : témoignages",
      category: "Reportage",
      duration: "15:40",
      views: "432K",
      date: "Il y a 8 heures"
    },
    {
      thumbnail: "https://images.unsplash.com/photo-1742735190520-5fcb2a472015?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
      title: "Culture urbaine et appropriation de l'espace public",
      category: "Sport",
      duration: "6:22",
      views: "187K",
      date: "Il y a 12 heures"
    },
    {
      thumbnail: "https://images.unsplash.com/photo-1761001316264-66da0d239771?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
      title: "Démocratie participative : retour sur 10 ans de mobilisations",
      category: "Politique",
      duration: "22:18",
      views: "565K",
      date: "Il y a 1 jour"
    },
    {
      thumbnail: "https://images.unsplash.com/photo-1573757056004-065ad36e2cf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
      title: "Technologies civiques : vers une démocratie numérique",
      category: "Tech",
      duration: "18:05",
      views: "276K",
      date: "Il y a 1 jour"
    },
    {
      thumbnail: "https://images.unsplash.com/photo-1719743441581-632023e3d2ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
      title: "Écologie citoyenne : initiatives locales inspirantes",
      category: "Environnement",
      duration: "25:30",
      views: "412K",
      date: "Il y a 2 jours"
    },
    {
      thumbnail: "https://images.unsplash.com/photo-1758273238203-c6148b9bebf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
      title: "Street art politique : l'art au service du message",
      category: "Culture",
      duration: "9:45",
      views: "154K",
      date: "Il y a 2 jours"
    },
    {
      thumbnail: "https://images.unsplash.com/photo-1765376232529-a1aff86c6b31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
      title: "Mouvements sociaux : anatomie d'une mobilisation",
      category: "Société",
      duration: "28:12",
      views: "623K",
      date: "Il y a 3 jours"
    },
    {
      thumbnail: "https://images.unsplash.com/photo-1672841821756-fc04525771c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
      title: "Musique et politique : entretien avec un rappeur engagé",
      category: "Culture",
      duration: "16:35",
      views: "198K",
      date: "Il y a 3 jours"
    },
    {
      thumbnail: "https://images.unsplash.com/photo-1760782926423-50ee782ef076?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
      title: "Investigation : les dessous de l'info mainstream",
      category: "Enquête",
      duration: "32:20",
      views: "789K",
      date: "Il y a 4 jours"
    },
    {
      thumbnail: "https://images.unsplash.com/photo-1742735190520-5fcb2a472015?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
      title: "Parkour urbain : liberté de mouvement et contestation",
      category: "Sport",
      duration: "11:15",
      views: "234K",
      date: "Il y a 5 jours"
    }
  ];

  const categories = [
    "Tout",
    "Enquêtes",
    "Reportages",
    "Interviews",
    "Société",
    "Politique",
    "Environnement",
    "Culture",
    "Tech"
  ];

  return (
    <main className="pt-32 px-6 lg:px-12 pb-12">
      {/* Hero Section with Animation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 text-center"
      >
        <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <Play className="w-10 h-10 text-[#0a1628]" />
        </div>
        <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
          Explorer les vidéos
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Des centaines de vidéos sur l'actualité, la société, la culture et bien plus
        </p>
      </motion.div>

      {/* Trending Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
      >
        {[
          { label: 'Vidéos disponibles', value: '1.2K+', icon: Play },
          { label: 'Vues totales', value: '45M+', icon: TrendingUp },
          { label: 'Heures de contenu', value: '500+', icon: Play },
          { label: 'Catégories', value: '12', icon: Filter }
        ].map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            className="bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-xl p-4 text-center hover:border-amber-500/50 transition-all"
          >
            <stat.icon className="w-6 h-6 text-amber-500 mx-auto mb-2" />
            <div className="text-2xl font-black text-white mb-1">{stat.value}</div>
            <div className="text-xs text-gray-400">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Filters */}
      <div className="flex items-center gap-4 mb-8 overflow-x-auto scrollbar-hide pb-2">
        <div className="flex items-center gap-2 text-amber-500">
          <Filter className="w-5 h-5" />
          <span className="font-semibold whitespace-nowrap">Filtrer par :</span>
        </div>
        {categories.map((category, index) => (
          <motion.button
            key={category}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -2 }}
            className="px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all border-2 border-transparent hover:border-amber-500 hover:text-amber-500 text-gray-300 first:bg-amber-500 first:text-[#0a1628] first:border-amber-500"
          >
            {category}
          </motion.button>
        ))}
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {allVideos.map((video, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <VideoCard {...video} />
          </motion.div>
        ))}
      </div>

      <AIAssistant />
    </main>
  );
}