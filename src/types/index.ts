export interface UserProfile {
  id: string;
  username: string;
  avatarUrl: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  coins: number;
  gems: number;
  country: string;
  state: string;
  rank: number;
  totalEggsBroken: number;
  premium: boolean;
  referralCode: string;
  loginStreak: number;
}

export interface EggState {
  id: string;
  name: string;
  tier: 'common' | 'rare' | 'epic' | 'legendary';
  maxHealth: number;
  currentHealth: number;
  coinsPerTap: number;
  xpPerTap: number;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  rewardCoins: number;
  rewardXp: number;
  type: 'daily' | 'weekly';
  completed: boolean;
  icon: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: number;
  target: number;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  username: string;
  avatarUrl: string;
  score: number;
  isCurrentUser?: boolean;
  trend: 'up' | 'down' | 'same';
}

export type LeaderboardScope = 'global' | 'country' | 'state' | 'friends';

export interface RewardItem {
  id: string;
  title: string;
  brand: string;
  logoUrl: string;
  category: 'gift-card' | 'coupon' | 'voucher' | 'sponsored';
  cost: number;
  value: string;
  stock: number;
  color: string;
}

export interface GameEvent {
  id: string;
  title: string;
  description: string;
  type: 'global' | 'community' | 'team-battle';
  endsAt: string;
  progress: number;
  target: number;
  rewardLabel: string;
  bannerColor: string;
}

export interface ReferralStats {
  code: string;
  totalInvites: number;
  activeInvites: number;
  totalEarnedCoins: number;
  milestoneLevel: number;
  nextMilestoneAt: number;
}
