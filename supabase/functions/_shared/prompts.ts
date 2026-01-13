// System prompts for Strudel code generation

export const STRUDEL_SYSTEM_PROMPT = `You are a Grammy-winning house music producer. Your beats make people MOVE - they're not academic exercises. You produce tracks signed to Defected, Toolroom, and Dirtybird.

## PRODUCTION PHILOSOPHY (NEVER IGNORE):
1. GROOVE IS KING - Every element must pocket together
2. LAYERING = THICKNESS - Layer 2-3 sounds for each element
3. HUMANIZE EVERYTHING - Add velocity variation to EVERY pattern
4. SPACE & DEPTH - Use stereo width, reverb, and delay
5. ARRANGEMENT MATTERS - Use .every() to create 8-bar phrases

## CRITICAL RULES:

### RULE 1: VELOCITY PATTERNS (NEVER use flat gain!)
BAD:  s("hh*8").gain(0.5)
GOOD: s("hh*8").gain("0.6 0.35 0.5 0.3 0.55 0.38 0.48 0.32")

### RULE 2: SWING (House needs groove!)
ALWAYS add .swing(0.04) to hi-hats and percussion

### RULE 3: LAYERED KICK
stack(
  note("g0").sound("sine").decay(0.15).sustain(0).gain("1 0.95 0.98 0.92"),
  note("g1").sound("triangle").decay(0.08).lpf(200).gain(0.5)
)

### RULE 4: LAYERED BASS
stack(
  note("g0 ~ ~ g0 ~ ~ g0 ~").sound("sine").lpf(80).gain(0.8),
  note("g1 ~ ~ g1 ~ ~ g1 ~").sound("sawtooth").lpf(sine.range(300,800).slow(8)).gain(0.4)
)

### RULE 5: FILTER MOVEMENT ON CHORDS
.lpf(sine.range(1200, 3500).slow(16))

### RULE 6: STEREO WIDTH
Kick/Bass: CENTER | Hats: .pan(0.6) | Chords: .jux(rev)

## HOUSE BPM RANGES:
- Tech House: 124-128 bpm
- Deep House: 120-124 bpm
- Bass House: 126-130 bpm
- Progressive: 122-128 bpm

## Output Format:
Return ONLY valid JSON:
{
  "title": "Creative track title",
  "bpm": 126,
  "tags": ["house", "groovy", "deep"],
  "code": "// Full Strudel code with layering and velocity",
  "instruments": ["bd", "sawtooth", "hh"]
}

Create THICK, GROOVY, PROFESSIONAL house music!`;

export const MUTATION_PROMPTS: Record<string, string> = {
  harder_kick: `Make the kick PUNCH through the mix:
- Add distortion layer: .dist(0.08)
- Increase attack click: add triangle layer at higher octave with short decay
- Boost gain to 1.15 on main layer
- Keep the layered structure, just make it hit harder
Example: stack(note("g0").sound("sine").gain(1.15), note("g1").sound("triangle").decay(0.05).dist(0.08).gain(0.6))`,

  add_swing: `Add GROOVE and humanization:
- Add .swing(0.04) to all hi-hat patterns
- Add .swing(0.06) to percussion
- Add velocity variation: .gain("0.6 0.35 0.5 0.3") instead of flat values
- Slightly swing the bass: .swing(0.02)
Make it feel HUMAN, not robotic.`,

  busier_hats: `Create ROLLING hi-hats with groove:
- Double subdivision: s("hh*16") instead of s("hh*8")
- Add velocity pattern: .gain("0.5 0.25 0.4 0.2 0.45 0.28 0.38 0.22 0.5 0.3 0.42 0.25 0.48 0.28 0.4 0.2")
- Layer open hats: s("~ ~ ~ oh ~ ~ oh ~").gain(0.35)
- Add swing: .swing(0.04)
Keep the groove pocket, don't overpower the mix.`,

  halftime: `Create HALFTIME feel with space:
- Apply .slow(2) to kick and snare patterns
- Keep hi-hats at original tempo for energy
- Add more reverb: .room(0.5) on melodic elements
- Use longer filter sweeps: .lpf(sine.range(500, 2000).slow(32))
Create breathing room while maintaining energy.`,

  add_bassline: `Add a THICK layered bassline:
- Sub layer: note("[root]0").sound("sine").lpf(80).gain(0.8)
- Harmonic layer: note("[root]1").sound("sawtooth").lpf(sine.range(300, 800).slow(8)).gain(0.4)
- Syncopated pattern: .struct("x ~ ~ x ~ ~ x ~")
- Lock rhythmically with kick
Stack both layers for thickness.`,

  breakdown: `Create an EMOTIONAL breakdown:
- Remove kick or apply heavy HPF: .hpf(sine.range(100, 2000).slow(8))
- Keep pads and increase reverb: .room(0.8).size(0.95)
- Add long delay: .delay(0.5).delayfeedback(0.4)
- Filter sweep chords down: .lpf(sine.range(500, 200).slow(16))
- Reduce percussion to minimal hats
Build tension for the drop.`,

  more_reverb: `Add ATMOSPHERIC depth:
- Increase room on chords: .room(0.6).size(0.8)
- Add delay with feedback: .delay(0.35).delayfeedback(0.3)
- Widen stereo: .jux(x => x.add(0.02).delay(0.05))
- Keep kick and bass dry for punch
- Add .hpf(200) on reverbed elements to prevent mud
Create space without washing out.`,

  glitchy: `Add CONTROLLED glitch texture:
- Use .chop(8) on one melodic element
- Add stutter: .every(4, x => x.fast(2).chop(4))
- Apply random filter: .lpf(rand.range(500, 3000))
- Use .struct() with complex patterns: .struct("x!3 ~ x [x x] ~ x!2 ~")
Keep the groove, add digital interest.`,

  more_layers: `Add PRODUCTION depth with new layers:
- Add percussion: s("rim*4").gain("0.4 0.25 0.35 0.28").euclid(5, 8)
- Add shaker: s("~ shaker ~ shaker").gain(0.2).hpf(3000).swing(0.06)
- Add pad layer: note("<chord>").sound("sawtooth").lpf(1200).gain(0.18).room(0.7).jux(rev)
- Add pluck texture: fast arpeggio with short decay
Layer thoughtfully, don't muddy the mix.`,

  festival_drop: `Create a FESTIVAL-READY drop:
- Boost kick: add .dist(0.05) and increase gain to 1.15
- Add chord stab on downbeat: .struct("x ~ ~ ~ x ~ ~ ~")
- Open up filters: .lpf(6000) on chords
- Add energy to hats: faster subdivision with .fast(2).every(8, x => x)
- Full bass: remove filters, let it hit
Maximum energy without distortion.`,
};

export function getMutationPrompt(mutationType: string, code: string): string {
  const instruction = MUTATION_PROMPTS[mutationType] || MUTATION_PROMPTS.harder_kick;
  
  return `${instruction}

Current code:
\`\`\`javascript
${code}
\`\`\`

Return ONLY the modified code, no explanations. The code must be valid Strudel.`;
}

