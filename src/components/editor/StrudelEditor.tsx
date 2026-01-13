import { useCallback, useState, useRef } from 'react';
import Editor, { type Monaco } from '@monaco-editor/react';
import type { editor } from 'monaco-editor';
import { Play, Square, AlertCircle, Terminal, Keyboard, RotateCcw } from 'lucide-react';
import { usePlayerStore } from '../../stores/playerStore';
import { playCode, stopPlayback } from '../audio/StrudelSandbox';
import clsx from 'clsx';

type MonacoEditor = editor.IStandaloneCodeEditor;

interface StrudelEditorProps {
  className?: string;
  height?: string;
  initialCode?: string;
  onCodeChange?: (code: string) => void;
}

// Strudel language configuration for syntax highlighting
const STRUDEL_KEYWORDS = [
  'note', 'sound', 's', 'n', 'stack', 'cat', 'seq', 'slow', 'fast',
  'gain', 'pan', 'lpf', 'hpf', 'room', 'delay', 'delayfeedback',
  'struct', 'jux', 'rev', 'chop', 'slice', 'loopAt', 'striate',
  'bank', 'cut', 'dist', 'shape', 'vowel', 'speed', 'begin', 'end',
  'setcps', 'setcpm', 'samples', 'irand', 'sine', 'cosine', 'range',
  'scale', 'fit', 'every', 'when', 'sometimes', 'often', 'rarely',
];

const STRUDEL_SAMPLE_BANKS = [
  'RolandTR808', 'RolandTR909', 'KorgDDM110', 'RolandCompurhythm1000',
  'breaks125', 'breaks152', 'breaks165', 'breaks180',
  'bd', 'sd', 'hh', 'oh', 'cp', 'rim', 'tom', 'cy',
  'sawtooth', 'square', 'triangle', 'sine', 'supersaw',
];

