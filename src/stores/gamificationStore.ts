import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Achievement definitions
export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  xpReward: number;
  unlockedAt?: number;
  requirement: {
    type: 'tracks_created' | 'tracks_played' | 'streak' | 'genre_mastery' | 'ai_generations' | 'personas_used' | 'special';
    count: number;
    genre?: string;
  };
}

export const ACHIEVEMENTS: Achievement[] = [
  // Track creation achievements
  { id: 'first_beat', name: 'First Beat', description: 'Create your first track', icon: '🎵', xpReward: 50, requirement: { type: 'tracks_created', count: 1 } },
  { id: 'beat_maker', name: 'Beat Maker', description: 'Create 5 tracks', icon: '🎹', xpReward: 100, requirement: { type: 'tracks_created', count: 5 } },
  { id: 'producer', name: 'Producer', description: 'Create 25 tracks', icon: '🎛️', xpReward: 250, requirement: { type: 'tracks_created', count: 25 } },
  { id: 'hit_factory', name: 'Hit Factory', description: 'Create 100 tracks', icon: '🏭', xpReward: 1000, requirement: { type: 'tracks_created', count: 100 } },
  
  // AI generation achievements
  { id: 'ai_curious', name: 'AI Curious', description: 'Generate a beat with AI', icon: '🤖', xpReward: 50, requirement: { type: 'ai_generations', count: 1 } },
  { id: 'ai_collaborator', name: 'AI Collaborator', description: 'Generate 10 AI beats', icon: '🧠', xpReward: 150, requirement: { type: 'ai_generations', count: 10 } },
  { id: 'ai_master', name: 'AI Master', description: 'Generate 50 AI beats', icon: '🔮', xpReward: 500, requirement: { type: 'ai_generations', count: 50 } },
  
  // Persona achievements
  { id: 'dj_fan', name: 'DJ Fan', description: 'Try 3 different DJ personas', icon: '🎧', xpReward: 75, requirement: { type: 'personas_used', count: 3 } },
  { id: 'genre_explorer', name: 'Genre Explorer', description: 'Try all 8 DJ personas', icon: '🌍', xpReward: 200, requirement: { type: 'personas_used', count: 8 } },
  
  // Streak achievements
  { id: 'warming_up', name: 'Warming Up', description: '3 day streak', icon: '🔥', xpReward: 100, requirement: { type: 'streak', count: 3 } },
  { id: 'on_fire', name: 'On Fire', description: '7 day streak', icon: '💥', xpReward: 250, requirement: { type: 'streak', count: 7 } },
  { id: 'unstoppable', name: 'Unstoppable', description: '30 day streak', icon: '⚡', xpReward: 1000, requirement: { type: 'streak', count: 30 } },
  
  // Genre mastery
  { id: 'tech_house_fan', name: 'Tech House Fan', description: 'Create 10 Tech House tracks', icon: '🏠', xpReward: 150, requirement: { type: 'genre_mastery', count: 10, genre: 'Tech House' } },
  { id: 'techno_lord', name: 'Techno Lord', description: 'Create 10 Techno tracks', icon: '⚙️', xpReward: 150, requirement: { type: 'genre_mastery', count: 10, genre: 'Techno' } },
  { id: 'ambient_dreamer', name: 'Ambient Dreamer', description: 'Create 10 Ambient tracks', icon: '🌙', xpReward: 150, requirement: { type: 'genre_mastery', count: 10, genre: 'Ambient' } },
  
  // Special achievements
  { id: 'night_owl', name: 'Night Owl', description: 'Create a beat after midnight', icon: '🦉', xpReward: 75, requirement: { type: 'special', count: 1 } },
  { id: 'early_bird', name: 'Early Bird', description: 'Create a beat before 6 AM', icon: '🐦', xpReward: 75, requirement: { type: 'special', count: 1 } },
];

// Level thresholds
export const LEVELS = [
  { level: 1, xpRequired: 0, title: 'Rookie' },
  { level: 2, xpRequired: 100, title: 'Beginner' },
  { level: 3, xpRequired: 250, title: 'Novice' },
  { level: 4, xpRequired: 500, title: 'Amateur' },
  { level: 5, xpRequired: 1000, title: 'Intermediate' },
  { level: 6, xpRequired: 2000, title: 'Skilled' },
  { level: 7, xpRequired: 3500, title: 'Advanced' },
  { level: 8, xpRequired: 5500, title: 'Expert' },
  { level: 9, xpRequired: 8000, title: 'Master' },
  { level: 10, xpRequired: 12000, title: 'Grandmaster' },
  { level: 11, xpRequired: 18000, title: 'Legend' },
  { level: 12, xpRequired: 25000, title: 'Mythic' },
];

