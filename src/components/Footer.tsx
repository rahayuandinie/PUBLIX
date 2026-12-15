import React from 'react';
import { Mail } from 'lucide-react';
import { PLATFORM_ORDER } from '../config/platforms';
import { AppSection } from '../types/publix';
import { PlatformIcon } from './PlatformIcon';
import { PublixLogo } from './PublixLogo';

interface FooterProps {
  onNavigate: (section: AppSection) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="mt-16 border-t border-zinc-200/80 bg-white">
      <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-center">
        <div>
          <PublixLogo size="sm" showTag />
          <p className="mt-2.5 max-w-sm text-xs leading-relaxed text-zinc-500">
            Your Ideas Deserve the Spotlight! Plan, create, collaborate, and bring your content to life — all in one creative space.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-zinc-600">
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="hover:text-zinc-950"
          >
            Dashboard
          </button>
          <button
            type="button"
            onClick={() => onNavigate('idea-pop')}
            className="hover:text-zinc-950"
          >
            IDEA POP
          </button>
          <button
            type="button"
            onClick={() => onNavigate('magic-studio')}
            className="hover:text-zinc-950"
          >
            MAGIC STUDIO
          </button>
          <button
            type="button"
            onClick={() => onNavigate('post-plan')}
            className="hover:text-zinc-950"
          >
            POST &amp; PLAN
          </button>
          <button
            type="button"
            onClick={() => onNavigate('creative-box')}
            className="hover:text-zinc-950"
          >
            MY CREATIVE BOX
          </button>
        </div>

        <div className="flex flex-col items-start gap-2.5 md:items-end">
          <div className="flex items-center gap-2">
            {PLATFORM_ORDER.map((pid) => (
              <PlatformIcon key={pid} platform={pid} size={16} />
            ))}
          </div>
          <a
            href="mailto:publix.projectx@gmail.com"
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/80 bg-[#FAF9F7] px-2.5 py-1 text-xs font-bold text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-[#9BCBF0]/20 hover:text-zinc-950"
          >
            <Mail className="h-3.5 w-3.5 text-zinc-700" aria-hidden="true" />
            <span>Email Resmi PUBLIX: publix.projectx@gmail.com</span>
          </a>
          <p className="text-[11px] text-zinc-400">
            &copy; {new Date().getFullYear()} PUBLIX Creative Workspace
          </p>
        </div>
      </div>
    </footer>
  );
};
