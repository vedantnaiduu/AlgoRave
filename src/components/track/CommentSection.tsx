import { useState, useCallback, useEffect } from 'react';
import { Send, Trash2 } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { getComments, addComment, deleteComment } from '../../lib/api';
import type { Comment, Profile } from '../../types';
import clsx from 'clsx';

interface CommentSectionProps {
  trackId: string;
  className?: string;
}

export function CommentSection({ trackId, className }: CommentSectionProps) {
  const { user, profile } = useAuth();
  const [comments, setComments] = useState<(Comment & { profile: Profile })[]>([]);
  const [newComment, setNewComment] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadComments();
  }, [trackId]);

  const loadComments = async () => {
    try {
      const data = await getComments(trackId);
      setComments(data);
    } catch (error) {
      console.error('Failed to load comments:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || isSubmitting || !user) return;

    setIsSubmitting(true);
    try {
      const comment = await addComment(trackId, newComment.trim());
      setComments((prev) => [{
        ...comment,
        profile: profile!,
      }, ...prev]);
      setNewComment('');
    } catch (error) {
      console.error('Failed to add comment:', error);
    } finally {
      setIsSubmitting(false);
    }
  }, [newComment, isSubmitting, user, profile, trackId]);

  const handleDelete = useCallback(async (commentId: string) => {
    try {
      await deleteComment(commentId);
      setComments((prev) => prev.filter((c) => c.id !== commentId));
    } catch (error) {
      console.error('Failed to delete comment:', error);
    }
  }, []);

  const timeAgo = (date: string): string => {
    const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
    if (seconds < 60) return 'just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  return (
    <div className={clsx('space-y-4', className)}>
      <h3 className="font-semibold text-white">
        Comments ({comments.length})
      </h3>

      {/* Comment input */}
      {user ? (
        <form onSubmit={handleSubmit} className="flex gap-3">
          <div className="w-8 h-8 rounded-full bg-[var(--surface)] overflow-hidden flex-shrink-0">
            {profile?.avatar_url ? (
              <img src={profile.avatar_url} alt="" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500" />
            )}
          </div>
          <div className="flex-1 flex gap-2">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 input-dark py-2"
            />
            <button
              type="submit"
              disabled={!newComment.trim() || isSubmitting}
              className={clsx(
                'px-4 rounded-lg flex items-center gap-2',
                'bg-[var(--neon-green)] text-black',
                'disabled:opacity-50 disabled:cursor-not-allowed',
                'transition-opacity'
              )}
            >
              <Send size={16} />
            </button>
          </div>
        </form>
      ) : (
        <p className="text-gray-500 text-sm">
          Sign in to leave a comment
        </p>
      )}

      {/* Comments list */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="flex justify-center py-8">
            <div className="spinner" />
          </div>
        ) : comments.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No comments yet. Be the first!
          </p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="flex gap-3 group">
              <div className="w-8 h-8 rounded-full bg-[var(--surface)] overflow-hidden flex-shrink-0">
                {comment.profile.avatar_url ? (
                  <img src={comment.profile.avatar_url} alt="" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-white text-sm">
                    @{comment.profile.handle}
                  </span>
                  <span className="text-xs text-gray-500">
                    {timeAgo(comment.created_at)}
                  </span>
                  {user?.id === comment.user_id && (
                    <button
                      onClick={() => handleDelete(comment.id)}
                      className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-400 transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
                <p className="text-gray-300 text-sm mt-1 break-words">
                  {comment.body}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

