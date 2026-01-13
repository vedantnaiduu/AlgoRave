/**
 * PersonaSelector - Quick persona selection grid for DJ-style generation
 */

import { useState } from 'react';
import { Play, Pause, Info } from 'lucide-react';
import { DJ_PERSONAS, type DJPersona } from '../../lib/personas';
import { usePlayerStore } from '../../stores/playerStore';
import { playCode, stopPlayback } from '../audio/StrudelSandbox';
import clsx from 'clsx';

interface PersonaSelectorProps {
  onSelect: (persona: DJPersona) => void;
  selectedId?: string;
  className?: string;
}

export function PersonaSelector({ onSelect, selectedId, className }: PersonaSelectorProps) {
  const [previewingId, setPreviewingId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { isPlaying, currentCode } = usePlayerStore();

  const handlePreview = (persona: DJPersona, e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (previewingId === persona.id && isPlaying) {
      stopPlayback();
      setPreviewingId(null);
    } else {
      playCode(persona.codeTemplate);
      setPreviewingId(persona.id);
    }
  };

  const toggleExpand = (personaId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedId(expandedId === personaId ? null : personaId);
  };

  return (
    <div className={clsx('space-y-4', className)}>
      <div className="flex items-center justify-between">
        <h3 className="font-display font-bold text-white">DJ Personas</h3>
        <span className="text-sm text-gray-500">Click to select, preview to hear</span>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {DJ_PERSONAS.map(persona => {
          const isSelected = selectedId === persona.id;
          const isPreviewing = previewingId === persona.id && isPlaying;
          const isExpanded = expandedId === persona.id;
          
          return (
            <div
              key={persona.id}
              onClick={() => onSelect(persona)}
              className={clsx(
                'relative rounded-xl border cursor-pointer overflow-hidden',
                'transition-all duration-300',
                isSelected
                  ? 'border-[var(--neon-pink)] bg-[var(--neon-pink)]/10 shadow-[0_0_20px_rgba(255,0,255,0.2)]'
                  : 'border-[var(--border)] bg-[var(--surface)] hover:border-gray-600'
              )}
            >
              {/* Main content */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{persona.image}</span>
                    <div>
                      <h4 className="font-bold text-white">{persona.name}</h4>
                      <span className="text-xs text-gray-500">{persona.genre}</span>
                    </div>
                  </div>
                  
                  {/* Action buttons */}
                  <div className="flex gap-1">
                    <button
                      onClick={(e) => handlePreview(persona, e)}
                      className={clsx(
                        'p-2 rounded-lg transition-all',
                        isPreviewing
                          ? 'bg-[var(--neon-green)] text-black'
                          : 'bg-[var(--bg-darker)] text-gray-400 hover:text-white'
                      )}
                    >
                      {isPreviewing ? <Pause size={16} /> : <Play size={16} />}
                    </button>
                    <button
                      onClick={(e) => toggleExpand(persona.id, e)}
                      className={clsx(
                        'p-2 rounded-lg transition-all',
                        isExpanded
                          ? 'bg-[var(--neon-green)]/20 text-[var(--neon-green)]'
                          : 'bg-[var(--bg-darker)] text-gray-400 hover:text-white'
                      )}
                    >
                      <Info size={16} />
                    </button>
                  </div>
                </div>

                {/* BPM and characteristics */}
                <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                  <span className="font-mono">{persona.bpmRange[0]}-{persona.bpmRange[1]} BPM</span>
                  <span>•</span>
                  <span>{persona.styleModifiers.energy} energy</span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {persona.characteristics.slice(0, 3).map(char => (
                    <span
                      key={char}
                      className="px-2 py-0.5 rounded-full text-xs bg-[var(--bg-darker)] text-gray-400"
                    >
                      {char}
                    </span>
                  ))}
                </div>

                {/* Preview indicator */}
                {isPreviewing && (
                  <div className="mt-3 flex items-center gap-2">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className="w-1 bg-[var(--neon-green)] rounded-full animate-pulse"
                          style={{
                            height: `${8 + Math.random() * 12}px`,
                            animationDelay: `${i * 0.1}s`
                          }}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[var(--neon-green)]">Playing...</span>
                  </div>
                )}
              </div>

              {/* Expanded info */}
              {isExpanded && (
                <div className="px-4 pb-4 pt-0 border-t border-[var(--border)]">
                  <p className="text-sm text-gray-400 mt-3 mb-3">{persona.description}</p>
                  <div className="space-y-1">
                    <span className="text-xs text-gray-500 uppercase">Sample prompts:</span>
                    {persona.samplePrompts.map((prompt, i) => (
                      <p key={i} className="text-xs text-gray-400 italic">"{prompt}"</p>
                    ))}
                  </div>
                </div>
              )}

              {/* Selected indicator */}
              {isSelected && (
                <div className="absolute top-2 right-2 w-3 h-3 rounded-full bg-[var(--neon-pink)]" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

