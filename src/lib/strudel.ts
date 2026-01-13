/**
 * Real Strudel integration using official npm packages
 * This provides pattern evaluation, audio playback, and sample bank support
 * Reference: https://github.com/algorave-dave/samples for DJ_Dave's samples
 */

import { 
  initStrudel as initStrudelWeb,
  evaluate as strudelEvaluate,
  hush
} from '@strudel/web';

// Type definitions
export interface StrudelState {
  isPlaying: boolean;
  isReady: boolean;
  error: string | null;
}

// State
let isInitialized = false;
let isCurrentlyPlaying = false;

// Initialize Strudel with all necessary modules
export async function initStrudel(): Promise<void> {
  if (isInitialized) return;

  try {
    console.log('[Strudel] Initializing...');
    
    // Initialize using @strudel/web
    await initStrudelWeb();

    isInitialized = true;
    console.log('[Strudel] ✨ Initialized successfully!');
    console.log('[Strudel] Ready for DJ_Dave-style live coding!');
  } catch (err) {
    console.error('[Strudel] Initialization failed:', err);
    throw err;
  }
}

// Transform sample names to use synthesized equivalents when samples aren't loaded
function transformToSynthSounds(code: string): string {
  // Replace sample-based sounds with synthesized equivalents
  // bd (bass drum) -> use synthesized kick
  // sn (snare) -> use synthesized snare  
  // hh, hc (hi-hats) -> use noise-based synthesis
  // cp (clap) -> use noise burst
  
  // For now, return code as-is - sounds should work with @strudel/web
  // The samples are loaded lazily from the web
  return code;
}

// Evaluate and play Strudel code
export async function evaluate(code: string): Promise<{
  success: boolean;
  error?: string;
}> {
  try {
    if (!isInitialized) {
      await initStrudel();
    }

    console.log('[Strudel] Evaluating code...');
    
    // Transform code if needed
    const codeToEvaluate = transformToSynthSounds(code);
    
    // Use the @strudel/web evaluate function
    await strudelEvaluate(codeToEvaluate);
    isCurrentlyPlaying = true;
    
    console.log('[Strudel] Pattern started!');
    return { success: true };
  } catch (err) {
    console.error('[Strudel] Evaluation error:', err);
    return { 
      success: false, 
      error: err instanceof Error ? err.message : String(err) 
    };
  }
}

// Stop playback
export function stop(): void {
  try {
    hush();
    isCurrentlyPlaying = false;
    console.log('[Strudel] Stopped');
  } catch (err) {
    console.error('[Strudel] Stop error:', err);
  }
}

// Get waveform data for visualization
// Note: Real Strudel visualization requires more complex setup
export function getWaveformData(): { frequency: Uint8Array; timeDomain: Uint8Array } | null {
  // For now, return dummy data - real visualization needs analyser node setup
  return null;
}

// Check if Strudel is ready
export function isReady(): boolean {
  return isInitialized;
}

// Get current playback state
export function isPlaying(): boolean {
  return isCurrentlyPlaying;
}

// Set cycles per minute (tempo)
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function setCpm(_cpm: number): void {
  // CPM is typically set directly in the Strudel code via setcps(bpm/60/4)
  // This function is kept for API compatibility
}
