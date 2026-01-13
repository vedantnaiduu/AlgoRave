import { useCallback, useEffect, useRef, useState } from 'react';
import type { WaveformData, SandboxMessage } from '../types';

interface UseStrudelReturn {
  isReady: boolean;
  isPlaying: boolean;
  isLoading: boolean;
  error: string | null;
  waveformData: WaveformData | null;
  play: (code: string) => void;
  stop: () => void;
  setBpm: (bpm: number) => void;
}

export function useStrudel(): UseStrudelReturn {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [waveformData, setWaveformData] = useState<WaveformData | null>(null);

  // Create and mount the sandbox iframe
  useEffect(() => {
    // Create invisible iframe for Strudel sandbox
    const iframe = document.createElement('iframe');
    iframe.src = '/strudel-sandbox.html';
    iframe.style.display = 'none';
    iframe.sandbox.add('allow-scripts', 'allow-same-origin');
    document.body.appendChild(iframe);
    iframeRef.current = iframe;

    // Listen for messages from sandbox
    const handleMessage = (event: MessageEvent<SandboxMessage>) => {
      const { type, error: msgError, frequency, timeDomain } = event.data || {};

      switch (type) {
        case 'ready':
          setIsReady(true);
          setIsLoading(false);
          break;

        case 'playing':
          setIsPlaying(true);
          setIsLoading(false);
          setError(null);
          break;

        case 'stopped':
          setIsPlaying(false);
          setWaveformData(null);
          break;

        case 'error':
          setError(msgError || 'Unknown error');
          setIsLoading(false);
          setIsPlaying(false);
          break;

        case 'waveform':
          if (frequency && timeDomain) {
            setWaveformData({ frequency, timeDomain });
          }
          break;

        case 'pong':
          // Health check response
          break;
      }
    };

    window.addEventListener('message', handleMessage);

    return () => {
      window.removeEventListener('message', handleMessage);
      if (iframeRef.current) {
        document.body.removeChild(iframeRef.current);
        iframeRef.current = null;
      }
    };
  }, []);

  const sendMessage = useCallback((type: string, payload?: Record<string, unknown>) => {
    if (iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage({ type, payload }, '*');
    }
  }, []);

  const play = useCallback((code: string) => {
    if (!isReady) {
      setError('Strudel is not ready yet');
      return;
    }
    setIsLoading(true);
    setError(null);
    sendMessage('eval', { code });
  }, [isReady, sendMessage]);

  const stop = useCallback(() => {
    sendMessage('stop');
    setIsPlaying(false);
    setWaveformData(null);
  }, [sendMessage]);

  const setBpm = useCallback((bpm: number) => {
    sendMessage('setBpm', { bpm });
  }, [sendMessage]);

  return {
    isReady,
    isPlaying,
    isLoading,
    error,
    waveformData,
    play,
    stop,
    setBpm,
  };
}

