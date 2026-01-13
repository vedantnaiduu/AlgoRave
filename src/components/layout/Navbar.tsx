import { Link, useNavigate } from 'react-router-dom';
import { Plus, User, LogOut, Zap } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export function Navbar() {
  const { user, profile, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      {/* Glassmorphism background */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-xl border-b border-white/5" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-11 h-11 rounded-xl bg-[var(--neon-green)] flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_30px_rgba(57,255,20,0.5)]">
                <Zap size={24} className="text-black" />
              </div>
              {/* Pixel corners */}
              <div className="absolute -top-0.5 -left-0.5 w-1.5 h-1.5 bg-[var(--neon-green)] opacity-50" />
              <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-[var(--neon-green)] opacity-50" />
              <div className="absolute -bottom-0.5 -left-0.5 w-1.5 h-1.5 bg-[var(--neon-green)] opacity-50" />
              <div className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 bg-[var(--neon-green)] opacity-50" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl tracking-wide text-white leading-tight">
                ALGO<span className="text-[var(--neon-green)]">RAVE</span>
              </span>
              <span className="text-[10px] text-[var(--text-muted)] tracking-[0.2em] uppercase">
                AI Live Coding
              </span>
            </div>
          </Link>

          {/* Navigation */}
          <div className="flex items-center gap-3">
            {/* Create button */}
            <Link
              to="/new"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--neon-green)] text-black font-semibold text-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(57,255,20,0.4)] hover:scale-105"
            >
              <Plus size={18} strokeWidth={2.5} />
              <span className="hidden sm:inline">Create</span>
            </Link>

            {/* User menu */}
            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  to={`/profile/${profile?.handle || ''}`}
                  className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-white/5 transition-colors"
                >
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[var(--neon-green)]/20 to-[var(--neon-pink)]/20 border border-white/10 flex items-center justify-center overflow-hidden">
                    {profile?.avatar_url ? (
                      <img src={profile.avatar_url} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <User size={16} className="text-[var(--text-muted)]" />
                    )}
                  </div>
                  <span className="hidden sm:inline text-sm text-[var(--text-secondary)]">
                    @{profile?.handle || 'user'}
                  </span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2.5 rounded-full text-[var(--text-muted)] hover:text-white hover:bg-white/5 transition-colors"
                  title="Log out"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="px-5 py-2.5 rounded-full border border-white/10 text-[var(--text-secondary)] hover:text-white hover:border-white/20 hover:bg-white/5 transition-all duration-300 text-sm font-medium"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
