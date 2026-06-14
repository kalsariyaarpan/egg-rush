import {
  UserProfile,
  EggState,
  Mission,
  Achievement,
  LeaderboardEntry,
  RewardItem,
  GameEvent,
  ReferralStats,
} from '@/types';

export const mockUser: UserProfile = {
  id: 'u_1001',
  username: 'YolkMaster99',
  avatarUrl: 'https://i.pravatar.cc/150?img=12',
  level: 14,
  xp: 3250,
  xpToNextLevel: 5000,
  coins: 128400,
  gems: 320,
  country: 'India',
  state: 'Gujarat',
  rank: 482,
  totalEggsBroken: 1342,
  premium: false,
  referralCode: 'YOLK-4F92',
  loginStreak: 7,
};

export const mockEgg: EggState = {
  id: 'egg_golden',
  name: 'Golden Egg',
  tier: 'epic',
  maxHealth: 100,
  currentHealth: 100,
  coinsPerTap: 12,
  xpPerTap: 3,
};

export const mockMissions: Mission[] = [
  {
    id: 'm1',
    title: 'Egg Smasher',
    description: 'Break 50 eggs today',
    progress: 32,
    target: 50,
    rewardCoins: 500,
    rewardXp: 100,
    type: 'daily',
    completed: false,
    icon: '🥚',
  },
  {
    id: 'm2',
    title: 'Spread the Word',
    description: 'Invite 3 friends',
    progress: 1,
    target: 3,
    rewardCoins: 1000,
    rewardXp: 200,
    type: 'daily',
    completed: false,
    icon: '📨',
  },
  {
    id: 'm3',
    title: 'Ad Watcher',
    description: 'Watch 2 reward ads',
    progress: 2,
    target: 2,
    rewardCoins: 300,
    rewardXp: 50,
    type: 'daily',
    completed: true,
    icon: '📺',
  },
  {
    id: 'm4',
    title: 'Weekend Warrior',
    description: 'Break 500 eggs this week',
    progress: 210,
    target: 500,
    rewardCoins: 5000,
    rewardXp: 1000,
    type: 'weekly',
    completed: false,
    icon: '🏆',
  },
];

export const mockAchievements: Achievement[] = [
  { id: 'a1', title: 'First Egg', description: 'Break your very first egg', icon: '🥚', unlocked: true, progress: 1, target: 1, tier: 'bronze' },
  { id: 'a2', title: '100 Eggs', description: 'Break 100 eggs', icon: '🍳', unlocked: true, progress: 100, target: 100, tier: 'silver' },
  { id: 'a3', title: '1000 Eggs', description: 'Break 1000 eggs', icon: '🎯', unlocked: true, progress: 1342, target: 1000, tier: 'gold' },
  { id: 'a4', title: 'Legendary Breaker', description: 'Break 10,000 eggs', icon: '⚡', unlocked: false, progress: 1342, target: 10000, tier: 'platinum' },
  { id: 'a5', title: 'Global Champion', description: 'Reach #1 on global leaderboard', icon: '👑', unlocked: false, progress: 482, target: 1, tier: 'platinum' },
];

