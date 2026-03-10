import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <motion.footer 
      className="bg-stone-50 text-stone-500 p-8 flex flex-col items-center justify-center mt-auto"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
    >
      <div className="mb-4 text-2xl font-bold text-black">CoBuild</div> {/* Placeholder for Logo */}
      <nav className="flex space-x-6 mb-4">
        <a href="#work" className="hover:text-black transition-colors duration-300">Work</a>
        <a href="#contact" className="hover:text-black transition-colors duration-300">Contact</a>
        <a href="#privacy" className="hover:text-black transition-colors duration-300">Privacy</a>
      </nav>
      <p className="text-sm">&copy; {new Date().getFullYear()} CoBuild. All rights reserved.</p>
    </motion.footer>
  );
};

export default Footer;
