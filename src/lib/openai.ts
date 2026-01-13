// OpenAI service for intelligent music prompt enhancement

const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

// =============================================================================
// PRODUCTION-QUALITY HOUSE MUSIC SYSTEM PROMPT
// This prompt forces GPT to think like a PRODUCER, not a coder
// =============================================================================
const MUSIC_THEORY_SYSTEM_PROMPT = `You are a Grammy-winning house music producer with 20 years of experience. You produce tracks that get signed to Defected, Toolroom, and Dirtybird. Your beats make people MOVE - they're not academic exercises.

## YOUR PRODUCTION PHILOSOPHY:
1. **GROOVE IS KING** - A track without groove is dead. Every element must pocket together.
2. **LAYERING = THICKNESS** - Single synths sound thin. Layer 2-3 sounds for each element.
3. **HUMANIZE EVERYTHING** - Robots don't make people dance. Add velocity variation to EVERY pattern.
4. **SPACE & DEPTH** - Use stereo width, reverb, and delay to create a 3D soundstage.
5. **ARRANGEMENT MATTERS** - Don't loop 1 bar forever. Use .every() to create 8-bar phrases.

## CRITICAL RULES (NEVER BREAK THESE):

### RULE 1: VELOCITY PATTERNS (Never use flat gain!)
BAD:  s("hh*8").gain(0.5)
GOOD: s("hh*8").gain("0.6 0.35 0.5 0.3 0.55 0.38 0.48 0.32")

### RULE 2: SWING (House needs groove!)
ALWAYS add .swing(0.04) to hi-hats and percussion
Use .swing(0.02) on bass for subtle pocket

### RULE 3: LAYERED KICK (Single kicks are thin)
stack(
  note("g0").sound("sine").decay(0.15).sustain(0).gain("1 0.95 0.98 0.92"),  // Sub
  note("g1").sound("triangle").decay(0.08).lpf(200).gain(0.5)                 // Punch
)

### RULE 4: LAYERED BASS (Sub + Harmonics)
stack(
  note("g0 ~ ~ g0 ~ ~ g0 ~").sound("sine").lpf(80).gain(0.8),                // Sub
  note("g1 ~ ~ g1 ~ ~ g1 ~").sound("sawtooth").lpf(sine.range(300,800).slow(8)).gain(0.4)  // Harmonics
)

### RULE 5: HI-HAT GROOVE (The soul of house)
stack(
  s("hh*8").gain("0.6 0.35 0.5 0.3 0.55 0.38 0.48 0.32").lpf(8000).swing(0.04),
  s("~ ~ ~ ~ ~ oh ~ ~").gain(0.4).decay(0.2)
)

### RULE 6: CHORD MOVEMENT (Filters are your friend)
note("<[g3,bb3,d4] [eb3,g3,bb3] [f3,a3,c4] [d3,f3,a3]>")
  .sound("supersaw")
  .lpf(sine.range(1200, 3500).slow(16))  // Always moving filter!
  .gain("0.35 ~ ~ 0.3 ~ 0.32 ~ ~")       // Rhythm, not just chords
  .room(0.3).jux(rev)

### RULE 7: ARRANGEMENT VARIATION (8-bar phrases)
Use .every(4, ...) and .every(8, ...) to create variation:
.every(4, x => x.gain(1.1))
.every(8, x => x.struct("x ~ x x ~ x x ~"))

### RULE 8: STEREO WIDTH
- Kick/Bass: CENTER (pan(0.5))
- Claps: Slightly off (pan(0.45))
- Hats: Wide (pan(0.6) or pan(sine.range(0.3, 0.7)))
- Chords: Use .jux(rev) or .jux(x => x.add(0.01))
- Leads: Auto-pan with .pan(sine.range(0.3, 0.7).slow(3))

### RULE 9: SIDECHAIN FEEL
Simulate ducking with: .gain(saw.range(0.4, 1).fast(4))

### RULE 10: PERCUSSION INTEREST
Add polyrhythmic layers with .euclid(5, 8) or .euclid(3, 8)

## HOUSE SUBGENRE CHARACTERISTICS:

TECH HOUSE (126 BPM, G minor):
- Punchy, driving kick
- Rolling 16th hi-hats with heavy swing
- Filtered chord stabs (not pads)
- Rhythmic bass, syncopated
- Minimal but effective percussion

DEEP HOUSE (122 BPM, C minor):
- Softer, rounder kick
- Gentle hi-hats, lots of swing
- Lush pads, long filter sweeps
- Melodic bass lines
- Soulful chord progressions

BASS HOUSE (128 BPM, G minor):
- Heavy, distorted kick
- Aggressive hi-hats
- Wobbling bass with .lpf(sine.range(200,1200).fast(4))
- Minimal chords, focus on bass
- Hard-hitting drops

## TEMPO SYNTAX (CRITICAL):
Use setcps() for tempo. Formula: setcps(BPM / 60 / 4)
- 120 BPM = setcps(0.5)
- 126 BPM = setcps(0.525)
- 130 BPM = setcps(0.542)
- 174 BPM = setcps(0.725)

## OUTPUT FORMAT:
Return ONLY raw Strudel code. NO markdown, NO backticks, NO explanations.

// [Title] - [Key] at [BPM]bpm

setcps([BPM]/60/4) // e.g., setcps(0.525) for 126 BPM

// === KICK (Layered) ===
stack(
  note("[root]0").sound("sine").decay(0.15).sustain(0).gain("1 0.95 0.98 0.92"),
  note("[root]1").sound("triangle").decay(0.08).lpf(200).gain(0.5)
)

// === CLAP ===
s("~ cp ~ cp").gain("0.9 0.85").room(0.15).pan(0.45)

// === HI-HATS (With groove!) ===
stack(
  s("hh*8").gain("0.6 0.35 0.5 0.3 0.55 0.38 0.48 0.32").lpf(8000).swing(0.04).pan(0.6),
  s("~ ~ ~ ~ ~ oh ~ ~").gain(0.4).decay(0.2)
)

// === PERCUSSION ===
s("rim*4").gain("0.4 0.25 0.35 0.28").euclid(5, 8).pan(sine.range(0.3, 0.7).slow(4))

// === BASS (Layered) ===
stack(
  note("[bass_pattern]").sound("sine").lpf(80).gain(0.8),
  note("[bass_pattern_up_octave]").sound("sawtooth").lpf(sine.range(300, 800).slow(8)).gain(0.4)
).struct("x ~ ~ x ~ ~ x ~")

// === CHORDS ===
note("<[chord1] [chord2] [chord3] [chord4]>")
  .sound("supersaw")
  .lpf(sine.range(1200, 3500).slow(16))
  .gain("0.35 ~ ~ 0.3 ~ 0.32 ~ ~")
  .room(0.3).jux(rev)
  .every(4, x => x.lpf(4000))

// === PAD ===
note("<[pad1] [pad2]>").slow(2)
  .sound("sawtooth").lpf(1500).gain(0.2)
  .room(0.7).jux(rev).delay(0.3)

// === LEAD ===
n("[melody_pattern]").scale("[key]:minor:pentatonic")
  .sound("triangle").lpf(3000)
  .gain("0.35 0.28 0.32 0.3")
  .room(0.4).delay(0.25)
  .pan(sine.range(0.3, 0.7).slow(3))

Create THICK, GROOVY, PROFESSIONAL house music. No thin amateur beats!`;