export const mockLeaderboard: Record<string, LeaderboardEntry[]> = {
  global: [
    { rank: 1, userId: 'u1', username: 'EggLord_Max', avatarUrl: 'https://i.pravatar.cc/150?img=1', score: 982340, trend: 'same' },
    { rank: 2, userId: 'u2', username: 'CrackQueen', avatarUrl: 'https://i.pravatar.cc/150?img=5', score: 941200, trend: 'up' },
    { rank: 3, userId: 'u3', username: 'ShellShock', avatarUrl: 'https://i.pravatar.cc/150?img=8', score: 905120, trend: 'down' },
    { rank: 4, userId: 'u4', username: 'GoldenYolk', avatarUrl: 'https://i.pravatar.cc/150?img=15', score: 880430, trend: 'up' },
    { rank: 5, userId: 'u5', username: 'TapTitan', avatarUrl: 'https://i.pravatar.cc/150?img=20', score: 845900, trend: 'same' },
    { rank: 6, userId: 'u6', username: 'OmeletteOG', avatarUrl: 'https://i.pravatar.cc/150?img=25', score: 812000, trend: 'down' },
    { rank: 7, userId: 'u7', username: 'PeckPro', avatarUrl: 'https://i.pravatar.cc/150?img=30', score: 790010, trend: 'up' },
    { rank: 482, userId: 'u_1001', username: 'YolkMaster99', avatarUrl: 'https://i.pravatar.cc/150?img=12', score: 128400, isCurrentUser: true, trend: 'up' },
  ],
  country: [
    { rank: 1, userId: 'u3', username: 'ShellShock', avatarUrl: 'https://i.pravatar.cc/150?img=8', score: 905120, trend: 'same' },
    { rank: 2, userId: 'u8', username: 'DesiDasher', avatarUrl: 'https://i.pravatar.cc/150?img=33', score: 760200, trend: 'up' },
    { rank: 3, userId: 'u9', username: 'ChhotaChampion', avatarUrl: 'https://i.pravatar.cc/150?img=40', score: 702400, trend: 'down' },
    { rank: 86, userId: 'u_1001', username: 'YolkMaster99', avatarUrl: 'https://i.pravatar.cc/150?img=12', score: 128400, isCurrentUser: true, trend: 'up' },
  ],
  state: [
    { rank: 1, userId: 'u9', username: 'ChhotaChampion', avatarUrl: 'https://i.pravatar.cc/150?img=40', score: 702400, trend: 'same' },
    { rank: 2, userId: 'u10', username: 'SuratSpeedster', avatarUrl: 'https://i.pravatar.cc/150?img=44', score: 410230, trend: 'up' },
    { rank: 12, userId: 'u_1001', username: 'YolkMaster99', avatarUrl: 'https://i.pravatar.cc/150?img=12', score: 128400, isCurrentUser: true, trend: 'up' },
  ],
  friends: [
    { rank: 1, userId: 'u_1001', username: 'YolkMaster99', avatarUrl: 'https://i.pravatar.cc/150?img=12', score: 128400, isCurrentUser: true, trend: 'up' },
    { rank: 2, userId: 'u11', username: 'BestieBreaker', avatarUrl: 'https://i.pravatar.cc/150?img=50', score: 98200, trend: 'down' },
    { rank: 3, userId: 'u12', username: 'EggcellentEd', avatarUrl: 'https://i.pravatar.cc/150?img=55', score: 64000, trend: 'up' },
  ],
};

export const mockRewards: RewardItem[] = [
  { id: 'r1', title: '₹500 Gift Card', brand: 'Amazon', logoUrl: '', category: 'gift-card', cost: 50000, value: '₹500', stock: 24, color: '#FF9900' },
  { id: 'r2', title: '₹250 Voucher', brand: 'Flipkart', logoUrl: '', category: 'voucher', cost: 25000, value: '₹250', stock: 50, color: '#2874F0' },
  { id: 'r3', title: '20% Off Coupon', brand: 'Swiggy', logoUrl: '', category: 'coupon', cost: 8000, value: '20% OFF', stock: 100, color: '#FC8019' },
  { id: 'r4', title: 'Free Delivery + 15%', brand: 'Zomato', logoUrl: '', category: 'coupon', cost: 6000, value: '15% OFF', stock: 80, color: '#E23744' },
  { id: 'r5', title: '₹1000 Gift Card', brand: 'Amazon', logoUrl: '', category: 'gift-card', cost: 95000, value: '₹1000', stock: 5, color: '#FF9900' },
  { id: 'r6', title: 'Premium Headphones', brand: 'BoAt', logoUrl: '', category: 'sponsored', cost: 150000, value: 'Worth ₹1999', stock: 3, color: '#7B61FF' },
];

export const mockEvents: GameEvent[] = [
  {
    id: 'e1',
    title: 'Global Egg Rush',
    description: 'Community goal: 100M taps worldwide',
    type: 'global',
    endsAt: '2026-06-15T23:59:00Z',
    progress: 68400000,
    target: 100000000,
    rewardLabel: 'Legendary Egg Skin',
    bannerColor: '#7B61FF',
  },
  {
    id: 'e2',
    title: 'Team Battle: Phoenix vs Dragon',
    description: 'Join a team and break eggs to win',
    type: 'team-battle',
    endsAt: '2026-06-14T23:59:00Z',
    progress: 42,
    target: 100,
    rewardLabel: '2x Coins for 24h',
    bannerColor: '#FF6B6B',
  },
  {
    id: 'e3',
    title: 'Weekend Community Challenge',
    description: 'Collectively unlock bonus spin wheel rewards',
    type: 'community',
    endsAt: '2026-06-16T23:59:00Z',
    progress: 7,
    target: 10,
    rewardLabel: 'Bonus Spin Wheel',
    bannerColor: '#4ADE80',
  },
];

export const mockReferral: ReferralStats = {
  code: 'YOLK-4F92',
  totalInvites: 12,
  activeInvites: 7,
  totalEarnedCoins: 14500,
  milestoneLevel: 2,
  nextMilestoneAt: 10,
};

export const spinRewards = ['100 Coins', '50 XP', '500 Coins', 'Free Spin', '1 Gem', '1000 Coins', '20 XP', 'Mystery Box'];
