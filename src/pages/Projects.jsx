import { title } from "framer-motion/client";
import {motion} from 'framer-motion'
import React from "react";
const Projects = () => {
  const projectList = [
    {
      title: 'Music Beats',
      link: 'https://music-beats.vercel.app/',
      code: 'https://github.com/narenpop/music_beats'
    },
    {
      title: 'Football Lore',
      link: 'https://football-lore.vercel.app/',
      code: 'https://github.com/narenpop/football-lore',
      background: './images/football.webp'
    },
    {
      title: 'minimalist ecommerce',
      link: 'https://minimalist-ecommerce-4sop.vercel.app/',
      code: 'https://github.com/narenpop/minimalist-ecommerce'
    }
  ];

  return (
    <motion.section className="p-8 projects"
    initial={{ x: 300, opacity: 0 }}
  animate={{ x: 0, opacity: 1 }}
  exit={{ x: -300, opacity: 0 }}
  transition={{ duration: 0.6, ease: "easeInOut" }}>
      <h2 className="text-3xl font-bold mb-6 text-center">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projectList.map((project, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 p-4 rounded shadow">
            <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
            <div className="flex justify-between">
              <a href={project.link} className="text-blue-500 hover:underline">Live Demo</a>
              <a href={project.code} className="text-gray-500 hover:underline">Source Code</a>
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
};

export default Projects;