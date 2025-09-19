import React from "react";
import { motion } from 'framer-motion';
const About = () => {
  return (

    <motion.section 
    initial={{ x: 300, opacity: 0 }}
  animate={{ x: 0, opacity: 1 }}
  exit={{ x: -300, opacity: 0 }}
  transition={{ duration: 0.6, ease: "easeInOut" }}>
    <section className="p-8 max-w about w-full pt-28">
      <h2 className="text-3xl font-bold mb-4">About Me</h2>
      <p className="mb-4">
        I'm Naren, a Frontend Developer with 3 years of professional experience specializing in React and Tailwind.
      </p>
      <h3 className="text-2xl font-semibold mb-2">Skills</h3>
      <ul className="list-disc list-inside grid grid-cols-2 gap-2 mb-6">
        <li>React.js</li>
        <li>Tailwind CSS</li>
        <li>JavaScript</li>
        <li>HTML & CSS</li>
        <li>Git & GitHub</li>
      </ul>
      <div className="text-center">
        <a href="/resume.pdf" download className="inline-block bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition">
          Download Resume
        </a>
      </div>
    </section>
    </motion.section>
  );
};

export default About;