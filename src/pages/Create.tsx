import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, Loader2, Sparkles, ChevronDown, ChevronUp, Wand2, Trophy, Terminal } from 'lucide-react';
import { PromptBox } from '../components/editor/PromptBox';
import { CodeEditor } from '../components/editor/CodeEditor';
import { MutationBar } from '../components/editor/MutationBar';
import { StrudelEditor } from '../components/editor/StrudelEditor';
import { WaveformVisualizer } from '../components/audio/WaveformVisualizer';
import { TransportControls } from '../components/audio/TransportControls';
import { AuthModal } from '../components/layout/AuthModal';
import { PersonaSelector } from '../components/agent/PersonaSelector';
import { XpBadge, GamificationPanel, AchievementToast, LevelUpToast } from '../components/gamification/GamificationPanel';
import { usePlayerStore } from '../stores/playerStore';
import { useGamificationStore, ACHIEVEMENTS } from '../stores/gamificationStore';
import { useAuth } from '../hooks/useAuth';
import { publishTrack, generateTrack } from '../lib/api';
import { playCode } from '../components/audio/StrudelSandbox';
import { isOpenAIConfigured } from '../lib/claude';
import type { DJPersona } from '../lib/personas';
import clsx from 'clsx';
import { AnimatePresence } from 'framer-motion';

type CreateMode = 'prompt' | 'persona';
type NotificationType = { type: 'achievement' | 'level_up' | 'xp'; data: unknown } | null;

