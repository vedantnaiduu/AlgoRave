/**
 * DJ Personas - Preset styles and patterns inspired by famous DJs/producers
 * These personas help generate music in specific styles
 */

export interface DJPersona {
  id: string;
  name: string;
  image: string;
  genre: string;
  description: string;
  bpmRange: [number, number];
  characteristics: string[];
  samplePrompts: string[];
  styleModifiers: {
    energy: 'low' | 'medium' | 'high' | 'peak';
    darkness: 'bright' | 'neutral' | 'dark' | 'very_dark';
    groove: 'minimal' | 'driving' | 'bouncy' | 'hypnotic';
    complexity: 'simple' | 'moderate' | 'complex' | 'intricate';
  };
  codeTemplate: string;
}

export const DJ_PERSONAS: DJPersona[] = [
  {
    id: 'john-summit',
    name: 'John Summit',
    image: '🎧',
    genre: 'Tech House',
    description: 'High-energy tech house with layered synths, driving grooves, and festival-ready drops',
    bpmRange: [124, 128],
    characteristics: [
      'Layered polyrhythmic percussion',
      'Filtered saw bass with movement',
      'Stacked chord stabs',
      'Arpeggiated synth lines',
      'Call-and-response melodies'
    ],
    samplePrompts: [
      'groovy tech house with rolling bass',
      'festival banger with vocal stabs',
      'driving tech house, peak time energy'
    ],
    styleModifiers: {
      energy: 'peak',
      darkness: 'neutral',
      groove: 'driving',
      complexity: 'moderate'
    },
    codeTemplate: `// John Summit - Peak Time Tech House - G minor at 126bpm

setcps(126/60/4)

// === KICK ===
stack(
  note("g0").sound("sine").decay(0.15).sustain(0).gain("1 0.95 0.98 0.92"),
  note("g1").sound("triangle").decay(0.08).sustain(0).lpf(200).gain(0.5)
)

// === CLAP ===
s("~ cp ~ cp").gain("0.9 0.85").room(0.15).pan(0.45)

// === HI-HATS ===
stack(
  s("hh*8").gain("0.6 0.35 0.5 0.3 0.55 0.38 0.48 0.32").lpf(8000).pan(0.6),
  s("~ ~ ~ ~ ~ oh ~ ~").gain(0.4).decay(0.2).lpf(6000).pan(0.4)
)

// === PERCUSSION ===
s("rim*4").gain("0.4 0.25 0.35 0.28").pan(0.3)

// === BASS ===
stack(
  note("g0 ~ ~ g0 ~ ~ g0 ~").sound("sine").lpf(80).gain(0.85),
  note("g1 ~ ~ g1 ~ ~ g1 ~").sound("sawtooth").lpf(600).gain(0.4)
)

// === CHORDS ===
note("<[g3,bb3,d4,f4] [eb3,g3,bb3,d4] [f3,a3,c4,eb4] [d3,f3,a3,c4]>")
  .sound("supersaw")
  .lpf(2500)
  .gain("0.35 ~ ~ 0.3 ~ 0.32 ~ ~")
  .room(0.3)
  .jux(rev)

// === PAD ===
note("<[g2,d3,bb3] [eb2,bb2,g3]>").slow(2)
  .sound("sawtooth").lpf(1500)
  .gain(0.18).room(0.7)
  .jux(rev)

// === LEAD ===
n("0 2 4 7 4 2 0 ~").scale("g:minor:pentatonic")
  .sound("triangle").lpf(3000)
  .gain("0.32 0.25 0.28 0.26 0.30 0.24 0.27 0.25")
  .room(0.4).delay(0.25)`
  },
  {
    id: 'notion',
    name: 'Notion',
    image: '🌊',
    genre: 'Melodic House',
    description: 'Emotional melodic house with progressive builds and lush pads',
    bpmRange: [120, 124],
    characteristics: [
      'Lush pads',
      'Emotional melodies',
      'Progressive builds',
      'Atmospheric textures',
      'Deep basslines'
    ],
    samplePrompts: [
      'emotional melodic house with lush pads',
      'progressive build with atmospheric textures',
      'deep and emotional, festival sunset vibes'
    ],
    styleModifiers: {
      energy: 'medium',
      darkness: 'neutral',
      groove: 'driving',
      complexity: 'complex'
    },
    codeTemplate: `// Notion - Emotional Melodic House - C minor at 122bpm

setcps(122/60/4)

// === KICK ===
stack(
  note("c0").sound("sine").decay(0.18).sustain(0).gain("0.95 0.9 0.93 0.88"),
  note("c1").sound("triangle").decay(0.1).lpf(180).gain(0.4)
)

// === CLAP ===
s("~ cp ~ cp").gain("0.75 0.7").room(0.35).pan(0.45)

// === HI-HATS ===
stack(
  s("hh*4").gain("0.4 0.25 0.35 0.22").lpf(6000).pan(0.6),
  s("~ ~ ~ oh").gain(0.25).decay(0.3).room(0.3)
)

// === BASS ===
stack(
  note("c0 ~ ~ ~ eb0 ~ ~ ~ f0 ~ ~ ~ g0 ~ ~ ~").slow(2).sound("sine").lpf(80).gain(0.75),
  note("c1 ~ ~ ~ eb1 ~ ~ ~ f1 ~ ~ ~ g1 ~ ~ ~").slow(2).sound("sawtooth").lpf(400).gain(0.35)
)

// === EMOTIONAL PAD ===
note("<[c3,eb3,g3,bb3] [ab2,c3,eb3,g3] [f2,ab2,c3,eb3] [g2,bb2,d3,f3]>")
  .sound("sawtooth").lpf(1800)
  .gain(0.25).room(0.8)
  .jux(rev)
  .delay(0.4).delayfeedback(0.35)

// === MELODIC LEAD ===
n("0 ~ 2 4 ~ 7 ~ 4 2 0 ~ ~ ~ ~ ~ ~").slow(2).scale("c:minor:pentatonic")
  .sound("triangle").lpf(2500)
  .gain("0.3 0.22 0.26 0.24 0.28 0.2 0.25 0.23")
  .room(0.6).delay(0.35)`
  },
  {
    id: 'fisher',
    name: 'Fisher',
    image: '🦈',
    genre: 'Bass House',
    description: 'Funky bass house with heavy drops and groovy rhythms',
    bpmRange: [124, 128],
    characteristics: [
      'Heavy bass drops',
      'Funky grooves',
      'Vocal samples',
      'Wobbly bass',
      'Party vibes'
    ],
    samplePrompts: [
      'funky bass house with heavy drops',
      'wobbly bassline party track',
      'groovy bass house, losing it vibes'
    ],
    styleModifiers: {
      energy: 'high',
      darkness: 'neutral',
      groove: 'bouncy',
      complexity: 'moderate'
    },
    codeTemplate: `// Fisher - Heavy Bass House - G minor at 128bpm

setcps(128/60/4)

// === KICK ===
stack(
  note("g0").sound("sine").decay(0.12).sustain(0).gain("1.1 1.0 1.05 0.98"),
  note("g1").sound("triangle").decay(0.06).lpf(250).gain(0.6)
)

// === CLAP ===
s("~ cp ~ cp").gain("1.0 0.9").room(0.12).pan(0.45)

// === HI-HATS ===
stack(
  s("hh*8").gain("0.65 0.3 0.5 0.35 0.6 0.32 0.48 0.38").lpf(9000).pan(0.6),
  s("~ ~ oh ~ ~ ~ oh ~").gain(0.45).decay(0.15)
)

// === PERCUSSION ===
s("rim*4").gain("0.45 0.3 0.4 0.32")

// === WOBBLY BASS ===
stack(
  note("g0 ~ g0 ~ g0 ~ g0 g0").sound("sine").lpf(100).gain(0.9),
  note("g1 ~ g1 ~ g1 ~ [g1 bb1] ~").sound("square").lpf(800).gain(0.6)
)

// === STAB ===
note("<[g3,bb3,d4] ~ ~ ~ [eb3,g3,bb3] ~ ~ ~>")
  .sound("square").lpf(1800)
  .gain("0.4 ~ ~ 0.35")
  .room(0.2)

// === LEAD ===
n("0 ~ 4 ~ 7 ~ 4 ~").scale("g:minor")
  .sound("triangle").lpf(2000)
  .gain("0.3 0.2 0.28 0.22")
  .room(0.3).delay(0.15)`
  },
  {
    id: 'charlotte-de-witte',
    name: 'Charlotte de Witte',
    image: '⚡',
    genre: 'Hard Techno',
    description: 'Dark, driving techno with industrial textures and relentless energy',
    bpmRange: [135, 145],
    characteristics: [
      'Industrial sounds',
      'Dark atmospheres',
      'Driving rhythms',
      'Acid lines',
      'Peak time energy'
    ],
    samplePrompts: [
      'dark industrial techno, relentless',
      'acid techno with dark atmosphere',
      'driving hard techno, warehouse vibes'
    ],
    styleModifiers: {
      energy: 'peak',
      darkness: 'very_dark',
      groove: 'driving',
      complexity: 'moderate'
    },
    codeTemplate: `// Charlotte de Witte - Dark Industrial Techno - A minor at 138bpm

setcps(138/60/4)

// === KICK ===
stack(
  note("a0").sound("sine").decay(0.1).sustain(0).gain("1.15 1.05 1.1 1.0"),
  note("a1").sound("triangle").decay(0.05).lpf(300).gain(0.5)
)

// === CLAP ===
s("~ cp ~ cp").gain("1.0 0.92").room(0.2).pan(0.45)

// === HI-HATS ===
stack(
  s("hh*8").gain("0.55 0.4 0.5 0.38 0.52 0.42 0.48 0.4").lpf(10000).pan(0.55),
  s("~ ~ ~ oh ~ ~ ~ ~").gain(0.4).decay(0.1)
)

// === PERCUSSION ===
s("rim*4").gain("0.5 0.35 0.45 0.38").hpf(2000)

// === ACID BASS ===
note("a1 a1 c2 a1 d2 a1 e2 a1").sound("sawtooth")
  .lpf(1200).gain(0.7)

// === SUB BASS ===
note("a0 ~ ~ a0 ~ ~ a0 ~").sound("sine").lpf(60).gain(0.85)

// === DARK STAB ===
note("<[a3,c4,e4] ~ ~ ~ [d3,f3,a3] ~ ~ ~>")
  .sound("square").lpf(1200)
  .gain("0.35 ~ ~ 0.3")
  .room(0.25)

// === TEXTURE ===
n("0 ~ 3 ~ 5 ~ 3 ~").scale("a:minor")
  .sound("square").lpf(800)
  .gain("0.25 0.18 0.22 0.16")
  .room(0.4).delay(0.2)`
  },
  {
    id: 'peggy-gou',
    name: 'Peggy Gou',
    image: '🌸',
    genre: 'Groovy House',
    description: 'Smooth, groovy house with disco influences and playful melodies',
    bpmRange: [118, 124],
    characteristics: [
      'Disco influences',
      'Smooth grooves',
      'Playful melodies',
      'Warm basslines',
      'Feel-good vibes'
    ],
    samplePrompts: [
      'disco house with playful melodies',
      'warm groovy house, summer vibes',
      'smooth house with disco bass'
    ],
    styleModifiers: {
      energy: 'medium',
      darkness: 'bright',
      groove: 'bouncy',
      complexity: 'moderate'
    },
    codeTemplate: `// Peggy Gou - Groovy Disco House - A minor at 120bpm

setcps(120/60/4)

// === KICK ===
stack(
  note("a0").sound("sine").decay(0.16).sustain(0).gain("0.95 0.88 0.92 0.85"),
  note("a1").sound("triangle").decay(0.1).lpf(160).gain(0.4)
)

// === CLAP ===
s("~ cp ~ ~").gain("0.8 ~ ~ 0.75").room(0.25).pan(0.45)

// === HI-HATS ===
stack(
  s("hh ~ hh hh ~ hh hh ~").gain("0.5 0.35 0.45 0.3 0.48 0.32").lpf(7000).pan(0.6),
  s("~ ~ ~ ~ oh ~ ~ ~").gain(0.35).decay(0.25)
)

// === PERCUSSION ===
s("~ rim ~ rim").gain("0.3 0.22").hpf(2000).pan(0.7)

// === DISCO BASS ===
stack(
  note("a0 a0 ~ a0 c1 ~ a0 ~").sound("sine").lpf(90).gain(0.8),
  note("a1 a1 ~ a1 c2 ~ a1 ~").sound("triangle").lpf(600).gain(0.45)
)

// === CHORDS ===
note("<[a3,c4,e4] [f3,a3,c4] [g3,b3,d4] [e3,g3,b3]>")
  .sound("sawtooth")
  .lpf(2200)
  .gain("0.3 ~ ~ 0.25 ~ 0.28 ~ ~")
  .room(0.35).jux(rev)

// === PLAYFUL MELODY ===
n("0 2 4 ~ 7 4 2 0 ~ ~ 4 2 0 ~ ~ ~").scale("a:minor:pentatonic")
  .sound("sine").lpf(3500)
  .gain("0.35 0.28 0.32 0.25 0.3 0.26 0.28 0.24")
  .room(0.4).delay(0.2)`
  },
  {
    id: 'four-tet',
    name: 'Four Tet',
    image: '🍃',
    genre: 'Organic Electronic',
    description: 'Organic textures with intricate rhythms and emotional depth',
    bpmRange: [115, 130],
    characteristics: [
      'Organic textures',
      'Intricate rhythms',
      'Emotional melodies',
      'Experimental sounds',
      'Natural samples'
    ],
    samplePrompts: [
      'organic electronic with intricate rhythms',
      'textured beats with emotional melodies',
      'experimental house with natural sounds'
    ],
    styleModifiers: {
      energy: 'medium',
      darkness: 'neutral',
      groove: 'hypnotic',
      complexity: 'intricate'
    },
    codeTemplate: `// Four Tet - Organic Textured Electronic - C major at 124bpm
// Intricate rhythms, natural textures, emotional depth

setcps(124/60/4)

// === KICK - Textured and organic ===
stack(
  note("c0").sound("sine").decay(0.2).sustain(0).gain("0.85 0.75 0.8 0.72"),
  note("c1").sound("triangle").decay(0.12).lpf(150).gain(0.35)
).struct("x ~ x ~ ~ ~ x ~")  // Broken beat pattern

// === CLAP/SNAP ===
s("~ ~ cp ~").gain("0.7 0.6")
  .room(0.4).size(0.8).pan(0.45)

// === INTRICATE HI-HATS ===
stack(
  s("hh hh ~ hh ~ hh hh ~").gain("0.4 0.28 0.35 0.25 0.38 0.3")
    .lpf(5000).pan(0.6).swing(0.07),
  s("~ oh ~ ~ oh ~ ~ ~").gain(0.25).decay(0.3).room(0.5)
).euclid(7, 12)

// === ORGANIC PERCUSSION ===
stack(
  s("~ shaker:2 ~ shaker:1 ~ shaker:3 ~ ~").gain("0.25 0.18 0.22 0.16")
    .hpf(2500).pan(sine.range(0.3, 0.7).slow(3)).swing(0.08),
  s("~ ~ wood ~ ~ wood ~ ~").gain(0.2).room(0.4)
)

// === BASS - Deep and melodic ===
stack(
  note("c0 ~ ~ ~ e0 ~ ~ ~ g0 ~ ~ ~ e0 ~ ~ ~").slow(2).sound("sine").lpf(70).gain(0.75),
  note("c1 ~ ~ ~ e1 ~ ~ ~ g1 ~ ~ ~ e1 ~ ~ ~").slow(2).sound("triangle")
    .lpf(sine.range(200, 500).slow(16)).gain(0.35)
)

// === ORGANIC PAD - Wide and atmospheric ===
note("<[c3,e3,g3,b3] [a2,c3,e3,g3] [f2,a2,c3,e3] [g2,b2,d3,f3]>")
  .sound("sawtooth").lpf(sine.range(600, 1800).slow(32))
  .gain(0.22).room(0.85).size(0.95)
  .jux(x => x.add(0.015).delay(0.08))
  .delay(0.5).delayfeedback(0.4)

// === MELODIC TEXTURE ===
n("0 4 7 11 7 4 0 ~").slow(2).scale("c:major")
  .sound("triangle").lpf(2500)
  .gain("0.28 0.2 0.24 0.18 0.22 0.16 0.2 0.15")
  .room(0.6).delay(0.4).delayfeedback(0.35)
  .pan(sine.range(0.2, 0.8).slow(5))

// === PLUCK DETAIL ===
n("0 ~ 2 ~ 4 ~ 7 ~").fast(2).scale("c:major")
  .sound("sine").lpf(3000).decay(0.08)
  .gain(0.15).room(0.5).delay(0.25)
  .pan(cosine.range(0.35, 0.65).slow(2))`
  },
  {
    id: 'boris-brejcha',
    name: 'Boris Brejcha',
    image: '🎭',
    genre: 'High-Tech Minimal',
    description: 'Hypnotic minimal techno with playful melodies and driving grooves',
    bpmRange: [126, 132],
    characteristics: [
      'Hypnotic patterns',
      'Playful melodies',
      'Minimal arrangements',
      'Driving grooves',
      'Signature synths'
    ],
    samplePrompts: [
      'hypnotic minimal with playful melody',
      'driving hi-tech minimal, joker vibes',
      'minimal techno with signature synths'
    ],
    styleModifiers: {
      energy: 'high',
      darkness: 'dark',
      groove: 'hypnotic',
      complexity: 'moderate'
    },
    codeTemplate: `// Boris Brejcha - High-Tech Minimal - C minor at 128bpm
// Hypnotic patterns, playful melodies, signature synths

setcps(128/60/4)

// === KICK - Tight and punchy ===
stack(
  note("c0").sound("sine").decay(0.12).sustain(0).gain("1.05 0.98 1.02 0.95"),
  note("c1").sound("triangle").decay(0.07).lpf(220).gain(0.5)
).struct("x ~ ~ ~ x ~ ~ ~")

// === CLAP ===
s("~ cp ~ cp").gain("0.85 0.8")
  .room(0.15).pan(0.45)

// === MINIMAL HI-HATS ===
stack(
  s("~ hh ~ hh ~ hh hh ~").gain("0.5 0.35 0.45 0.38")
    .lpf(8000).pan(0.55).swing(0.03),
  s("~ ~ ~ ~ oh ~ ~ ~").gain(0.3).decay(0.12)
)

// === PERCUSSION ===
s("rim*4").gain("0.4 0.28 0.35 0.3")
  .pan(sine.range(0.35, 0.65).slow(3)).euclid(3, 8)

// === PLAYFUL BASS ===
stack(
  note("c0 ~ c0 eb0 ~ c0 f0 ~").sound("sine").lpf(80).gain(0.85),
  note("c1 ~ c1 eb1 ~ c1 f1 ~").sound("square")
    .lpf(sine.range(300, 700).slow(8)).gain(0.45)
).struct("x ~ x ~ ~ x ~ x")

// === SIGNATURE BORIS SYNTH - Playful melody ===
n("0 3 7 12 7 3 0 ~").scale("c:minor")
  .sound("sawtooth")
  .lpf(sine.range(800, 2500).slow(8))
  .gain("0.4 0.32 0.36 0.3 0.38 0.28 0.34 0.26")
  .room(0.25).delay(0.15)
  .pan(sine.range(0.35, 0.65).slow(2))
  .every(4, x => x.add(12).lpf(3000))

// === HYPNOTIC ARPEGGIO ===
n("0 3 7 3".fast(2)).scale("c:minor")
  .sound("triangle").lpf(2500)
  .gain("0.3 0.22 0.26 0.2")
  .room(0.35).delay(0.2).delayfeedback(0.25)

// === MINIMAL PAD ===
note("<[c2,g2,c3] [eb2,bb2,eb3]>").slow(4)
  .sound("sawtooth").lpf(1000)
  .gain(0.18).room(0.6).jux(rev)`
  },
  {
    id: 'fred-again',
    name: 'Fred Again..',
    image: '💫',
    genre: 'UK Dance',
    description: 'Emotional UK dance with vocal samples and euphoric builds',
    bpmRange: [128, 140],
    characteristics: [
      'Vocal samples',
      'Euphoric builds',
      'Emotional drops',
      'UK garage influence',
      'Festival anthems'
    ],
    samplePrompts: [
      'emotional UK dance with euphoric build',
      'vocal-driven house, festival vibes',
      'uk garage inspired with emotional drop'
    ],
    styleModifiers: {
      energy: 'peak',
      darkness: 'bright',
      groove: 'bouncy',
      complexity: 'complex'
    },
    codeTemplate: `// Fred Again - Emotional UK Dance - G minor at 132bpm
// Euphoric builds, emotional drops, festival energy

setcps(132/60/4)

// === KICK - Punchy UK style ===
stack(
  note("g0").sound("sine").decay(0.14).sustain(0).gain("1.1 1.0 1.05 0.98"),
  note("g1").sound("triangle").decay(0.08).lpf(200).gain(0.5)
).struct("x ~ ~ ~ x ~ ~ ~".every(8, "x ~ ~ ~ x ~ x ~"))

// === SNARE - UK garage style ===
s("~ sd ~ sd").gain("0.95 0.88")
  .room(0.2).pan(0.45)

// === UK GARAGE HI-HATS ===
stack(
  s("hh*2 ~ hh hh*2 ~ hh hh").gain("0.55 0.38 0.48 0.35 0.5 0.4")
    .lpf(8000).pan(0.6).swing(0.06),
  s("~ oh ~ ~ ~ oh ~ ~").gain(0.35).decay(0.2)
)

// === PERCUSSION ===
stack(
  s("rim*4").gain("0.4 0.28 0.35 0.3").euclid(5, 8),
  s("~ ~ shaker ~ shaker ~ ~ ~").gain(0.25).hpf(3000).swing(0.08)
)

// === SUB BASS ===
note("g0 ~ g0 ~ bb0 ~ g0 ~").sound("sine")
  .lpf(80).gain(0.85)

// === EMOTIONAL CHORD - The Fred Again signature ===
note("<[g3,bb3,d4,f4] [eb3,g3,bb3,d4] [f3,a3,c4,eb4] [d3,f3,a3,c4]>")
  .sound("sawtooth")
  .lpf(sine.range(1000, 4000).slow(16))
  .gain("0.4 ~ ~ 0.35 ~ 0.38 ~ ~")
  .room(0.5).size(0.8)
  .jux(x => x.add(0.02).delay(0.03))
  .every(8, x => x.gain(0.5).lpf(5000))  // Build!

// === VOCAL-STYLE MELODY ===
n("0 ~ 2 4 ~ ~ 7 ~ 4 2 0 ~ ~ ~ ~ ~").scale("g:minor:pentatonic")
  .sound("triangle").lpf(3000)
  .gain("0.38 0.3 0.34 0.28 0.32 0.26 0.3 0.24")
  .room(0.45).delay(0.3).delayfeedback(0.25)
  .pan(sine.range(0.3, 0.7).slow(3))

// === EUPHORIC PAD ===
note("<[g2,d3,bb3] [eb2,bb2,g3]>").slow(2)
  .sound("sawtooth").lpf(1800)
  .gain(0.22).room(0.75).size(0.9)
  .jux(rev).delay(0.4).delayfeedback(0.35)`
  }
];

// Get persona by ID
export function getPersonaById(id: string): DJPersona | undefined {
  return DJ_PERSONAS.find(p => p.id === id);
}

// Generate prompt based on persona
export function generatePersonaPrompt(persona: DJPersona, userDescription?: string): string {
  const basePrompt = `${persona.genre} in the style of ${persona.name}`;
  const characteristics = persona.characteristics.slice(0, 3).join(', ');
  const bpm = Math.floor((persona.bpmRange[0] + persona.bpmRange[1]) / 2);
  
  if (userDescription) {
    return `${userDescription}, ${persona.genre} style like ${persona.name}, ${bpm} bpm`;
  }
  
  return `${basePrompt} with ${characteristics}, ${bpm} bpm`;
}

// Get random persona
export function getRandomPersona(): DJPersona {
  return DJ_PERSONAS[Math.floor(Math.random() * DJ_PERSONAS.length)];
}
