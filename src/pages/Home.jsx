import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = () => (
  <motion.section
    className="flex flex-col items-center justify-center min-h-screen text-center p-8 Home"
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
  >
  <section className="flex flex-col items-center justify-center min-h-screen text-center p-8 bg-blend-color-dodge">
  <motion.h1 className="text-5xl font-bold mb-4" whileHover={{ scale: 1.05 }}>
      Hi, I'm Naren 👋
    </motion.h1>
    <motion.p
      className="text-lg max-w-xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
    >
      Frontend Developer with 3 years of experience building responsive UIs using React, Tailwind, and JavaScript.
    </motion.p>
    <Link to="/projects" className="mt-6 inline-block bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition">
      View My Work
    </Link>
  </section>
  </motion.section>
);

export default Home;