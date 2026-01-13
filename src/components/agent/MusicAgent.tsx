/**
 * Music Agent - AI-powered assistant to help generate music prompts
 * Guides users through creating the perfect vibe description
 */

import { useState, useCallback } from 'react';
import { Sparkles, Wand2, ChevronRight, RotateCcw, Music2 } from 'lucide-react';
import { DJ_PERSONAS, type DJPersona, generatePersonaPrompt } from '../../lib/personas';
import clsx from 'clsx';

interface MusicAgentProps {
  onPromptGenerated: (prompt: string, persona?: DJPersona) => void;
  className?: string;
}

type AgentStep = 'mood' | 'energy' | 'genre' | 'persona' | 'customize' | 'result';

interface AgentState {
  mood: string;
  energy: string;
  genre: string;
  persona: DJPersona | null;
  customDetails: string;
}

const MOODS = [
  { id: 'euphoric', label: 'Euphoric', emoji: '✨', description: 'Uplifting, festival vibes' },
  { id: 'dark', label: 'Dark', emoji: '🌑', description: 'Moody, underground' },
  { id: 'groovy', label: 'Groovy', emoji: '🕺', description: 'Funky, danceable' },
  { id: 'emotional', label: 'Emotional', emoji: '💫', description: 'Deep, moving' },
  { id: 'hypnotic', label: 'Hypnotic', emoji: '🌀', description: 'Trance-like, mesmerizing' },
  { id: 'aggressive', label: 'Aggressive', emoji: '⚡', description: 'Intense, powerful' },
];

const ENERGY_LEVELS = [
  { id: 'chill', label: 'Chill', description: 'Low energy, relaxed' },
  { id: 'warm-up', label: 'Warm Up', description: 'Building momentum' },
  { id: 'prime-time', label: 'Prime Time', description: 'Peak dance floor' },
  { id: 'peak', label: 'Peak', description: 'Maximum intensity' },
];

const GENRES = [
  { id: 'tech-house', label: 'Tech House' },
  { id: 'melodic-house', label: 'Melodic House' },
  { id: 'bass-house', label: 'Bass House' },
  { id: 'techno', label: 'Techno' },
  { id: 'hard-techno', label: 'Hard Techno' },
  { id: 'minimal', label: 'Minimal' },
  { id: 'progressive', label: 'Progressive' },
  { id: 'uk-garage', label: 'UK Garage' },
  { id: 'drum-and-bass', label: 'Drum & Bass' },
  { id: 'ambient', label: 'Ambient' },
];

