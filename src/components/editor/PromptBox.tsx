import { useState, useCallback } from 'react';
import { Sparkles, Loader2, Wand2, Brain } from 'lucide-react';
import { usePlayerStore } from '../../stores/playerStore';
import { generateTrack } from '../../lib/api';
import { playCode } from '../audio/StrudelSandbox';
import { isOpenAIConfigured } from '../../lib/claude';
import clsx from 'clsx';

interface PromptBoxProps {
  className?: string;
  onGenerated?: () => void;
}

// More evocative, emotional prompts that AI can enhance
const EXAMPLE_PROMPTS = [
  "emotional melodic techno that makes you want to cry",
  "deep and hypnotic, like staring into the void",
  "euphoric trance that builds to an insane drop",
  "dark industrial techno for a berlin warehouse",
  "groovy tech house like john summit at a festival",
  "ambient and ethereal, floating through space",
  "aggressive dnb that tears the roof off",
  "melancholic deep house with piano chords",
];

export function PromptBox({ className, onGenerated }: PromptBoxProps) {
  const [input, setInput] = useState('');
  const { 
    isGenerating, 
    setGenerating, 
    setGeneratedOutput, 
    setCode, 
    setBpm,
    setError 
  } = usePlayerStore();

  const handleGenerate = useCallback(async () => {
    if (!input.trim() || isGenerating) return;

    setGenerating(true);
    setError(null);

    try {
      const result = await generateTrack(input);
      setGeneratedOutput(result);
      setCode(result.code);
      setBpm(result.bpm);
      
      // Auto-play the generated track
      playCode(result.code);
      
      onGenerated?.();
    } catch (error) {
      console.error('Generation failed:', error);
      setError('Failed to generate track. Please try again.');
    } finally {
      setGenerating(false);
    }
  }, [input, isGenerating, setGenerating, setGeneratedOutput, setCode, setBpm, setError, onGenerated]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleGenerate();
    }
  };

  const handleExampleClick = (prompt: string) => {
    setInput(prompt);
  };

  return (
    <div className={clsx('space-y-4', className)}>
      {/* Main prompt input */}
      <div className="relative">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Describe your vibe... (e.g., 'dark techno with acid bassline')"
          className={clsx(
            'w-full h-32 px-5 py-4 rounded-xl resize-none',
            'bg-[var(--bg-darker)] border-2 border-[var(--border)]',
            'text-white text-lg placeholder-gray-500',
            'focus:outline-none focus:border-[var(--neon-green)]',
            'transition-all duration-300',
            isGenerating && 'opacity-50'
          )}
          disabled={isGenerating}
        />
        
        {/* Character count */}
        <div className="absolute bottom-3 right-3 text-xs text-gray-600">
          {input.length}/500
        </div>
      </div>

      {/* Generate button */}
      <button
        onClick={handleGenerate}
        disabled={!input.trim() || isGenerating}
        className={clsx(
          'w-full py-4 rounded-xl font-display font-bold text-lg',
          'flex items-center justify-center gap-3',
          'transition-all duration-300',
          isGenerating
            ? 'bg-[var(--surface)] text-gray-400 cursor-wait'
            : isOpenAIConfigured()
              ? 'bg-gradient-to-r from-[var(--neon-green)] to-[var(--neon-pink)] text-black hover:shadow-[0_0_30px_rgba(0,255,0,0.4)] hover:scale-[1.02]'
              : 'bg-[var(--neon-green)] text-black hover:shadow-[0_0_30px_rgba(0,255,0,0.4)] hover:scale-[1.02]',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100'
        )}
      >
        {isGenerating ? (
          <>
            <Loader2 className="animate-spin" size={24} />
            <span>{isOpenAIConfigured() ? 'AI is crafting your beat...' : 'Generating your vibe...'}</span>
          </>
        ) : (
          <>
            {isOpenAIConfigured() ? <Brain size={24} /> : <Sparkles size={24} />}
            <span>{isOpenAIConfigured() ? 'Generate with AI' : 'Generate Track'}</span>
          </>
        )}
      </button>
      
      {/* AI enhancement notice */}
      {isOpenAIConfigured() && !isGenerating && (
        <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
          <Wand2 size={12} />
          <span>Your prompt will be enhanced with music theory, scales, and professional production techniques</span>
        </div>
      )}

      {/* Example prompts */}
      <div className="space-y-2">
        <p className="text-xs text-gray-500 uppercase tracking-wider">Try these vibes:</p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              onClick={() => handleExampleClick(prompt)}
              className={clsx(
                'px-3 py-1.5 rounded-full text-sm',
                'bg-[var(--surface)] border border-[var(--border)]',
                'text-gray-400 hover:text-[var(--neon-green)] hover:border-[var(--neon-green)]',
                'transition-all duration-200'
              )}
            >
              {prompt.length > 30 ? prompt.slice(0, 30) + '...' : prompt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

