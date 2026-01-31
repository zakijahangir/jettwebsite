'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Film, TrendingUp, Clock } from 'lucide-react';
import MovieCard from './MovieCard';
import MovieModal from './MovieModal';
import { Movie } from '@/lib/types';
import { getMovies, initializeData } from '@/lib/portfolioData';

export default function FilmmakingSection() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    initializeData();
    setMovies(getMovies());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleMovieClick = (movie: Movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedMovie(null);
  };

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
    <section id="portfolio" className="min-h-screen bg-black py-16 md:py-24 px-4 md:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-16"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500">
                  <Film className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white">
                  Films
                </h2>
              </div>
              <p className="text-base md:text-lg text-neutral-400 max-w-2xl">
                Explore a collection of short films and feature-length projects showcasing cinematic storytelling and visual artistry
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-neutral-500 bg-black px-4 py-2 rounded-lg border border-blue-900/30">
              <TrendingUp className="h-4 w-4" />
              <span>{movies.length} {movies.length === 1 ? 'project' : 'projects'}</span>
            </div>
          </div>

          {/* Category Filter - Plex Style */}
          <div className="flex flex-wrap gap-2 md:gap-3">
            <button className="rounded-lg bg-blue-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-400 transition-colors">
              All Films
            </button>
            <button className="rounded-lg border border-blue-900/30 bg-black px-5 py-2.5 text-sm font-semibold text-neutral-300 hover:border-blue-500 hover:text-white transition-colors">
              Short Films
            </button>
            <button className="rounded-lg border border-blue-900/30 bg-black px-5 py-2.5 text-sm font-semibold text-neutral-300 hover:border-blue-500 hover:text-white transition-colors">
              Feature Films
            </button>
          </div>
        </motion.div>

        {/* Movies Grid */}
        {movies.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
          >
            {movies.map((movie, index) => (
              <motion.div
                key={movie.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <MovieCard movie={movie} onClick={() => handleMovieClick(movie)} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-20 text-center"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-black border border-blue-900/30">
                <Film className="h-10 w-10 text-blue-500" />
              </div>
              <div>
                <p className="text-xl font-semibold text-neutral-500 mb-2">No films yet</p>
                <p className="text-sm text-neutral-600">Add films through the Admin Panel</p>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Movie Modal */}
      <MovieModal
        movie={selectedMovie}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
}
