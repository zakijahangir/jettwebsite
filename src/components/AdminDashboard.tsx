'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Trash2, Film, Cpu, Save, RefreshCw, Info } from 'lucide-react';
import {
  Movie,
  ElectronicsProject,
  addMovie,
  addElectronicsProject,
  deleteMovie,
  deleteElectronicsProject,
  clearAllData,
  getMovies,
  getElectronicsProjects
} from '@/lib/portfolioData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { toast } from 'sonner';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  onDataChange?: () => void;
}

export default function AdminDashboard({
  isOpen,
  onClose,
  onDataChange
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'movies' | 'electronics'>('movies');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [projects, setProjects] = useState<ElectronicsProject[]>([]);

  // Movie form state
  const [movieForm, setMovieForm] = useState({
    title: '',
    poster: '',
    trailer: '',
    fullMovieUrl: '',
    runtime: '',
    year: new Date().getFullYear(),
    logline: '',
    category: 'short-film' as 'short-film' | 'feature-film'
  });

  // Electronics form state
  const [projectForm, setProjectForm] = useState({
    name: '',
    image: '',
    description: '',
    specs: '',
    category: 'robot' as 'robot' | 'circuit-board' | 'gadget' | 'other'
  });

  useEffect(() => {
    if (isOpen) {
      setMovies(getMovies());
      setProjects(getElectronicsProjects());
    }
  }, [isOpen]);

  const handleAddMovie = () => {
    if (!movieForm.title || !movieForm.poster) {
      toast.error('Error', {
        description: 'Please fill in at least the title and poster URL.',
      });
      return;
    }

    addMovie(movieForm);
    setMovies(getMovies());
    setMovieForm({
      title: '',
      poster: '',
      trailer: '',
      fullMovieUrl: '',
      runtime: '',
      year: new Date().getFullYear(),
      logline: '',
      category: 'short-film'
    });

    toast.success('Movie added successfully!');

    if (onDataChange) onDataChange();
  };

  const handleAddProject = () => {
    if (!projectForm.name || !projectForm.image) {
      toast.error('Error', {
        description: 'Please fill in at least the name and image URL.',
      });
      return;
    }

    const specs = projectForm.specs
      .split('\n')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    addElectronicsProject({
      ...projectForm,
      specs
    });
    setProjects(getElectronicsProjects());
    setProjectForm({
      name: '',
      image: '',
      description: '',
      specs: '',
      category: 'robot'
    });

    toast.success('Project added successfully!');

    if (onDataChange) onDataChange();
  };

  const handleDeleteMovie = (id: string) => {
    if (confirm('Are you sure you want to delete this movie?')) {
      deleteMovie(id);
      setMovies(getMovies());
      toast.success('Movie deleted successfully.');
      if (onDataChange) onDataChange();
    }
  };

  const handleDeleteProject = (id: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      deleteElectronicsProject(id);
      setProjects(getElectronicsProjects());
      toast.success('Project deleted successfully.');
      if (onDataChange) onDataChange();
    }
  };

  const handleResetData = () => {
    if (confirm('Are you sure you want to reset all data to defaults? This cannot be undone.')) {
      clearAllData();
      setMovies(getMovies());
      setProjects(getElectronicsProjects());
      toast.success('All data has been reset to defaults.');
      if (onDataChange) onDataChange();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-black text-white border-blue-900/30">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Jett Productions - Admin Dashboard</DialogTitle>
          <DialogDescription className="text-neutral-400">
            Manage your Jett Productions portfolio content. Data is saved to LocalStorage.
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-black border border-blue-900/30">
            <TabsTrigger value="movies" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">
              <Film className="mr-2 h-4 w-4" />
              Movies
            </TabsTrigger>
            <TabsTrigger value="electronics" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">
              <Cpu className="mr-2 h-4 w-4" />
              Electronics
            </TabsTrigger>
            <TabsTrigger value="help" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">
              <Info className="mr-2 h-4 w-4" />
              Help
            </TabsTrigger>
          </TabsList>

          {/* Movies Tab */}
          <TabsContent value="movies" className="space-y-6 mt-6">
            <Card className="bg-black border-blue-900/30">
              <CardHeader>
                <CardTitle className="text-lg">Add New Movie</CardTitle>
                <CardDescription className="text-neutral-400">
                  Fill in the details to add a new movie to your portfolio
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="movie-title">Title *</Label>
                    <Input
                      id="movie-title"
                      value={movieForm.title}
                      onChange={(e) => setMovieForm({ ...movieForm, title: e.target.value })}
                      placeholder="The Last Circuit"
                      className="bg-black border-blue-900/30"
                    />
                  </div>
                  <div>
                    <Label htmlFor="movie-runtime">Runtime</Label>
                    <Input
                      id="movie-runtime"
                      value={movieForm.runtime}
                      onChange={(e) => setMovieForm({ ...movieForm, runtime: e.target.value })}
                      placeholder="15 min"
                      className="bg-black border-blue-900/30"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="movie-poster">Poster Image URL *</Label>
                  <Input
                    id="movie-poster"
                    value={movieForm.poster}
                    onChange={(e) => setMovieForm({ ...movieForm, poster: e.target.value })}
                    placeholder="https://example.com/poster.jpg"
                    className="bg-black border-blue-900/30"
                  />
                </div>

                <div>
                  <Label htmlFor="movie-trailer">Trailer URL (YouTube/Vimeo)</Label>
                  <Input
                    id="movie-trailer"
                    value={movieForm.trailer}
                    onChange={(e) => setMovieForm({ ...movieForm, trailer: e.target.value })}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="bg-black border-blue-900/30"
                  />
                </div>

                <div>
                  <Label htmlFor="movie-full">Full Movie URL</Label>
                  <Input
                    id="movie-full"
                    value={movieForm.fullMovieUrl}
                    onChange={(e) => setMovieForm({ ...movieForm, fullMovieUrl: e.target.value })}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="bg-black border-blue-900/30"
                  />
                </div>

                <div>
                  <Label htmlFor="movie-logline">Logline</Label>
                  <Textarea
                    id="movie-logline"
                    value={movieForm.logline}
                    onChange={(e) => setMovieForm({ ...movieForm, logline: e.target.value })}
                    placeholder="A brief description of the movie..."
                    rows={3}
                    className="bg-black border-blue-900/30"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="movie-year">Year</Label>
                    <Input
                      id="movie-year"
                      type="number"
                      value={movieForm.year}
                      onChange={(e) => setMovieForm({ ...movieForm, year: parseInt(e.target.value) })}
                      className="bg-black border-blue-900/30"
                    />
                  </div>
                  <div>
                    <Label htmlFor="movie-category">Category</Label>
                    <Select
                      value={movieForm.category}
                      onValueChange={(value: any) => setMovieForm({ ...movieForm, category: value })}
                    >
                      <SelectTrigger className="bg-black border-blue-900/30">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-black border-blue-900/30">
                        <SelectItem value="short-film">Short Film</SelectItem>
                        <SelectItem value="feature-film">Feature Film</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button onClick={handleAddMovie} className="w-full bg-blue-500 text-black hover:bg-blue-400">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Movie
                </Button>
              </CardContent>
            </Card>

            {/* Existing Movies */}
            <Card className="bg-black border-blue-900/30">
              <CardHeader>
                <CardTitle className="text-lg">Existing Movies ({movies.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {movies.map((movie) => (
                    <motion.div
                      key={movie.id}
                      layout
                      className="flex items-center justify-between p-3 rounded-lg bg-black border border-blue-900/30"
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <img
                          src={movie.poster}
                          alt={movie.title}
                          className="h-12 w-8 object-cover rounded"
                        />
                        <div className="min-w-0">
                          <p className="font-semibold text-white truncate">{movie.title}</p>
                          <p className="text-xs text-neutral-400">{movie.year} • {movie.category}</p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteMovie(movie.id)}
                        className="text-red-500 hover:text-red-400 hover:bg-red-500/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Electronics Tab */}
          <TabsContent value="electronics" className="space-y-6 mt-6">
            <Card className="bg-black border-blue-900/30">
              <CardHeader>
                <CardTitle className="text-lg">Add New Electronics Project</CardTitle>
                <CardDescription className="text-neutral-400">
                  Showcase your engineering and electronics projects
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="project-name">Project Name *</Label>
                  <Input
                    id="project-name"
                    value={projectForm.name}
                    onChange={(e) => setProjectForm({ ...projectForm, name: e.target.value })}
                    placeholder="Arduino Security Drone"
                    className="bg-black border-blue-900/30"
                  />
                </div>

                <div>
                  <Label htmlFor="project-image">Image URL *</Label>
                  <Input
                    id="project-image"
                    value={projectForm.image}
                    onChange={(e) => setProjectForm({ ...projectForm, image: e.target.value })}
                    placeholder="https://example.com/project.jpg"
                    className="bg-black border-blue-900/30"
                  />
                </div>

                <div>
                  <Label htmlFor="project-description">Description</Label>
                  <Textarea
                    id="project-description"
                    value={projectForm.description}
                    onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                    placeholder="Describe your project..."
                    rows={3}
                    className="bg-black border-blue-900/30"
                  />
                </div>

                <div>
                  <Label htmlFor="project-specs">Technical Specs (one per line)</Label>
                  <Textarea
                    id="project-specs"
                    value={projectForm.specs}
                    onChange={(e) => setProjectForm({ ...projectForm, specs: e.target.value })}
                    placeholder="ESP32 Controller&#10;4K Camera Module&#10;LiPo Battery 5000mAh"
                    rows={4}
                    className="bg-black border-blue-900/30"
                  />
                </div>

                <div>
                  <Label htmlFor="project-category">Category</Label>
                  <Select
                    value={projectForm.category}
                    onValueChange={(value: any) => setProjectForm({ ...projectForm, category: value })}
                  >
                    <SelectTrigger className="bg-black border-blue-900/30">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-black border-blue-900/30">
                      <SelectItem value="robot">Robot</SelectItem>
                      <SelectItem value="circuit-board">Circuit Board</SelectItem>
                      <SelectItem value="gadget">Gadget</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button onClick={handleAddProject} className="w-full bg-blue-500 text-black hover:bg-blue-400">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Project
                </Button>
              </CardContent>
            </Card>

            {/* Existing Projects */}
            <Card className="bg-black border-blue-900/30">
              <CardHeader>
                <CardTitle className="text-lg">Existing Projects ({projects.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {projects.map((project) => (
                    <motion.div
                      key={project.id}
                      layout
                      className="flex items-center justify-between p-3 rounded-lg bg-black border border-blue-900/30"
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <img
                          src={project.image}
                          alt={project.name}
                          className="h-12 w-12 object-cover rounded"
                        />
                        <div className="min-w-0">
                          <p className="font-semibold text-white truncate">{project.name}</p>
                          <p className="text-xs text-neutral-400">{project.category}</p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteProject(project.id)}
                        className="text-red-500 hover:text-red-400 hover:bg-red-500/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Help Tab */}
          <TabsContent value="help" className="space-y-6 mt-6">
            <Card className="bg-black border-blue-900/30">
              <CardHeader>
                <CardTitle className="text-lg">How to Use the Admin Panel</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-neutral-300">
                <div>
                  <h3 className="font-semibold text-white mb-2">Adding Content</h3>
                  <p className="text-sm">
                    Fill in the forms in the Movies or Electronics tabs to add new content to your portfolio.
                    Required fields are marked with an asterisk (*).
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-white mb-2">Image URLs</h3>
                  <p className="text-sm">
                    Use hosted image URLs. You can use services like Imgur, Cloudinary, or your own hosting.
                    Unsplash images are provided as examples.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-white mb-2">Video URLs</h3>
                  <p className="text-sm">
                    For trailers, use YouTube or Vimeo URLs. The player will automatically detect the format.
                    For full movies, link to external platforms like YouTube, Vimeo, or other streaming services.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-white mb-2">Data Persistence</h3>
                  <p className="text-sm">
                    Content is saved to your browser's LocalStorage. This means:
                  </p>
                  <ul className="text-sm list-disc list-inside mt-2 space-y-1 text-neutral-400">
                    <li>Data persists across page refreshes</li>
                    <li>Data is local to your browser</li>
                    <li>To share with others, you'll need to update the source files</li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-blue-900/30">
                  <h3 className="font-semibold text-amber-500 mb-2">To Make Data Permanent</h3>
                  <ol className="text-sm list-decimal list-inside space-y-2 text-neutral-400">
                    <li>Add all your content through the admin panel</li>
                    <li>Open browser DevTools → Application → Local Storage</li>
                    <li>Copy the data for 'portfolio_movies' and 'portfolio_electronics'</li>
                    <li>Update the defaultData.ts file with your content</li>
                    <li>Redeploy the site</li>
                  </ol>
                </div>

                <div className="pt-4">
                  <Button
                    onClick={handleResetData}
                    variant="outline"
                    className="w-full border-red-500/50 text-red-500 hover:bg-red-500/10"
                  >
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Reset All Data to Defaults
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
