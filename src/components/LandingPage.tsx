import React from 'react';
import { motion } from 'framer-motion';

const LandingPage: React.FC = () => {
  return (
    <div className="p-8">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center">
        <motion.h1
          className="text-7xl md:text-8xl lg:text-9xl font-extrabold leading-tight"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Creative <span className="text-electric-blue">Designs</span>
          <br />
          for Your Brand.
        </motion.h1>
        <motion.p
          className="mt-6 text-xl md:text-2xl max-w-2xl text-gray-300"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          A freelance graphic designer crafting compelling visual stories and unique brand identities.
        </motion.p>
      </section>

      {/* Masonry Project Grid - Placeholder */}
      <section id="work" className="py-20">
        <h2 className="text-6xl font-bold text-center mb-16">My Work</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <motion.div
              key={item}
              className="relative group bg-gray-800 h-64 flex items-center justify-center text-3xl font-bold rounded-lg overflow-hidden"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: item * 0.1 }}
            >
              Project {item}
              <div className="absolute inset-0 bg-electric-blue bg-opacity-75 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white text-xl">View Project</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Section with Skill Bars - Placeholder */}
      <section id="about" className="py-20">
        <h2 className="text-6xl font-bold text-center mb-16">About Me</h2>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-lg leading-relaxed text-gray-300">
              Hi, I'm a freelance graphic designer with a passion for creating impactful visual experiences. 
              With years of experience, I specialize in branding, web design, and print media, helping businesses 
              and individuals communicate their unique stories effectively.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-gray-300">
              My approach combines creativity with strategic thinking to deliver designs that are not only beautiful 
              but also functional and aligned with client objectives. Let's create something amazing together!
            </p>
          </motion.div>
          <div className="space-y-6">
            {['Branding', 'Web Design', 'Print Media', 'Illustration'].map((skill, index) => (
              <motion.div
                key={skill}
                className="flex flex-col"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <span className="text-lg font-semibold mb-2">{skill}</span>
                <div className="w-full bg-gray-700 rounded-full h-3">
                  <motion.div
                    className="bg-electric-blue h-3 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.floor(Math.random() * (90 - 70 + 1) + 70)}%` }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 1.5, delay: index * 0.2 }}
                  ></motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form - Placeholder */}
      <section id="contact" className="py-20 bg-gray-900 rounded-lg my-12">
        <h2 className="text-6xl font-bold text-center mb-16">Get in Touch</h2>
        <form className="max-w-xl mx-auto p-8 bg-gray-800 rounded-lg shadow-xl">
          <div className="mb-6">
            <label htmlFor="name" className="block text-gray-300 text-sm font-bold mb-2">Name</label>
            <input type="text" id="name" name="name" className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-gray-700 border-gray-600" placeholder="Your Name" />
          </div>
          <div className="mb-6">
            <label htmlFor="email" className="block text-gray-300 text-sm font-bold mb-2">Email</label>
            <input type="email" id="email" name="email" className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-gray-700 border-gray-600" placeholder="your@email.com" />
          </div>
          <div className="mb-6">
            <label htmlFor="message" className="block text-gray-300 text-sm font-bold mb-2">Message</label>
            <textarea id="message" name="message" rows={6} className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-gray-700 border-gray-600" placeholder="Your message..."></textarea>
          </div>
          <div className="flex items-center justify-center">
            <motion.button
              type="submit"
              className="bg-electric-blue hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-full focus:outline-none focus:shadow-outline transition duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Send Message
            </motion.button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default LandingPage;
