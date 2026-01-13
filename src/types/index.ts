// Core types for ALGORAVE

export interface Track {
  id: string;
  user_id: string;
  title: string;
  code: string;
  bpm: number;
  tags: string[];
  instruments: string[];
  parent_id: string | null;
  visibility: 'public' | 'unlisted' | 'private';
  play_count: number;
  like_count: number;
  remix_count: number;
  created_at: string;
  published_at: string | null;
  // Joined fields
  profile?: Profile;
  parent?: Track;
  user_has_liked?: boolean;
  user_has_saved?: boolean;
}

export interface Profile {
  id: string;
  handle: string;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  created_at: string;
}

export interface Comment {
  id: string;
  user_id: string;
  track_id: string;
  body: string;
  created_at: string;
  profile?: Profile;
}

export interface Challenge {
  id: string;
  prompt: string;
  constraints: ChallengeConstraints;
  starts_at: string;
  ends_at: string;
}

export interface ChallengeConstraints {
  max_instruments?: number;
  required_tags?: string[];
  bpm_range?: [number, number];
}

export interface GenerationOutput {
  title: string;
  bpm: number;
  tags: string[];
  code: string;
  instruments: string[];
}

export interface MutationType {
  id: string;
  label: string;
  icon: string;
  description: string;
}

export const MUTATION_TYPES: MutationType[] = [
  { id: 'harder_kick', label: 'Harder Kick', icon: '💥', description: 'Punch up the kick drum' },
  { id: 'add_swing', label: 'Add Swing', icon: '🎷', description: 'Add groove and swing feel' },
  { id: 'busier_hats', label: 'Busier Hats', icon: '🎩', description: 'Double the hi-hat pattern' },
  { id: 'halftime', label: 'Halftime', icon: '🐢', description: 'Slow it down, half the BPM' },
  { id: 'add_bassline', label: 'Add Bass', icon: '🎸', description: 'Layer in a bass pattern' },
  { id: 'breakdown', label: 'Breakdown', icon: '💔', description: 'Strip to minimal elements' },
  { id: 'more_reverb', label: 'More Space', icon: '🌌', description: 'Add atmospheric reverb' },
  { id: 'glitchy', label: 'Glitch It', icon: '👾', description: 'Add stutter and glitch effects' },
];

export interface WaveformData {
  frequency: number[];
  timeDomain: number[];
}

export interface PlayerState {
  isPlaying: boolean;
  isLoading: boolean;
  currentCode: string | null;
  currentTrack: Track | null;
  bpm: number;
  waveformData: WaveformData | null;
  error: string | null;
}

export interface SandboxMessage {
  type: 'ready' | 'playing' | 'stopped' | 'error' | 'waveform' | 'pong';
  error?: string;
  frequency?: number[];
  timeDomain?: number[];
}

