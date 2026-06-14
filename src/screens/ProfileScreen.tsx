import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/RootNavigator';
import { ScreenBg, Card, StatPill, ProgressBar, SectionHeader, Badge } from '@/components/ui';
import { colors, typography, spacing, radius, gradients } from '@/theme';
import { useGameState } from '@/hooks/useGameState';
import { mockAchievements, mockReferral } from '@/data/mockData';

export default function ProfileScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { user } = useGameState();

  return (
    <ScreenBg>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile header */}
        <View style={styles.profileHeader}>
          <Image source={{ uri: user.avatarUrl }} style={styles.avatar} />
          <Text style={styles.username}>{user.username}</Text>
          <Text style={styles.location}>{user.state}, {user.country}</Text>
          <View style={styles.statsRow}>
            <StatPill icon="⭐" value={`Lv.${user.level}`} />
            <StatPill icon="🥚" value={user.totalEggsBroken} label="eggs" />
            <StatPill icon="🏆" value={`#${user.rank}`} label="global" />
          </View>
        </View>

        {/* Premium CTA */}
        {!user.premium && (
          <TouchableOpacity style={styles.premiumCard}>
            <LinearGradient colors={gradients.gold} style={styles.premiumGrad}>
              <Ionicons name="diamond" size={28} color="#5A3A00" />
              <View style={{ flex: 1 }}>
                <Text style={styles.premiumTitle}>Go Premium</Text>
                <Text style={styles.premiumSub}>2x rewards · No ads · Exclusive eggs · VIP leaderboard</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#5A3A00" />
            </LinearGradient>
          </TouchableOpacity>
        )}

        {/* Referral dashboard */}
        <SectionHeader title="Referral Dashboard" />
        <Card>
          <View style={styles.referralRow}>
            <View style={styles.referralStat}>
              <Text style={styles.referralValue}>{mockReferral.totalInvites}</Text>
              <Text style={styles.referralLabel}>Total Invites</Text>
            </View>
            <View style={styles.referralStat}>
              <Text style={styles.referralValue}>{mockReferral.activeInvites}</Text>
              <Text style={styles.referralLabel}>Active</Text>
            </View>
            <View style={styles.referralStat}>
              <Text style={styles.referralValue}>🪙{mockReferral.totalEarnedCoins.toLocaleString()}</Text>
              <Text style={styles.referralLabel}>Earned</Text>
            </View>
          </View>
          <View style={{ marginTop: spacing.md }}>
            <View style={styles.milestoneRow}>
              <Text style={styles.milestoneLabel}>Milestone {mockReferral.milestoneLevel}</Text>
              <Text style={styles.milestoneLabel}>{mockReferral.activeInvites}/{mockReferral.nextMilestoneAt}</Text>
            </View>
            <ProgressBar progress={mockReferral.activeInvites / mockReferral.nextMilestoneAt} color={colors.accent} />
          </View>
          <View style={styles.codeBox}>
            <Text style={styles.codeLabel}>Your invite code</Text>
            <View style={styles.codeRow}>
              <Text style={styles.codeText}>{mockReferral.code}</Text>
              <TouchableOpacity style={styles.copyBtn}>
                <Ionicons name="copy-outline" size={14} color="#1A1433" />
                <Text style={styles.copyBtnText}>Copy</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.shareRow}>
              <SocialBtn icon="logo-whatsapp" color="#25D366" />
              <SocialBtn icon="logo-instagram" color="#E1306C" />
              <SocialBtn icon="paper-plane" color="#229ED9" />
            </View>
          </View>
        </Card>

        {/* Achievements */}
        <SectionHeader title="Achievements" action={`${mockAchievements.filter(a => a.unlocked).length}/${mockAchievements.length}`} />
        {mockAchievements.map((a) => (
          <Card key={a.id} style={[styles.achievementCard, !a.unlocked && styles.achievementLocked]}>
            <Text style={styles.achievementIcon}>{a.icon}</Text>
            <View style={{ flex: 1 }}>
              <View style={styles.achievementTitleRow}>
                <Text style={styles.achievementTitle}>{a.title}</Text>
                <Badge text={a.tier.toUpperCase()} color={tierColor(a.tier)} />
              </View>
              <Text style={styles.achievementDesc}>{a.description}</Text>
              {!a.unlocked && (
                <ProgressBar progress={Math.min(1, a.progress / a.target)} height={5} />
              )}
            </View>
            {a.unlocked && <Ionicons name="checkmark-circle" size={22} color={colors.success} />}
          </Card>
        ))}

        {/* Settings link */}
        <TouchableOpacity style={styles.settingsLink} onPress={() => navigation.navigate('Settings')}>
          <Ionicons name="settings-outline" size={18} color={colors.text} />
          <Text style={styles.settingsLinkText}>Settings</Text>
          <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
        </TouchableOpacity>

        <View style={{ height: spacing.xl }} />
      </ScrollView>
    </ScreenBg>
  );
}

