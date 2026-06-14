import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/RootNavigator';
import { ScreenBg, Card, StatPill, ProgressBar, SectionHeader, Badge } from '@/components/ui';
import { colors, typography, spacing, radius, gradients } from '@/theme';
import { useGameState } from '@/hooks/useGameState';
import { mockEvents, mockReferral } from '@/data/mockData';

export default function HomeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { user, missions } = useGameState();

  return (
    <ScreenBg>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Image source={{ uri: user.avatarUrl }} style={styles.avatar} />
            <View>
              <Text style={styles.greeting}>Welcome back,</Text>
              <Text style={styles.username}>{user.username}</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
            <Ionicons name="settings-outline" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <StatPill icon="🪙" value={user.coins.toLocaleString()} />
          <StatPill icon="💎" value={user.gems} />
          <StatPill icon="⭐" value={`Lv.${user.level}`} />
          <StatPill icon="🔥" value={`${user.loginStreak}d`} />
        </View>

        {/* XP progress */}
        <Card style={styles.xpCard}>
          <View style={styles.xpRow}>
            <Text style={styles.xpLabel}>Level {user.level}</Text>
            <Text style={styles.xpValue}>{user.xp} / {user.xpToNextLevel} XP</Text>
          </View>
          <ProgressBar progress={user.xp / user.xpToNextLevel} color={colors.accent} />
        </Card>

        {/* Streak banner */}
        <LinearGradient colors={gradients.gold} style={styles.streakCard}>
          <View>
            <Text style={styles.streakTitle}>🔥 {user.loginStreak}-Day Streak!</Text>
            <Text style={styles.streakSub}>Come back tomorrow for bonus rewards</Text>
          </View>
          <View style={styles.streakDays}>
            {Array.from({ length: 7 }).map((_, i) => (
              <View key={i} style={[styles.streakDot, i < user.loginStreak && styles.streakDotActive]} />
            ))}
          </View>
        </LinearGradient>

        {/* Spin wheel CTA */}
        <TouchableOpacity style={styles.spinCard} onPress={() => navigation.navigate('MainTabs')}>
          <LinearGradient colors={gradients.purple} style={styles.spinGrad}>
            <Text style={styles.spinEmoji}>🎡</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.spinTitle}>Free Spin Available!</Text>
              <Text style={styles.spinSub}>Spin the wheel for free coins & rewards</Text>
            </View>
            <Ionicons name="chevron-forward" size={22} color={colors.text} />
          </LinearGradient>
        </TouchableOpacity>

        {/* Active events */}
        <SectionHeader title="Live Events" action="See all" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -spacing.md }}>
          {mockEvents.map((ev) => (
            <View key={ev.id} style={[styles.eventCard, { borderColor: ev.bannerColor }]}>
              <Badge text={ev.type.replace('-', ' ').toUpperCase()} color={ev.bannerColor} />
              <Text style={styles.eventTitle}>{ev.title}</Text>
              <Text style={styles.eventDesc}>{ev.description}</Text>
              <ProgressBar progress={ev.progress / ev.target} color={ev.bannerColor} height={6} />
              <Text style={styles.eventReward}>🎁 {ev.rewardLabel}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Daily missions preview */}
        <SectionHeader title="Daily Missions" action="View all" />
        {missions.filter((m) => m.type === 'daily').slice(0, 3).map((m) => (
          <Card key={m.id} style={styles.missionCard}>
            <Text style={styles.missionIcon}>{m.icon}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.missionTitle}>{m.title}</Text>
              <ProgressBar progress={m.progress / m.target} height={6} />
            </View>
            <Text style={styles.missionProgress}>{m.progress}/{m.target}</Text>
          </Card>
        ))}

        {/* Referral CTA */}
        <Card style={styles.referralCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.referralTitle}>Invite friends, earn together! 🎉</Text>
            <Text style={styles.referralSub}>Your code: <Text style={{ color: colors.primary }}>{mockReferral.code}</Text></Text>
          </View>
          <TouchableOpacity style={styles.shareBtn}>
            <Ionicons name="share-social" size={16} color="#1A1433" />
            <Text style={styles.shareBtnText}>Share</Text>
          </TouchableOpacity>
        </Card>

        <View style={{ height: spacing.xl }} />
      </ScrollView>
    </ScreenBg>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.md },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  avatar: { width: 48, height: 48, borderRadius: radius.round, borderWidth: 2, borderColor: colors.primary },
  greeting: { ...typography.caption },
  username: { ...typography.h3 },
  statsRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md, flexWrap: 'wrap' },
  xpCard: { marginBottom: spacing.md },
  xpRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.sm },
  xpLabel: { ...typography.h3, fontSize: 14 },
  xpValue: { ...typography.caption },
  streakCard: {
    borderRadius: radius.md,
    padding: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  streakTitle: { fontWeight: '800', fontSize: 15, color: '#3A2400' },
  streakSub: { fontSize: 11, color: '#5A3A00', marginTop: 2 },
  streakDays: { flexDirection: 'row', gap: 4 },
  streakDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: 'rgba(0,0,0,0.15)' },
  streakDotActive: { backgroundColor: '#3A2400' },
  spinCard: { borderRadius: radius.md, overflow: 'hidden', marginBottom: spacing.sm },
  spinGrad: { flexDirection: 'row', alignItems: 'center', padding: spacing.md, gap: spacing.sm },
  spinEmoji: { fontSize: 32 },
  spinTitle: { ...typography.h3, fontSize: 15 },
  spinSub: { ...typography.caption, marginTop: 2 },
  eventCard: {
    width: 220,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    padding: spacing.md,
    marginRight: spacing.sm,
    marginLeft: spacing.md,
    gap: 6,
  },
  eventTitle: { ...typography.h3, fontSize: 14, marginTop: 4 },
  eventDesc: { ...typography.caption, fontSize: 11, marginBottom: 4 },
  eventReward: { fontSize: 11, color: colors.primary, fontWeight: '700', marginTop: 4 },
  missionCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm },
  missionIcon: { fontSize: 24 },
  missionTitle: { ...typography.body, fontWeight: '600', marginBottom: 6, fontSize: 13 },
  missionProgress: { ...typography.caption, fontWeight: '700' },
  referralCard: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.sm },
  referralTitle: { ...typography.body, fontWeight: '700', fontSize: 13 },
  referralSub: { ...typography.caption, marginTop: 4 },
  shareBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.round,
  },
  shareBtnText: { color: '#1A1433', fontWeight: '700', fontSize: 12 },
});
