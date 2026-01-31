'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Settings2 } from 'lucide-react';
import ElectronicsCard from './ElectronicsCard';
import { ElectronicsProject } from '@/lib/types';
import { getElectronicsProjects, initializeData } from '@/lib/portfolioData';

export default function ElectronicsSection() {
  const [projects, setProjects] = useState<ElectronicsProject[]>([]);

  useEffect(() => {
    initializeData();
    setProjects(getElectronicsProjects());
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <section
      id="electronics"
      className="relative min-h-screen py-20 px-4 md:px-8 overflow-hidden"
    >
      {/* Blueprint Grid Background */}
      <div className="absolute inset-0 z-0">
        <svg
          className="h-full w-full"
          width="100%"
          height="100%"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="blueprint-grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="rgba(251, 191, 36, 0.1)"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#blueprint-grid)" />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 via-neutral-900/95 to-neutral-950" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center md:text-left"
        >
          <div className="flex items-center justify-center gap-3 md:justify-start mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500">
              <Cpu className="h-6 w-6 text-black" />
            </div>
            <h2 className="text-4xl font-bold text-white">Electronics Lab</h2>
          </div>
          <p className="text-lg text-neutral-400 max-w-2xl">
            Innovative engineering projects ranging from robotics and circuit boards to custom gadgets and IoT devices
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8 flex flex-wrap gap-3 justify-center md:justify-start"
        >
          <button className="rounded-full bg-amber-500 px-6 py-2 font-semibold text-black hover:bg-amber-400 transition-colors">
            All Projects
          </button>
          <button className="rounded-full border border-neutral-700 bg-neutral-900 px-6 py-2 font-semibold text-white hover:border-amber-500 hover:text-amber-400 transition-colors">
            Robots
          </button>
          <button className="rounded-full border border-neutral-700 bg-neutral-900 px-6 py-2 font-semibold text-white hover:border-amber-500 hover:text-amber-400 transition-colors">
            Circuit Boards
          </button>
          <button className="rounded-full border border-neutral-700 bg-neutral-900 px-6 py-2 font-semibold text-white hover:border-amber-500 hover:text-amber-400 transition-colors">
            Gadgets
          </button>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ElectronicsCard project={project} />
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {projects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-20 text-center"
          >
            <Settings2 className="mx-auto h-16 w-16 text-neutral-700 mb-4" />
            <p className="text-neutral-500">
              No electronics projects found. Add some through the admin panel.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