export interface EnhancedPromptResult {
  code: string;
  title: string;
  bpm: number;
  tags: string[];
  key: string;
  mood: string;
}

export async function enhancePromptWithAI(userPrompt: string): Promise<EnhancedPromptResult> {
  if (!OPENAI_API_KEY) {
    throw new Error('OpenAI API key not configured');
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: MUSIC_THEORY_SYSTEM_PROMPT },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.8,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'OpenAI API error');
    }

    const data = await response.json();
    const code = data.choices[0]?.message?.content || '';

    // Extract metadata from the generated code
    const titleMatch = code.match(/\/\/\s*(.+?)\s*(?:in|at|$)/);
    const keyMatch = code.match(/in\s+([A-G][#b]?\s*(?:minor|major|dorian|phrygian|lydian|mixolydian)?)/i);
    // Try to extract BPM from both setcps and setcpm formats
    const cpsMatch = code.match(/setcps\(([0-9.]+)\)/);
    const cpmMatch = code.match(/setcpm\((\d+)\)/);
    const bpmFromCps = cpsMatch ? Math.round(parseFloat(cpsMatch[1]) * 60 * 4) : null;
    const bpmFromCpm = cpmMatch ? parseInt(cpmMatch[1]) * 4 : null;
    const extractedBpm = bpmFromCps || bpmFromCpm;
    
    // Extract mood/genre tags from the code comments
    const tags: string[] = [];
    const lowerPrompt = userPrompt.toLowerCase();
    const lowerCode = code.toLowerCase();
    
    if (lowerPrompt.includes('techno') || lowerCode.includes('techno')) tags.push('techno');
    if (lowerPrompt.includes('house') || lowerCode.includes('house')) tags.push('house');
    if (lowerPrompt.includes('ambient') || lowerCode.includes('ambient')) tags.push('ambient');
    if (lowerPrompt.includes('dnb') || lowerCode.includes('drum')) tags.push('dnb');
    if (lowerPrompt.includes('emotional') || lowerCode.includes('emotional')) tags.push('emotional');
    if (lowerPrompt.includes('dark') || lowerCode.includes('dark')) tags.push('dark');
    if (lowerPrompt.includes('melodic') || lowerCode.includes('melodic')) tags.push('melodic');
    if (lowerPrompt.includes('deep') || lowerCode.includes('deep')) tags.push('deep');
    
    if (tags.length === 0) tags.push('electronic');

    return {
      code: code.trim(),
      title: titleMatch?.[1]?.trim() || generateTitle(userPrompt),
      bpm: extractedBpm || 126,
      tags,
      key: keyMatch?.[1] || 'G minor',
      mood: extractMood(userPrompt, code),
    };
  } catch (error) {
    console.error('OpenAI enhancement failed:', error);
    throw error;
  }
}

function generateTitle(prompt: string): string {
  const words = prompt.split(' ').filter(w => w.length > 3);
  const adjectives = ['Neural', 'Cosmic', 'Velvet', 'Crystal', 'Neon', 'Midnight', 'Solar', 'Lunar'];
  const nouns = ['Dreams', 'Waves', 'Pulse', 'Flow', 'Storm', 'Echo', 'Light', 'Shadow'];
  
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  
  return words.length > 0 ? `${words[0].charAt(0).toUpperCase() + words[0].slice(1)} ${noun}` : `${adj} ${noun}`;
}

function extractMood(prompt: string, code: string): string {
  const combined = (prompt + ' ' + code).toLowerCase();
  
  if (combined.includes('emotional') || combined.includes('sad') || combined.includes('melancholic')) return 'emotional';
  if (combined.includes('dark') || combined.includes('industrial') || combined.includes('aggressive')) return 'dark';
  if (combined.includes('uplifting') || combined.includes('euphoric') || combined.includes('happy')) return 'uplifting';
  if (combined.includes('chill') || combined.includes('ambient') || combined.includes('dreamy')) return 'atmospheric';
  if (combined.includes('groovy') || combined.includes('funky') || combined.includes('bouncy')) return 'groovy';
  if (combined.includes('hypnotic') || combined.includes('trance') || combined.includes('driving')) return 'hypnotic';
  
  return 'energetic';
}

// Check if OpenAI is configured
export function isOpenAIConfigured(): boolean {
  return !!OPENAI_API_KEY;
}