function SocialBtn({ icon, color }: { icon: any; color: string }) {
  return (
    <TouchableOpacity style={[styles.socialBtn, { borderColor: color }]}>
      <Ionicons name={icon} size={18} color={color} />
    </TouchableOpacity>
  );
}

function tierColor(tier: string) {
  switch (tier) {
    case 'platinum': return '#7B61FF';
    case 'gold': return colors.gold;
    case 'silver': return colors.silver;
    default: return colors.bronze;
  }
}

const styles = StyleSheet.create({
  content: { padding: spacing.md },
  profileHeader: { alignItems: 'center', marginBottom: spacing.md },
  avatar: { width: 84, height: 84, borderRadius: radius.round, borderWidth: 3, borderColor: colors.primary, marginBottom: spacing.sm },
  username: { ...typography.h2 },
  location: { ...typography.caption, marginBottom: spacing.sm },
  statsRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.xs },
  premiumCard: { borderRadius: radius.md, overflow: 'hidden', marginBottom: spacing.sm },
  premiumGrad: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: spacing.md },
  premiumTitle: { fontWeight: '800', color: '#3A2400', fontSize: 15 },
  premiumSub: { fontSize: 11, color: '#5A3A00', marginTop: 2 },
  referralRow: { flexDirection: 'row', justifyContent: 'space-around' },
  referralStat: { alignItems: 'center' },
  referralValue: { ...typography.h3, color: colors.primary },
  referralLabel: { ...typography.caption, fontSize: 11, marginTop: 2 },
  milestoneRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  milestoneLabel: { ...typography.caption, fontSize: 11 },
  codeBox: { marginTop: spacing.md, backgroundColor: colors.bgAlt, borderRadius: radius.sm, padding: spacing.sm },
  codeLabel: { ...typography.caption, fontSize: 11, marginBottom: 4 },
  codeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  codeText: { ...typography.h3, letterSpacing: 2, color: colors.primary },
  copyBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.primary, paddingHorizontal: spacing.sm, paddingVertical: 6, borderRadius: radius.round },
  copyBtnText: { color: '#1A1433', fontWeight: '700', fontSize: 11 },
  shareRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.sm },
  socialBtn: { width: 36, height: 36, borderRadius: radius.round, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  achievementCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm },
  achievementLocked: { opacity: 0.6 },
  achievementIcon: { fontSize: 28 },
  achievementTitleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 2 },
  achievementTitle: { ...typography.body, fontWeight: '700', fontSize: 13 },
  achievementDesc: { ...typography.caption, fontSize: 11, marginBottom: 4 },
  settingsLink: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: spacing.md, backgroundColor: colors.surface, borderRadius: radius.md, marginTop: spacing.md, borderWidth: 1, borderColor: colors.border },
  settingsLinkText: { flex: 1, ...typography.body, fontWeight: '600' },
});
