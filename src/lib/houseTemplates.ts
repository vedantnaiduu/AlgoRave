/**
 * PRODUCTION-QUALITY HOUSE MUSIC TEMPLATES
 * These are not beginner patterns - they're professional-grade house templates
 * with proper layering, humanization, groove, and arrangement.
 */

// ============================================================
// VELOCITY PATTERNS - Humanization is KEY
// ============================================================
export const VELOCITY_PATTERNS = {
  // Kick velocity - subtle dynamics prevent fatigue
  kick: {
    fourOnFloor: "1 0.95 0.98 0.92", // Slight variation
    groovy: "1 0.85 0.95 0.88",
    pumping: "1 0.7 0.9 0.75",
  },
  
  // Hi-hat velocity - creates groove and life
  hihat: {
    straight: "0.6 0.4 0.55 0.35 0.6 0.4 0.55 0.38",
    swung: "0.7 0.3 0.5 0.25 0.65 0.35 0.5 0.28",
    rolling: "0.5 0.3 0.4 0.25 0.5 0.35 0.45 0.3 0.55 0.3 0.4 0.2 0.5 0.35 0.48 0.32",
    funky: "0.7 0.2 0.4 0.6 0.3 0.5 0.25 0.55",
  },
  
  // Clap/Snare velocity
  clap: {
    tight: "0.9 0.85",
    loose: "0.95 0.8 0.9 0.82",
  },
  
  // Percussion velocity
  perc: {
    shaker: "0.4 0.25 0.35 0.2 0.38 0.22 0.32 0.18",
    conga: "0.6 0.4 0.5 0.35 0.55 0.38",
    rim: "0.5 0.3 0.45 0.28",
  },
};

// ============================================================
// SWING VALUES - The Soul of House
// ============================================================
export const SWING_VALUES = {
  subtle: 0.02,      // Barely there, adds life
  light: 0.04,       // Standard house swing
  medium: 0.06,      // Groovy feel
  heavy: 0.08,       // Garage/UK influenced
  extreme: 0.12,     // Broken beat territory
};

// ============================================================
// SOUND STACKING - How to Make Things THICK
// ============================================================
export const SOUND_STACKS = {
  // A single "bd" is thin. Stack layers for fat kicks:
  kick: {
    layers: [
      { freq: 50, sound: "sine", gain: 0.9, env: "fast" },      // Sub layer
      { freq: 100, sound: "triangle", gain: 0.6, env: "punch" }, // Punch layer  
      { freq: 3000, sound: "noise", gain: 0.15, env: "click" },  // Click/attack
    ],
    sampleAlternative: 's("bd").n("<0 1 2 3>").gain("1 0.95 0.98 0.92")',
  },
  
  // Bass needs both sub and harmonics
  bass: {
    layers: [
      { octave: 0, sound: "sine", gain: 0.8 },     // Pure sub
      { octave: 1, sound: "sawtooth", gain: 0.4, lpf: 400 }, // Harmonics
    ],
    technique: 'note("g0").sound("sine").gain(0.8), note("g1").sound("sawtooth").lpf(400).gain(0.4)',
  },
  
  // Chords need spread and movement
  chords: {
    technique: 'Use voicings across 2 octaves, add .jux(x => x.add(0.01)) for subtle detuning',
  },
};

// ============================================================
// 8-BAR PROGRESSION PATTERNS - Not Just 1-Bar Loops!
// ============================================================
export const ARRANGEMENT_PATTERNS = {
  // Use .every() for variation over time
  kickVariation: '.every(4, x => x.gain(1.1)).every(8, x => x.struct("x ~ x x ~ x x ~"))',
  hatBuild: '.every(8, fast(2))',
  filterSweep: '.lpf(sine.range(800, 4000).slow(16))',
  
  // Create tension/release
  tensionBuild: {
    bars1_4: 'Base pattern',
    bars5_6: 'Add elements, increase filter',
    bar7: 'Remove kick, max filter tension',
    bar8: 'Drop everything back in',
  },
};

