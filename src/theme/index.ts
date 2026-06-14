export const colors = {
  bg: '#0F0B1E',
  bgAlt: '#1A1433',
  surface: '#241B45',
  surfaceLight: '#2E2358',
  primary: '#FFD166',
  primaryDark: '#F4A261',
  accent: '#7B61FF',
  accentAlt: '#FF6B6B',
  success: '#4ADE80',
  text: '#FFFFFF',
  textMuted: '#A99FD1',
  textFaint: '#6F659C',
  border: '#3A2E66',
  gold: '#FFD700',
  silver: '#C0C0C0',
  bronze: '#CD7F32',
};

export const gradients = {
  primary: ['#FFD166', '#FF6B6B'] as const,
  purple: ['#7B61FF', '#4D3DFF'] as const,
  bg: ['#1A1433', '#0F0B1E'] as const,
  gold: ['#FFE08A', '#FFB02E'] as const,
  card: ['#2E2358', '#1A1433'] as const,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  sm: 8,
  md: 14,
  lg: 22,
  xl: 32,
  round: 999,
};

export const typography = {
  h1: { fontSize: 32, fontWeight: '800' as const, color: colors.text },
  h2: { fontSize: 24, fontWeight: '700' as const, color: colors.text },
  h3: { fontSize: 18, fontWeight: '700' as const, color: colors.text },
  body: { fontSize: 15, fontWeight: '400' as const, color: colors.text },
  caption: { fontSize: 12, fontWeight: '500' as const, color: colors.textMuted },
  number: { fontSize: 28, fontWeight: '800' as const, color: colors.primary },
};