export function MusicAgent({ onPromptGenerated, className }: MusicAgentProps) {
  const [step, setStep] = useState<AgentStep>('mood');
  const [state, setState] = useState<AgentState>({
    mood: '',
    energy: '',
    genre: '',
    persona: null,
    customDetails: '',
  });
  const [showAgent, setShowAgent] = useState(false);

  const reset = useCallback(() => {
    setStep('mood');
    setState({
      mood: '',
      energy: '',
      genre: '',
      persona: null,
      customDetails: '',
    });
  }, []);

  const selectMood = (moodId: string) => {
    setState(s => ({ ...s, mood: moodId }));
    setStep('energy');
  };

  const selectEnergy = (energyId: string) => {
    setState(s => ({ ...s, energy: energyId }));
    setStep('genre');
  };

  const selectGenre = (genreId: string) => {
    setState(s => ({ ...s, genre: genreId }));
    setStep('persona');
  };

  const selectPersona = (persona: DJPersona | null) => {
    setState(s => ({ ...s, persona }));
    setStep('customize');
  };

  const generatePrompt = useCallback(() => {
    const { mood, energy, genre, persona, customDetails } = state;
    
    let prompt = '';
    
    // Build base prompt from selections
    const moodLabel = MOODS.find(m => m.id === mood)?.label.toLowerCase() || '';
    const energyLabel = ENERGY_LEVELS.find(e => e.id === energy)?.description.toLowerCase() || '';
    const genreLabel = GENRES.find(g => g.id === genre)?.label || '';
    
    if (persona) {
      // Use persona-based generation
      const personaPrompt = generatePersonaPrompt(persona, customDetails || undefined);
      prompt = `${moodLabel} ${personaPrompt}`;
    } else {
      // Build from scratch
      prompt = `${moodLabel} ${genreLabel}, ${energyLabel}`;
      if (customDetails) {
        prompt += `, ${customDetails}`;
      }
    }
    
    // Add BPM based on genre/persona
    const bpm = persona 
      ? Math.floor((persona.bpmRange[0] + persona.bpmRange[1]) / 2)
      : genre === 'drum-and-bass' ? 174
      : genre === 'hard-techno' ? 140
      : genre === 'ambient' ? 80
      : 128;
    
    prompt += `, ${bpm} bpm`;
    
    setStep('result');
    onPromptGenerated(prompt, persona || undefined);
  }, [state, onPromptGenerated]);

  const skipToPersona = () => {
    setShowAgent(true);
    setStep('persona');
  };

  if (!showAgent) {
    return (
      <div className={clsx('space-y-4', className)}>
        <button
          onClick={() => setShowAgent(true)}
          className={clsx(
            'w-full py-4 px-6 rounded-xl',
            'bg-gradient-to-r from-purple-600/20 to-pink-600/20',
            'border border-purple-500/30',
            'flex items-center justify-center gap-3',
            'text-purple-300 hover:text-white',
            'hover:border-purple-500/50 hover:from-purple-600/30 hover:to-pink-600/30',
            'transition-all duration-300'
          )}
        >
          <Wand2 size={20} />
          <span className="font-medium">Use Music Agent to craft your vibe</span>
        </button>
        
        <button
          onClick={skipToPersona}
          className={clsx(
            'w-full py-3 px-6 rounded-xl',
            'bg-[var(--surface)] border border-[var(--border)]',
            'flex items-center justify-center gap-3',
            'text-gray-400 hover:text-white hover:border-[var(--neon-green)]/50',
            'transition-all duration-200'
          )}
        >
          <Music2 size={18} />
          <span>Or pick a DJ Persona directly</span>
        </button>
      </div>
    );
  }

  return (
    <div className={clsx('card p-6', className)}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <Sparkles size={20} className="text-white" />
          </div>
          <div>
            <h3 className="font-display font-bold text-white">Music Agent</h3>
            <p className="text-sm text-gray-400">Let's craft your perfect vibe</p>
          </div>
        </div>
        <button
          onClick={reset}
          className="p-2 rounded-lg hover:bg-[var(--surface)] text-gray-400 hover:text-white transition-colors"
        >
          <RotateCcw size={18} />
        </button>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-2 mb-6">
        {['mood', 'energy', 'genre', 'persona', 'customize'].map((s, i) => (
          <div
            key={s}
            className={clsx(
              'h-1 flex-1 rounded-full transition-colors',
              ['mood', 'energy', 'genre', 'persona', 'customize'].indexOf(step) >= i
                ? 'bg-[var(--neon-green)]'
                : 'bg-[var(--surface)]'
            )}
          />
        ))}
      </div>

      {/* Step Content */}
      {step === 'mood' && (
        <div className="space-y-4">
          <p className="text-gray-300">What's the mood you're going for?</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {MOODS.map(mood => (
              <button
                key={mood.id}
                onClick={() => selectMood(mood.id)}
                className={clsx(
                  'p-4 rounded-xl border text-left',
                  'hover:border-[var(--neon-green)] hover:bg-[var(--neon-green)]/5',
                  'transition-all duration-200',
                  state.mood === mood.id
                    ? 'border-[var(--neon-green)] bg-[var(--neon-green)]/10'
                    : 'border-[var(--border)] bg-[var(--surface)]'
                )}
              >
                <span className="text-2xl mb-2 block">{mood.emoji}</span>
                <span className="font-medium text-white block">{mood.label}</span>
                <span className="text-xs text-gray-500">{mood.description}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 'energy' && (
        <div className="space-y-4">
          <p className="text-gray-300">What energy level?</p>
          <div className="space-y-2">
            {ENERGY_LEVELS.map(energy => (
              <button
                key={energy.id}
                onClick={() => selectEnergy(energy.id)}
                className={clsx(
                  'w-full p-4 rounded-xl border text-left',
                  'flex items-center justify-between',
                  'hover:border-[var(--neon-green)] hover:bg-[var(--neon-green)]/5',
                  'transition-all duration-200',
                  state.energy === energy.id
                    ? 'border-[var(--neon-green)] bg-[var(--neon-green)]/10'
                    : 'border-[var(--border)] bg-[var(--surface)]'
                )}
              >
                <div>
                  <span className="font-medium text-white block">{energy.label}</span>
                  <span className="text-sm text-gray-500">{energy.description}</span>
                </div>
                <ChevronRight className="text-gray-500" size={20} />
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 'genre' && (
        <div className="space-y-4">
          <p className="text-gray-300">Pick a genre:</p>
          <div className="flex flex-wrap gap-2">
            {GENRES.map(genre => (
              <button
                key={genre.id}
                onClick={() => selectGenre(genre.id)}
                className={clsx(
                  'px-4 py-2 rounded-full border',
                  'hover:border-[var(--neon-green)] hover:bg-[var(--neon-green)]/5',
                  'transition-all duration-200',
                  state.genre === genre.id
                    ? 'border-[var(--neon-green)] bg-[var(--neon-green)]/10 text-white'
                    : 'border-[var(--border)] bg-[var(--surface)] text-gray-300'
                )}
              >
                {genre.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 'persona' && (
        <div className="space-y-4">
          <p className="text-gray-300">Want to vibe like a specific DJ?</p>
          <div className="grid grid-cols-2 gap-3 max-h-[300px] overflow-y-auto pr-2">
            {DJ_PERSONAS.map(persona => (
              <button
                key={persona.id}
                onClick={() => selectPersona(persona)}
                className={clsx(
                  'p-4 rounded-xl border text-left',
                  'hover:border-[var(--neon-pink)] hover:bg-[var(--neon-pink)]/5',
                  'transition-all duration-200',
                  state.persona?.id === persona.id
                    ? 'border-[var(--neon-pink)] bg-[var(--neon-pink)]/10'
                    : 'border-[var(--border)] bg-[var(--surface)]'
                )}
              >
                <span className="text-2xl mb-1 block">{persona.image}</span>
                <span className="font-medium text-white block">{persona.name}</span>
                <span className="text-xs text-gray-500">{persona.genre}</span>
              </button>
            ))}
          </div>
          <button
            onClick={() => selectPersona(null)}
            className="w-full py-3 text-gray-400 hover:text-white transition-colors"
          >
            Skip - I'll freestyle it
          </button>
        </div>
      )}

      {step === 'customize' && (
        <div className="space-y-4">
          <p className="text-gray-300">
            Any specific details? (optional)
          </p>
          {state.persona && (
            <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">{state.persona.image}</span>
                <div>
                  <span className="font-medium text-white">{state.persona.name}</span>
                  <span className="text-sm text-gray-500 block">{state.persona.genre}</span>
                </div>
              </div>
              <p className="text-sm text-gray-400">{state.persona.description}</p>
            </div>
          )}
          <textarea
            value={state.customDetails}
            onChange={(e) => setState(s => ({ ...s, customDetails: e.target.value }))}
            placeholder="e.g., add vocal chops, make it more aggressive, include breakdown..."
            className={clsx(
              'w-full h-24 px-4 py-3 rounded-xl resize-none',
              'bg-[var(--bg-darker)] border border-[var(--border)]',
              'text-white placeholder-gray-500',
              'focus:outline-none focus:border-[var(--neon-green)]'
            )}
          />
          <button
            onClick={generatePrompt}
            className={clsx(
              'w-full py-4 rounded-xl font-display font-bold',
              'bg-[var(--neon-green)] text-black',
              'hover:shadow-[0_0_30px_rgba(0,255,0,0.4)]',
              'flex items-center justify-center gap-2',
              'transition-all duration-300'
            )}
          >
            <Sparkles size={20} />
            <span>Generate My Vibe</span>
          </button>
        </div>
      )}

      {step === 'result' && (
        <div className="text-center py-4">
          <div className="w-16 h-16 rounded-full bg-[var(--neon-green)]/20 flex items-center justify-center mx-auto mb-4">
            <Sparkles size={32} className="text-[var(--neon-green)]" />
          </div>
          <p className="text-lg text-white mb-2">Prompt generated!</p>
          <p className="text-gray-400">Check out your track below</p>
          <button
            onClick={reset}
            className="mt-4 px-6 py-2 rounded-full border border-[var(--border)] text-gray-400 hover:text-white hover:border-gray-500 transition-colors"
          >
            Start Over
          </button>
        </div>
      )}
    </div>
  );
}