// Daily challenges
export interface DailyChallenge {
  id: string;
  description: string;
  requirement: { type: string; count: number; genre?: string };
  xpReward: number;
  completed: boolean;
}

interface GamificationState {
  // XP and Level
  xp: number;
  level: number;
  
  // Stats
  tracksCreated: number;
  tracksPlayed: number;
  aiGenerations: number;
  personasUsed: string[];
  genreCounts: Record<string, number>;
  
  // Streak
  currentStreak: number;
  lastActiveDate: string | null;
  longestStreak: number;
  
  // Achievements
  unlockedAchievements: string[];
  
  // Daily challenges
  dailyChallenges: DailyChallenge[];
  lastChallengeRefresh: string | null;
  
  // Notifications
  pendingNotifications: { type: 'achievement' | 'level_up' | 'xp'; data: unknown }[];
  
  // Actions
  addXp: (amount: number, reason?: string) => void;
  recordTrackCreated: (genre?: string) => void;
  recordTrackPlayed: () => void;
  recordAiGeneration: () => void;
  recordPersonaUsed: (personaId: string) => void;
  updateStreak: () => void;
  checkAchievements: () => void;
  refreshDailyChallenges: () => void;
  completeDailyChallenge: (challengeId: string) => void;
  popNotification: () => { type: 'achievement' | 'level_up' | 'xp'; data: unknown } | null;
  getLevel: () => typeof LEVELS[number];
  getNextLevel: () => typeof LEVELS[number] | null;
  getXpProgress: () => { current: number; required: number; percentage: number };
}

