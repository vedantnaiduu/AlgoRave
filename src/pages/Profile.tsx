import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Calendar, Music, Heart, Loader2 } from 'lucide-react';
import { TrackCard } from '../components/track/TrackCard';
import { getProfile, getUserTracks } from '../lib/api';
import type { Profile as ProfileType, Track } from '../types';
import clsx from 'clsx';

export function Profile() {
  const { handle } = useParams<{ handle: string }>();
  const [profile, setProfile] = useState<ProfileType | null>(null);
  const [tracks, setTracks] = useState<Track[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (handle) {
      loadProfile();
    }
  }, [handle]);

  const loadProfile = async () => {
    if (!handle) return;
    
    setIsLoading(true);
    try {
      const profileData = await getProfile(handle);
      setProfile(profileData);
      
      const trackData = await getUserTracks(profileData.id);
      setTracks(trackData);
    } catch (error) {
      console.error('Failed to load profile:', error);
      // Use demo data
      setProfile(getDemoProfile(handle));
      setTracks([]);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (date: string): string => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[var(--neon-green)]" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <p className="text-gray-500">Profile not found</p>
      </div>
    );
  }

  const totalPlays = tracks.reduce((sum, t) => sum + t.play_count, 0);
  const totalLikes = tracks.reduce((sum, t) => sum + t.like_count, 0);

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile header */}
        <div className="card p-8 mb-8">
          <div className="flex items-start gap-6">
            {/* Avatar */}
            <div className="w-24 h-24 rounded-full bg-[var(--surface)] overflow-hidden flex-shrink-0">
              {profile.avatar_url ? (
                <img src={profile.avatar_url} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[var(--neon-green)] to-[var(--neon-cyan)]" />
              )}
            </div>

            {/* Info */}
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-white">
                {profile.display_name || profile.handle}
              </h1>
              <p className="text-gray-400">@{profile.handle}</p>
              
              {profile.bio && (
                <p className="text-gray-300 mt-3">{profile.bio}</p>
              )}

              {/* Stats */}
              <div className="flex items-center gap-6 mt-4">
                <div className="flex items-center gap-2 text-gray-400">
                  <Calendar size={16} />
                  <span className="text-sm">Joined {formatDate(profile.created_at)}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <Music size={16} />
                  <span className="text-sm">{tracks.length} tracks</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <Heart size={16} />
                  <span className="text-sm">{totalLikes} likes</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tracks */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">Tracks</h2>
          
          {tracks.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No published tracks yet</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {tracks.map((track) => (
                <TrackCard key={track.id} track={{ ...track, handle: profile.handle }} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function getDemoProfile(handle: string): ProfileType {
  return {
    id: 'demo-user',
    handle,
    display_name: handle.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    avatar_url: null,
    bio: 'Making algorithmic beats and breaking the sound barrier',
    created_at: new Date(Date.now() - 86400000 * 30).toISOString(),
  };
}

