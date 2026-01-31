import { Movie, ElectronicsProject } from './types';

/**
 * ============================================================================
 * 🎬 JETT PRODUCTIONS PORTFOLIO DATA - EASY CONFIGURATION
 * ============================================================================
 *
 * This file contains the sample data for the Jett Productions portfolio website.
 * You can easily add new movies or electronics projects by following the
 * structure below.
 *
 * TO MAKE DATA PERMANENT:
 * 1. Use the Admin Dashboard (click Admin button in navbar or footer)
 * 2. Add your movies/projects through the form
 * 3. The data will be saved to LocalStorage
 * 4. OR - You can update this file directly with your content
 *
 * IMAGE URLs: You can use your own hosted images or placeholder services
 * VIDEO URLs: Support for YouTube, Vimeo, or direct video file links
 * ============================================================================
 */

export const DEFAULT_MOVIES: Movie[] = [
  {
    id: '1',
    title: 'The Last Circuit',
    poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&h=1200&fit=crop',
    trailer: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    fullMovieUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    runtime: '15 min',
    year: 2024,
    logline: 'A brilliant engineer must save humanity from an AI that\'s learned to love.',
    category: 'short-film'
  },
  {
    id: '2',
    title: 'Binary Dreams',
    poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&h=1200&fit=crop',
    trailer: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    fullMovieUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    runtime: '22 min',
    year: 2023,
    logline: 'When code meets consciousness, reality begins to fracture.',
    category: 'short-film'
  },
  {
    id: '3',
    title: 'Echoes of Tomorrow',
    poster: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&h=1200&fit=crop',
    trailer: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    fullMovieUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    runtime: '1h 45m',
    year: 2024,
    logline: 'A time-travel thriller about a filmmaker who discovers his own future.',
    category: 'feature-film'
  },
  {
    id: '4',
    title: 'Neon Shadows',
    poster: 'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?w=800&h=1200&fit=crop',
    trailer: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    fullMovieUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    runtime: '18 min',
    year: 2023,
    logline: 'In a world of eternal night, one light shines brighter than the rest.',
    category: 'short-film'
  },
  {
    id: '5',
    title: 'Silicon Dreams',
    poster: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800&h=1200&fit=crop',
    trailer: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    fullMovieUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    runtime: '2h 5m',
    year: 2024,
    logline: 'A biopic about the unsung heroes of the tech revolution.',
    category: 'feature-film'
  },
  {
    id: '6',
    title: 'The Signal',
    poster: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=800&h=1200&fit=crop',
    trailer: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    fullMovieUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    runtime: '12 min',
    year: 2022,
    logline: 'A radio astronomer receives a message that changes everything.',
    category: 'short-film'
  }
];

export const DEFAULT_ELECTRONICS_PROJECTS: ElectronicsProject[] = [
  {
    id: '1',
    name: 'Arduino Security Drone',
    image: 'https://images.unsplash.com/photo-1506947411487-a56738267384?w=800&h=600&fit=crop',
    description: 'A custom-built drone for home surveillance with object detection and automated patrol capabilities.',
    specs: ['ESP32 Controller', '4K Camera Module', 'LiPo Battery 5000mAh', 'Auto-hover stabilization', 'WiFi connectivity'],
    category: 'robot'
  },
  {
    id: '2',
    name: 'Smart Mirror',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop',
    description: 'A two-way mirror with integrated display showing weather, calendar, and notifications.',
    specs: ['Raspberry Pi 4', '32" Two-way Mirror', 'LED Backlight', 'Voice Control', 'Custom dashboard'],
    category: 'gadget'
  },
  {
    id: '3',
    name: 'RGB Mechanical Keyboard',
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&h=600&fit=crop',
    description: 'Custom mechanical keyboard with programmable RGB lighting and macro support.',
    specs: ['Pro Micro Controller', 'Cherry MX Switches', 'Per-key RGB', 'QMK Firmware', 'PBT Keycaps'],
    category: 'circuit-board'
  },
  {
    id: '4',
    name: 'Automated Plant System',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop',
    description: 'IoT-based plant monitoring and watering system with soil moisture sensors.',
    specs: ['NodeMCU ESP8266', 'Capacitive Soil Sensors', 'Water Pump', 'Blynk App Control', 'Solar Powered'],
    category: 'gadget'
  },
  {
    id: '5',
    name: 'Robotic Arm',
    image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&h=600&fit=crop',
    description: '6-axis robotic arm for pick and place operations with precision control.',
    specs: ['6 Servo Motors', 'Arduino Mega', 'Inverse Kinematics', 'Gripper Attachment', 'Bluetooth Control'],
    category: 'robot'
  },
  {
    id: '6',
    name: 'Custom PCB Design',
    image: 'https://images.unsplash.com/photo-1555664424-778a1e5e1b48?w=800&h=600&fit=crop',
    description: 'Custom printed circuit board design for audio amplifier projects.',
    specs: ['KiCad Design', '4-Layer PCB', 'Gold-plated contacts', 'High-quality components', 'Professional assembly'],
    category: 'circuit-board'
  }
];
