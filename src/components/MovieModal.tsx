'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Download } from 'lucide-react';
import dynamic from 'next/dynamic';
import { Movie as MovieType } from '@/lib/types';

// Dynamically import ReactPlayer to avoid SSR issues
const ReactPlayer = dynamic(() => import('react-player'), { ssr: false });

interface MovieModalProps {
  movie: MovieType | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function MovieModal({ movie, isOpen, onClose }: MovieModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!mounted || !movie) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-lg bg-black shadow-2xl"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white hover:bg-blue-500 hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Video Player */}
            <div className="aspect-video w-full bg-black">
              <ReactPlayer
                url={movie.trailer}
                width="100%"
                height="100%"
                controls
                playing
                light={movie.poster}
                config={{
                  youtube: {
                    playerVars: { showinfo: 1, modestbranding: 1 }
                  },
                  vimeo: {
                    playerOptions: { title: 0, byline: 0, portrait: 0 }
                  }
                }}
              />
            </div>

            {/* Movie Details */}
            <div className="space-y-4 p-6">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">
                  {movie.title}
                </h2>
                <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-400">
                  <span className="flex items-center gap-1">
                    <span className="font-semibold text-blue-500">
                      {movie.category === 'short-film' ? 'Short Film' : 'Feature Film'}
                    </span>
                  </span>
                  <span>•</span>
                  <span>{movie.runtime}</span>
                  <span>•</span>
                  <span>{movie.year}</span>
                </div>
              </div>

              <p className="text-base text-neutral-300 leading-relaxed">
                {movie.logline}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-4 border-t border-blue-900/30">
                <a
                  href={movie.fullMovieUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-6 py-3 font-semibold text-white hover:bg-blue-400 transition-colors"
                >
                  <PlayIcon className="h-5 w-5" />
                  Watch Full Movie
                  <ExternalLink className="h-4 w-4" />
                </a>
                <button className="inline-flex items-center gap-2 rounded-full border border-blue-900/30 bg-black px-6 py-3 font-semibold text-white hover:bg-blue-900/50 transition-colors">
                  <Download className="h-5 w-5" />
                  Download
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}
