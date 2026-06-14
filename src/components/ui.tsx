import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, radius, spacing, typography } from '@/theme';

export const ScreenBg = ({ children }: { children: React.ReactNode }) => (
  <LinearGradient colors={['#1A1433', '#0F0B1E']} style={styles.bg}>
    {children}
  </LinearGradient>
);

export const Card = ({ children, style }: { children: React.ReactNode; style?: ViewStyle }) => (
  <View style={[styles.card, style]}>{children}</View>
);

export const StatPill = ({ icon, value, label }: { icon: string; value: string | number; label?: string }) => (
  <View style={styles.pill}>
    <Text style={styles.pillIcon}>{icon}</Text>
    <Text style={styles.pillValue}>{value}</Text>
    {label ? <Text style={styles.pillLabel}>{label}</Text> : null}
  </View>
);

export const ProgressBar = ({ progress, color = colors.primary, height = 10 }: { progress: number; color?: string; height?: number }) => (
  <View style={[styles.track, { height, borderRadius: height }]}>
    <View style={[styles.fill, { width: `${Math.min(100, Math.max(0, progress * 100))}%`, backgroundColor: color, borderRadius: height }]} />
  </View>
);

export const SectionHeader = ({ title, action }: { title: string; action?: string }) => (
  <View style={styles.sectionHeader}>
    <Text style={typography.h3}>{title}</Text>
    {action ? <Text style={styles.sectionAction}>{action}</Text> : null}
  </View>
);

export const Badge = ({ text, color = colors.primary }: { text: string; color?: string }) => (
  <View style={[styles.badge, { backgroundColor: color + '33', borderColor: color }]}>
    <Text style={[styles.badgeText, { color }]}>{text}</Text>
  </View>
);

const styles = StyleSheet.create({
  bg: { flex: 1 },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.round,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 6,
  },
  pillIcon: { fontSize: 14 },
  pillValue: { color: colors.text, fontWeight: '700', fontSize: 13 },
  pillLabel: { color: colors.textMuted, fontSize: 11 },
  track: {
    width: '100%',
    backgroundColor: colors.bgAlt,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
    marginTop: spacing.lg,
  },
  sectionAction: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.round,
    borderWidth: 1,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
});
