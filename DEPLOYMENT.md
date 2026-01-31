# Jett Productions Portfolio - Deployment Guide

## 🎬 Overview

A stunning portfolio website for **Jett Productions** - a filmmaker and electronics enthusiast, featuring:
- Immersive hero section with cinematic background
- Filmmaking portfolio with movie cards and video modals
- Electronics lab section with blueprint-style design
- Admin dashboard for easy content management
- Dark mode "Cinematic Tech" theme with electric blue/amber accents
- Fully responsive design (mobile, tablet, desktop)
- Smooth animations and transitions

## 🚀 Quick Start

### 1. Development

```bash
# Install dependencies
bun install

# Run development server
bun run dev
```

The site will be available at `http://localhost:3000`

### 2. Production Build

```bash
# Build the project
bun run build

# Start production server
bun run start
```

## 📋 Prerequisites

- Node.js 18+ or Bun runtime
- A Vercel account (for deployment)
- Git (optional, for version control)

## 🌐 Deploying to Vercel

### Method 1: Deploy via Vercel CLI (Recommended)

#### Step 1: Install Vercel CLI

```bash
bun install -g vercel
```

#### Step 2: Login to Vercel

```bash
vercel login
```

#### Step 3: Deploy

```bash
# Navigate to your project directory
cd /path/to/your-project

# Deploy to Vercel
vercel

# Follow the prompts:
# - Set up and deploy: Continue to Vercel
# - Which scope do you want to deploy: Choose your account
# - Link to existing project: No
# - Project name: cinematic-portfolio (or your preferred name)
# - Directory: ./
# - Override settings: No
```

The site will be deployed and you'll receive a URL like:
`https://cinematic-portfolio.vercel.app`

#### Step 4: Deploy to Production

```bash
# Deploy to production
vercel --prod
```

### Method 2: Deploy via Vercel Dashboard (GUI)

#### Step 1: Push Code to GitHub

```bash
# Initialize git repository (if not already done)
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit: Cinematic Tech Portfolio"

# Create repository on GitHub first, then:
git remote add origin https://github.com/your-username/your-repo.git
git branch -M main
git push -u origin main
```

#### Step 2: Import Project in Vercel

