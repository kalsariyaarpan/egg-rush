import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { ScreenBg } from '@/components/ui';
import { colors, typography, spacing, radius, gradients } from '@/theme';
import { mockLeaderboard } from '@/data/mockData';
import { LeaderboardEntry, LeaderboardScope } from '@/types';

const TABS: { key: LeaderboardScope; label: string }[] = [
  { key: 'global', label: 'Global' },
  { key: 'country', label: 'Country' },
  { key: 'state', label: 'State' },
  { key: 'friends', label: 'Friends' },
];

export default function LeaderboardScreen() {
  const [scope, setScope] = useState<LeaderboardScope>('global');
  const data = mockLeaderboard[scope];
  const top3 = data.slice(0, 3);
  const rest = data.filter((d) => !top3.includes(d));

  return (
    <ScreenBg>
      <View style={styles.header}>
        <Text style={typography.h2}>Leaderboard</Text>
        <View style={styles.liveTag}>
          <View style={styles.liveDot} />
          <Text style={styles.liveText}>LIVE</Text>
        </View>
      </View>

      {/* Scope tabs */}
      <View style={styles.tabRow}>
        {TABS.map((t) => (
          <TouchableOpacity key={t.key} style={[styles.tab, scope === t.key && styles.tabActive]} onPress={() => setScope(t.key)}>
            <Text style={[styles.tabText, scope === t.key && styles.tabTextActive]}>{t.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Top 3 podium */}
      <View style={styles.podium}>
        {top3[1] && <PodiumCard entry={top3[1]} place={2} />}
        {top3[0] && <PodiumCard entry={top3[0]} place={1} />}
        {top3[2] && <PodiumCard entry={top3[2]} place={3} />}
      </View>

      {/* Season info */}
      <View style={styles.seasonBar}>
        <Ionicons name="time-outline" size={14} color={colors.textMuted} />
        <Text style={styles.seasonText}>Season 7 resets in 3d 12h · Top 100 shown</Text>
      </View>

      {/* List */}
      <FlatList
        data={rest}
        keyExtractor={(item) => item.userId}
        contentContainerStyle={{ paddingHorizontal: spacing.md, paddingBottom: spacing.xl }}
        renderItem={({ item }) => <RankRow entry={item} />}
        showsVerticalScrollIndicator={false}
      />
    </ScreenBg>
  );
}

function PodiumCard({ entry, place }: { entry: LeaderboardEntry; place: 1 | 2 | 3 }) {
  const heights = { 1: 110, 2: 80, 3: 60 };
  const colorsMap = { 1: colors.gold, 2: colors.silver, 3: colors.bronze };
  return (
    <View style={styles.podiumItem}>
      <View style={[styles.podiumAvatarWrap, { borderColor: colorsMap[place] }]}>
        <Image source={{ uri: entry.avatarUrl }} style={styles.podiumAvatar} />
        {place === 1 && <Text style={styles.crown}>👑</Text>}
      </View>
      <Text style={styles.podiumName} numberOfLines={1}>{entry.username}</Text>
      <Text style={styles.podiumScore}>{entry.score.toLocaleString()}</Text>
      <LinearGradient
        colors={place === 1 ? gradients.gold : [colorsMap[place], colorsMap[place]]}
        style={[styles.podiumBar, { height: heights[place] }]}
      >
        <Text style={styles.podiumRank}>{place}</Text>
      </LinearGradient>
    </View>
  );
}

function RankRow({ entry }: { entry: LeaderboardEntry }) {
  return (
    <View style={[styles.row, entry.isCurrentUser && styles.rowActive]}>
      <Text style={styles.rowRank}>#{entry.rank}</Text>
      <Image source={{ uri: entry.avatarUrl }} style={styles.rowAvatar} />
      <Text style={styles.rowName} numberOfLines={1}>{entry.username}{entry.isCurrentUser ? ' (You)' : ''}</Text>
      <TrendIcon trend={entry.trend} />
      <Text style={styles.rowScore}>{entry.score.toLocaleString()}</Text>
    </View>
  );
}

function TrendIcon({ trend }: { trend: LeaderboardEntry['trend'] }) {
  if (trend === 'up') return <Ionicons name="caret-up" size={14} color={colors.success} />;
  if (trend === 'down') return <Ionicons name="caret-down" size={14} color={colors.accentAlt} />;
  return <Ionicons name="remove" size={14} color={colors.textFaint} />;
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.md, paddingBottom: spacing.sm },
  liveTag: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.surface, paddingHorizontal: spacing.sm, paddingVertical: 4, borderRadius: radius.round },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.accentAlt },
  liveText: { color: colors.accentAlt, fontWeight: '700', fontSize: 11 },
  tabRow: { flexDirection: 'row', paddingHorizontal: spacing.md, gap: spacing.xs, marginBottom: spacing.md },
  tab: { flex: 1, paddingVertical: 8, borderRadius: radius.round, alignItems: 'center', backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  tabActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  tabText: { color: colors.textMuted, fontSize: 12, fontWeight: '600' },
  tabTextActive: { color: colors.text },
  podium: { flexDirection: 'row', justifyContent: 'center', alignItems: 'flex-end', gap: spacing.sm, paddingHorizontal: spacing.md, marginBottom: spacing.md },
  podiumItem: { alignItems: 'center', width: 90 },
  podiumAvatarWrap: { borderWidth: 2, borderRadius: radius.round, padding: 2, marginBottom: 4 },
  podiumAvatar: { width: 48, height: 48, borderRadius: radius.round },
  crown: { position: 'absolute', top: -18, left: '50%', marginLeft: -10, fontSize: 18 },
  podiumName: { ...typography.caption, color: colors.text, fontWeight: '700', fontSize: 11 },
  podiumScore: { ...typography.caption, fontSize: 10, marginBottom: 4 },
  podiumBar: { width: '100%', borderRadius: radius.sm, alignItems: 'center', justifyContent: 'flex-start', paddingTop: 6 },
  podiumRank: { fontWeight: '800', color: '#1A1433', fontSize: 16 },
  seasonBar: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: spacing.md, marginBottom: spacing.sm },
  seasonText: { ...typography.caption, fontSize: 11 },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.border },
  rowActive: { backgroundColor: colors.surface, borderRadius: radius.sm, paddingHorizontal: spacing.sm, borderBottomWidth: 0 },
  rowRank: { ...typography.caption, fontWeight: '700', width: 36 },
  rowAvatar: { width: 32, height: 32, borderRadius: radius.round },
  rowName: { ...typography.body, flex: 1, fontSize: 13, fontWeight: '600' },
  rowScore: { ...typography.body, fontSize: 13, fontWeight: '700', color: colors.primary },
});
