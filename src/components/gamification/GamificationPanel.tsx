import { useState, useEffect } from 'react';
import { useGamificationStore, ACHIEVEMENTS, LEVELS } from '../../stores/gamificationStore';
import { motion, AnimatePresence } from 'framer-motion';

export function GamificationPanel() {
  const {
    xp,
    level,
    currentStreak,
    unlockedAchievements,
    tracksCreated,
    aiGenerations,
    getLevel,
    getNextLevel,
    getXpProgress,
    refreshDailyChallenges,
    dailyChallenges,
  } = useGamificationStore();

  const [showAchievements, setShowAchievements] = useState(false);

  useEffect(() => {
    refreshDailyChallenges();
  }, [refreshDailyChallenges]);

  const levelData = getLevel();
  const nextLevel = getNextLevel();
  const xpProgress = getXpProgress();

  return (
    <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/20">
      {/* Header with Level */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-2xl font-bold">
              {level}
            </div>
            <motion.div
              className="absolute -bottom-1 -right-1 bg-yellow-400 rounded-full px-2 py-0.5 text-xs font-bold text-black"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring' }}
            >
              {levelData.title}
            </motion.div>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">{levelData.title}</h3>
            <p className="text-gray-400 text-sm">{xp.toLocaleString()} XP</p>
          </div>
        </div>
        
        {/* Streak */}
        {currentStreak > 0 && (
          <motion.div
            className="flex items-center gap-2 bg-orange-500/20 px-4 py-2 rounded-full"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <span className="text-2xl">🔥</span>
            <span className="text-orange-400 font-bold">{currentStreak} day streak</span>
          </motion.div>
        )}
      </div>

      {/* XP Progress Bar */}
      {nextLevel && (
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Progress to Level {nextLevel.level}</span>
            <span>{xpProgress.current} / {xpProgress.required} XP</span>
          </div>
          <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${xpProgress.percentage}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-gray-800/50 rounded-xl p-4 text-center">
          <div className="text-3xl font-bold text-purple-400">{tracksCreated}</div>
          <div className="text-xs text-gray-400">Tracks Created</div>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-4 text-center">
          <div className="text-3xl font-bold text-blue-400">{aiGenerations}</div>
          <div className="text-xs text-gray-400">AI Generations</div>
        </div>
        <div className="bg-gray-800/50 rounded-xl p-4 text-center">
          <div className="text-3xl font-bold text-green-400">{unlockedAchievements.length}</div>
          <div className="text-xs text-gray-400">Achievements</div>
        </div>
      </div>

      {/* Daily Challenges */}
      <div className="mb-6">
        <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
          <span>📋</span> Daily Challenges
        </h4>
        <div className="space-y-2">
          {dailyChallenges.map((challenge) => (
            <div
              key={challenge.id}
              className={`flex items-center justify-between p-3 rounded-lg ${
                challenge.completed
                  ? 'bg-green-500/20 border border-green-500/30'
                  : 'bg-gray-800/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-lg">{challenge.completed ? '✅' : '⏳'}</span>
                <span className={challenge.completed ? 'text-green-400 line-through' : 'text-gray-300'}>
                  {challenge.description}
                </span>
              </div>
              <span className={`font-bold ${challenge.completed ? 'text-green-400' : 'text-yellow-400'}`}>
                +{challenge.xpReward} XP
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements Section */}
      <div>
        <button
          onClick={() => setShowAchievements(!showAchievements)}
          className="flex items-center justify-between w-full text-lg font-semibold text-white mb-3 hover:text-purple-400 transition-colors"
        >
          <span className="flex items-center gap-2">
            <span>🏆</span> Achievements ({unlockedAchievements.length}/{ACHIEVEMENTS.length})
          </span>
          <motion.span
            animate={{ rotate: showAchievements ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            ▼
          </motion.span>
        </button>
        
        <AnimatePresence>
          {showAchievements && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="grid grid-cols-2 gap-3 overflow-hidden"
            >
              {ACHIEVEMENTS.map((achievement) => {
                const isUnlocked = unlockedAchievements.includes(achievement.id);
                return (
                  <motion.div
                    key={achievement.id}
                    className={`p-3 rounded-xl border ${
                      isUnlocked
                        ? 'bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-purple-500/30'
                        : 'bg-gray-800/30 border-gray-700/30 opacity-50'
                    }`}
                    whileHover={{ scale: isUnlocked ? 1.02 : 1 }}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{isUnlocked ? achievement.icon : '🔒'}</span>
                      <div>
                        <div className={`font-semibold ${isUnlocked ? 'text-white' : 'text-gray-500'}`}>
                          {achievement.name}
                        </div>
                        <div className="text-xs text-gray-400">{achievement.description}</div>
                        <div className="text-xs text-yellow-400 mt-1">+{achievement.xpReward} XP</div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Compact version for the sidebar/header
export function XpBadge() {
  const { xp, level, currentStreak, getLevel, getXpProgress } = useGamificationStore();
  const levelData = getLevel();
  const xpProgress = getXpProgress();

  return (
    <div className="flex items-center gap-3 bg-gray-800/80 backdrop-blur-sm rounded-full px-4 py-2 border border-purple-500/20">
      <div className="relative">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-sm font-bold">
          {level}
        </div>
      </div>
      <div className="flex flex-col">
        <span className="text-xs text-gray-400">{levelData.title}</span>
        <div className="flex items-center gap-2">
          <div className="w-16 h-1.5 bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500"
              style={{ width: `${xpProgress.percentage}%` }}
            />
          </div>
          <span className="text-xs text-purple-400">{xp} XP</span>
        </div>
      </div>
      {currentStreak > 0 && (
        <div className="flex items-center gap-1 text-orange-400">
          <span>🔥</span>
          <span className="text-sm font-bold">{currentStreak}</span>
        </div>
      )}
    </div>
  );
}

// Notification toast for achievements
export function AchievementToast({ achievement, onClose }: { achievement: typeof ACHIEVEMENTS[0]; onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 300, opacity: 0 }}
      className="fixed top-20 right-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-4 shadow-2xl border border-white/20 z-50 max-w-sm"
    >
      <div className="flex items-center gap-4">
        <motion.div
          className="text-4xl"
          animate={{ rotate: [0, -10, 10, -10, 10, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 0.5 }}
        >
          {achievement.icon}
        </motion.div>
        <div>
          <div className="text-xs text-purple-200 uppercase tracking-wide">Achievement Unlocked!</div>
          <div className="text-lg font-bold text-white">{achievement.name}</div>
          <div className="text-sm text-purple-100">{achievement.description}</div>
          <div className="text-sm text-yellow-300 font-bold mt-1">+{achievement.xpReward} XP</div>
        </div>
      </div>
      <button
        onClick={onClose}
        className="absolute top-2 right-2 text-white/50 hover:text-white"
      >
        ✕
      </button>
    </motion.div>
  );
}

// Level up celebration
export function LevelUpToast({ level, title, onClose }: { level: number; title: string; onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 6000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.5, opacity: 0 }}
      className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
    >
      <div className="bg-gradient-to-br from-yellow-500 via-orange-500 to-red-500 rounded-3xl p-8 shadow-2xl border-4 border-yellow-300 pointer-events-auto">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="absolute -inset-4 bg-gradient-to-r from-yellow-400/30 to-orange-400/30 rounded-3xl blur-xl"
        />
        <div className="relative text-center">
          <motion.div
            className="text-6xl mb-4"
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 0.5, repeat: 3 }}
          >
            🎉
          </motion.div>
          <div className="text-2xl font-bold text-white mb-2">LEVEL UP!</div>
          <div className="text-6xl font-black text-white mb-2">{level}</div>
          <div className="text-xl text-yellow-100 font-semibold">{title}</div>
        </div>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/70 hover:text-white text-xl"
        >
          ✕
        </button>
      </div>
    </motion.div>
  );
}