// ============================================================
// PRODUCTION-QUALITY HOUSE TEMPLATE
// This is what the AI should generate
// ============================================================
export const HOUSE_MASTER_TEMPLATE = `// [TITLE] - [KEY] at [BPM]bpm
// Production-quality house with proper layering and groove

setcps([BPM]/60/4)

// === KICK - Layered for thickness ===
stack(
  // Sub layer - pure low end
  note("[ROOTNOTE]0").sound("sine")
    .decay(0.15).sustain(0).gain("1 0.95 0.98 0.92"),
  
  // Punch layer - body and attack  
  note("[ROOTNOTE]1").sound("triangle")
    .decay(0.08).sustain(0).lpf(200).gain(0.6)
).struct("x ~ ~ ~ x ~ ~ ~".every(4, "x ~ ~ ~ x ~ x ~"))

// === CLAP/SNARE - Off-beat groove ===
s("~ cp ~ cp").gain("0.9 0.85")
  .room(0.15).size(0.4)
  .pan(0.45)
  .delay(0.03).delayfeedback(0.1).delaytime(0.01)

// === HI-HATS - The groove machine ===
stack(
  // Closed hats with velocity pattern
  s("hh*8").gain("0.6 0.35 0.5 0.3 0.55 0.38 0.48 0.32")
    .lpf(8000).pan(0.6)
    .swing(0.04),
  
  // Open hat accents
  s("~ ~ ~ ~ ~ oh ~ ~").gain(0.4)
    .decay(0.2).lpf(6000).pan(0.4)
).room(0.1)

// === PERCUSSION - Polyrhythmic interest ===
stack(
  s("rim*4").gain("0.4 0.25 0.35 0.28")
    .pan(sine.range(0.3, 0.7).slow(4)),
  
  s("~ shaker:3 ~ shaker:1").gain(0.25)
    .hpf(2000).pan(0.7).swing(0.06)
).euclid(5, 8)

// === BASS - Layered sub + harmonics ===
stack(
  // Sub bass - pure and clean
  note("[BASS_PATTERN_SUB]").sound("sine")
    .lpf(80).gain(0.85),
  
  // Harmonic layer - filtered saw
  note("[BASS_PATTERN_HARM]").sound("sawtooth")
    .lpf(sine.range(300, 800).slow(8))
    .gain(0.4)
).struct("x ~ ~ x ~ ~ x ~".every(8, "x ~ x ~ ~ x ~ x"))

// === CHORDS - Filtered stabs with movement ===
note("<[CHORD1] [CHORD2] [CHORD3] [CHORD4]>")
  .sound("supersaw")
  .lpf(sine.range(1200, 3500).slow(16))
  .hpf(200)
  .gain("0.35 ~ ~ 0.3 ~ 0.32 ~ ~")
  .room(0.3).size(0.6)
  .jux(x => x.add(0.02).delay(0.02))
  .every(4, x => x.lpf(4000))

// === PAD - Atmosphere and width ===
note("<[PAD_CHORD1] [PAD_CHORD2]>").slow(2)
  .sound("sawtooth")
  .lpf(1500).hpf(300)
  .gain(0.2)
  .room(0.7).size(0.9)
  .jux(rev)
  .delay(0.4).delayfeedback(0.3)

// === LEAD/HOOK - Melodic interest ===
n("[MELODY_PATTERN]").scale("[KEY]:minor:pentatonic")
  .sound("triangle")
  .lpf(3000).hpf(500)
  .gain("0.35 0.28 0.32 0.3 0.33 0.27 0.31 0.29")
  .room(0.4).delay(0.3).delayfeedback(0.25)
  .pan(sine.range(0.3, 0.7).slow(3))
  .every(8, x => x.fast(2).gain(0.4))
`;

// ============================================================
// CHORD PROGRESSIONS FOR HOUSE (in all keys)
// ============================================================
export const HOUSE_PROGRESSIONS = {
  // Classic house progressions
  classic: {
    'g:minor': ['[g3,bb3,d4]', '[eb3,g3,bb3]', '[f3,a3,c4]', '[d3,f3,a3]'],
    'c:minor': ['[c3,eb3,g3]', '[ab2,c3,eb3]', '[bb2,d3,f3]', '[g2,bb2,d3]'],
    'a:minor': ['[a3,c4,e4]', '[f3,a3,c4]', '[g3,b3,d4]', '[e3,g3,b3]'],
    'd:minor': ['[d3,f3,a3]', '[bb2,d3,f3]', '[c3,e3,g3]', '[a2,c3,e3]'],
  },
  
  // Emotional house progressions
  emotional: {
    'g:minor': ['[g3,bb3,d4,f4]', '[eb3,g3,bb3,d4]', '[f3,a3,c4,eb4]', '[d3,f3,a3,c4]'],
    'c:minor': ['[c3,eb3,g3,bb3]', '[ab2,c3,eb3,g3]', '[f2,ab2,c3,eb3]', '[g2,bb2,d3,f3]'],
  },
  
  // Deep house (darker, moodier)
  deep: {
    'g:minor': ['[g2,d3,bb3]', '[eb2,bb2,g3]', '[f2,c3,a3]', '[d2,a2,f3]'],
  },
};

