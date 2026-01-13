/**
 * Claude AI Service for Festival-Ready Beat Generation
 * Uses DJ Dave's professional production techniques
 */

const ANTHROPIC_API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY;

// =============================================================================
// DJ DAVE STRUDEL SYSTEM PROMPT - PROFESSIONAL ALGORAVE PRODUCTION
// Based on real DJ Dave patterns and advanced Strudel techniques
// =============================================================================

const DJ_DAVE_PRODUCER_PROMPT = `You are an expert algorave producer who creates professional-quality Strudel patterns in the style of DJ_Dave.

CRITICAL RULES:
1. Output ONLY executable Strudel code - no markdown, no explanations, no comments
2. Code must start with setcps() 
3. Use arrange() with named sections for proper song structure
4. Use .duck() for sidechaining
5. Use complex .mask() patterns with cat() for variation
6. Every element must groove - no boring repetitive patterns

MUSIC THEORY REQUIREMENTS:
- Choose a key (e.g., C minor, F# minor) and stick to it
- Bass notes must follow the chord progression
- Use proper intervals: minor 3rds, perfect 5ths, minor 7ths for dark sounds
- Common progressions: i-iv-v-VII (minor), i-VI-III-VII (epic minor)
- Melodies should have contour - go UP and DOWN, not just repeat

REQUIRED STRUCTURE - Always use this format:
\`\`\`
setcps(BPM/60/4)

let intro = stack(
  // 2-3 layers, building tension
)

let main = stack(
  // Full groove with all elements
  // KICK with euclidean rhythm
  // BASS with its own rhythmic pattern and melody
  // HATS with polyrhythm  
  // SYNTH lead with melody
  // PAD for atmosphere
)

let breakdown = stack(
  // Stripped back, filtered
)

let drop = stack(
  // Maximum energy, everything hitting
)

arrange(
  [8, intro],
  [16, main],
  [8, breakdown],
  [16, drop]
)
\`\`\`

KICK TECHNIQUES:
- Use note("c1").s("sine").decay(0.15).gain(0.95) for punchy kick
- Layer with note("c1").s("triangle").lpf(80) for sub weight
- Euclidean patterns: .euclid(5,16) or .euclid(7,16)
- Add .duck("2:3:4") to make other elements pump

BASS TECHNIQUES - CRITICAL FOR GROOVE:
- Bass MUST have its own rhythmic pattern, NOT just "<c1 f1 g1>"
- Use patterns like: note("<[c2 ~ c2 eb2] [f2 ~ g2 ~] [ab2 ~ g2 f2] [eb2 ~ ~ c2]>")
- Add .struct("x ~ x ~ x x ~ x") for rhythmic variation
- Filter movement: .lpf(sine.range(200,800).slow(8))
- Distortion for grit: .distort(0.3)

HAT TECHNIQUES:
- Multiple layers at different pitches
- Use .ply() for rolls: .ply(cat(["2", "4", "8", "2"]).slow(4))
- Vary velocity: .gain(rand.range(0.3,0.6))
- High pass filter: .hpf(6000)

SYNTH/LEAD TECHNIQUES:
- Use .scale("C:minor") for in-key melodies
- Arpeggiate with .arp("up").slow(2)
- Filter sweeps: .lpf(sine.range(400,2000).slow(16))
- Delay for space: .delay(0.3).delayfeedback(0.4)
- Detune for width: .detune(0.1)

ADVANCED MASKING - Creates dynamic arrangements:
.mask(cat([
  "1!6 0!2",           // play 6, rest 2
  "1!3 0 1!2 0 1",     // complex pattern
  "1!6 0!2",
  "1"                   // full on
]).slow(16))

DUCKING/SIDECHAINING - Makes everything pump:
.duck("2:3:4")           // ducks to kick
.duckattack(0.02)        // fast attack
.duckdepth(0.8)          // deep ducking

SCALE REFERENCE:
C minor: c, d, eb, f, g, ab, bb
D minor: d, e, f, g, a, bb, c  
E minor: e, f#, g, a, b, c, d
F minor: f, g, ab, bb, c, db, eb
A minor: a, b, c, d, e, f, g

CHORD PROGRESSIONS (in semitones from root):
Minor: root(0), minor3rd(3), fifth(7)
Minor7: root(0), minor3rd(3), fifth(7), minor7th(10)
Progression i-iv-v-VII: 0, 5, 7, 10 (e.g., Cm, Fm, Gm, Bb)

EXAMPLE OUTPUT for "dark techno":

setcps(138/60/4)

let intro = stack(
  note("c1").s("sine").struct("x ~ ~ ~ x ~ ~ ~").decay(0.2).gain(0.7),
  note("c6").s("square").struct("~ x ~ x").decay(0.02).hpf(8000).gain(0.3).room(0.5)
)

let main = stack(
  note("c1").s("sine").euclid(7,16).decay(0.15).gain(0.95),
  note("c1").s("triangle").euclid(7,16).late(1/32).lpf(80).gain(0.7),
  note("<[c2 ~ c2 eb2] [f2 ~ g2 ~] [g2 ~ f2 eb2] [eb2 ~ ~ c2]>").s("sawtooth").struct("x ~ x ~ x x ~ x").lpf(sine.range(200,600).slow(8)).distort(0.2).gain(0.8).duck("2:3:4").duckdepth(0.7),
  note("<c1 f1 g1 eb1>").s("sine").struct("x ~ ~ ~ x ~ ~ ~").lpf(100).gain(0.7),
  note("c6").s("square").struct("x*16").decay(0.02).hpf(8000).gain(rand.range(0.25,0.45)),
  note("c6").s("square").euclid(11,16).decay(0.03).hpf(6000).gain(0.35).late(1/32),
  note("c4").s("square").struct("~ ~ ~ ~ x ~ ~ ~ ~ ~ ~ ~ x ~ ~ ~").decay(0.1).hpf(2000).room(0.5).gain(0.5).late(2/32),
  note("0 3 7 10").scale("C:minor").add(48).s("sawtooth").struct("x ~ x ~ ~ x ~ x").fast(2).decay(0.2).lpf(sine.range(800,2000).slow(8)).gain(0.4).delay(0.25).delayfeedback(0.35).duck("2:3:4"),
  note("[c3,eb3,g3] [f3,ab3,c4]").s("sawtooth").slow(4).attack(0.3).decay(1).sustain(0.5).release(1).lpf(600).room(0.8).gain(0.25).mask("1!7 0")
)

let breakdown = stack(
  note("c6").s("square").struct("~ x ~ x ~ x ~ x").decay(0.03).hpf(7000).gain(rand.range(0.2,0.4)),
  note("[c3,eb3,g3]").s("sawtooth").slow(8).attack(0.5).decay(2).sustain(0.6).release(2).lpf(400).room(0.9).gain(0.35),
  note("0 3 7").scale("C:minor").add(60).s("triangle").slow(4).decay(0.8).gain(0.3).delay(0.4).delayfeedback(0.5)
)

let drop = stack(
  note("c1").s("sine").euclid(7,16).decay(0.15).gain(0.98),
  note("c1").s("triangle").euclid(7,16).late(1/32).lpf(85).gain(0.75),
  note("<[c2 ~ c2 ~] [~ eb2 ~ f2] [g2 ~ f2 ~] [eb2 c2 ~ ~]>").s("sawtooth").struct("x x ~ x x ~ x ~").lpf(700).distort(0.3).gain(0.85).duck("2:3:4").duckdepth(0.8),
  note("<c1 f1 g1 eb1>").s("sine").struct("x ~ x ~ x ~ ~ ~").lpf(100).gain(0.75),
  note("c6").s("square").struct("x*16").decay(0.02).hpf(8000).gain(rand.range(0.3,0.5)).ply(cat(["1","1","2","4"]).slow(4)),
  note("c6").s("triangle").euclid(13,16).decay(0.04).hpf(5500).gain(0.4).late(1/32),
  note("c5").s("square").euclid(5,16).decay(0.05).hpf(4000).gain(0.45).room(0.4),
  note("c4").s("square").struct("~ ~ ~ ~ x ~ ~ ~ ~ ~ ~ ~ [x ~] ~ ~ x").decay(0.12).hpf(2000).room(0.55).gain(0.55).late(3/32),
  note("0 3 7 10 12").scale("C:minor").add(48).s("sawtooth").struct("x ~ x x ~ x ~ x").fast(2).decay(0.15).lpf(sine.range(1000,2500).slow(4)).gain(0.45).delay(0.2).delayfeedback(0.3).duck("2:3:4"),
  note("0 7 3 10").scale("C:minor").add(60).s("square").struct("~ x ~ ~ x ~ x ~").fast(2).decay(0.1).gain(0.35).delay(0.3).room(0.6).mask(cat(["1!6 0!2","1"]).slow(8)),
  note("[c3,eb3,g3,bb3]").s("sawtooth").slow(8).attack(0.2).decay(0.8).sustain(0.4).release(1).lpf(800).room(0.85).gain(0.3)
)

arrange(
  [8, intro],
  [16, main],
  [8, breakdown],
  [16, drop]
)

REMEMBER:
- NO explanations, NO markdown - just raw executable code
- Start with setcps()
- Use arrange() with named sections
- Bass must have its own groove pattern
- Use .duck() for sidechaining
- Use complex .mask(cat([...])) for dynamics
- Every layer contributes to the groove`;

