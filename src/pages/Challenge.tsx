import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Trophy, Clock, Users, Loader2, Sparkles } from 'lucide-react';
import { TrackCard } from '../components/track/TrackCard';
import { supabase } from '../lib/supabase';
import type { Challenge as ChallengeType, Track } from '../types';
import clsx from 'clsx';

export function Challenge() {
  const { id } = useParams<{ id: string }>();
  const [challenge, setChallenge] = useState<ChallengeType | null>(null);
  const [entries, setEntries] = useState<Track[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (id) {
      loadChallenge();
    } else {
      loadCurrentChallenge();
    }
  }, [id]);

  const loadChallenge = async () => {
    if (!id) return;
    
    setIsLoading(true);
    try {
      // Load challenge
      const { data: challengeData } = await supabase
        .from('challenges')
        .select('*')
        .eq('id', id)
        .single();
      
      if (challengeData) {
        setChallenge(challengeData as ChallengeType);
        
        // Load entries
        const { data: entriesData } = await supabase
          .from('challenge_entries')
          .select(`
            track:tracks(
              *,
              profile:profiles(handle, display_name, avatar_url)
            )
          `)
          .eq('challenge_id', id);
        
        if (entriesData) {
          const tracks = entriesData
            .map((e: any) => e.track)
            .filter(Boolean)
            .sort((a: Track, b: Track) => b.like_count - a.like_count);
          setEntries(tracks);
        }
      }
    } catch (error) {
      console.error('Failed to load challenge:', error);
      // Use demo challenge
      setChallenge(getDemoChallenge());
      setEntries([]);
    } finally {
      setIsLoading(false);
    }
  };

  const loadCurrentChallenge = async () => {
    setIsLoading(true);
    try {
      const now = new Date().toISOString();
      
      const { data } = await supabase
        .from('challenges')
        .select('*')
        .lte('starts_at', now)
        .gte('ends_at', now)
        .order('starts_at', { ascending: false })
        .limit(1)
        .single();
      
      if (data) {
        setChallenge(data as ChallengeType);
        // Load entries for current challenge
        const { data: entriesData } = await supabase
          .from('challenge_entries')
          .select(`
            track:tracks(
              *,
              profile:profiles(handle, display_name, avatar_url)
            )
          `)
          .eq('challenge_id', data.id);
        
        if (entriesData) {
          const tracks = entriesData
            .map((e: any) => e.track)
            .filter(Boolean)
            .sort((a: Track, b: Track) => b.like_count - a.like_count);
          setEntries(tracks);
        }
      } else {
        setChallenge(getDemoChallenge());
      }
    } catch (error) {
      console.error('Failed to load current challenge:', error);
      setChallenge(getDemoChallenge());
    } finally {
      setIsLoading(false);
    }
  };

  const formatTimeRemaining = (endDate: string): string => {
    const end = new Date(endDate);
    const now = new Date();
    const diff = end.getTime() - now.getTime();
    
    if (diff < 0) return 'Ended';
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 24) {
      const days = Math.floor(hours / 24);
      return `${days}d ${hours % 24}h remaining`;
    }
    return `${hours}h ${minutes}m remaining`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[var(--neon-green)]" />
      </div>
    );
  }

  if (!challenge) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <p className="text-gray-500">No active challenge</p>
      </div>
    );
  }

  const constraints = challenge.constraints as {
    max_instruments?: number;
    required_tags?: string[];
    bpm_range?: [number, number];
  };

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Challenge header */}
        <div className="card p-8 mb-8 bg-gradient-to-br from-[var(--surface)] to-[var(--neon-pink)]/5 border-[var(--neon-pink)]/30">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-16 h-16 rounded-xl bg-[var(--neon-pink)]/20 flex items-center justify-center flex-shrink-0">
              <Trophy size={32} className="text-[var(--neon-pink)]" />
            </div>
            <div className="flex-1">
              <div className="text-sm text-[var(--neon-pink)] font-medium mb-1">
                Daily Challenge
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                {challenge.prompt}
              </h1>
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span className="flex items-center gap-1">
                  <Clock size={14} />
                  {formatTimeRemaining(challenge.ends_at)}
                </span>
                <span className="flex items-center gap-1">
                  <Users size={14} />
                  {entries.length} entries
                </span>
              </div>
            </div>
          </div>

          {/* Constraints */}
          {constraints && Object.keys(constraints).length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-400 mb-2">Constraints:</h3>
              <div className="flex flex-wrap gap-2">
                {constraints.max_instruments && (
                  <span className="px-3 py-1 rounded-full text-sm bg-[var(--bg-darker)] text-gray-300">
                    Max {constraints.max_instruments} instruments
                  </span>
                )}
                {constraints.bpm_range && (
                  <span className="px-3 py-1 rounded-full text-sm bg-[var(--bg-darker)] text-gray-300">
                    {constraints.bpm_range[0]}-{constraints.bpm_range[1]} BPM
                  </span>
                )}
                {constraints.required_tags?.map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full text-sm bg-[var(--bg-darker)] text-gray-300">
                    Must include #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Enter button */}
          <Link
            to="/new"
            className={clsx(
              'inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium',
              'bg-[var(--neon-pink)] text-white',
              'hover:shadow-[0_0_20px_rgba(255,0,255,0.4)] transition-all'
            )}
          >
            <Sparkles size={18} />
            <span>Enter Challenge</span>
          </Link>
        </div>

        {/* Leaderboard */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Trophy size={20} className="text-[var(--neon-yellow)]" />
            Leaderboard
          </h2>

          {entries.length === 0 ? (
            <div className="card p-12 text-center">
              <p className="text-gray-500 mb-2">No entries yet</p>
              <p className="text-gray-600 text-sm">Be the first to enter this challenge!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {entries.map((track, index) => (
                <div key={track.id} className="flex items-center gap-4">
                  {/* Rank */}
                  <div className={clsx(
                    'w-10 h-10 rounded-full flex items-center justify-center font-bold',
                    index === 0 && 'bg-[var(--neon-yellow)] text-black',
                    index === 1 && 'bg-gray-400 text-black',
                    index === 2 && 'bg-orange-600 text-white',
                    index > 2 && 'bg-[var(--surface)] text-gray-400'
                  )}>
                    {index + 1}
                  </div>
                  
                  {/* Track card */}
                  <div className="flex-1">
                    <TrackCard track={track} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function getDemoChallenge(): ChallengeType {
  const now = new Date();
  const endOfDay = new Date(now);
  endOfDay.setHours(23, 59, 59, 999);
  
  return {
    id: 'demo-challenge',
    prompt: 'Create a track using only 3 instruments with a dreamy, ambient vibe',
    constraints: {
      max_instruments: 3,
      required_tags: ['ambient'],
      bpm_range: [60, 90],
    },
    starts_at: new Date(now.setHours(0, 0, 0, 0)).toISOString(),
    ends_at: endOfDay.toISOString(),
  };
}