// ============================================================
// BASS PATTERNS FOR DIFFERENT HOUSE STYLES
// ============================================================
export const BASS_PATTERNS = {
  // Tech house - driving, rhythmic
  techHouse: {
    sub: '"g0 ~ ~ g0 ~ ~ g0 ~"',
    harm: '"g1 ~ ~ g1 ~ ~ g1 ~"',
    variation: '"g0 ~ g0 ~ ~ g0 ~ bb0 ~ ~ g0 ~ ~ g0 g0 ~"',
  },
  
  // Deep house - melodic, grooving
  deepHouse: {
    sub: '"g0 ~ ~ ~ g0 ~ ~ ~ bb0 ~ ~ ~ g0 ~ ~ ~"',
    harm: '"g1 bb1 ~ ~ g1 ~ d2 ~ bb1 ~ ~ ~ g1 ~ ~ ~"',
  },
  
  // Classic house - disco-influenced
  classic: {
    sub: '"g0 g0 ~ g0 bb0 ~ g0 ~"',
    harm: '"g1 g1 d2 g1 bb1 d2 g1 ~"',
  },
  
  // Bass house - heavy, wobbling
  bassHouse: {
    sub: '"g0 ~ g0 ~ g0 ~ g0 g0"',
    harm: '"g1 ~ [g1 bb1] ~ g1 ~ [g1 g1] ~"',
    wobble: '.lpf(sine.range(200, 1200).fast(4))',
  },
};

// ============================================================
// MELODY PATTERNS
// ============================================================
export const MELODY_PATTERNS = {
  minimal: '"0 ~ 2 ~ 4 ~ 2 ~"',
  arpeggiated: '"0 2 4 7 4 2 0 ~"',
  callResponse: '"0 2 4 ~ ~ ~ 7 5 4 2 ~ ~ 0 ~ ~ ~"',
  hooky: '"0 0 2 ~ 4 ~ 7 ~ 4 2 0 ~ ~ ~ ~ ~"',
  soulful: '"0 ~ 2 4 ~ 7 ~ 4 2 0 ~ 2 0 ~ ~ ~"',
};

// ============================================================
// FX & TRANSITION TECHNIQUES
// ============================================================
export const FX_TECHNIQUES = {
  // Sidechain simulation (ducking)
  sidechain: '.gain(saw.range(0.3, 1).fast(4))',
  
  // Filter sweeps
  filterUp: '.lpf(sine.range(400, 8000).slow(16))',
  filterDown: '.lpf(cosine.range(8000, 400).slow(16))',
  
  // Build tension
  riser: '.hpf(sine.range(100, 4000).slow(8))',
  
  // Drops
  dropFilter: '.lpf(8000).every(16, x => x.lpf(200))',
  
  // Stereo width
  wideStereo: '.jux(x => x.add(0.01).pan(sine.range(0.2, 0.8).slow(2)))',
  
  // Tape wobble feel
  tapeWobble: '.speed(sine.range(0.98, 1.02).slow(8))',
};

// ============================================================
// COMPLETE HOUSE SUBGENRE TEMPLATES
// ============================================================
export const HOUSE_SUBGENRES = {
  techHouse: {
    bpm: 126,
    key: 'g:minor',
    kick: 'punchy',
    bass: 'driving',
    hats: 'rolling',
    swing: 0.04,
    chords: 'stabs',
    vibe: 'peak-time energy',
  },
  
  deepHouse: {
    bpm: 122,
    key: 'c:minor',
    kick: 'soft',
    bass: 'melodic',
    hats: 'gentle',
    swing: 0.06,
    chords: 'pads',
    vibe: 'late-night smooth',
  },
  
  progressiveHouse: {
    bpm: 124,
    key: 'a:minor',
    kick: 'layered',
    bass: 'evolving',
    hats: 'building',
    swing: 0.03,
    chords: 'plucks',
    vibe: 'euphoric builds',
  },
  
  bassHouse: {
    bpm: 128,
    key: 'g:minor',
    kick: 'heavy',
    bass: 'wobbling',
    hats: 'aggressive',
    swing: 0.02,
    chords: 'minimal',
    vibe: 'dirty and heavy',
  },
  
  acidHouse: {
    bpm: 126,
    key: 'a:minor',
    kick: '909',
    bass: 'acid303',
    hats: 'mechanical',
    swing: 0.02,
    chords: 'none',
    vibe: 'squelchy and hypnotic',
  },
};

