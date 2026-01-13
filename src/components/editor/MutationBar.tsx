import { useState, useCallback } from 'react';
import { Loader2 } from 'lucide-react';
import { usePlayerStore } from '../../stores/playerStore';
import { mutateTrack } from '../../lib/api';
import { playCode } from '../audio/StrudelSandbox';
import { MUTATION_TYPES } from '../../types';
import clsx from 'clsx';

interface MutationBarProps {
  className?: string;
}

export function MutationBar({ className }: MutationBarProps) {
  const [activeMutation, setActiveMutation] = useState<string | null>(null);
  const { currentCode, setCode, setError } = usePlayerStore();

  const handleMutation = useCallback(async (mutationId: string) => {
    if (!currentCode || activeMutation) return;

    setActiveMutation(mutationId);
    setError(null);

    try {
      const result = await mutateTrack(currentCode, mutationId);
      setCode(result.code);
      
      // Auto-play the mutated code
      playCode(result.code);
    } catch (error) {
      console.error('Mutation failed:', error);
      setError('Failed to apply mutation');
    } finally {
      setActiveMutation(null);
    }
  }, [currentCode, activeMutation, setCode, setError]);

  if (!currentCode) {
    return null;
  }

  return (
    <div className={clsx('space-y-3', className)}>
      <p className="text-xs text-gray-500 uppercase tracking-wider">Mutate your track:</p>
      
      <div className="flex flex-wrap gap-2">
        {MUTATION_TYPES.map((mutation) => {
          const isActive = activeMutation === mutation.id;
          const isDisabled = activeMutation !== null && activeMutation !== mutation.id;

          return (
            <button
              key={mutation.id}
              onClick={() => handleMutation(mutation.id)}
              disabled={isDisabled}
              title={mutation.description}
              className={clsx(
                'px-4 py-2 rounded-lg font-medium',
                'flex items-center gap-2',
                'border transition-all duration-200',
                isActive
                  ? 'bg-[var(--neon-pink)] border-[var(--neon-pink)] text-white'
                  : 'bg-[var(--surface)] border-[var(--border)] text-gray-300',
                !isActive && !isDisabled && 'hover:border-[var(--neon-pink)] hover:text-[var(--neon-pink)]',
                isDisabled && 'opacity-50 cursor-not-allowed'
              )}
            >
              {isActive ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <span>{mutation.icon}</span>
              )}
              <span>{mutation.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

