import { useState, useEffect, useCallback } from 'react';
import { Loader2 } from 'lucide-react';
import { TrackCard } from '../track/TrackCard';
import { getHotTracks, getRisingTracks, getNewTracks } from '../../lib/api';
import type { Track } from '../../types';

interface FeedProps {
  type?: 'hot' | 'rising' | 'new';
  limit?: number;
  className?: string;
}

export function Feed({ type = 'hot', limit = 20, className }: FeedProps) {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    setTracks([]);
    setOffset(0);
    setHasMore(true);
    loadTracks(0);
  }, [type]);

  const loadTracks = useCallback(async (currentOffset: number) => {
    setIsLoading(true);
    try {
      let data: Track[];
      switch (type) {
        case 'hot':
          data = await getHotTracks(limit, currentOffset);
          break;
        case 'rising':
          data = await getRisingTracks(limit, currentOffset);
          break;
        case 'new':
          data = await getNewTracks(limit, currentOffset);
          break;
      }
      
      if (data.length < limit) {
        setHasMore(false);
      }
      
      if (currentOffset === 0) {
        setTracks(data);
      } else {
        setTracks((prev) => [...prev, ...data]);
      }
    } catch (error) {
      console.error('Failed to load tracks:', error);
    } finally {
      setIsLoading(false);
    }
  }, [type, limit]);

  const loadMore = useCallback(() => {
    if (!isLoading && hasMore) {
      const newOffset = offset + limit;
      setOffset(newOffset);
      loadTracks(newOffset);
    }
  }, [isLoading, hasMore, offset, limit, loadTracks]);

  if (isLoading && tracks.length === 0) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-[var(--neon-green)]" />
      </div>
    );
  }

  if (tracks.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No tracks found</p>
      </div>
    );
  }

  return (
    <div className={className}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {tracks.map((track) => (
          <TrackCard key={track.id} track={track} />
        ))}
      </div>
      
      {hasMore && (
        <div className="flex justify-center mt-8">
          <button
            onClick={loadMore}
            disabled={isLoading}
            className="px-6 py-3 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-gray-400 hover:text-white hover:border-gray-500 transition-colors disabled:opacity-50"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              'Load More'
            )}
          </button>
        </div>
      )}
    </div>
  );
}

