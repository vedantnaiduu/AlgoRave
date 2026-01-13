import { useCallback, useState } from 'react';
import Editor from '@monaco-editor/react';
import { Eye, EyeOff, Copy, Check, Play, RotateCcw } from 'lucide-react';
import { usePlayerStore } from '../../stores/playerStore';
import { playCode, stopPlayback } from '../audio/StrudelSandbox';
import clsx from 'clsx';

interface CodeEditorProps {
  className?: string;
  readOnly?: boolean;
  showToggle?: boolean;
  defaultVisible?: boolean;
}

export function CodeEditor({
  className,
  readOnly = false,
  showToggle = true,
  defaultVisible = false,
}: CodeEditorProps) {
  const [isVisible, setIsVisible] = useState(defaultVisible);
  const [copied, setCopied] = useState(false);
  const { currentCode, setCode, isPlaying, generatedOutput } = usePlayerStore();

  const handleEditorChange = useCallback((value: string | undefined) => {
    if (value !== undefined && !readOnly) {
      setCode(value);
    }
  }, [setCode, readOnly]);

  const handleCopy = useCallback(async () => {
    if (currentCode) {
      await navigator.clipboard.writeText(currentCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [currentCode]);

  const handlePlay = useCallback(() => {
    if (currentCode) {
      if (isPlaying) {
        stopPlayback();
      } else {
        playCode(currentCode);
      }
    }
  }, [currentCode, isPlaying]);

  const handleReset = useCallback(() => {
    if (generatedOutput) {
      setCode(generatedOutput.code);
    }
  }, [generatedOutput, setCode]);

  if (!currentCode && !showToggle) {
    return null;
  }

  return (
    <div className={clsx('space-y-3', className)}>
      {/* Toggle header */}
      {showToggle && (
        <div className="flex items-center justify-between">
          <button
            onClick={() => setIsVisible(!isVisible)}
            className={clsx(
              'flex items-center gap-2 px-4 py-2 rounded-lg',
              'bg-[var(--surface)] border border-[var(--border)]',
              'text-gray-400 hover:text-white hover:border-gray-500',
              'transition-all duration-200'
            )}
          >
            {isVisible ? (
              <>
                <EyeOff size={16} />
                <span>Hide Code</span>
              </>
            ) : (
              <>
                <Eye size={16} />
                <span>View Code</span>
              </>
            )}
          </button>

          {isVisible && currentCode && (
            <div className="flex items-center gap-2">
              {/* Reset button */}
              {generatedOutput && currentCode !== generatedOutput.code && (
                <button
                  onClick={handleReset}
                  className="p-2 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-gray-400 hover:text-white transition-colors"
                  title="Reset to original"
                >
                  <RotateCcw size={16} />
                </button>
              )}

              {/* Play button */}
              <button
                onClick={handlePlay}
                className={clsx(
                  'p-2 rounded-lg border transition-colors',
                  isPlaying
                    ? 'bg-[var(--neon-green)] border-[var(--neon-green)] text-black'
                    : 'bg-[var(--surface)] border-[var(--border)] text-gray-400 hover:text-white'
                )}
                title={isPlaying ? 'Stop' : 'Play'}
              >
                <Play size={16} fill={isPlaying ? 'currentColor' : 'none'} />
              </button>

              {/* Copy button */}
              <button
                onClick={handleCopy}
                className="p-2 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-gray-400 hover:text-white transition-colors"
                title="Copy code"
              >
                {copied ? <Check size={16} className="text-[var(--neon-green)]" /> : <Copy size={16} />}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Editor */}
      {isVisible && (
        <div className={clsx(
          'rounded-xl overflow-hidden border border-[var(--border)]',
          'bg-[var(--bg-darker)]'
        )}>
          <Editor
            height="300px"
            defaultLanguage="javascript"
            value={currentCode}
            onChange={handleEditorChange}
            theme="vs-dark"
            options={{
              readOnly,
              minimap: { enabled: false },
              fontSize: 14,
              fontFamily: "'JetBrains Mono', monospace",
              lineNumbers: 'on',
              scrollBeyondLastLine: false,
              wordWrap: 'on',
              padding: { top: 16, bottom: 16 },
              renderLineHighlight: 'none',
              overviewRulerLanes: 0,
              hideCursorInOverviewRuler: true,
              scrollbar: {
                vertical: 'hidden',
                horizontal: 'hidden',
              },
            }}
          />
        </div>
      )}
    </div>
  );
}

