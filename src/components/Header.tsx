import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <motion.header 
      className="bg-electric-blue text-white p-6 flex justify-between items-center relative z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 20 }}
    >
      <h1 className="text-5xl font-black">CoBuild</h1>
      <div className="flex items-center space-x-4">
        <motion.button
          className="relative px-6 py-3 bg-white text-electric-blue font-semibold rounded-full overflow-hidden group"
          whileHover={{ rotate: 5, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="relative z-10">Let's Talk</span>
          <motion.span
            className="absolute inset-0 bg-electric-blue origin-top-left"
            initial={{ scaleX: 0 }}
            whileHover={{ scaleX: 1 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{ transformOrigin: 'top left' }}
          />
        </motion.button>
        <button
          onClick={toggleMenu}
          className="text-white text-3xl focus:outline-none"
        >
          ☰
        </button>
      </div>

      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 bg-electric-blue flex flex-col items-center justify-center z-40"
        >
          <button
            onClick={toggleMenu}
            className="absolute top-6 right-6 text-white text-4xl focus:outline-none"
          >
            ✕
          </button>
          <nav className="text-white text-5xl font-bold flex flex-col space-y-8">
            <a href="#work" onClick={toggleMenu} className="hover:underline">Work</a>
            <a href="#about" onClick={toggleMenu} className="hover:underline">About</a>
            <a href="#contact" onClick={toggleMenu} className="hover:underline">Contact</a>
          </nav>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;
