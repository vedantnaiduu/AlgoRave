import { useState, useEffect, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Play, GitBranch, Loader2 } from 'lucide-react';
import { WaveformVisualizer } from '../components/audio/WaveformVisualizer';
import { TransportControls } from '../components/audio/TransportControls';
import { CodeEditor } from '../components/editor/CodeEditor';
import { LikeButton } from '../components/social/LikeButton';
import { ShareButton } from '../components/social/ShareButton';
import { CommentSection } from '../components/track/CommentSection';
import { RemixAttribution } from '../components/track/RemixAttribution';
import { TrackCard } from '../components/track/TrackCard';
import { AuthModal } from '../components/layout/AuthModal';
import { usePlayerStore } from '../stores/playerStore';
import { useAuth } from '../hooks/useAuth';
import { getTrack, getTrackRemixes, logTrackEvent, hasUserLiked } from '../lib/api';
import { playCode } from '../components/audio/StrudelSandbox';
import type { Track as TrackType, Profile } from '../types';
import clsx from 'clsx';

export function Track() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { setCode, setTrack, isPlaying, currentCode } = usePlayerStore();
  
  const [track, setTrackData] = useState<(TrackType & { profile: Profile; parent?: TrackType }) | null>(null);
  const [remixes, setRemixes] = useState<TrackType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAuth, setShowAuth] = useState(false);
  const [userLiked, setUserLiked] = useState(false);

  const isCurrentTrack = track && currentCode === track.code;

  useEffect(() => {
    if (id) {
      loadTrack();
    }
  }, [id]);

  const loadTrack = async () => {
    if (!id) return;
    
    setIsLoading(true);
    try {
      const [trackData, remixData] = await Promise.all([
        getTrack(id),
        getTrackRemixes(id),
      ]);
      setTrackData(trackData);
      setRemixes(remixData);
      
      // Check if user has liked
      if (user) {
        const liked = await hasUserLiked(id);
        setUserLiked(liked);
      }
      
      // Log play event
      logTrackEvent(id, 'play');
    } catch (error) {
      console.error('Failed to load track:', error);
      // Use demo track
      setTrackData(getDemoTrack());
    } finally {
      setIsLoading(false);
    }
  };

  const handlePlay = useCallback(() => {
    if (!track) return;
    setCode(track.code);
    setTrack(track);
    playCode(track.code);
  }, [track, setCode, setTrack]);

  const handleRemix = useCallback(() => {
    if (!user) {
      setShowAuth(true);
      return;
    }
    if (!track) return;
    
    // Navigate to create page with parent context
    // Store in session storage for the create page to pick up
    sessionStorage.setItem('remix_parent', JSON.stringify({
      id: track.id,
      title: track.title,
      code: track.code,
      bpm: track.bpm,
      tags: track.tags,
      instruments: track.instruments,
    }));
    
    navigate('/new');
  }, [user, track, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[var(--neon-green)]" />
      </div>
    );
  }

  if (!track) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <p className="text-gray-500">Track not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Remix attribution */}
        {track.parent && (
          <RemixAttribution 
            parent={{
              id: track.parent.id,
              title: track.parent.title,
              profile: track.parent.profile,
            }} 
            className="mb-6"
          />
        )}

        {/* Main track card */}
        <div className="card p-8 mb-8">
          {/* Track header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                {track.title}
              </h1>
              <Link
                to={`/profile/${track.profile.handle}`}
                className="flex items-center gap-2 group"
              >
                <div className="w-8 h-8 rounded-full bg-[var(--surface)] overflow-hidden">
                  {track.profile.avatar_url ? (
                    <img src={track.profile.avatar_url} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500" />
                  )}
                </div>
                <span className="text-gray-400 group-hover:text-white transition-colors">
                  @{track.profile.handle}
                </span>
              </Link>
            </div>
            
            {/* BPM badge */}
            <div className="px-4 py-2 rounded-lg bg-[var(--bg-darker)] border border-[var(--border)]">
              <span className="text-[var(--neon-green)] font-mono font-bold">
                {track.bpm}
              </span>
              <span className="text-gray-500 ml-1">BPM</span>
            </div>
          </div>

          {/* Waveform */}
          <div className="h-48 mb-6 rounded-xl overflow-hidden bg-[var(--bg-darker)]">
            <WaveformVisualizer variant="bars" barCount={96} />
          </div>

          {/* Transport controls */}
          <div className="flex items-center justify-between">
            <TransportControls size="md" showBpm={false} />

            {/* Action buttons */}
            <div className="flex items-center gap-4">
              <LikeButton
                trackId={track.id}
                initialLiked={userLiked}
                likeCount={track.like_count}
                onAuthRequired={() => setShowAuth(true)}
              />
              <ShareButton trackId={track.id} trackTitle={track.title} />
              <button
                onClick={handleRemix}
                className={clsx(
                  'flex items-center gap-2 px-4 py-2 rounded-lg',
                  'bg-[var(--neon-pink)]/10 border border-[var(--neon-pink)]/30',
                  'text-[var(--neon-pink)] hover:bg-[var(--neon-pink)]/20',
                  'transition-colors'
                )}
              >
                <GitBranch size={18} />
                <span>Remix</span>
              </button>
            </div>
          </div>

          {/* Tags */}
          {track.tags && track.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-[var(--border)]">
              {track.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-sm bg-[var(--bg-darker)] text-gray-400"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Code editor */}
        <div className="card p-6 mb-8">
          <CodeEditor showToggle={true} defaultVisible={false} readOnly={true} />
        </div>

        {/* Comments */}
        <div className="card p-6 mb-8">
          <CommentSection trackId={track.id} />
        </div>

        {/* Remixes */}
        {remixes.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <GitBranch size={20} className="text-[var(--neon-pink)]" />
              Remixes ({remixes.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {remixes.map((remix) => (
                <TrackCard key={remix.id} track={remix} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Auth modal */}
      <AuthModal isOpen={showAuth} onClose={() => setShowAuth(false)} />
    </div>
  );
}

// Demo track for when Supabase isn't connected
function getDemoTrack(): TrackType & { profile: Profile; parent?: TrackType } {
  return {
    id: 'demo-1',
    user_id: 'demo-user',
    title: 'Midnight Acid',
    code: `setcpm(32)

// kick pattern
$: s("bd").gain(1.2)

// hi-hats with swing
$: s("hh*4").gain(0.6).swing(0.1)

// acid bassline
$: n("0 3 5 7").s("sawtooth").lpf(sine.range(200, 1500).slow(4)).gain(0.8)

// snare on 2 and 4
$: s("~ sd ~ sd").gain(0.9)`,
    bpm: 128,
    tags: ['techno', 'acid', 'dark'],
    instruments: ['bd', 'hh', 'sawtooth', 'sd'],
    parent_id: null,
    visibility: 'public',
    play_count: 1234,
    like_count: 89,
    save_count: 45,
    remix_count: 12,
    created_at: new Date().toISOString(),
    published_at: new Date(Date.now() - 3600000).toISOString(),
    profile: {
      id: 'demo-user',
      handle: 'synthwave_kid',
      display_name: 'Synthwave Kid',
      avatar_url: null,
      bio: 'Making beats since 2020',
      created_at: new Date().toISOString(),
    },
  };
}