export function StrudelEditor({
  className,
  height = '400px',
  initialCode,
  onCodeChange,
}: StrudelEditorProps) {
  const editorRef = useRef<MonacoEditor | null>(null);
  const { currentCode, setCode, isPlaying, generatedOutput, error } = usePlayerStore();
  const [localError, setLocalError] = useState<string | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);

  // Use initial code or current code from store
  const displayCode = initialCode ?? currentCode;

  // Handle editor mount
  const handleEditorDidMount = useCallback((editor: MonacoEditor, monaco: Monaco) => {
    editorRef.current = editor;

    // Register Strudel language (based on JavaScript)
    monaco.languages.register({ id: 'strudel' });

    // Define token provider for syntax highlighting
    monaco.languages.setMonarchTokensProvider('strudel', {
      keywords: STRUDEL_KEYWORDS,
      banks: STRUDEL_SAMPLE_BANKS,
      
      tokenizer: {
        root: [
          // Comments
          [/\/\/.*$/, 'comment'],
          [/\/\*/, 'comment', '@comment'],
          
          // Strings
          [/"([^"\\]|\\.)*$/, 'string.invalid'],
          [/"/, 'string', '@string_double'],
          [/'([^'\\]|\\.)*$/, 'string.invalid'],
          [/'/, 'string', '@string_single'],
          
          // Mini-notation patterns in strings
          [/`[^`]*`/, 'string.pattern'],
          
          // Numbers
          [/\d+(\.\d+)?/, 'number'],
          
          // Strudel functions
          [/\b(note|sound|s|n|stack|cat|seq)\b/, 'keyword.control'],
          [/\b(slow|fast|rev|jux|struct|every|when)\b/, 'keyword.modifier'],
          [/\b(gain|pan|lpf|hpf|room|delay|dist)\b/, 'keyword.effect'],
          [/\b(chop|slice|loopAt|striate|fit|cut)\b/, 'keyword.sample'],
          [/\b(bank|samples)\b/, 'keyword.bank'],
          [/\b(setcps|setcpm|irand|sine|cosine|range|scale)\b/, 'keyword.util'],
          
          // Sample bank names
          [/\b(RolandTR808|RolandTR909|KorgDDM110|breaks\d+)\b/, 'type.bank'],
          [/\b(bd|sd|hh|oh|cp|rim|tom|cy)\b/, 'type.sample'],
          [/\b(sawtooth|square|triangle|sine|supersaw)\b/, 'type.synth'],
          
          // Operators
          [/[{}()\[\]]/, '@brackets'],
          [/[<>]/, 'delimiter.angle'],
          [/[.,;]/, 'delimiter'],
          [/[$:!~|*]/, 'operator'],
          
          // Identifiers
          [/[a-zA-Z_]\w*/, 'identifier'],
        ],
        
        comment: [
          [/[^/*]+/, 'comment'],
          [/\*\//, 'comment', '@pop'],
          [/[/*]/, 'comment'],
        ],
        
        string_double: [
          [/[^\\"]+/, 'string'],
          [/\\./, 'string.escape'],
          [/"/, 'string', '@pop'],
        ],
        
        string_single: [
          [/[^\\']+/, 'string'],
          [/\\./, 'string.escape'],
          [/'/, 'string', '@pop'],
        ],
      },
    });

    // Define a custom theme for Strudel
    monaco.editor.defineTheme('strudel-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '6A9955', fontStyle: 'italic' },
        { token: 'keyword.control', foreground: 'C586C0', fontStyle: 'bold' },
        { token: 'keyword.modifier', foreground: 'DCDCAA' },
        { token: 'keyword.effect', foreground: '4EC9B0' },
        { token: 'keyword.sample', foreground: 'CE9178' },
        { token: 'keyword.bank', foreground: 'FF79C6', fontStyle: 'bold' },
        { token: 'keyword.util', foreground: '9CDCFE' },
        { token: 'type.bank', foreground: 'FF79C6' },
        { token: 'type.sample', foreground: 'F78C6C' },
        { token: 'type.synth', foreground: '82AAFF' },
        { token: 'string', foreground: 'CE9178' },
        { token: 'string.pattern', foreground: '98C379', fontStyle: 'bold' },
        { token: 'number', foreground: 'B5CEA8' },
        { token: 'operator', foreground: 'D4D4D4' },
      ],
      colors: {
        'editor.background': '#0d0d0d',
        'editor.foreground': '#d4d4d4',
        'editor.lineHighlightBackground': '#1a1a2e',
        'editorCursor.foreground': '#00ff88',
        'editor.selectionBackground': '#264f78',
        'editorLineNumber.foreground': '#4a4a4a',
        'editorLineNumber.activeForeground': '#00ff88',
      },
    });

    // Set the theme
    monaco.editor.setTheme('strudel-dark');

    // Add keyboard shortcut for evaluation (Ctrl+Enter or Cmd+Enter)
    editor.addAction({
      id: 'evaluate-strudel',
      label: 'Evaluate Strudel Code',
      keybindings: [
        monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter,
      ],
      run: () => {
        handleEvaluate();
      },
    });

    // Add keyboard shortcut for stop (Ctrl+. or Cmd+.)
    editor.addAction({
      id: 'stop-strudel',
      label: 'Stop Playback',
      keybindings: [
        monaco.KeyMod.CtrlCmd | monaco.KeyCode.Period,
      ],
      run: () => {
        handleStop();
      },
    });
  }, []);

  // Handle code changes
  const handleEditorChange = useCallback((value: string | undefined) => {
    if (value !== undefined) {
      setCode(value);
      onCodeChange?.(value);
      setLocalError(null);
    }
  }, [setCode, onCodeChange]);

  // Evaluate and play the code
  const handleEvaluate = useCallback(async () => {
    const code = editorRef.current?.getValue() || currentCode;
    if (!code) return;

    setIsEvaluating(true);
    setLocalError(null);

    try {
      await playCode(code);
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : 'Evaluation failed');
    } finally {
      setIsEvaluating(false);
    }
  }, [currentCode]);

  // Stop playback
  const handleStop = useCallback(() => {
    stopPlayback();
    setLocalError(null);
  }, []);

  // Reset to original generated code
  const handleReset = useCallback(() => {
    if (generatedOutput?.code) {
      setCode(generatedOutput.code);
      setLocalError(null);
    }
  }, [generatedOutput, setCode]);

  // Display error (from store or local)
  const displayError = error || localError;

  return (
    <div className={clsx('flex flex-col rounded-xl overflow-hidden', className)}>
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#0d0d0d] border-b border-[var(--border)]">
        <div className="flex items-center gap-2">
          <Terminal size={16} className="text-[var(--neon-green)]" />
          <span className="text-sm font-mono text-gray-400">Strudel REPL</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Shortcuts hint */}
          <button
            onClick={() => setShowShortcuts(!showShortcuts)}
            className={clsx(
              'p-2 rounded-lg transition-colors',
              showShortcuts
                ? 'bg-[var(--neon-green)]/20 text-[var(--neon-green)]'
                : 'text-gray-500 hover:text-gray-300'
            )}
            title="Keyboard shortcuts"
          >
            <Keyboard size={16} />
          </button>

          {/* Reset button */}
          {generatedOutput && currentCode !== generatedOutput.code && (
            <button
              onClick={handleReset}
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              title="Reset to original"
            >
              <RotateCcw size={16} />
            </button>
          )}

          {/* Stop button */}
          {isPlaying && (
            <button
              onClick={handleStop}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors border border-red-500/30"
            >
              <Square size={14} fill="currentColor" />
              <span className="text-sm font-medium">Stop</span>
            </button>
          )}

          {/* Run button */}
          <button
            onClick={handleEvaluate}
            disabled={isEvaluating}
            className={clsx(
              'flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all',
              isPlaying
                ? 'bg-[var(--neon-green)] text-black hover:shadow-[0_0_20px_rgba(0,255,136,0.4)]'
                : 'bg-[var(--neon-green)]/20 text-[var(--neon-green)] border border-[var(--neon-green)]/50 hover:bg-[var(--neon-green)] hover:text-black'
            )}
          >
            <Play size={14} fill={isPlaying ? 'currentColor' : 'none'} />
            <span className="text-sm">{isEvaluating ? 'Running...' : isPlaying ? 'Update' : 'Run'}</span>
          </button>
        </div>
      </div>

      {/* Shortcuts panel */}
      {showShortcuts && (
        <div className="px-4 py-2 bg-[#0a0a0a] border-b border-[var(--border)] text-xs text-gray-400">
          <div className="flex gap-6">
            <div className="flex items-center gap-2">
              <kbd className="px-2 py-1 rounded bg-[var(--surface)] border border-[var(--border)] text-[var(--neon-green)]">
                Ctrl+Enter
              </kbd>
              <span>Evaluate code</span>
            </div>
            <div className="flex items-center gap-2">
              <kbd className="px-2 py-1 rounded bg-[var(--surface)] border border-[var(--border)] text-red-400">
                Ctrl+.
              </kbd>
              <span>Stop playback</span>
            </div>
          </div>
        </div>
      )}

      {/* Monaco Editor */}
      <div className="flex-1 min-h-0">
        <Editor
          height={height}
          defaultLanguage="strudel"
          value={displayCode}
          onChange={handleEditorChange}
          onMount={handleEditorDidMount}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            fontLigatures: true,
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            padding: { top: 16, bottom: 16 },
            renderLineHighlight: 'line',
            cursorBlinking: 'smooth',
            cursorSmoothCaretAnimation: 'on',
            smoothScrolling: true,
            tabSize: 2,
            automaticLayout: true,
            bracketPairColorization: { enabled: true },
            guides: {
              bracketPairs: true,
              indentation: true,
            },
          }}
        />
      </div>

      {/* Error display */}
      {displayError && (
        <div className="flex items-start gap-3 px-4 py-3 bg-red-500/10 border-t border-red-500/30">
          <AlertCircle size={18} className="text-red-400 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-medium text-red-400">Evaluation Error</p>
            <pre className="text-xs text-red-300/80 mt-1 whitespace-pre-wrap font-mono">
              {displayError}
            </pre>
          </div>
        </div>
      )}

      {/* Status bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#0a0a0a] border-t border-[var(--border)] text-xs">
        <div className="flex items-center gap-4 text-gray-500">
          <span>Strudel Live Coding</span>
          {isPlaying && (
            <span className="flex items-center gap-1.5 text-[var(--neon-green)]">
              <span className="w-2 h-2 rounded-full bg-[var(--neon-green)] animate-pulse" />
              Playing
            </span>
          )}
        </div>
        <div className="text-gray-500">
          <span>DJ_Dave Samples Ready</span>
        </div>
      </div>
    </div>
  );
}

