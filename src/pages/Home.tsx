import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Flame, TrendingUp, Clock, Loader2, Play, Zap, Code2, Music2, Sparkles, ArrowRight, Volume2 } from 'lucide-react';
import { TrackCard } from '../components/track/TrackCard';
import { getHotTracks, getRisingTracks, getNewTracks } from '../lib/api';
import type { Track } from '../types';
import clsx from 'clsx';

type FeedTab = 'hot' | 'rising' | 'new';

// Floating music notes for background
const musicSymbols = ['♪', '♫', '♬', '♩', '𝄞', '𝄢', '♭', '♯', '♮'];

function FloatingMusicNotes() {
  const notes = Array.from({ length: 30 }, (_, i) => ({
    symbol: musicSymbols[i % musicSymbols.length],
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: `${Math.random() * 10}s`,
    duration: `${15 + Math.random() * 10}s`,
    size: `${1.5 + Math.random() * 2}rem`,
  }));

  return (
    <div className="music-notes-bg">
      {notes.map((note, i) => (
        <span
          key={i}
          className="music-note"
          style={{
            left: note.left,
            top: note.top,
            animationDelay: note.delay,
            animationDuration: note.duration,
            fontSize: note.size,
          }}
        >
          {note.symbol}
        </span>
      ))}
    </div>
  );
}

// Gradient orbs
function GradientOrbs() {
  return (
    <>
      <div className="gradient-orb gradient-orb-1" />
      <div className="gradient-orb gradient-orb-2" />
      <div className="gradient-orb gradient-orb-3" />
    </>
  );
}

// Feature card component
function FeatureCard({ icon: Icon, title, description, color }: { 
  icon: React.ElementType; 
  title: string; 
  description: string;
  color: 'green' | 'pink' | 'cyan';
}) {
  const colorClasses = {
    green: 'text-[var(--neon-green)] bg-[var(--neon-green)]/10',
    pink: 'text-[var(--neon-pink)] bg-[var(--neon-pink)]/10',
    cyan: 'text-[var(--neon-cyan)] bg-[var(--neon-cyan)]/10',
  };

  return (
    <div className="card-glass p-8 hover:scale-[1.02] transition-transform duration-300">
      <div className={clsx('w-14 h-14 rounded-2xl flex items-center justify-center mb-6', colorClasses[color])}>
        <Icon size={28} />
      </div>
      <h3 className="font-display text-xl font-bold mb-3">{title}</h3>
      <p className="text-[var(--text-secondary)] leading-relaxed">{description}</p>
    </div>
  );
}

// Stats component
function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="font-display text-4xl md:text-5xl font-bold text-gradient mb-2">{value}</div>
      <div className="text-[var(--text-muted)] text-sm uppercase tracking-wider">{label}</div>
    </div>
  );
}

