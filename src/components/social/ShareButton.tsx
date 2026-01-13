import { useState, useCallback } from 'react';
import { Share2, Copy, Twitter, Check } from 'lucide-react';
import { logTrackEvent } from '../../lib/api';
import clsx from 'clsx';

interface ShareButtonProps {
  trackId: string;
  trackTitle: string;
  className?: string;
}

export function ShareButton({ trackId, trackTitle, className }: ShareButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareUrl = `${window.location.origin}/track/${trackId}`;

  const handleCopyLink = useCallback(async () => {
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    logTrackEvent(trackId, 'share');
  }, [shareUrl, trackId]);

  const handleTwitterShare = useCallback(() => {
    const text = encodeURIComponent(`Check out "${trackTitle}" on ALGORAVE 🎵`);
    const url = encodeURIComponent(shareUrl);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
    logTrackEvent(trackId, 'share');
  }, [trackTitle, shareUrl, trackId]);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={clsx(
          'flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors',
          className
        )}
      >
        <Share2 size={18} />
        <span className="text-sm">Share</span>
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)} 
          />

          {/* Dropdown */}
          <div className="absolute right-0 top-full mt-2 z-50 w-48 py-2 rounded-lg bg-[var(--surface)] border border-[var(--border)] shadow-xl">
            <button
              onClick={handleCopyLink}
              className="w-full px-4 py-2 flex items-center gap-3 text-left text-gray-300 hover:bg-[var(--bg-darker)] hover:text-white transition-colors"
            >
              {copied ? (
                <Check size={16} className="text-[var(--neon-green)]" />
              ) : (
                <Copy size={16} />
              )}
              <span>{copied ? 'Copied!' : 'Copy Link'}</span>
            </button>
            <button
              onClick={handleTwitterShare}
              className="w-full px-4 py-2 flex items-center gap-3 text-left text-gray-300 hover:bg-[var(--bg-darker)] hover:text-white transition-colors"
            >
              <Twitter size={16} />
              <span>Share on X</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
}

