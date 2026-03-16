import { motion } from 'motion/react';

export function NewsTicker() {
  const news = [
    "BREAKING: Nouvelle enquête sur les mobilisations citoyennes",
    "À DÉCOUVRIR: Podcast exclusif avec des activistes environnementaux",
    "EN DIRECT: Débat citoyen sur la démocratie participative",
    "NOUVEAU: Reportage immersif dans les quartiers populaires",
  ];

  const fullNews = [...news, ...news, ...news]; // Duplicate for seamless loop

  return (
    <div className="bg-amber-500/10 border-y border-amber-500/20 py-2 overflow-hidden mb-8">
      <motion.div
        animate={{
          x: [0, -1920], // Adjust based on content width
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex gap-8 whitespace-nowrap"
      >
        {fullNews.map((item, index) => (
          <div key={index} className="flex items-center gap-8">
            <span className="text-amber-500 font-bold text-sm">
              {item}
            </span>
            <span className="text-amber-500">•</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
