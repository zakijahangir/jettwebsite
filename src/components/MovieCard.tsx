'use client';

import { motion } from 'framer-motion';
import { Play, Clock, Calendar, Info } from 'lucide-react';
import Image from 'next/image';
import { Movie as MovieType } from '@/lib/types';

interface MovieCardProps {
  movie: MovieType;
  onClick: () => void;
}

export default function MovieCard({ movie, onClick }: MovieCardProps) {
  return (
    <motion.div
      className="group relative cursor-pointer"
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Poster Container */}
      <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-neutral-900 shadow-lg">
        {/* Movie Poster */}
        <Image
          src={movie.poster}
          alt={movie.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80" />

        {/* Category Badge */}
        <div className="absolute top-3 right-3 rounded-full bg-blue-500 px-3 py-1 text-xs font-bold text-white uppercase tracking-wide">
          {movie.category === 'short-film' ? 'Short' : 'Feature'}
        </div>

        {/* Hover Overlay with Play Button */}
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center gap-4"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="bg-black/40 backdrop-blur-sm"
        >
          <motion.div
            className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-500 shadow-lg shadow-blue-500/50"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.2 }}
          >
            <Play className="ml-1 h-7 w-7 fill-white text-white" />
          </motion.div>
          <motion.span
            className="text-sm font-semibold text-white"
            initial={{ y: 10, opacity: 0 }}
            whileHover={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.2, delay: 0.1 }}
          >
            Watch Trailer
          </motion.span>
        </motion.div>

        {/* Info Bar */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/90 to-transparent">
          <h3 className="text-lg font-bold text-white mb-1 line-clamp-1 group-hover:text-blue-400 transition-colors">
            {movie.title}
          </h3>
          <div className="flex items-center gap-3 text-xs text-neutral-300">
            <span className="flex items-center gap-1 font-medium">
              <Clock className="h-3 w-3" />
              {movie.runtime}
            </span>
            <span className="font-medium">{movie.year}</span>
          </div>
        </div>
      </div>

      {/* Additional Info Below Card */}
      <div className="mt-3 space-y-2">
        <p className="text-sm text-neutral-400 line-clamp-2 leading-relaxed">
          {movie.logline}
        </p>
      </div>
    </motion.div>
  );
}
