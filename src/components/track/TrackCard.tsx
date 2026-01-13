import { Link } from 'react-router-dom';
import { Play, Heart, GitBranch, MessageCircle } from 'lucide-react';
import { useState, useCallback } from 'react';
import { usePlayerStore } from '../../stores/playerStore';
import { playCode, stopPlayback } from '../audio/StrudelSandbox';
import type { Track } from '../../types';
import clsx from 'clsx';

interface TrackCardProps {
  track: Track & { handle?: string; display_name?: string; avatar_url?: string };
  className?: string;
}

export function TrackCard({ track, className }: TrackCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { isPlaying, currentCode, setCode, setTrack } = usePlayerStore();
  
  const isCurrentlyPlaying = isPlaying && currentCode === track.code;

  const handlePlay = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isCurrentlyPlaying) {
      stopPlayback();
    } else {
      setCode(track.code);
      setTrack(track);
      playCode(track.code);
    }
  }, [isCurrentlyPlaying, track, setCode, setTrack]);

  const formatCount = (count: number): string => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  const timeAgo = (date: string): string => {
    const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
    if (seconds < 60) return 'just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
    return new Date(date).toLocaleDateString();
  };

  return (
    <Link
      to={`/track/${track.id}`}
      className={clsx(
        'card block p-4 group',
        'hover:border-[var(--neon-green)]/50',
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Waveform preview area */}
      <div className={clsx(
        'relative h-32 rounded-lg overflow-hidden mb-4',
        'bg-gradient-to-br from-[var(--bg-darker)] to-[var(--surface)]',
        'flex items-center justify-center'
      )}>
        {/* Animated bars visualization placeholder */}
        <div className="flex items-end gap-1 h-16">
          {Array.from({ length: 24 }).map((_, i) => (
            <div
              key={i}
              className={clsx(
                'w-1.5 rounded-full transition-all duration-300',
                isCurrentlyPlaying
                  ? 'bg-[var(--neon-green)] wave-bar'
                  : 'bg-gray-700'
              )}
              style={{
                height: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.05}s`,
              }}
            />
          ))}
        </div>

        {/* Play button overlay */}
        <button
          onClick={handlePlay}
          className={clsx(
            'absolute inset-0 flex items-center justify-center',
            'bg-black/0 group-hover:bg-black/40 transition-all duration-200'
          )}
        >
          <div className={clsx(
            'w-14 h-14 rounded-full flex items-center justify-center',
            'transition-all duration-200',
            isCurrentlyPlaying
              ? 'bg-[var(--neon-green)] scale-100'
              : 'bg-white/90 scale-0 group-hover:scale-100'
          )}>
            <Play 
              size={24} 
              className={clsx(
                'ml-1',
                isCurrentlyPlaying ? 'text-black' : 'text-black'
              )} 
              fill="currentColor"
            />
          </div>
        </button>

        {/* BPM badge */}
        <div className="absolute top-2 right-2 px-2 py-1 rounded bg-black/60 text-xs text-gray-300 font-mono">
          {track.bpm} BPM
        </div>
      </div>

      {/* Track info */}
      <div className="space-y-2">
        {/* Title */}
        <h3 className="font-semibold text-white group-hover:text-[var(--neon-green)] transition-colors truncate">
          {track.title}
        </h3>

        {/* Author */}
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-[var(--surface)] overflow-hidden">
            {track.avatar_url ? (
              <img src={track.avatar_url} alt="" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500" />
            )}
          </div>
          <span className="text-sm text-gray-400 truncate">
            @{track.handle || 'unknown'}
          </span>
          <span className="text-xs text-gray-600">•</span>
          <span className="text-xs text-gray-500">
            {track.published_at ? timeAgo(track.published_at) : 'draft'}
          </span>
        </div>

        {/* Tags */}
        {track.tags && track.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {track.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded text-xs bg-[var(--bg-darker)] text-gray-400"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Stats */}
        <div className="flex items-center gap-4 pt-2 text-sm text-gray-500">
          <span className="flex items-center gap-1">
            <Play size={14} />
            {formatCount(track.play_count)}
          </span>
          <span className="flex items-center gap-1">
            <Heart size={14} />
            {formatCount(track.like_count)}
          </span>
          <span className="flex items-center gap-1">
            <GitBranch size={14} />
            {formatCount(track.remix_count)}
          </span>
        </div>
      </div>
    </Link>
  );
}

