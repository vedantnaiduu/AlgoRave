import { create } from 'zustand';
import type { Track, WaveformData, GenerationOutput } from '../types';

interface PlayerStore {
  // Current playback state
  isPlaying: boolean;
  isLoading: boolean;
  currentCode: string;
  currentTrack: Track | null;
  bpm: number;
  waveformData: WaveformData | null;
  error: string | null;

  // Generation state
  generatedOutput: GenerationOutput | null;
  isGenerating: boolean;
  prompt: string;

  // Actions
  setPlaying: (playing: boolean) => void;
  setLoading: (loading: boolean) => void;
  setCode: (code: string) => void;
  setTrack: (track: Track | null) => void;
  setBpm: (bpm: number) => void;
  setWaveformData: (data: WaveformData | null) => void;
  setError: (error: string | null) => void;
  setGeneratedOutput: (output: GenerationOutput | null) => void;
  setGenerating: (generating: boolean) => void;
  setPrompt: (prompt: string) => void;
  reset: () => void;
}

const initialState = {
  isPlaying: false,
  isLoading: false,
  currentCode: '',
  currentTrack: null,
  bpm: 120,
  waveformData: null,
  error: null,
  generatedOutput: null,
  isGenerating: false,
  prompt: '',
};

export const usePlayerStore = create<PlayerStore>((set) => ({
  ...initialState,

  setPlaying: (isPlaying) => set({ isPlaying }),
  setLoading: (isLoading) => set({ isLoading }),
  setCode: (currentCode) => set({ currentCode }),
  setTrack: (currentTrack) => set({ currentTrack }),
  setBpm: (bpm) => set({ bpm }),
  setWaveformData: (waveformData) => set({ waveformData }),
  setError: (error) => set({ error }),
  setGeneratedOutput: (generatedOutput) => set({ generatedOutput }),
  setGenerating: (isGenerating) => set({ isGenerating }),
  setPrompt: (prompt) => set({ prompt }),
  reset: () => set(initialState),
}));

