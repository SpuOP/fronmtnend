import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Home, Info, UserPlus, LogIn, Mail, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Close menu when escape key is pressed
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const menuVariants = {
    closed: { x: '100%' },
    open: { x: 0 }
  };

  const overlayVariants = {
    closed: { opacity: 0, pointerEvents: 'none' },
    open: { opacity: 1, pointerEvents: 'auto' }
  };

  const menuItemVariants = {
    closed: { x: 20, opacity: 0 },
    open: i => ({
      x: 0,
      opacity: 1,
      transition: { delay: 0.1 + i * 0.1 }
    })
  };

  const menuItems = [
    { name: 'Home', icon: <Home size={18} />, path: '/' },
    { name: 'About', icon: <Info size={18} />, path: '/about' },
    { name: 'Register', icon: <UserPlus size={18} />, path: '/register' },
    { name: 'Login', icon: <LogIn size={18} />, path: '/login' },
    { name: 'Contact', icon: <Mail size={18} />, path: '/contact' },
  ];

  return (
    <>
      {/* Menu Button */}
      <div className="fixed top-6 right-6 z-50">
        <motion.button
          className="bg-white dark:bg-gray-800 hover:bg-purple-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl border border-gray-200 dark:border-gray-600"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </motion.button>
      </div>

      {/* Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            initial="closed"
            animate="open"
            exit="closed"
            variants={overlayVariants}
            onClick={() => setIsMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sliding Menu */}
      <motion.div
        className="fixed top-0 right-0 w-80 h-full bg-white dark:bg-gray-800 shadow-2xl z-50"
        initial="closed"
        animate={isMenuOpen ? 'open' : 'closed'}
        variants={menuVariants}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <div className="p-6 h-full flex flex-col">
          {/* Menu Header */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">Menu</h2>
            <button
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1">
            <ul className="space-y-2">
              {menuItems.map((item, i) => (
                <motion.li key={item.name} custom={i} variants={menuItemVariants}>
                  <Link
                    to={item.path}
                    className="flex items-center py-3 px-4 text-gray-700 dark:text-gray-200 hover:bg-purple-50 dark:hover:bg-gray-700 rounded-lg transition-all duration-200 group"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span className="mr-3 text-purple-600 dark:text-purple-400">{item.icon}</span>
                    <span className="font-medium">{item.name}</span>
                    <i className="fas fa-chevron-right ml-auto text-gray-400 group-hover:text-purple-600 transition-colors"></i>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>

          {/* Dark Mode Toggle */}
          <div className="mt-auto pt-6 border-t border-gray-200 dark:border-gray-600">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                {theme === 'dark' ? (
                  <Moon className="mr-3 text-gray-600 dark:text-gray-400" size={18} />
                ) : (
                  <Sun className="mr-3 text-gray-600 dark:text-gray-400" size={18} />
                )}
                <span className="text-gray-700 dark:text-gray-200 font-medium">
                  Dark Mode
                </span>
              </div>
              <button
                onClick={toggleTheme}
                className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 focus:outline-none ${theme === 'dark' ? 'bg-purple-600' : 'bg-gray-300'}`}
              >
                <motion.div
                  className="bg-white w-4 h-4 rounded-full shadow-md"
                  animate={{ x: theme === 'dark' ? 24 : 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default Navbar;