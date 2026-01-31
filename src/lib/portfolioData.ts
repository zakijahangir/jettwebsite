'use client';

import { Movie, ElectronicsProject, STORAGE_KEYS } from './types';
import { DEFAULT_MOVIES, DEFAULT_ELECTRONICS_PROJECTS } from './defaultData';

/**
 * ============================================================================
 * 📦 PORTFOLIO DATA MANAGEMENT
 * ============================================================================
 *
 * This utility handles all data operations for the portfolio website.
 * It uses LocalStorage for persistence and falls back to default data.
 *
 * FUNCTIONS:
 * - getMovies(): Retrieve all movies from LocalStorage or defaults
 * - getElectronicsProjects(): Retrieve all electronics projects
 * - addMovie(movie): Add a new movie
 * - addElectronicsProject(project): Add a new project
 * - deleteMovie(id): Remove a movie
 * - deleteElectronicsProject(id): Remove a project
 * - clearAllData(): Reset to default data
 * ============================================================================
 */

// Initialize data in LocalStorage if not present
export const initializeData = () => {
  if (typeof window === 'undefined') return;

  const movies = localStorage.getItem(STORAGE_KEYS.MOVIES);
  const electronics = localStorage.getItem(STORAGE_KEYS.ELECTRONICS_PROJECTS);

  if (!movies) {
    localStorage.setItem(STORAGE_KEYS.MOVIES, JSON.stringify(DEFAULT_MOVIES));
  }

  if (!electronics) {
    localStorage.setItem(
      STORAGE_KEYS.ELECTRONICS_PROJECTS,
      JSON.stringify(DEFAULT_ELECTRONICS_PROJECTS)
    );
  }
};

// Get all movies
export const getMovies = (): Movie[] => {
  if (typeof window === 'undefined') return DEFAULT_MOVIES;

  try {
    const stored = localStorage.getItem(STORAGE_KEYS.MOVIES);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error reading movies from localStorage:', error);
  }
  return DEFAULT_MOVIES;
};

// Get all electronics projects
export const getElectronicsProjects = (): ElectronicsProject[] => {
  if (typeof window === 'undefined') return DEFAULT_ELECTRONICS_PROJECTS;

  try {
    const stored = localStorage.getItem(STORAGE_KEYS.ELECTRONICS_PROJECTS);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error reading electronics projects from localStorage:', error);
  }
  return DEFAULT_ELECTRONICS_PROJECTS;
};

// Add a new movie
export const addMovie = (movie: Omit<Movie, 'id'>): Movie => {
  const newMovie: Movie = {
    ...movie,
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9)
  };

  const movies = getMovies();
  movies.push(newMovie);

  localStorage.setItem(STORAGE_KEYS.MOVIES, JSON.stringify(movies));
  return newMovie;
};

// Add a new electronics project
export const addElectronicsProject = (
  project: Omit<ElectronicsProject, 'id'>
): ElectronicsProject => {
  const newProject: ElectronicsProject = {
    ...project,
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9)
  };

  const projects = getElectronicsProjects();
  projects.push(newProject);

  localStorage.setItem(STORAGE_KEYS.ELECTRONICS_PROJECTS, JSON.stringify(projects));
  return newProject;
};

// Delete a movie
export const deleteMovie = (id: string): void => {
  const movies = getMovies().filter((movie) => movie.id !== id);
  localStorage.setItem(STORAGE_KEYS.MOVIES, JSON.stringify(movies));
};

// Delete an electronics project
export const deleteElectronicsProject = (id: string): void => {
  const projects = getElectronicsProjects().filter(
    (project) => project.id !== id
  );
  localStorage.setItem(
    STORAGE_KEYS.ELECTRONICS_PROJECTS,
    JSON.stringify(projects)
  );
};

// Clear all data and reset to defaults
export const clearAllData = (): void => {
  localStorage.removeItem(STORAGE_KEYS.MOVIES);
  localStorage.removeItem(STORAGE_KEYS.ELECTRONICS_PROJECTS);
  initializeData();
};

// Toggle admin mode
export const toggleAdminMode = (): void => {
  if (typeof window === 'undefined') return;

  const currentMode = localStorage.getItem(STORAGE_KEYS.ADMIN_MODE);
  localStorage.setItem(STORAGE_KEYS.ADMIN_MODE, currentMode === 'true' ? 'false' : 'true');
};

export const isAdminMode = (): boolean => {
  if (typeof window === 'undefined') return false;

  return localStorage.getItem(STORAGE_KEYS.ADMIN_MODE) === 'true';
};
