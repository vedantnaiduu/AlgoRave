/**
 * FESTIVAL-READY PATTERN GENERATOR
 * Professional production techniques based on DJ Dave's workflow
 * 
 * Key Techniques:
 * 1. PostGain Sidechain Variable - Creates the "pumping" effect
 * 2. LFO-based Dynamic Filters - Makes synths "breathe"
 * 3. Sample Banks (tr909, tr808) - Industry-standard sounds
 * 4. Euclidean Rhythms - Interesting polyrhythmic patterns
 * 5. jux(rev) and pan(sine) - Professional stereo width
 * 6. Swing - Human-feel grooves
 */

// ============================================================================
// CORE MUSIC THEORY
// ============================================================================

const SCALES: Record<string, number[]> = {
  major: [0, 2, 4, 5, 7, 9, 11],
  minor: [0, 2, 3, 5, 7, 8, 10],
  dorian: [0, 2, 3, 5, 7, 9, 10],
  phrygian: [0, 1, 3, 5, 7, 8, 10],
  lydian: [0, 2, 4, 6, 7, 9, 11],
  mixolydian: [0, 2, 4, 5, 7, 9, 10],
  pentatonic: [0, 2, 4, 7, 9],
  minorPentatonic: [0, 3, 5, 7, 10],
  blues: [0, 3, 5, 6, 7, 10],
  harmonicMinor: [0, 2, 3, 5, 7, 8, 11],
};

const NOTES = ['c', 'cs', 'd', 'ds', 'e', 'f', 'fs', 'g', 'gs', 'a', 'as', 'b'];

// ============================================================================
// SIDECHAIN PATTERNS - The secret to professional sound
// ============================================================================

const SIDECHAIN_PATTERNS = {
  // Standard 4/4 pump - ducks on every beat
  standard: '"[0 1 1 1]*4"',
  // Aggressive pump - faster recovery
  aggressive: '"[0 0.8 1 1]*4"',
  // Subtle pump - gentler ducking
  subtle: '"[0.3 0.8 1 1]*4"',
  // Half-time pump - for breakdowns
  halfTime: '"[0 1]*2"',
  // Syncopated pump - for tech house
  syncopated: '"[0 1 0.8 1 0 1 1 1]*2"',
};

// ============================================================================
// LFO PATTERNS - Dynamic filter modulation
// ============================================================================

const LFO_PATTERNS = {
  // Slow filter sweep over 8 bars
  slowSweep: (min: number, max: number) => `sine.range(${min}, ${max}).slow(8)`,
  // Medium sweep over 4 bars
  mediumSweep: (min: number, max: number) => `sine.range(${min}, ${max}).slow(4)`,
  // Fast wobble
  wobble: (min: number, max: number) => `sine.range(${min}, ${max}).slow(0.5)`,
  // Saw ramp up
  rampUp: (min: number, max: number) => `saw.range(${min}, ${max}).slow(4)`,
  // Random movement
  random: (min: number, max: number) => `rand.range(${min}, ${max})`,
};

// ============================================================================
// SAMPLE BANK CONFIGURATIONS
// ============================================================================

const SAMPLE_BANKS = {
  drums: {
    kick: { sample: 'bd', bank: 'tr909', variations: [':0', ':1', ':2', ':3', ':5'] },
    snare: { sample: 'sd', bank: 'tr909', variations: [':0', ':1', ':2'] },
    clap: { sample: 'cp', bank: 'tr909', variations: [':0', ':1', ':2'] },
    hihat: { sample: 'hh', bank: 'tr909', variations: [':0', ':1'] },
    openHat: { sample: 'oh', bank: 'tr909', variations: [':0', ':1'] },
    rim: { sample: 'rim', bank: 'tr808', variations: [':0'] },
    tom: { sample: 'lt', bank: 'tr808', variations: [':0', ':1'] },
    conga: { sample: 'hc', bank: 'tr808', variations: [':0', ':1'] },
  },
  // Alternative banks for variety
  altDrums: {
    kick: { sample: 'bd', bank: 'tr808', variations: [':0', ':1', ':2'] },
    clap: { sample: 'cp', bank: 'tr808', variations: [':0', ':1'] },
  }
};