1. Go to [vercel.com](https://vercel.com)
2. Log in to your account
3. Click "Add New" → "Project"
4. Click "Import" next to your GitHub repository
5. Configure project settings:
   - **Framework Preset**: Next.js
   - **Root Directory**: `./`
   - **Build Command**: `bun run build` (or `npm run build`)
   - **Output Directory**: `.next`
   - **Install Command**: `bun install` (or `npm install`)
6. Click "Deploy"

Vercel will automatically detect Next.js configuration and deploy your site.

### Method 3: Deploy via Vercel Git Integration (Best for Continuous Updates)

This method automatically deploys whenever you push to GitHub:

1. Follow steps from Method 2 to import your repository
2. In project settings, enable:
   - **GitHub Integrations**: Enabled
   - **Automatic Deployments**: Enabled for the `main` branch
3. Now every push to your main branch triggers an automatic deployment!

## 🎨 Customizing Content

### Using the Admin Dashboard (Easiest)

1. Click the **"Admin Panel"** button in the footer
2. Add your movies or electronics projects using the forms
3. Content is saved to LocalStorage for testing

### Making Content Permanent

To make your content permanent for all visitors:

#### Option 1: Update Source Files (Recommended)

1. Add all content through the Admin Panel
2. Open browser DevTools → Application → Local Storage
3. Copy the data for `portfolio_movies` and `portfolio_electronics`
4. Update the `src/lib/defaultData.ts` file:

```typescript
export const DEFAULT_MOVIES: Movie[] = [
  {
    id: '1',
    title: 'Your Movie Title',
    poster: 'https://your-image-url.com/poster.jpg',
    trailer: 'https://www.youtube.com/watch?v=...',
    fullMovieUrl: 'https://www.youtube.com/watch?v=...',
    runtime: '15 min',
    year: 2024,
    logline: 'Your movie logline...',
    category: 'short-film' // or 'feature-film'
  },
  // Add more movies...
];

export const DEFAULT_ELECTRONICS_PROJECTS: ElectronicsProject[] = [
  {
    id: '1',
    name: 'Your Project Name',
    image: 'https://your-image-url.com/project.jpg',
    description: 'Project description...',
    specs: ['Spec 1', 'Spec 2', 'Spec 3'],
    category: 'robot' // or 'circuit-board', 'gadget', 'other'
  },
  // Add more projects...
];
```

5. Push changes to GitHub (if using Git integration) or redeploy

#### Option 2: Direct File Editing

Edit `src/lib/defaultData.ts` directly and follow the structure above.

## 📦 Adding More Image Hosts

If you want to use images from other domains, update `next.config.ts`:

```typescript
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'images.unsplash.com',
      port: '',
      pathname: '/**',
    },
    {
      protocol: 'https',
      hostname: 'z-cdn.chatglm.cn',
      port: '',
      pathname: '/**',
    },
    // Add more domains here:
    {
      protocol: 'https',
      hostname: 'your-image-cdn.com',
      port: '',
      pathname: '/**',
    },
  ],
},
```

## 🎥 Using Video Files

For videos, you can use:
- **YouTube URLs**: Full YouTube links work automatically
- **Vimeo URLs**: Full Vimeo links work automatically
- **Direct Video Files**: Host MP4 files and use the URL

Example URLs:
```
YouTube: https://www.youtube.com/watch?v=dQw4w9WgXcQ
Vimeo: https://vimeo.com/123456789
Direct: https://your-cdn.com/videos/trailer.mp4
```

## 🔧 Environment Variables

Currently, the project doesn't require any environment variables. However, for future enhancements, create a `.env.local` file:

```env
# Example for future features
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## 📊 Performance Optimization

The site is already optimized with:
- Next.js Image component for automatic optimization
- Lazy loading for videos (only loads when clicked)
- Responsive images with proper sizing
- Code splitting and tree shaking

## 🎯 Troubleshooting

### Images Not Loading

Make sure the domain is added to `next.config.ts`:

```typescript
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'your-image-domain.com',
      port: '',
      pathname: '/**',
    },
  ],
}
```

### Build Errors

```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules bun.lockb
bun install

# Try building again
bun run build
```

### Deployment Issues on Vercel

1. Check the **Deployments** tab in your Vercel dashboard
2. Click on failed deployments to see error logs
3. Common issues:
   - Missing dependencies: Ensure all dependencies are in `package.json`
   - Build timeout: Optimize images or use CDN
   - Environment variables: Check Vercel project settings

## 📱 Testing on Different Devices

- **Desktop**: Test on Chrome, Firefox, Safari, Edge
- **Mobile**: Use Chrome DevTools (F12) → Toggle device toolbar
- **Real Devices**: Test on actual phones and tablets using Vercel preview URL

## 🔄 Updating the Site

### Using Git Integration (Easiest)

```bash
# Make changes
git add .
git commit -m "Update portfolio content"
git push
```

Vercel will automatically deploy your changes!

### Manual Deploy

```bash
# Make changes
git add .
git commit -m "Update portfolio content"

# Deploy manually
vercel --prod
```

## 📞 Support

For issues or questions:
1. Check [Vercel Documentation](https://vercel.com/docs)
2. Review [Next.js Documentation](https://nextjs.org/docs)
3. Check the project's inline code comments

## 🎉 Congratulations!

Your Cinematic Tech Portfolio is now live! Share your URL with the world and showcase your filmmaking and electronics projects in style.

---

**Built with:**
- Next.js 16
- React 19
- TypeScript 5
- Tailwind CSS 4
- Framer Motion
- shadcn/ui
- Sonner (Toast notifications)
