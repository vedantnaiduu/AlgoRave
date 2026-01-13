import { Link } from 'react-router-dom';
import { GitBranch } from 'lucide-react';
import type { Track, Profile } from '../../types';
import clsx from 'clsx';

interface RemixAttributionProps {
  parent: {
    id: string;
    title: string;
    profile?: { handle: string; display_name: string | null };
  };
  className?: string;
}

export function RemixAttribution({ parent, className }: RemixAttributionProps) {
  return (
    <div className={clsx(
      'flex items-center gap-2 px-3 py-2 rounded-lg',
      'bg-[var(--neon-pink)]/10 border border-[var(--neon-pink)]/30',
      'text-sm',
      className
    )}>
      <GitBranch size={14} className="text-[var(--neon-pink)]" />
      <span className="text-gray-400">Remixed from</span>
      <Link
        to={`/track/${parent.id}`}
        className="text-[var(--neon-pink)] hover:underline font-medium"
      >
        {parent.title}
      </Link>
      {parent.profile && (
        <>
          <span className="text-gray-500">by</span>
          <Link
            to={`/profile/${parent.profile.handle}`}
            className="text-gray-300 hover:text-white"
          >
            @{parent.profile.handle}
          </Link>
        </>
      )}
    </div>
  );
}

