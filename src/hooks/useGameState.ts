import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { UserProfile, EggState, Mission } from '@/types';
import { mockUser, mockEgg, mockMissions } from '@/data/mockData';

interface GameContextValue {
  user: UserProfile;
  egg: EggState;
  missions: Mission[];
  lastTapGain: number | null;
  eggJustBroke: boolean;
  tapEgg: () => void;
  claimMission: (id: string) => void;
  spinWheel: () => string;
  spinAvailable: boolean;
  setSpinAvailable: (v: boolean) => void;
}

const GameContext = createContext<GameContextValue | undefined>(undefined);

export const GameProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserProfile>(mockUser);
  const [egg, setEgg] = useState<EggState>(mockEgg);
  const [missions, setMissions] = useState<Mission[]>(mockMissions);
  const [lastTapGain, setLastTapGain] = useState<number | null>(null);
  const [eggJustBroke, setEggJustBroke] = useState(false);
  const [spinAvailable, setSpinAvailable] = useState(true);

  const tapEgg = useCallback(() => {
    setEgg((prev) => {
      const newHealth = prev.currentHealth - 8;
      if (newHealth <= 0) {
        setEggJustBroke(true);
        setTimeout(() => setEggJustBroke(false), 1200);
        return { ...prev, currentHealth: prev.maxHealth };
      }
      return { ...prev, currentHealth: newHealth };
    });

    setUser((prev) => {
      const newXp = prev.xp + egg.xpPerTap;
      const leveledUp = newXp >= prev.xpToNextLevel;
      return {
        ...prev,
        coins: prev.coins + egg.coinsPerTap,
        xp: leveledUp ? newXp - prev.xpToNextLevel : newXp,
        level: leveledUp ? prev.level + 1 : prev.level,
        xpToNextLevel: leveledUp ? Math.round(prev.xpToNextLevel * 1.25) : prev.xpToNextLevel,
        totalEggsBroken: prev.totalEggsBroken,
      };
    });

    setLastTapGain(egg.coinsPerTap);
    setTimeout(() => setLastTapGain(null), 600);

    setMissions((prev) =>
      prev.map((m) =>
        m.id === 'm1' && !m.completed
          ? { ...m, progress: Math.min(m.target, m.progress + (egg.currentHealth - 8 <= 0 ? 1 : 0)) }
          : m,
      ),
    );
  }, [egg]);

  const claimMission = useCallback((id: string) => {
    setMissions((prev) =>
      prev.map((m) => {
        if (m.id === id && m.progress >= m.target && !m.completed) {
          setUser((u) => ({ ...u, coins: u.coins + m.rewardCoins, xp: u.xp + m.rewardXp }));
          return { ...m, completed: true };
        }
        return m;
      }),
    );
  }, []);

  const spinWheel = useCallback((): string => {
    const rewards = ['100 Coins', '50 XP', '500 Coins', 'Free Spin', '1 Gem', '1000 Coins', '20 XP', 'Mystery Box'];
    const result = rewards[Math.floor(Math.random() * rewards.length)];
    setSpinAvailable(false);
    if (result.includes('Coins')) {
      const amount = parseInt(result, 10);
      setUser((u) => ({ ...u, coins: u.coins + amount }));
    }
    return result;
  }, []);

  return (
    <GameContext.Provider
      value={{ user, egg, missions, lastTapGain, eggJustBroke, tapEgg, claimMission, spinWheel, spinAvailable, setSpinAvailable }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGameState = (): GameContextValue => {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGameState must be used within GameProvider');
  return ctx;
};