// ============================================================================
// EUCLIDEAN RHYTHM PATTERNS - Interesting polyrhythms
// ============================================================================

const EUCLIDEAN_PATTERNS = {
  // Format: [hits, steps, rotation?]
  percussion: [
    [3, 8],    // Classic Afro-Cuban
    [5, 8],    // Bo Diddley beat
    [7, 12],   // West African
    [5, 16],   // Sparse techno
    [7, 16],   // Busy techno
    [3, 16],   // Minimal
    [9, 16],   // Dense
    [5, 12],   // Swing feel
  ],
  hats: [
    [7, 8],    // Almost continuous
    [5, 8],    // Syncopated
    [11, 16],  // Busy but interesting
    [13, 16],  // Very busy
  ],
  accents: [
    [3, 8],
    [5, 16],
    [7, 16],
  ]
};

// ============================================================================
// GENRE CONFIGURATIONS - DJ Dave Style
// ============================================================================

interface GenreConfig {
  name: string;
  bpmRange: [number, number];
  preferredScales: string[];
  sidechainStyle: keyof typeof SIDECHAIN_PATTERNS;
  swingAmount: number;
  filterRange: [number, number];
  useSupersaw: boolean;
  roomAmount: number;
  characteristics: string[];
}

const GENRE_CONFIGS: Record<string, GenreConfig> = {
  techHouse: {
    name: 'Tech House',
    bpmRange: [124, 128],
    preferredScales: ['minor', 'dorian', 'minorPentatonic'],
    sidechainStyle: 'syncopated',
    swingAmount: 0.08,
    filterRange: [400, 3000],
    useSupersaw: true,
    roomAmount: 0.15,
    characteristics: ['groovy', 'driving', 'hypnotic'],
  },
  techno: {
    name: 'Techno',
    bpmRange: [128, 138],
    preferredScales: ['minor', 'phrygian', 'harmonicMinor'],
    sidechainStyle: 'aggressive',
    swingAmount: 0.02,
    filterRange: [200, 4000],
    useSupersaw: false,
    roomAmount: 0.2,
    characteristics: ['dark', 'driving', 'industrial'],
  },
  deepHouse: {
    name: 'Deep House',
    bpmRange: [120, 124],
    preferredScales: ['minor', 'dorian', 'blues'],
    sidechainStyle: 'subtle',
    swingAmount: 0.12,
    filterRange: [300, 2500],
    useSupersaw: true,
    roomAmount: 0.25,
    characteristics: ['soulful', 'warm', 'groovy'],
  },
  melodicTechno: {
    name: 'Melodic Techno',
    bpmRange: [122, 128],
    preferredScales: ['minor', 'harmonicMinor', 'dorian'],
    sidechainStyle: 'standard',
    swingAmount: 0.04,
    filterRange: [400, 5000],
    useSupersaw: true,
    roomAmount: 0.3,
    characteristics: ['emotional', 'atmospheric', 'driving'],
  },
  dnb: {
    name: 'Drum and Bass',
    bpmRange: [170, 178],
    preferredScales: ['minor', 'minorPentatonic', 'blues'],
    sidechainStyle: 'halfTime',
    swingAmount: 0.0,
    filterRange: [100, 6000],
    useSupersaw: false,
    roomAmount: 0.1,
    characteristics: ['aggressive', 'rolling', 'intense'],
  },
  ambient: {
    name: 'Ambient',
    bpmRange: [70, 90],
    preferredScales: ['major', 'lydian', 'pentatonic'],
    sidechainStyle: 'subtle',
    swingAmount: 0.0,
    filterRange: [200, 8000],
    useSupersaw: true,
    roomAmount: 0.6,
    characteristics: ['ethereal', 'spacious', 'floating'],
  },
  trance: {
    name: 'Trance',
    bpmRange: [138, 145],
    preferredScales: ['minor', 'harmonicMinor', 'phrygian'],
    sidechainStyle: 'aggressive',
    swingAmount: 0.0,
    filterRange: [300, 8000],
    useSupersaw: true,
    roomAmount: 0.2,
    characteristics: ['euphoric', 'building', 'epic'],
  },
  jungle: {
    name: 'Jungle',
    bpmRange: [160, 170],
    preferredScales: ['minor', 'minorPentatonic'],
    sidechainStyle: 'syncopated',
    swingAmount: 0.15,
    filterRange: [200, 4000],
    useSupersaw: false,
    roomAmount: 0.15,
    characteristics: ['choppy', 'rolling', 'breakbeat'],
  },
};

