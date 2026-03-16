import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { MessageSquare, Send, Sparkles, X, Maximize2, Minimize2 } from 'lucide-react';

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Bonjour ! Je suis l'assistant IA d'Œil du Public. Je peux vous aider à résumer des vidéos, recommander du contenu ou expliquer des sujets complexes. Comment puis-je vous aider ?"
    }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages([...messages, 
      { role: 'user', content: input },
      { 
        role: 'assistant', 
        content: "Je comprends votre question. Voici un résumé basé sur nos contenus récents..." 
      }
    ]);
    setInput('');
  };

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-full flex items-center justify-center shadow-2xl shadow-amber-500/50"
          >
            <Sparkles className="w-8 h-8 text-[#0a1628]" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ 
              opacity: 1, 
              y: 0, 
              scale: 1,
              width: isExpanded ? '90vw' : '400px',
              height: isExpanded ? '90vh' : '600px'
            }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            className="fixed bottom-6 right-6 z-50 bg-[#0a1628] border-2 border-amber-500/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            style={{ maxWidth: isExpanded ? '1200px' : '400px' }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-amber-500 to-yellow-600 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#0a1628] rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <h3 className="font-black text-[#0a1628]">Assistant IA</h3>
                  <p className="text-xs text-[#0a1628]/70">Propulsé par l'intelligence artificielle</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="text-[#0a1628] hover:bg-[#0a1628]/10 p-2 rounded-lg transition-colors"
                >
                  {isExpanded ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsOpen(false)}
                  className="text-[#0a1628] hover:bg-[#0a1628]/10 p-2 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="p-4 border-b border-white/10 flex gap-2 overflow-x-auto scrollbar-hide">
              {['Résumer cette vidéo', 'Recommandations', 'Expliquer ce sujet'].map((action) => (
                <motion.button
                  key={action}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setInput(action)}
                  className="px-3 py-1.5 bg-amber-500/10 text-amber-500 text-xs font-semibold rounded-full border border-amber-500/30 whitespace-nowrap hover:bg-amber-500/20 transition-colors"
                >
                  {action}
                </motion.button>
              ))}
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-xl ${
                      message.role === 'user'
                        ? 'bg-gradient-to-br from-amber-500 to-yellow-600 text-[#0a1628]'
                        : 'bg-white/10 text-white border border-white/10'
                    }`}
                  >
                    {message.role === 'assistant' && (
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-4 h-4 text-amber-500" />
                        <span className="text-xs font-bold text-amber-500">IA</span>
                      </div>
                    )}
                    <p className="text-sm">{message.content}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/10">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Posez votre question..."
                  className="flex-1 px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:border-amber-500 focus:outline-none transition-colors"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSend}
                  className="px-4 py-3 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-xl text-[#0a1628] font-bold hover:from-amber-400 hover:to-yellow-500 transition-all"
                >
                  <Send className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