export function Create() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { generatedOutput, currentCode, error, setGeneratedOutput, setCode, setBpm, setGenerating } = usePlayerStore();
  const { recordTrackCreated, recordAiGeneration, recordPersonaUsed, popNotification, refreshDailyChallenges } = useGamificationStore();
  const [isPublishing, setIsPublishing] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [publishModal, setPublishModal] = useState(false);
  const [title, setTitle] = useState('');
  const [tags, setTags] = useState('');
  const [mode, setMode] = useState<CreateMode>('prompt');
  const [selectedPersona, setSelectedPersona] = useState<DJPersona | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showGamification, setShowGamification] = useState(false);
  const [notification, setNotification] = useState<NotificationType>(null);

  // Check for pending notifications
  useEffect(() => {
    refreshDailyChallenges();
    const checkNotifications = () => {
      const pending = popNotification();
      if (pending && pending.type !== 'xp') {
        setNotification(pending);
      }
    };
    const interval = setInterval(checkNotifications, 500);
    return () => clearInterval(interval);
  }, [popNotification, refreshDailyChallenges]);

  const handlePersonaSelect = useCallback(async (persona: DJPersona) => {
    setSelectedPersona(persona);
    
    // Record gamification
    recordPersonaUsed(persona.id);
    recordTrackCreated(persona.genre);
    
    // Generate based on persona template
    setGenerating(true);
    try {
      // Use the persona's code template directly for preview
      setCode(persona.codeTemplate);
      setBpm(Math.floor((persona.bpmRange[0] + persona.bpmRange[1]) / 2));
      setGeneratedOutput({
        title: `${persona.name} Style Beat`,
        bpm: Math.floor((persona.bpmRange[0] + persona.bpmRange[1]) / 2),
        tags: [persona.genre.toLowerCase().replace(/\s+/g, '-'), ...persona.characteristics.slice(0, 2).map(c => c.toLowerCase().replace(/\s+/g, '-'))],
        code: persona.codeTemplate,
        instruments: ['bd', 'hh', 'sd', 'sawtooth'],
      });
      
      // Auto-play
      playCode(persona.codeTemplate);
    } finally {
      setGenerating(false);
    }
  }, [setCode, setBpm, setGeneratedOutput, setGenerating, recordPersonaUsed, recordTrackCreated]);

  const handleAgentPrompt = useCallback(async (prompt: string, persona?: DJPersona) => {
    setGenerating(true);
    try {
      if (persona) {
        setSelectedPersona(persona);
        recordPersonaUsed(persona.id);
      }
      
      // Record AI generation
      recordAiGeneration();
      
      const result = await generateTrack(prompt);
      setGeneratedOutput(result);
      setCode(result.code);
      setBpm(result.bpm);
      
      // Record track creation
      const genre = result.tags?.find(t => ['techno', 'house', 'ambient', 'dnb', 'trance'].includes(t.toLowerCase()));
      recordTrackCreated(genre);
      
      // Auto-play
      playCode(result.code);
    } catch (error) {
      console.error('Generation failed:', error);
    } finally {
      setGenerating(false);
    }
  }, [setCode, setBpm, setGeneratedOutput, setGenerating, recordPersonaUsed, recordAiGeneration, recordTrackCreated]);

  const handlePublish = useCallback(async () => {
    if (!user) {
      setShowAuth(true);
      return;
    }

    if (!currentCode || !generatedOutput) return;

    setPublishModal(true);
    setTitle(generatedOutput.title);
    setTags(generatedOutput.tags.join(', '));
  }, [user, currentCode, generatedOutput]);

  const confirmPublish = useCallback(async () => {
    if (!currentCode || !generatedOutput) return;

    setIsPublishing(true);
    try {
      const track = await publishTrack({
        title: title || generatedOutput.title,
        code: currentCode,
        bpm: generatedOutput.bpm,
        tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
        instruments: generatedOutput.instruments,
      });
      navigate(`/track/${track.id}`);
    } catch (error) {
      console.error('Failed to publish:', error);
    } finally {
      setIsPublishing(false);
      setPublishModal(false);
    }
  }, [currentCode, generatedOutput, title, tags, navigate]);

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* XP Badge and Gamification Toggle */}
        <div className="flex justify-between items-center mb-4">
          <XpBadge />
          <button
            onClick={() => setShowGamification(!showGamification)}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600/20 hover:bg-purple-600/40 rounded-full border border-purple-500/30 transition-all"
          >
            <Trophy className="w-4 h-4 text-yellow-400" />
            <span className="text-sm text-white">Achievements</span>
          </button>
        </div>

        {/* Gamification Panel (collapsible) */}
        <AnimatePresence>
          {showGamification && (
            <div className="mb-6">
              <GamificationPanel />
            </div>
          )}
        </AnimatePresence>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-2">
            Create Your <span className="text-[var(--neon-green)]">Vibe</span>
          </h1>
          <p className="text-gray-400">
            {isOpenAIConfigured() 
              ? 'Describe your vibe and AI will craft production-quality beats with music theory'
              : 'Describe the music you want or pick a DJ persona to get started'}
          </p>
          {isOpenAIConfigured() && (
            <div className="flex items-center justify-center gap-2 mt-2 text-sm text-[var(--neon-pink)]">
              <Wand2 size={14} />
              <span>AI-Enhanced with Music Theory</span>
            </div>
          )}
        </div>

        {/* Mode Tabs */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {[
            { id: 'prompt' as const, label: isOpenAIConfigured() ? 'AI Prompt' : 'Quick Prompt', icon: Sparkles },
            { id: 'persona' as const, label: 'DJ Personas', icon: null },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setMode(tab.id)}
              className={clsx(
                'px-6 py-3 rounded-full font-medium transition-all duration-200',
                mode === tab.id
                  ? 'bg-[var(--neon-green)] text-black'
                  : 'bg-[var(--surface)] text-gray-400 hover:text-white border border-[var(--border)]'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Mode Content */}
        {mode === 'prompt' && (
          <div className="mb-8">
            <PromptBox />
          </div>
        )}

        {mode === 'persona' && (
          <div className="mb-8">
            <PersonaSelector
              onSelect={handlePersonaSelect}
              selectedId={selectedPersona?.id}
            />
          </div>
        )}

        {/* Generated content */}
        {generatedOutput && (
          <div className="space-y-6">
            {/* Track info header */}
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-3">
                  {selectedPersona && (
                    <span className="text-2xl">{selectedPersona.image}</span>
                  )}
                  <h2 className="text-xl font-bold text-white">{generatedOutput.title}</h2>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm text-[var(--neon-green)] font-mono">
                    {generatedOutput.bpm} BPM
                  </span>
                  <span className="text-gray-600">•</span>
                  <div className="flex gap-1">
                    {generatedOutput.tags.map((tag) => (
                      <span key={tag} className="text-xs px-2 py-0.5 rounded bg-[var(--surface)] text-gray-400">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <button
                onClick={handlePublish}
                disabled={isPublishing}
                className={clsx(
                  'flex items-center gap-2 px-6 py-3 rounded-lg font-medium',
                  'bg-[var(--neon-pink)] text-white',
                  'hover:shadow-[0_0_20px_rgba(255,0,255,0.4)] transition-all',
                  'disabled:opacity-50'
                )}
              >
                <Upload size={18} />
                <span>Publish</span>
              </button>
            </div>

            {/* Waveform visualization */}
            <div className="card p-6">
              <div className="h-48 mb-6">
                <WaveformVisualizer variant="bars" barCount={96} />
              </div>
              <div className="flex justify-center">
                <TransportControls size="lg" />
              </div>
            </div>

            {/* Mutation buttons */}
            <div className="card p-6">
              <MutationBar />
            </div>

            {/* Live Code Editor Section */}
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              {showAdvanced ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              <Terminal size={18} />
              <span>Live Code Editor</span>
            </button>

            {showAdvanced && (
              <div className="card overflow-hidden">
                <StrudelEditor height="450px" />
              </div>
            )}

            {/* Error display */}
            {error && (
              <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400">
                {error}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Auth modal */}
      <AuthModal isOpen={showAuth} onClose={() => setShowAuth(false)} />

      {/* Publish modal */}
      {publishModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setPublishModal(false)}
          />
          <div className="relative w-full max-w-md bg-[var(--surface)] rounded-2xl border border-[var(--border)] p-6">
            <h2 className="font-display text-xl font-bold text-white mb-4">
              Publish Your Track
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="input-dark"
                  placeholder="Track title"
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-400 mb-1">Tags</label>
                <input
                  type="text"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  className="input-dark"
                  placeholder="techno, acid, dark (comma separated)"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setPublishModal(false)}
                  className="flex-1 py-3 rounded-lg border border-[var(--border)] text-gray-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmPublish}
                  disabled={isPublishing}
                  className={clsx(
                    'flex-1 py-3 rounded-lg font-medium flex items-center justify-center gap-2',
                    'bg-[var(--neon-green)] text-black',
                    'disabled:opacity-50'
                  )}
                >
                  {isPublishing && <Loader2 className="animate-spin" size={18} />}
                  <span>Publish</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Achievement/Level Up Notifications */}
      <AnimatePresence>
        {notification?.type === 'achievement' && (
          <AchievementToast
            achievement={notification.data as typeof ACHIEVEMENTS[0]}
            onClose={() => setNotification(null)}
          />
        )}
        {notification?.type === 'level_up' && (
          <LevelUpToast
            level={(notification.data as { level: number; title: string }).level}
            title={(notification.data as { level: number; title: string }).title}
            onClose={() => setNotification(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
