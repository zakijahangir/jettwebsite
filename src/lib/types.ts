export interface Movie {
  id: string;
  title: string;
  poster: string;
  trailer: string; // YouTube/Vimeo URL or video file URL
  fullMovieUrl: string; // External link to watch full movie
  runtime: string;
  year: number;
  logline: string;
  category: 'short-film' | 'feature-film';
}

export interface ElectronicsProject {
  id: string;
  name: string;
  image: string;
  description: string;
  specs: string[];
  category: 'robot' | 'circuit-board' | 'gadget' | 'other';
}

export const STORAGE_KEYS = {
  MOVIES: 'portfolio_movies',
  ELECTRONICS_PROJECTS: 'portfolio_electronics',
  ADMIN_MODE: 'portfolio_admin_mode'
} as const;
