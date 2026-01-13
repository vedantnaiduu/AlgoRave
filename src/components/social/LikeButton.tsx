import { useState, useCallback } from 'react';
import { Heart } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { likeTrack, unlikeTrack } from '../../lib/api';
import clsx from 'clsx';

interface LikeButtonProps {
  trackId: string;
  initialLiked?: boolean;
  likeCount: number;
  onAuthRequired?: () => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function LikeButton({
  trackId,
  initialLiked = false,
  likeCount,
  onAuthRequired,
  className,
  size = 'md',
}: LikeButtonProps) {
  const { user } = useAuth();
  const [isLiked, setIsLiked] = useState(initialLiked);
  const [count, setCount] = useState(likeCount);
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = useCallback(async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      onAuthRequired?.();
      return;
    }

    if (isLoading) return;

    setIsLoading(true);
    const wasLiked = isLiked;

    // Optimistic update
    setIsLiked(!wasLiked);
    setCount((c) => c + (wasLiked ? -1 : 1));

    try {
      if (wasLiked) {
        await unlikeTrack(trackId);
      } else {
        await likeTrack(trackId);
      }
    } catch (error) {
      // Revert on error
      setIsLiked(wasLiked);
      setCount((c) => c + (wasLiked ? 1 : -1));
      console.error('Like failed:', error);
    } finally {
      setIsLoading(false);
    }
  }, [user, isLiked, isLoading, trackId, onAuthRequired]);

  const iconSizes = { sm: 14, md: 18, lg: 24 };
  const textSizes = { sm: 'text-xs', md: 'text-sm', lg: 'text-base' };

  return (
    <button
      onClick={handleClick}
      disabled={isLoading}
      className={clsx(
        'flex items-center gap-1.5 transition-all duration-200',
        isLiked ? 'text-red-500' : 'text-gray-400 hover:text-red-400',
        className
      )}
    >
      <Heart
        size={iconSizes[size]}
        fill={isLiked ? 'currentColor' : 'none'}
        className={clsx(
          'transition-transform',
          isLiked && 'scale-110'
        )}
      />
      <span className={textSizes[size]}>{count}</span>
    </button>
  );
}

