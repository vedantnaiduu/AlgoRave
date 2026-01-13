import { Play, Square, Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';
import { usePlayerStore } from '../../stores/playerStore';
import { playCode, stopPlayback } from './StrudelSandbox';
import clsx from 'clsx';

interface TransportControlsProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showBpm?: boolean;
}

export function TransportControls({
  className,
  size = 'md',
  showBpm = true,
}: TransportControlsProps) {
  const { isPlaying, isLoading, currentCode, bpm, setBpm } = usePlayerStore();
  const [isMuted, setIsMuted] = useState(false);

  const handlePlayPause = () => {
    if (isPlaying) {
      stopPlayback();
    } else if (currentCode) {
      playCode(currentCode);
    }
  };

  const handleStop = () => {
    stopPlayback();
  };

  const buttonSizes = {
    sm: 'w-10 h-10',
    md: 'w-14 h-14',
    lg: 'w-20 h-20',
  };

  const iconSizes = {
    sm: 16,
    md: 24,
    lg: 32,
  };

  return (
    <div className={clsx('flex items-center gap-4', className)}>
      {/* Play/Pause button */}
      <button
        onClick={handlePlayPause}
        disabled={isLoading || !currentCode}
        className={clsx(
          buttonSizes[size],
          'rounded-full flex items-center justify-center',
          'transition-all duration-200',
          isPlaying
            ? 'bg-[var(--neon-green)] text-black glow-green'
            : 'bg-[var(--surface-light)] text-[var(--neon-green)] border border-[var(--neon-green)]',
          'hover:scale-105 active:scale-95',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100'
        )}
      >
        {isLoading ? (
          <div className="spinner" />
        ) : isPlaying ? (
          <Square size={iconSizes[size]} fill="currentColor" />
        ) : (
          <Play size={iconSizes[size]} fill="currentColor" className="ml-1" />
        )}
      </button>

      {/* Stop button */}
      {isPlaying && (
        <button
          onClick={handleStop}
          className={clsx(
            'w-10 h-10 rounded-full flex items-center justify-center',
            'bg-[var(--surface)] border border-[var(--border)]',
            'text-gray-400 hover:text-white hover:border-gray-500',
            'transition-all duration-200'
          )}
        >
          <Square size={16} />
        </button>
      )}

      {/* BPM display/control */}
      {showBpm && (
        <div className="flex items-center gap-2 px-3 py-2 bg-[var(--surface)] rounded-lg border border-[var(--border)]">
          <span className="text-gray-500 text-sm">BPM</span>
          <input
            type="number"
            value={bpm}
            onChange={(e) => setBpm(Number(e.target.value))}
            className="w-14 bg-transparent text-[var(--neon-green)] font-mono text-lg text-center focus:outline-none"
            min={60}
            max={200}
          />
        </div>
      )}

      {/* Mute toggle */}
      <button
        onClick={() => setIsMuted(!isMuted)}
        className={clsx(
          'w-10 h-10 rounded-full flex items-center justify-center',
          'bg-[var(--surface)] border border-[var(--border)]',
          'transition-all duration-200',
          isMuted ? 'text-red-500' : 'text-gray-400 hover:text-white'
        )}
      >
        {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>
    </div>
  );
}