export const useGamificationStore = create<GamificationState>()(
  persist(
    (set, get) => ({
      xp: 0,
      level: 1,
      tracksCreated: 0,
      tracksPlayed: 0,
      aiGenerations: 0,
      personasUsed: [],
      genreCounts: {},
      currentStreak: 0,
      lastActiveDate: null,
      longestStreak: 0,
      unlockedAchievements: [],
      dailyChallenges: [],
      lastChallengeRefresh: null,
      pendingNotifications: [],
      
      addXp: (amount, reason) => {
        set((state) => {
          const newXp = state.xp + amount;
          
          // Check for level up
          const currentLevelData = LEVELS.find(l => l.level === state.level);
          const nextLevelData = LEVELS.find(l => l.level === state.level + 1);
          
          let newLevel = state.level;
          const notifications = [...state.pendingNotifications];
          
          if (nextLevelData && newXp >= nextLevelData.xpRequired) {
            newLevel = nextLevelData.level;
            notifications.push({ type: 'level_up', data: { level: newLevel, title: nextLevelData.title } });
          }
          
          notifications.push({ type: 'xp', data: { amount, reason } });
          
          return { xp: newXp, level: newLevel, pendingNotifications: notifications };
        });
      },
      
      recordTrackCreated: (genre) => {
        set((state) => {
          const newGenreCounts = { ...state.genreCounts };
          if (genre) {
            newGenreCounts[genre] = (newGenreCounts[genre] || 0) + 1;
          }
          return { 
            tracksCreated: state.tracksCreated + 1,
            genreCounts: newGenreCounts
          };
        });
        get().addXp(25, 'Track created');
        get().updateStreak();
        get().checkAchievements();
      },
      
      recordTrackPlayed: () => {
        set((state) => ({ tracksPlayed: state.tracksPlayed + 1 }));
        get().addXp(5, 'Track played');
      },
      
      recordAiGeneration: () => {
        set((state) => ({ aiGenerations: state.aiGenerations + 1 }));
        get().addXp(15, 'AI generation');
        get().checkAchievements();
      },
      
      recordPersonaUsed: (personaId) => {
        set((state) => {
          if (state.personasUsed.includes(personaId)) return state;
          return { personasUsed: [...state.personasUsed, personaId] };
        });
        get().addXp(10, 'New persona explored');
        get().checkAchievements();
      },
      
      updateStreak: () => {
        const today = new Date().toDateString();
        const state = get();
        
        if (state.lastActiveDate === today) return; // Already active today
        
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toDateString();
        
        set((s) => {
          if (s.lastActiveDate === yesterdayStr) {
            // Continuing streak
            const newStreak = s.currentStreak + 1;
            return {
              currentStreak: newStreak,
              longestStreak: Math.max(s.longestStreak, newStreak),
              lastActiveDate: today
            };
          } else {
            // Streak broken or first day
            return {
              currentStreak: 1,
              lastActiveDate: today
            };
          }
        });
        
        get().checkAchievements();
      },
      
      checkAchievements: () => {
        const state = get();
        const newUnlocks: string[] = [];
        
        ACHIEVEMENTS.forEach((achievement) => {
          if (state.unlockedAchievements.includes(achievement.id)) return;
          
          let unlocked = false;
          const { type, count, genre } = achievement.requirement;
          
          switch (type) {
            case 'tracks_created':
              unlocked = state.tracksCreated >= count;
              break;
            case 'tracks_played':
              unlocked = state.tracksPlayed >= count;
              break;
            case 'ai_generations':
              unlocked = state.aiGenerations >= count;
              break;
            case 'personas_used':
              unlocked = state.personasUsed.length >= count;
              break;
            case 'streak':
              unlocked = state.currentStreak >= count;
              break;
            case 'genre_mastery':
              if (genre) {
                unlocked = (state.genreCounts[genre] || 0) >= count;
              }
              break;
            case 'special':
              // Handle special achievements elsewhere
              break;
          }
          
          if (unlocked) {
            newUnlocks.push(achievement.id);
          }
        });
        
        if (newUnlocks.length > 0) {
          set((s) => {
            const notifications = [...s.pendingNotifications];
            newUnlocks.forEach(id => {
              const achievement = ACHIEVEMENTS.find(a => a.id === id);
              if (achievement) {
                notifications.push({ type: 'achievement', data: achievement });
              }
            });
            return {
              unlockedAchievements: [...s.unlockedAchievements, ...newUnlocks],
              pendingNotifications: notifications
            };
          });
          
          // Add XP for achievements
          newUnlocks.forEach(id => {
            const achievement = ACHIEVEMENTS.find(a => a.id === id);
            if (achievement) {
              get().addXp(achievement.xpReward, `Achievement: ${achievement.name}`);
            }
          });
        }
      },
      
      refreshDailyChallenges: () => {
        const today = new Date().toDateString();
        const state = get();
        
        if (state.lastChallengeRefresh === today) return;
        
        // Generate 3 random daily challenges
        const challenges: DailyChallenge[] = [
          { id: 'daily_1', description: 'Create 3 tracks today', requirement: { type: 'tracks_created', count: 3 }, xpReward: 100, completed: false },
          { id: 'daily_2', description: 'Try 2 different DJ personas', requirement: { type: 'personas_used', count: 2 }, xpReward: 75, completed: false },
          { id: 'daily_3', description: 'Generate 5 AI beats', requirement: { type: 'ai_generations', count: 5 }, xpReward: 125, completed: false },
        ];
        
        set({ dailyChallenges: challenges, lastChallengeRefresh: today });
      },
      
      completeDailyChallenge: (challengeId) => {
        set((state) => ({
          dailyChallenges: state.dailyChallenges.map(c => 
            c.id === challengeId ? { ...c, completed: true } : c
          )
        }));
        const challenge = get().dailyChallenges.find(c => c.id === challengeId);
        if (challenge) {
          get().addXp(challenge.xpReward, 'Daily challenge completed');
        }
      },
      
      popNotification: () => {
        const state = get();
        if (state.pendingNotifications.length === 0) return null;
        
        const [first, ...rest] = state.pendingNotifications;
        set({ pendingNotifications: rest });
        return first;
      },
      
      getLevel: () => {
        const state = get();
        return LEVELS.find(l => l.level === state.level) || LEVELS[0];
      },
      
      getNextLevel: () => {
        const state = get();
        return LEVELS.find(l => l.level === state.level + 1) || null;
      },
      
      getXpProgress: () => {
        const state = get();
        const currentLevel = LEVELS.find(l => l.level === state.level) || LEVELS[0];
        const nextLevel = LEVELS.find(l => l.level === state.level + 1);
        
        if (!nextLevel) {
          return { current: state.xp, required: state.xp, percentage: 100 };
        }
        
        const xpForThisLevel = state.xp - currentLevel.xpRequired;
        const xpNeeded = nextLevel.xpRequired - currentLevel.xpRequired;
        
        return {
          current: xpForThisLevel,
          required: xpNeeded,
          percentage: Math.min(100, (xpForThisLevel / xpNeeded) * 100)
        };
      },
    }),
    {
      name: 'algorave-gamification',
    }
  )
);


