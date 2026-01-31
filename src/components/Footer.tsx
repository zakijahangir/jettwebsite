'use client';

import { Settings, Film, Cpu } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface FooterProps {
  onAdminClick: () => void;
}

export default function Footer({ onAdminClick }: FooterProps) {
  return (
    <footer className="mt-auto border-t border-blue-900/30 bg-black py-12 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Branding */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500">
                <PlayIcon className="ml-1 h-5 w-5 fill-white text-white" />
              </div>
              <div className="text-left">
                <p className="text-base font-bold text-white">
                  JETT <span className="text-blue-500">PRODUCTIONS</span>
                </p>
                <p className="text-xs text-neutral-500">Filmmaking & Visual Storytelling</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-neutral-500">
              <div className="flex items-center gap-2">
                <Film className="h-4 w-4" />
                <span>Professional Filmmaking</span>
              </div>
            </div>
          </div>

          {/* Admin Button */}
          <Button
            onClick={onAdminClick}
            variant="outline"
            size="sm"
            className="border-blue-900/30 text-neutral-400 hover:border-blue-500 hover:text-blue-500"
          >
            <Settings className="mr-2 h-4 w-4" />
            Admin Panel
          </Button>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-blue-900/20 text-center">
          <p className="text-xs text-neutral-600">
            © {new Date().getFullYear()} Jett Productions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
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
