'use client';

import { motion } from 'framer-motion';
import { ArrowDown, Play, Film, Cpu, ChevronRight } from 'lucide-react';
import Image from 'next/image';

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1920&h=1080&fit=crop"
          alt="Cinematic background"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-4 text-center w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Branding */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center justify-center gap-3"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-blue-500 shadow-lg shadow-blue-500/30">
              <Play className="ml-1 h-8 w-8 fill-white text-white" />
            </div>
            <div className="text-left">
              <h1 className="text-4xl md:text-5xl font-bold text-white">
                JETT <span className="text-blue-500">PRODUCTIONS</span>
              </h1>
              <p className="text-neutral-400 text-sm md:text-base">Filmmaking & Visual Storytelling</p>
            </div>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-neutral-300 max-w-2xl mx-auto leading-relaxed"
          >
            Discover compelling cinematic experiences crafted with passion and precision
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 pt-8"
          >
            <button
              onClick={() => scrollToSection('portfolio')}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-8 py-4 font-bold text-white hover:bg-blue-400 transition-all hover:scale-105 shadow-lg shadow-blue-500/20"
            >
              <Play className="h-5 w-5" />
              Watch Films
              <ChevronRight className="h-4 w-4" />
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.button
          onClick={() => scrollToSection('portfolio')}
          className="flex flex-col items-center gap-2 text-neutral-400 hover:text-white transition-colors"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-xs uppercase tracking-wider font-medium">Explore More</span>
          <ArrowDown className="h-6 w-6" />
        </motion.button>
      </motion.div>
    </section>
  );
}
