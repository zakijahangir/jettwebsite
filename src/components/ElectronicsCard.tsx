'use client';

import { motion } from 'framer-motion';
import { Cpu, Zap } from 'lucide-react';
import Image from 'next/image';
import { ElectronicsProject as ElectronicsProjectType } from '@/lib/types';

interface ElectronicsCardProps {
  project: ElectronicsProjectType;
}

export default function ElectronicsCard({ project }: ElectronicsCardProps) {
  return (
    <motion.div
      className="group relative overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900/50 p-6 hover:border-amber-500/50 transition-colors"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
    >
      {/* Category Icon Background */}
      <div className="absolute -right-8 -top-8 opacity-5 group-hover:opacity-10 transition-opacity">
        <Cpu className="h-48 w-48" />
      </div>

      {/* Image */}
      <div className="relative aspect-video overflow-hidden rounded-md mb-4 bg-neutral-800">
        <Image
          src={project.image}
          alt={project.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors mb-2">
          {project.name}
        </h3>
        <p className="text-sm text-neutral-400 mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Technical Specs */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-500 uppercase tracking-wider">
            <Zap className="h-4 w-4" />
            Technical Specs
          </div>
          <ul className="space-y-1.5">
            {project.specs.map((spec, index) => (
              <li
                key={index}
                className="text-xs text-neutral-400 flex items-start gap-2"
              >
                <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-amber-500" />
                {spec}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}