// ============================================================================
// CHORD PROGRESSIONS - Genre-appropriate
// ============================================================================

const CHORD_PROGRESSIONS: Record<string, string[][]> = {
  techHouse: [
    ['i', 'iv', 'v', 'i'],
    ['i', 'VI', 'III', 'VII'],
    ['i', 'v', 'VI', 'iv'],
  ],
  techno: [
    ['i', 'i', 'i', 'i'],  // Often just one chord with filter movement
    ['i', 'iv', 'i', 'v'],
    ['i', 'VII', 'VI', 'VII'],
  ],
  deepHouse: [
    ['ii', 'V', 'I', 'vi'],
    ['I', 'vi', 'IV', 'V'],
    ['i', 'VII', 'VI', 'VII'],
  ],
  melodicTechno: [
    ['i', 'VI', 'III', 'VII'],
    ['i', 'iv', 'VI', 'V'],
    ['i', 'VII', 'iv', 'v'],
  ],
  trance: [
    ['i', 'VI', 'III', 'VII'],
    ['i', 'iv', 'v', 'i'],
    ['vi', 'IV', 'I', 'V'],
  ],
};

// ============================================================================
// PATTERN GENERATORS - DJ Dave Style
// ============================================================================

function getRandomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomInRange(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getScaleNotes(root: string, scaleName: string, octave: number = 3): string[] {
  const rootIndex = NOTES.indexOf(root.toLowerCase().replace('#', 's').replace('b', 'f'));
  if (rootIndex === -1) return [`${root}${octave}`];
  
  const scale = SCALES[scaleName] || SCALES.minor;
  return scale.map(interval => {
    const noteIndex = (rootIndex + interval) % 12;
    const noteOctave = octave + Math.floor((rootIndex + interval) / 12);
    return `${NOTES[noteIndex]}${noteOctave}`;
  });
}

// ============================================================================
// KICK GENERATOR - 909 Style with proper sub
// ============================================================================

function generateKick(config: GenreConfig): string {
  // Base 4/4 kick with proper sound
  const lines: string[] = [];
  
  if (config.name === 'Drum and Bass' || config.name === 'Jungle') {
    // Breakbeat-style kick pattern
    lines.push(`s("bd ~ ~ bd ~ bd ~ ~").gain(1.1)`);
  } else {
    // Four on the floor with proper gain staging
    lines.push(`s("bd*4").gain(1.0)`);
  }
  
  return lines.join('\n');
}

// ============================================================================
// PERCUSSION GENERATOR - Euclidean rhythms, proper swing
// ============================================================================

function generatePercussion(config: GenreConfig): string {
  const lines: string[] = [];
  const swing = config.swingAmount;
  
  // Clap/Snare on 2 and 4 with room
  lines.push(`s("~ cp ~ cp").gain(0.9).room(${config.roomAmount}).pan(0.45)`);
  
  // Hi-hats with velocity pattern and swing - THE DJ DAVE WAY
  const hatGainPattern = '"0.6 0.35 0.5 0.3 0.55 0.38 0.48 0.32"';
  if (config.name === 'Drum and Bass' || config.name === 'Jungle') {
    lines.push(`s("hh*16").gain(${hatGainPattern}).lpf(8000).swing(${swing}).pan(0.55)`);
  } else {
    lines.push(`s("hh*16").gain(${hatGainPattern}).lpf(7000).swing(${swing}).pan(0.55)`);
  }
  
  // Open hat pattern
  lines.push(`s("~ ~ ~ ~ oh ~ ~ ~").gain(0.5).decay(0.15).pan(0.6)`);
  
  // Euclidean percussion for interest
  const eucPattern = getRandomElement(EUCLIDEAN_PATTERNS.percussion);
  lines.push(`s("hc(${eucPattern[0]},${eucPattern[1]})").gain(0.4).pan(0.3)`);
  
  return lines.join(',\n  ');
}

// ============================================================================
// BASS GENERATOR - Sidechained, filtered sawtooth
// ============================================================================

function generateBass(root: string, scaleName: string, config: GenreConfig): string {
  const scaleNotes = getScaleNotes(root, scaleName, 1);
  const sidechain = SIDECHAIN_PATTERNS[config.sidechainStyle];
  
  // Create a bass pattern using scale notes
  const bassNotes = [
    scaleNotes[0], '~', scaleNotes[0], '~',
    scaleNotes[4] || scaleNotes[0], '~', scaleNotes[0], scaleNotes[2] || scaleNotes[0]
  ];
  
  const bassPattern = bassNotes.join(' ');
  
  // DJ Dave style: sawtooth with LPF and sidechain
  const filterLfo = LFO_PATTERNS.slowSweep(config.filterRange[0], config.filterRange[1] * 0.6);
  
  return `note("${bassPattern}")
    .sound("sawtooth")
    .lpf(${filterLfo})
    .lpq(2)
    .decay(0.15)
    .sustain(0.3)
    .gain(0.7)
    .postgain(${sidechain})`;
}

// ============================================================================
// SYNTH/LEAD GENERATOR - Supersaw with stereo width
// ============================================================================

function generateLead(root: string, scaleName: string, config: GenreConfig): string {
  const scaleNotes = getScaleNotes(root, scaleName, 4);
  const sidechain = SIDECHAIN_PATTERNS[config.sidechainStyle];
  
  // Create an arpeggiated pattern
  const arpNotes = [
    scaleNotes[0], scaleNotes[2], scaleNotes[4], scaleNotes[2],
    scaleNotes[0], scaleNotes[4], scaleNotes[2], scaleNotes[0]
  ];
  
  const arpPattern = arpNotes.join(' ');
  
  // LFO on filter for movement
  const filterLfo = LFO_PATTERNS.mediumSweep(config.filterRange[0], config.filterRange[1]);
  
  // Use sawtooth for thick sound, square for aggressive genres
  const soundType = config.useSupersaw ? 'sawtooth' : 'triangle';
  
  return `note("${arpPattern}")
    .sound("${soundType}")
    .lpf(${filterLfo})
    .room(${config.roomAmount})
    .delay(0.25)
    .delaytime(0.125)
    .gain(0.4)
    .jux(rev)
    .pan(sine.range(0.3, 0.7).slow(4))
    .postgain(${sidechain})`;
}

// ============================================================================
// CHORD/PAD GENERATOR - Wide stereo, sidechained
// ============================================================================

function generateChords(root: string, scaleName: string, config: GenreConfig): string {
  const scaleNotes = getScaleNotes(root, scaleName, 3);
  const sidechain = SIDECHAIN_PATTERNS[config.sidechainStyle];
  
  // Build chord voicings
  const chord1 = `${scaleNotes[0]},${scaleNotes[2]},${scaleNotes[4]}`;
  const chord2 = `${scaleNotes[5] || scaleNotes[0]},${scaleNotes[0]},${scaleNotes[2]}`;
  
  const chordPattern = `"<[${chord1}] [${chord2}]>"`;
  
  // Pad sound with stereo width
  const filterLfo = LFO_PATTERNS.slowSweep(config.filterRange[0] * 1.5, config.filterRange[1] * 0.8);
  const soundType = config.useSupersaw ? 'sawtooth' : 'sine';
  
  return `note(${chordPattern})
    .sound("${soundType}")
    .lpf(${filterLfo})
    .attack(0.1)
    .decay(0.4)
    .sustain(0.6)
    .release(0.5)
    .room(${config.roomAmount * 1.5})
    .gain(0.35)
    .jux(rev)
    .pan(sine.range(0.2, 0.8).slow(8))
    .postgain(${sidechain})`;
}

// ============================================================================
// MAIN PATTERN GENERATOR
// ============================================================================

export interface PatternOptions {
  prompt: string;
  genre?: string;
  key?: string;
  bpm?: number;
  complexity?: number; // 0-1
}

export interface GeneratedPattern {
  code: string;
  title: string;
  bpm: number;
  key: string;
  tags: string[];
  instruments: string[];
}

function detectGenre(prompt: string): string {
  const promptLower = prompt.toLowerCase();
  
  if (promptLower.includes('tech house') || promptLower.includes('john summit') || promptLower.includes('fisher')) {
    return 'techHouse';
  }
  if (promptLower.includes('melodic techno') || promptLower.includes('afterlife') || promptLower.includes('tale of us')) {
    return 'melodicTechno';
  }
  if (promptLower.includes('techno') || promptLower.includes('industrial') || promptLower.includes('warehouse') || promptLower.includes('berlin')) {
    return 'techno';
  }
  if (promptLower.includes('deep house') || promptLower.includes('soulful') || promptLower.includes('warm')) {
    return 'deepHouse';
  }
  if (promptLower.includes('dnb') || promptLower.includes('drum and bass') || promptLower.includes('jungle')) {
    return promptLower.includes('jungle') ? 'jungle' : 'dnb';
  }
  if (promptLower.includes('trance') || promptLower.includes('euphoric') || promptLower.includes('uplifting')) {
    return 'trance';
  }
  if (promptLower.includes('ambient') || promptLower.includes('chill') || promptLower.includes('ethereal')) {
    return 'ambient';
  }
  
  // Default to tech house (festival-ready!)
  return 'techHouse';
}

function detectKey(prompt: string): { root: string; scale: string } {
  const promptLower = prompt.toLowerCase();
  
  // Check for specific keys
  const keyMatches = promptLower.match(/([a-g])\s*(sharp|#|flat|b)?\s*(minor|major|min|maj)?/i);
  if (keyMatches) {
    let root = keyMatches[1].toLowerCase();
    if (keyMatches[2] === 'sharp' || keyMatches[2] === '#') root += 's';
    if (keyMatches[2] === 'flat' || keyMatches[2] === 'b') {
      // Convert flat to sharp equivalent
      const flatToSharp: Record<string, string> = { 'db': 'cs', 'eb': 'ds', 'gb': 'fs', 'ab': 'gs', 'bb': 'as' };
      root = flatToSharp[root + 'b'] || root;
    }
    const scale = (keyMatches[3]?.includes('maj')) ? 'major' : 'minor';
    return { root, scale };
  }
  
  // Mood-based key selection
  if (promptLower.includes('dark') || promptLower.includes('aggressive')) {
    return { root: getRandomElement(['d', 'e', 'g']), scale: 'minor' };
  }
  if (promptLower.includes('happy') || promptLower.includes('uplifting')) {
    return { root: getRandomElement(['c', 'f', 'g']), scale: 'major' };
  }
  if (promptLower.includes('melancholic') || promptLower.includes('emotional')) {
    return { root: getRandomElement(['a', 'e', 'd']), scale: 'minor' };
  }
  
  // Default: G minor (classic dance music key)
  return { root: 'g', scale: 'minor' };
}

function generateTitle(prompt: string, genre: string, key: { root: string; scale: string }): string {
  const adjectives = ['Midnight', 'Festival', 'Underground', 'Cosmic', 'Digital', 'Neon', 'Electric', 'Hypnotic'];
  const nouns = ['Groove', 'Pulse', 'Wave', 'Drive', 'Flow', 'Rush', 'Vibe', 'Energy'];
  
  const adj = getRandomElement(adjectives);
  const noun = getRandomElement(nouns);
  const genreConfig = GENRE_CONFIGS[genre];
  
  return `${adj} ${noun} ${genreConfig?.name || 'Beat'}`;
}

export function generateSophisticatedPattern(options: PatternOptions): GeneratedPattern {
  const genre = options.genre || detectGenre(options.prompt);
  const config = GENRE_CONFIGS[genre] || GENRE_CONFIGS.techHouse;
  const keyInfo = options.key ? { root: options.key.charAt(0).toLowerCase(), scale: 'minor' } : detectKey(options.prompt);
  const bpm = options.bpm || getRandomInRange(config.bpmRange[0], config.bpmRange[1]);
  
  // Calculate cycles per second (Strudel tempo)
  const cps = (bpm / 60 / 4).toFixed(3);
  
  // Generate title
  const title = generateTitle(options.prompt, genre, keyInfo);
  
  // Generate all layers
  const kick = generateKick(config);
  const perc = generatePercussion(config);
  const bass = generateBass(keyInfo.root, config.preferredScales[0], config);
  const lead = generateLead(keyInfo.root, config.preferredScales[0], config);
  const chords = generateChords(keyInfo.root, config.preferredScales[0], config);
  
  // Assemble the full pattern - DJ Dave style structure
  const code = `// ${title} - ${keyInfo.root.toUpperCase()} ${keyInfo.scale} at ${bpm}bpm
// Style: ${config.name} | Sidechain: Active | Swing: ${config.swingAmount}

setcps(${cps})

// === SIDECHAIN VARIABLE (The Secret Sauce!) ===
// This creates the "pumping" effect - every non-drum ducks on beat 1
const p = ${SIDECHAIN_PATTERNS[config.sidechainStyle]}

// === FOUNDATION: Kick (909 Four-on-Floor) ===
${kick}

// === RHYTHM: Percussion with Swing ===
stack(
  ${perc}
)

// === BASS: Sidechained Sawtooth with LFO Filter ===
${bass}

// === LEAD: Arpeggio with Stereo Width (jux) ===
${lead}

// === PADS: Wide Chords with Movement ===
${chords}`;

  // Determine tags
  const tags = [
    genre.toLowerCase().replace(/([A-Z])/g, '-$1').toLowerCase(),
    ...config.characteristics.slice(0, 2),
  ];
  
  return {
    code,
    title,
    bpm,
    key: `${keyInfo.root.toUpperCase()} ${keyInfo.scale}`,
    tags,
    instruments: ['909 kick', '909 hats', 'sawtooth bass', 'supersaw lead', 'pads'],
  };
}

// ============================================================================
// EXPORT FOR API
// ============================================================================

export function generatePatternFromPrompt(prompt: string): GeneratedPattern {
  return generateSophisticatedPattern({ prompt });
}

// Genre-specific generators for direct access
export function generateTechHouse(key?: string, bpm?: number): GeneratedPattern {
  return generateSophisticatedPattern({ 
    prompt: 'groovy tech house festival banger', 
    genre: 'techHouse',
    key,
    bpm 
  });
}

export function generateTechno(key?: string, bpm?: number): GeneratedPattern {
  return generateSophisticatedPattern({ 
    prompt: 'dark driving warehouse techno', 
    genre: 'techno',
    key,
    bpm 
  });
}

export function generateMelodicTechno(key?: string, bpm?: number): GeneratedPattern {
  return generateSophisticatedPattern({ 
    prompt: 'emotional melodic techno afterlife style', 
    genre: 'melodicTechno',
    key,
    bpm 
  });
}

export function generateDeepHouse(key?: string, bpm?: number): GeneratedPattern {
  return generateSophisticatedPattern({ 
    prompt: 'warm soulful deep house groove', 
    genre: 'deepHouse',
    key,
    bpm 
  });
}

export function generateDnB(key?: string, bpm?: number): GeneratedPattern {
  return generateSophisticatedPattern({ 
    prompt: 'heavy rolling drum and bass', 
    genre: 'dnb',
    key,
    bpm 
  });
}

export function generateAmbient(key?: string, bpm?: number): GeneratedPattern {
  return generateSophisticatedPattern({ 
    prompt: 'ethereal ambient floating textures', 
    genre: 'ambient',
    key,
    bpm 
  });
}
