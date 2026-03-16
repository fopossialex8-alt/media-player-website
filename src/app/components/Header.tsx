import { Search, Menu, Bell, User, Eye } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router';

export function Header() {
  const [searchFocused, setSearchFocused] = useState(false);
  const navigate = useNavigate();

  const categories = [
    { label: 'Accueil', path: '/' },
    { label: 'Explorer', path: '/explorer' },
    { label: 'Podcasts', path: '/podcasts' },
    { label: 'Enquêtes', path: '/enquetes' },
    { label: 'Participation', path: '/participation' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a1628]/95 backdrop-blur-md border-b border-amber-500/20">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="flex items-center gap-6">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="text-white hover:text-amber-500 transition-colors lg:hidden"
          >
            <Menu className="w-6 h-6" />
          </motion.button>
          
          <Link to="/">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 cursor-pointer"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-full flex items-center justify-center">
                <Eye className="w-6 h-6 text-[#0a1628]" />
              </div>
              <h1 className="text-xl font-black text-white hidden sm:block">
                <span className="text-amber-500">Œil</span> du Public
              </h1>
            </motion.div>
          </Link>
        </div>

        {/* Search Bar */}
        <motion.div
          animate={{
            width: searchFocused ? '500px' : '400px',
          }}
          className="hidden md:flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 border-2 border-transparent focus-within:border-amber-500 transition-all max-w-2xl"
        >
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher des vidéos..."
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className="flex-1 bg-transparent text-white placeholder-gray-400 outline-none"
          />
        </motion.div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="text-white hover:text-amber-500 transition-colors md:hidden"
          >
            <Search className="w-6 h-6" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="relative text-white hover:text-amber-500 transition-colors"
          >
            <Bell className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 rounded-full text-xs flex items-center justify-center text-[#0a1628] font-bold">
              3
            </span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/profil')}
            className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-500 to-yellow-600 flex items-center justify-center text-[#0a1628]"
          >
            <User className="w-5 h-5" />
          </motion.button>
        </div>
      </div>

      {/* Category Navigation */}
      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex items-center gap-1 px-6 pb-3">
          {categories.map((category, index) => (
            <Link key={category.path} to={category.path}>
              <motion.button
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -2 }}
                className="px-4 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all hover:bg-amber-500 hover:text-[#0a1628] text-gray-300"
              >
                {category.label}
              </motion.button>
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}