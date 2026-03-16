import { RealVideoPlayer } from '../components/RealVideoPlayer';
import { VideoHorizontalSlider } from '../components/VideoHorizontalSlider';
import { CommunityAccess } from '../components/CommunityAccess';
import { AIAssistant } from '../components/AIAssistant';
import { NewsTicker } from '../components/NewsTicker';
import { Footer } from '../components/Footer';
import { motion } from 'motion/react';
import { Play, Headphones, Search } from 'lucide-react';

export default function Home() {
  const actualitesVideos = [
    {
      id: '1',
      thumbnail: "https://images.unsplash.com/photo-1761001316264-66da0d239771?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
      title: "Mobilisation citoyenne : les nouveaux visages de l'engagement",
      category: "Actualité",
      duration: "8:42",
      views: "156K"
    },
    {
      id: '2',
      thumbnail: "https://images.unsplash.com/photo-1765376232529-a1aff86c6b31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
      title: "Art contemporain : quand la culture devient politique",
      category: "Culture",
      duration: "12:15",
      views: "98K"
    },
    {
      id: '3',
      thumbnail: "https://images.unsplash.com/photo-1672841821756-fc04525771c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
      title: "Festivals alternatifs : la musique comme outil de contestation",
      category: "Société",
      duration: "15:30",
      views: "203K"
    },
    {
      id: '4',
      thumbnail: "https://images.unsplash.com/photo-1742735190520-5fcb2a472015?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
      title: "Sport urbain : l'appropriation de l'espace public",
      category: "Sport",
      duration: "9:20",
      views: "127K"
    },
    {
      id: '5',
      thumbnail: "https://images.unsplash.com/photo-1758273238203-c6148b9bebf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
      title: "Street art politique : messages sur les murs",
      category: "Culture",
      duration: "11:45",
      views: "89K"
    }
  ];

  const enquetesVideos = [
    {
      id: '6',
      thumbnail: "https://images.unsplash.com/photo-1573757056004-065ad36e2cf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
      title: "Surveillance numérique : enquête sur nos données",
      category: "Tech",
      duration: "28:30",
      views: "342K"
    },
    {
      id: '7',
      thumbnail: "https://images.unsplash.com/photo-1719743441581-632023e3d2ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
      title: "Climat : 3 ans d'investigation sur les lobbies",
      category: "Environnement",
      duration: "35:12",
      views: "512K"
    },
    {
      id: '8',
      thumbnail: "https://images.unsplash.com/photo-1760782926423-50ee782ef076?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
      title: "Médias indépendants : la bataille de l'information",
      category: "Média",
      duration: "22:18",
      views: "267K"
    },
    {
      id: '9',
      thumbnail: "https://images.unsplash.com/photo-1761001316264-66da0d239771?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
      title: "Démocratie locale : qui décide vraiment ?",
      category: "Politique",
      duration: "31:45",
      views: "198K"
    },
    {
      id: '10',
      thumbnail: "https://images.unsplash.com/photo-1672841821756-fc04525771c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
      title: "Précarité : témoignages de ceux qu'on n'écoute pas",
      category: "Société",
      duration: "25:50",
      views: "423K"
    }
  ];

  const interviewsVideos = [
    {
      id: '11',
      thumbnail: "https://images.unsplash.com/photo-1765376232529-a1aff86c6b31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
      title: "Rencontre avec une activiste climatique de 22 ans",
      category: "Interview",
      duration: "18:20",
      views: "176K"
    },
    {
      id: '12',
      thumbnail: "https://images.unsplash.com/photo-1758273238203-c6148b9bebf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
      title: "Portrait d'un journaliste citoyen",
      category: "Interview",
      duration: "14:35",
      views: "92K"
    },
    {
      id: '13',
      thumbnail: "https://images.unsplash.com/photo-1742735190520-5fcb2a472015?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
      title: "Discussion avec un artiste engagé",
      category: "Culture",
      duration: "20:12",
      views: "134K"
    },
    {
      id: '14',
      thumbnail: "https://images.unsplash.com/photo-1573757056004-065ad36e2cf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
      title: "Un lanceur d'alerte nous raconte",
      category: "Enquête",
      duration: "26:40",
      views: "389K"
    }
  ];

  return (
    <main className="pt-20">
      {/* News Ticker - Discret */}
      <NewsTicker />

      {/* Hero Video - AUTOPLAY avec vraie vidéo */}
      <section className="px-6 lg:px-12 mb-16">
        <RealVideoPlayer
          videoId="dQw4w9WgXcQ"
          type="youtube"
          title="Observation citoyenne : Les nouvelles formes d'engagement démocratique"
          category="Enquête Exclusive"
          views="487K"
          likes="12.5K"
          autoplay={true}
          featured={true}
        />

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 mt-8"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-full text-[#0a1628] font-black text-lg flex items-center gap-3 hover:from-amber-400 hover:to-yellow-500 transition-all shadow-lg shadow-amber-500/30"
          >
            <Play className="w-6 h-6" />
            VOIR
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-white/10 border-2 border-white/20 rounded-full text-white font-black text-lg flex items-center gap-3 hover:bg-white/20 transition-all"
          >
            <Headphones className="w-6 h-6" />
            ÉCOUTER
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-white/10 border-2 border-white/20 rounded-full text-white font-black text-lg flex items-center gap-3 hover:bg-white/20 transition-all"
          >
            <Search className="w-6 h-6" />
            EXPLORER
          </motion.button>
        </motion.div>
      </section>

      <div className="px-6 lg:px-12">
        {/* Actualités - Slider Horizontal */}
        <VideoHorizontalSlider
          title="Actualités"
          videos={actualitesVideos}
          accent={true}
        />

        {/* Enquêtes - Slider Horizontal */}
        <VideoHorizontalSlider
          title="Enquêtes visuelles"
          videos={enquetesVideos}
        />

        {/* Community Access */}
        <CommunityAccess />

        {/* Interviews & Rencontres - Slider Horizontal */}
        <VideoHorizontalSlider
          title="Interviews & Rencontres"
          videos={interviewsVideos}
        />

        {/* AI Features Showcase */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 bg-gradient-to-br from-amber-500/10 to-yellow-600/5 rounded-2xl p-8 border border-amber-500/20"
        >
          <div className="text-center max-w-3xl mx-auto">
            <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                ✨
              </motion.div>
            </div>
            <h2 className="text-4xl font-black text-white mb-4">
              Propulsé par l'Intelligence Artificielle
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Découvrez nos fonctionnalités IA : résumés automatiques de vidéos, 
              recommandations personnalisées, sous-titres générés automatiquement et modération intelligente.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: 'Résumés IA', desc: 'Obtenez l\'essentiel en quelques secondes' },
                { title: 'Recommandations', desc: 'Du contenu adapté à vos intérêts' },
                { title: 'Sous-titres auto', desc: 'Accessibilité maximale pour tous' }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="p-6 bg-white/5 rounded-xl border border-white/10 hover:border-amber-500/50 transition-all"
                >
                  <h3 className="text-xl font-black text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
      </div>

      {/* AI Assistant Floating Button */}
      <AIAssistant />

      <Footer />
    </main>
  );
}
