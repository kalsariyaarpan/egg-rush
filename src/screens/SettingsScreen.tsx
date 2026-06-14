import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/RootNavigator';
import { ScreenBg, Card, SectionHeader } from '@/components/ui';
import { colors, typography, spacing, radius } from '@/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>;

export default function SettingsScreen({ navigation }: Props) {
  const [notifications, setNotifications] = useState(true);
  const [sound, setSound] = useState(true);
  const [haptics, setHaptics] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  return (
    <ScreenBg>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={typography.h2}>Settings</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <SectionHeader title="Preferences" />
        <Card>
          <ToggleRow icon="notifications-outline" label="Push Notifications" value={notifications} onChange={setNotifications} />
          <ToggleRow icon="volume-high-outline" label="Sound Effects" value={sound} onChange={setSound} />
          <ToggleRow icon="phone-portrait-outline" label="Haptic Feedback" value={haptics} onChange={setHaptics} />
          <ToggleRow icon="moon-outline" label="Dark Mode" value={darkMode} onChange={setDarkMode} last />
        </Card>

        <SectionHeader title="Account" />
        <Card>
          <LinkRow icon="person-outline" label="Edit Profile" />
          <LinkRow icon="card-outline" label="Payment Methods" />
          <LinkRow icon="shield-checkmark-outline" label="Privacy & Security" />
          <LinkRow icon="document-text-outline" label="Terms & Privacy Policy" last />
        </Card>

        <SectionHeader title="Support" />
        <Card>
          <LinkRow icon="help-circle-outline" label="Help Center" />
          <LinkRow icon="chatbubble-ellipses-outline" label="Contact Support" />
          <LinkRow icon="star-outline" label="Rate Egg Rush" last />
        </Card>

        <TouchableOpacity style={styles.adminLink} onPress={() => navigation.navigate('Admin')}>
          <Ionicons name="construct-outline" size={16} color={colors.textMuted} />
          <Text style={styles.adminLinkText}>Admin Preview</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.logoutBtn} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
        <Text style={styles.version}>Egg Rush v1.0.0</Text>
      </ScrollView>
    </ScreenBg>
  );
}

function ToggleRow({ icon, label, value, onChange, last }: { icon: any; label: string; value: boolean; onChange: (v: boolean) => void; last?: boolean }) {
  return (
    <View style={[styles.row, !last && styles.rowBorder]}>
      <Ionicons name={icon} size={20} color={colors.textMuted} />
      <Text style={styles.rowLabel}>{label}</Text>
      <Switch value={value} onValueChange={onChange} trackColor={{ false: colors.surfaceLight, true: colors.accent }} thumbColor={colors.text} />
    </View>
  );
}

function LinkRow({ icon, label, last }: { icon: any; label: string; last?: boolean }) {
  return (
    <TouchableOpacity style={[styles.row, !last && styles.rowBorder]}>
      <Ionicons name={icon} size={20} color={colors.textMuted} />
      <Text style={styles.rowLabel}>{label}</Text>
      <Ionicons name="chevron-forward" size={18} color={colors.textFaint} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: spacing.md },
  content: { padding: spacing.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.sm },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  rowLabel: { flex: 1, ...typography.body, fontSize: 14 },
  adminLink: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.xs, marginTop: spacing.lg, padding: spacing.sm },
  adminLinkText: { ...typography.caption },
  logoutBtn: { marginTop: spacing.md, padding: spacing.md, borderRadius: radius.md, borderWidth: 1, borderColor: colors.accentAlt, alignItems: 'center' },
  logoutText: { color: colors.accentAlt, fontWeight: '700' },
  version: { ...typography.caption, textAlign: 'center', marginTop: spacing.lg, fontSize: 11 },
});
