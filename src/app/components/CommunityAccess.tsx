import { motion } from 'motion/react';
import { Lock, Users, Video, MessageCircle, Star } from 'lucide-react';

export function CommunityAccess() {
  return (
    <section className="mb-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-2xl"
      >
        {/* Background with gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 via-yellow-600/10 to-transparent" />
        <div className="absolute inset-0 backdrop-blur-sm" />
        
        {/* Content */}
        <div className="relative p-12 border-2 border-amber-500/30 rounded-2xl">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                className="w-20 h-20 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-full flex items-center justify-center mb-6"
              >
                <Lock className="w-10 h-10 text-[#0a1628]" />
              </motion.div>

              <h2 className="text-4xl font-black text-white mb-4">
                Communauté Privée
              </h2>
              <p className="text-xl text-gray-300 mb-6">
                Un espace exclusif réservé aux membres privilégiés pour des contenus premium, 
                des débats approfondis et des lives en direct avec notre équipe.
              </p>

              <div className="space-y-3 mb-8">
                {[
                  { icon: Video, text: 'Contenus vidéo exclusifs' },
                  { icon: MessageCircle, text: 'Discussions privées avec experts' },
                  { icon: Users, text: 'Débats citoyens réservés' },
                  { icon: Star, text: 'Lives et événements en avant-première' }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3 text-gray-300"
                  >
                    <div className="w-8 h-8 bg-amber-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-4 h-4 text-amber-500" />
                    </div>
                    <span>{item.text}</span>
                  </motion.div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-full text-[#0a1628] font-black text-lg inline-flex items-center gap-3 hover:from-amber-400 hover:to-yellow-500 transition-all shadow-lg shadow-amber-500/30"
              >
                <Lock className="w-5 h-5" />
                Demander l'accès
              </motion.button>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                {[
                  "https://images.unsplash.com/photo-1761001316264-66da0d239771?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
                  "https://images.unsplash.com/photo-1573757056004-065ad36e2cf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
                  "https://images.unsplash.com/photo-1672841821756-fc04525771c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
                  "https://images.unsplash.com/photo-1719743441581-632023e3d2ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400"
                ].map((img, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="relative aspect-video rounded-xl overflow-hidden group cursor-pointer"
                  >
                    <img
                      src={img}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <Lock className="w-8 h-8 text-amber-500" />
                    </div>
                  </motion.div>
                ))}
              </div>
              
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="absolute -bottom-4 -right-4 px-4 py-2 bg-[#0a1628] border-2 border-amber-500 rounded-full text-white font-bold text-sm shadow-xl"
              >
                Sur invitation uniquement
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