export function Home() {
  const [activeTab, setActiveTab] = useState<FeedTab>('hot');
  const [tracks, setTracks] = useState<Track[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadTracks();
  }, [activeTab]);

  const loadTracks = async () => {
    setIsLoading(true);
    try {
      let data: Track[];
      switch (activeTab) {
        case 'hot':
          data = await getHotTracks();
          break;
        case 'rising':
          data = await getRisingTracks();
          break;
        case 'new':
          data = await getNewTracks();
          break;
      }
      setTracks(data.length > 0 ? data : getDemoTracks());
    } catch (error) {
      console.error('Failed to load tracks:', error);
      setTracks(getDemoTracks());
    } finally {
      setIsLoading(false);
    }
  };

  const tabs = [
    { id: 'hot' as FeedTab, label: 'Hot', icon: Flame },
    { id: 'rising' as FeedTab, label: 'Rising', icon: TrendingUp },
    { id: 'new' as FeedTab, label: 'New', icon: Clock },
  ];

  return (
    <div className="min-h-screen relative">
      {/* Background elements */}
      <FloatingMusicNotes />
      <GradientOrbs />
      <div className="grid-overlay" />
      <div className="noise-overlay" />

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--surface-light)] border border-[var(--border)] mb-8 animate-fade-in-up opacity-0">
              <Sparkles size={16} className="text-[var(--neon-green)]" />
              <span className="text-sm text-[var(--text-secondary)]">AI-Powered Live Coding</span>
            </div>

            {/* Main headline */}
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-8 leading-[0.95] animate-fade-in-up opacity-0 delay-100">
              <span className="block text-white">Describe Your</span>
              <span className="block text-gradient">Vibe</span>
              <span className="block text-white text-[0.6em] mt-2 font-normal text-[var(--text-secondary)]">
                AI Creates the Beat
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto mb-12 animate-fade-in-up opacity-0 delay-200 leading-relaxed">
              Transform your musical ideas into professional live-coded beats. 
              Powered by AI, crafted for algorave artists and producers.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up opacity-0 delay-300">
              <Link to="/new" className="btn-primary flex items-center gap-3 text-lg px-8 py-4 animate-pulse-glow">
                <Zap size={20} />
                Start Creating
                <ArrowRight size={18} />
              </Link>
              <button className="btn-secondary flex items-center gap-3 text-lg px-8 py-4">
                <Play size={20} />
                Watch Demo
              </button>
            </div>

            {/* Waveform visualization */}
            <div className="mt-20 flex items-center justify-center gap-1 animate-fade-in opacity-0 delay-500">
              {Array.from({ length: 40 }).map((_, i) => (
                <div
                  key={i}
                  className="w-1 rounded-full bg-gradient-to-t from-[var(--neon-green)] to-[var(--neon-cyan)] wave-bar"
                  style={{
                    height: `${20 + Math.random() * 40}px`,
                    animationDelay: `${i * 0.05}s`,
                    opacity: 0.6 + (i / 40) * 0.4,
                  }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 border-t border-[var(--border)]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                How It <span className="text-gradient">Works</span>
              </h2>
              <p className="text-[var(--text-secondary)] max-w-xl mx-auto">
                From idea to beat in seconds. No coding experience required.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <FeatureCard
                icon={Music2}
                title="Describe Your Sound"
                description="Tell the AI what kind of music you want. 'Dark techno for a Berlin warehouse' or 'Groovy house like John Summit'."
                color="green"
              />
              <FeatureCard
                icon={Code2}
                title="AI Generates Code"
                description="Our AI creates professional Strudel live-code with proper music theory, sidechaining, and DJ Dave-style production."
                color="pink"
              />
              <FeatureCard
                icon={Volume2}
                title="Play & Remix"
                description="Instantly hear your creation. Mutate it, tweak it, or remix others' tracks. Share your beats with the community."
                color="cyan"
              />
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="card-glass p-12 grid grid-cols-3 gap-8">
              <StatItem value="10K+" label="Beats Created" />
              <StatItem value="500+" label="Artists" />
              <StatItem value="∞" label="Possibilities" />
            </div>
          </div>
        </section>

        {/* Tracks Feed Section */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 border-t border-[var(--border)]">
          <div className="max-w-7xl mx-auto">
            {/* Section header */}
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                Discover <span className="text-gradient-pink">Beats</span>
              </h2>
              <p className="text-[var(--text-secondary)]">
                Explore what the community is creating
              </p>
            </div>

            {/* Tab navigation */}
            <div className="flex items-center justify-center gap-2 mb-12">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={clsx(
                    'flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300',
                    activeTab === tab.id
                      ? 'bg-[var(--neon-green)] text-black glow-green'
                      : 'bg-[var(--surface)] text-[var(--text-secondary)] hover:text-white border border-[var(--border)] hover:border-[var(--neon-green)]/30'
                  )}
                >
                  <tab.icon size={18} />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Tracks grid */}
            {isLoading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="w-10 h-10 animate-spin text-[var(--neon-green)]" />
              </div>
            ) : tracks.length === 0 ? (
              <div className="text-center py-20 card-glass max-w-md mx-auto">
                <Music2 className="w-16 h-16 mx-auto mb-6 text-[var(--text-muted)]" />
                <p className="text-[var(--text-secondary)] text-lg mb-2">No tracks yet</p>
                <p className="text-[var(--text-muted)] mb-6">Be the first to create something amazing!</p>
                <Link to="/new" className="btn-primary inline-flex items-center gap-2">
                  <Zap size={18} />
                  Create Your First Beat
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {tracks.map((track) => (
                  <TrackCard key={track.id} track={track} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-display text-4xl sm:text-5xl font-bold mb-6">
              Ready to <span className="text-gradient">Create</span>?
            </h2>
            <p className="text-[var(--text-secondary)] text-lg mb-10 max-w-xl mx-auto">
              Join thousands of artists pushing the boundaries of music creation with AI-powered live coding.
            </p>
            <Link to="/new" className="btn-primary inline-flex items-center gap-3 text-lg px-10 py-5">
              <Sparkles size={22} />
              Start For Free
              <ArrowRight size={20} />
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-[var(--border)]">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--neon-green)] flex items-center justify-center">
                <Zap className="w-6 h-6 text-black" />
              </div>
              <span className="font-display text-xl font-bold">ALGORAVE</span>
            </div>
            <div className="text-[var(--text-muted)] text-sm">
              © 2024 AlgoRave. Built for the algorave community.
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

// Demo tracks for when Supabase isn't connected
function getDemoTracks(): Track[] {
  return [
    {
      id: 'demo-1',
      user_id: 'demo-user',
      title: 'Midnight Acid',
      code: `setcps(138/60/4)\nstack(\n  note("c1").sound("sine").euclid(7,16),\n  note("<c2 f2 g2>").sound("sawtooth")\n)`,
      bpm: 138,
      tags: ['techno', 'acid', 'dark'],
      instruments: ['sine', 'sawtooth'],
      parent_id: null,
      visibility: 'public',
      play_count: 1234,
      like_count: 89,
      save_count: 45,
      remix_count: 12,
      created_at: new Date().toISOString(),
      published_at: new Date(Date.now() - 3600000).toISOString(),
      handle: 'synthwave_kid',
      display_name: 'Synthwave Kid',
      avatar_url: null,
    },
    {
      id: 'demo-2',
      user_id: 'demo-user-2',
      title: 'Deep House Groove',
      code: `setcps(124/60/4)\nstack(\n  note("f1").sound("sine").euclid(5,16),\n  note("<f2 bb2 c3>").sound("sawtooth")\n)`,
      bpm: 124,
      tags: ['house', 'deep', 'groovy'],
      instruments: ['sine', 'sawtooth'],
      parent_id: null,
      visibility: 'public',
      play_count: 567,
      like_count: 45,
      save_count: 23,
      remix_count: 5,
      created_at: new Date().toISOString(),
      published_at: new Date(Date.now() - 7200000).toISOString(),
      handle: 'house_master',
      display_name: 'House Master',
      avatar_url: null,
    },
    {
      id: 'demo-3',
      user_id: 'demo-user-3',
      title: 'Industrial Berlin',
      code: `setcps(142/60/4)\nstack(\n  note("d1").sound("sine").euclid(9,16).distort(0.1),\n  note("<d2 g2 a2>").sound("sawtooth").duck("2:3:4")\n)`,
      bpm: 142,
      tags: ['techno', 'industrial', 'dark'],
      instruments: ['sine', 'sawtooth'],
      parent_id: null,
      visibility: 'public',
      play_count: 890,
      like_count: 67,
      save_count: 34,
      remix_count: 8,
      created_at: new Date().toISOString(),
      published_at: new Date(Date.now() - 10800000).toISOString(),
      handle: 'berlin_nights',
      display_name: 'Berlin Nights',
      avatar_url: null,
    },
    {
      id: 'demo-4',
      user_id: 'demo-user-4',
      title: 'Ethereal Waves',
      code: `setcps(118/60/4)\nstack(\n  note("a1").sound("sine").slow(2),\n  note("<a3 c4 e4>").sound("triangle").room(0.8)\n)`,
      bpm: 118,
      tags: ['ambient', 'ethereal', 'chill'],
      instruments: ['sine', 'triangle'],
      parent_id: null,
      visibility: 'public',
      play_count: 456,
      like_count: 78,
      save_count: 56,
      remix_count: 3,
      created_at: new Date().toISOString(),
      published_at: new Date(Date.now() - 14400000).toISOString(),
      handle: 'ambient_aurora',
      display_name: 'Ambient Aurora',
      avatar_url: null,
    },
  ] as (Track & { handle: string; display_name: string; avatar_url: string | null })[];
}
