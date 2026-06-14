import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/RootNavigator';
import { colors, typography, spacing, radius, gradients } from '@/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;
type Mode = 'email' | 'phone';

export default function LoginScreen({ navigation }: Props) {
  const [mode, setMode] = useState<Mode>('email');
  const [value, setValue] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');

  const goHome = () => navigation.replace('MainTabs');

  return (
    <LinearGradient colors={['#1A1433', '#0F0B1E']} style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ width: '100%' }}>
        <Text style={styles.egg}>🥚</Text>
        <Text style={styles.title}>Welcome to Egg Rush</Text>
        <Text style={styles.subtitle}>Tap eggs, earn rewards, and climb the leaderboard</Text>

        <View style={styles.tabRow}>
          <TouchableOpacity
            style={[styles.tab, mode === 'email' && styles.tabActive]}
            onPress={() => { setMode('email'); setOtpSent(false); }}
          >
            <Text style={[styles.tabText, mode === 'email' && styles.tabTextActive]}>Email</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, mode === 'phone' && styles.tabActive]}
            onPress={() => { setMode('phone'); setOtpSent(false); }}
          >
            <Text style={[styles.tabText, mode === 'phone' && styles.tabTextActive]}>Phone OTP</Text>
          </TouchableOpacity>
        </View>

        {mode === 'email' ? (
          <View style={styles.inputWrap}>
            <Ionicons name="mail-outline" size={18} color={colors.textMuted} />
            <TextInput
              style={styles.input}
              placeholder="Email address"
              placeholderTextColor={colors.textFaint}
              keyboardType="email-address"
              autoCapitalize="none"
              value={value}
              onChangeText={setValue}
            />
          </View>
        ) : !otpSent ? (
          <View style={styles.inputWrap}>
            <Ionicons name="call-outline" size={18} color={colors.textMuted} />
            <TextInput
              style={styles.input}
              placeholder="+91 98765 43210"
              placeholderTextColor={colors.textFaint}
              keyboardType="phone-pad"
              value={value}
              onChangeText={setValue}
            />
          </View>
        ) : (
          <View style={styles.inputWrap}>
            <Ionicons name="keypad-outline" size={18} color={colors.textMuted} />
            <TextInput
              style={styles.input}
              placeholder="Enter 6-digit OTP"
              placeholderTextColor={colors.textFaint}
              keyboardType="number-pad"
              maxLength={6}
              value={otp}
              onChangeText={setOtp}
            />
          </View>
        )}

        {mode === 'phone' && !otpSent ? (
          <TouchableOpacity style={styles.primaryBtn} onPress={() => setOtpSent(true)}>
            <LinearGradient colors={gradients.primary} style={styles.primaryBtnGrad}>
              <Text style={styles.primaryBtnText}>Send OTP</Text>
            </LinearGradient>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.primaryBtn} onPress={goHome}>
            <LinearGradient colors={gradients.primary} style={styles.primaryBtnGrad}>
              <Text style={styles.primaryBtnText}>{mode === 'email' ? 'Continue with Email' : 'Verify & Continue'}</Text>
            </LinearGradient>
          </TouchableOpacity>
        )}

        <View style={styles.divider}>
          <View style={styles.line} />
          <Text style={styles.dividerText}>OR</Text>
          <View style={styles.line} />
        </View>

        <TouchableOpacity style={styles.googleBtn} onPress={goHome}>
          <Ionicons name="logo-google" size={20} color="#fff" />
          <Text style={styles.googleText}>Continue with Google</Text>
        </TouchableOpacity>

        <Text style={styles.terms}>
          By continuing, you agree to Egg Rush's Terms of Service and Privacy Policy.
        </Text>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing.lg },
  egg: { fontSize: 56, textAlign: 'center', marginBottom: spacing.sm },
  title: { ...typography.h2, textAlign: 'center' },
  subtitle: { ...typography.caption, textAlign: 'center', marginTop: spacing.xs, marginBottom: spacing.lg },
  tabRow: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.round,
    padding: 4,
    marginBottom: spacing.md,
  },
  tab: { flex: 1, paddingVertical: 10, borderRadius: radius.round, alignItems: 'center' },
  tabActive: { backgroundColor: colors.accent },
  tabText: { color: colors.textMuted, fontWeight: '600', fontSize: 13 },
  tabTextActive: { color: colors.text },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    height: 52,
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  input: { flex: 1, color: colors.text, fontSize: 15 },
  primaryBtn: { borderRadius: radius.md, overflow: 'hidden', marginBottom: spacing.md },
  primaryBtnGrad: { height: 52, alignItems: 'center', justifyContent: 'center' },
  primaryBtnText: { color: '#1A1433', fontWeight: '800', fontSize: 15 },
  divider: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md, gap: spacing.sm },
  line: { flex: 1, height: 1, backgroundColor: colors.border },
  dividerText: { color: colors.textFaint, fontSize: 12 },
  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surfaceLight,
    borderRadius: radius.md,
    height: 52,
    borderWidth: 1,
    borderColor: colors.border,
  },
  googleText: { color: colors.text, fontWeight: '600', fontSize: 14 },
  terms: { ...typography.caption, textAlign: 'center', marginTop: spacing.lg, fontSize: 11, lineHeight: 16 },
});