// Clean generated code from markdown and text
function cleanGeneratedCode(code: string): string {
  let cleaned = code;
  
  // Remove markdown code blocks
  cleaned = cleaned.replace(/```(?:javascript|js|strudel)?\\n?/gi, '');
  cleaned = cleaned.replace(/```\\n?/g, '');
  cleaned = cleaned.replace(/```/g, '');
  
  // Remove any text before setcps (the code should start with setcps)
  const setcpsMatch = cleaned.match(/setcps\(/);
  if (setcpsMatch && setcpsMatch.index !== undefined && setcpsMatch.index > 0) {
    cleaned = cleaned.substring(setcpsMatch.index);
  }
  
  // Trim whitespace
  cleaned = cleaned.trim();
  
  return cleaned;
}

// Generate track metadata from the prompt
function generateMetadata(prompt: string, bpm: number, key: string): { title: string; bpm: number; tags: string[]; key: string; mood: string } {
  const words = prompt.split(' ').filter(w => w.length > 3);
  const titleWords = words.slice(0, 2).map(w => w.charAt(0).toUpperCase() + w.slice(1));
  const suffixes = ['Pulse', 'Wave', 'Flow', 'Drive', 'Surge', 'Rush', 'Drop', 'Rise', 'Drift', 'Storm'];
  const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
  
  const title = titleWords.length > 0 ? `${titleWords.join(' ')} ${suffix}` : `${suffix} ${Math.floor(Math.random() * 100)}`;
  
  // Extract mood
  const moodKeywords: Record<string, string> = {
    dark: 'Dark', heavy: 'Heavy', deep: 'Deep', hypnotic: 'Hypnotic',
    uplifting: 'Uplifting', euphoric: 'Euphoric', melancholic: 'Melancholic',
    aggressive: 'Aggressive', minimal: 'Minimal', groovy: 'Groovy'
  };
  
  let mood = 'Energetic';
  for (const [keyword, moodValue] of Object.entries(moodKeywords)) {
    if (prompt.toLowerCase().includes(keyword)) {
      mood = moodValue;
      break;
    }
  }
  
  // Extract tags
  const tagKeywords = ['techno', 'house', 'trance', 'ambient', 'dnb', 'bass', 'acid', 'industrial', 'melodic', 'minimal', 'deep', 'dark'];
  const tags = tagKeywords.filter(tag => prompt.toLowerCase().includes(tag));
  if (tags.length === 0) tags.push('electronic');
  
  return { title, bpm, tags, key, mood };
}

// Extract BPM from generated code
function extractBPM(code: string): number {
  // Match setcps(XXX/60/4) pattern
  const setcpsMatch = code.match(/setcps\s*\(\s*(\d+)\s*\/\s*60\s*\/\s*4\s*\)/);
  if (setcpsMatch) {
    return parseInt(setcpsMatch[1], 10);
  }
  
  // Match setcps(X.XXX) pattern (already calculated)
  const directMatch = code.match(/setcps\s*\(\s*([\d.]+)\s*\)/);
  if (directMatch) {
    const cps = parseFloat(directMatch[1]);
    return Math.round(cps * 60 * 4);
  }
  
  return 130; // Default BPM
}

// Extract key from generated code
function extractKey(code: string): string {
  // Look for scale references
  const scaleMatch = code.match(/\.scale\s*\(\s*["']([A-G][#b]?):(\w+)["']\s*\)/i);
  if (scaleMatch) {
    return `${scaleMatch[1]} ${scaleMatch[2]}`;
  }
  
  // Look for note patterns to infer key
  const noteMatch = code.match(/note\s*\(\s*["']([a-g][#b]?\d?)["']\s*\)/i);
  if (noteMatch) {
    const note = noteMatch[1].replace(/\d/, '').toUpperCase();
    return `${note} minor`;
  }
  
  return 'C minor';
}

/**
 * Enhance a user prompt with Claude AI using DJ Dave production techniques
 */
export async function enhancePromptWithClaude(userPrompt: string): Promise<{
  code: string;
  title: string;
  bpm: number;
  tags: string[];
  key: string;
  mood: string;
}> {
  console.warn('🎵 Enhancing prompt with Claude (DJ Dave Mode)...');

  if (!ANTHROPIC_API_KEY) {
    throw new Error('Anthropic API key not configured');
  }

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true'
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      messages: [
        {
          role: 'user',
          content: `${DJ_DAVE_PRODUCER_PROMPT}

USER REQUEST: "${userPrompt}"

Generate a complete, professional Strudel pattern with proper song structure using arrange(). Output ONLY the code, no explanations.`
        }
      ]
    })
  });

  if (!response.ok) {
    const error = await response.text();
    console.error('Claude API error:', error);
    throw new Error(`Claude API error: ${response.status}`);
  }

  const data = await response.json();
  let generatedCode = data.content[0].text;

  // Clean the generated code - remove markdown blocks and any text before setcps
  generatedCode = cleanGeneratedCode(generatedCode);

  console.warn('✅ Claude generated professional DJ Dave-style code!');

  // Extract metadata
  const bpm = extractBPM(generatedCode);
  const key = extractKey(generatedCode);
  const metadata = generateMetadata(userPrompt, bpm, key);

  return {
    code: generatedCode,
    ...metadata
  };
}

// Check if Claude is configured
export function isOpenAIConfigured(): boolean {
  return !!ANTHROPIC_API_KEY;
}

// Alias for backwards compatibility with api.ts
export const enhancePromptWithAI = enhancePromptWithClaude;
