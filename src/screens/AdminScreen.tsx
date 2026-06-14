import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/RootNavigator';
import { ScreenBg, Card, SectionHeader } from '@/components/ui';
import { colors, typography, spacing } from '@/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Admin'>;

const METRICS = [
  { label: 'DAU', value: '184,302', icon: '👥' },
  { label: 'MAU', value: '2.4M', icon: '📅' },
  { label: 'Avg Session', value: '6m 42s', icon: '⏱️' },
  { label: 'Retention D7', value: '38%', icon: '🔁' },
  { label: 'Revenue (24h)', value: '$12,480', icon: '💰' },
  { label: 'Redemptions', value: '3,210', icon: '🎁' },
];

const ACTIONS = [
  { label: 'Manage Users', icon: 'people-outline' },
  { label: 'Manage Rewards & Coupons', icon: 'gift-outline' },
  { label: 'Create Event', icon: 'flash-outline' },
  { label: 'Configure Missions', icon: 'flag-outline' },
  { label: 'Manage Sponsors', icon: 'briefcase-outline' },
  { label: 'View Analytics', icon: 'bar-chart-outline' },
  { label: 'Ban / Flag Users (Anti-cheat)', icon: 'shield-outline' },
];

export default function AdminScreen({ navigation }: Props) {
  return (
    <ScreenBg>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={typography.h2}>Admin Dashboard</Text>
        <View style={{ width: 24 }} />
      </View>
      <Text style={styles.note}>Preview only — full admin & sponsor dashboards coming in a later build phase.</Text>

      <ScrollView contentContainerStyle={styles.content}>
        <SectionHeader title="Key Metrics" />
        <View style={styles.metricGrid}>
          {METRICS.map((m) => (
            <Card key={m.label} style={styles.metricCard}>
              <Text style={styles.metricIcon}>{m.icon}</Text>
              <Text style={styles.metricValue}>{m.value}</Text>
              <Text style={styles.metricLabel}>{m.label}</Text>
            </Card>
          ))}
        </View>

        <SectionHeader title="Quick Actions" />
        {ACTIONS.map((a) => (
          <TouchableOpacity key={a.label} style={styles.actionRow}>
            <Ionicons name={a.icon as any} size={20} color={colors.textMuted} />
            <Text style={styles.actionLabel}>{a.label}</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textFaint} />
          </TouchableOpacity>
        ))}
        <View style={{ height: spacing.xl }} />
      </ScrollView>
    </ScreenBg>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: spacing.md },
  note: { ...typography.caption, paddingHorizontal: spacing.md, marginBottom: spacing.sm, fontSize: 11 },
  content: { padding: spacing.md },
  metricGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  metricCard: { width: '31%', alignItems: 'center', marginBottom: spacing.sm, paddingVertical: spacing.md },
  metricIcon: { fontSize: 22, marginBottom: 4 },
  metricValue: { ...typography.h3, fontSize: 16 },
  metricLabel: { ...typography.caption, fontSize: 10, marginTop: 2, textAlign: 'center' },
  actionRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.border },
  actionLabel: { flex: 1, ...typography.body, fontSize: 13 },
});
