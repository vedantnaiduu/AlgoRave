import { useEffect, useRef, useCallback } from 'react';
import { usePlayerStore } from '../../stores/playerStore';
import { 
  initStrudel, 
  evaluate, 
  stop as stopStrudel, 
  getWaveformData, 
  isReady 
} from '../../lib/strudel';

// Global state
let isInitialized = false;
let waveformInterval: number | null = null;

export function StrudelSandbox() {
  const initRef = useRef(false);
  const { setPlaying, setLoading, setWaveformData, setError } = usePlayerStore();

  // Initialize Strudel on mount
  useEffect(() => {
    if (initRef.current) return;
    initRef.current = true;

    const init = async () => {
      try {
        setLoading(true);
        await initStrudel();
        isInitialized = true;
        setLoading(false);
        console.log('🎵 Real Strudel initialized!');
      } catch (err) {
        console.error('Failed to initialize Strudel:', err);
        setError(err instanceof Error ? err.message : 'Failed to initialize audio');
        setLoading(false);
      }
    };

    init();

    return () => {
      if (waveformInterval) {
        clearInterval(waveformInterval);
      }
    };
  }, [setLoading, setError]);

  return null; // This is a non-visual component
}

// Play code using real Strudel
export async function playCode(code: string): Promise<void> {
  const store = usePlayerStore.getState();
  
  try {
    // Stop any existing playback
    stopStrudel();
    store.setPlaying(false);
    
    // Small delay to ensure clean stop
    await new Promise(resolve => setTimeout(resolve, 50));
    
    store.setLoading(true);
    store.setError(null);
    
    // Initialize if not ready
    if (!isReady()) {
      await initStrudel();
      isInitialized = true;
    }
    
    // Evaluate and play the code
    const result = await evaluate(code);
    
    if (result.success) {
      store.setPlaying(true);
      store.setLoading(false);
      
      // Start waveform capture
      startWaveformCapture();
      
      console.log('🎵 Playing with real Strudel!');
    } else {
      store.setError(result.error || 'Unknown error');
      store.setLoading(false);
      store.setPlaying(false);
    }
  } catch (err) {
    console.error('Playback error:', err);
    store.setError(err instanceof Error ? err.message : 'Playback failed');
    store.setLoading(false);
    store.setPlaying(false);
  }
}

// Stop playback
export function stopPlayback(): void {
  stopStrudel();
  stopWaveformCapture();
  
  const store = usePlayerStore.getState();
  store.setPlaying(false);
  store.setWaveformData(null);
}

// Set BPM (cycles per minute)
export function setSandboxBpm(bpm: number): void {
  // BPM is typically set in the code itself via setcpm()
  console.log('Setting BPM:', bpm);
}

// Check if ready
export function isSandboxReady(): boolean {
  return isInitialized && isReady();
}

// Waveform capture
function startWaveformCapture(): void {
  if (waveformInterval) {
    clearInterval(waveformInterval);
  }
  
  waveformInterval = window.setInterval(() => {
    const data = getWaveformData();
    if (data) {
      usePlayerStore.getState().setWaveformData(data);
    }
  }, 50); // 20fps
}

function stopWaveformCapture(): void {
  if (waveformInterval) {
    clearInterval(waveformInterval);
    waveformInterval = null;
  }
}
