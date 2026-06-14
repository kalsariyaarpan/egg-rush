import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableWithoutFeedback, Animated, Easing } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ScreenBg, ProgressBar, StatPill, Badge } from '@/components/ui';
import { colors, typography, spacing, radius } from '@/theme';
import { useGameState } from '@/hooks/useGameState';

interface FloatingCoin {
  id: number;
  x: number;
  y: number;
  anim: Animated.Value;
}

const EGG_EMOJI: Record<string, string> = {
  common: '🥚',
  rare: '🐣',
  epic: '🐉',
  legendary: '🔥',
};

export default function EggScreen() {
  const { user, egg, tapEgg, eggJustBroke, lastTapGain } = useGameState();
  const scale = useRef(new Animated.Value(1)).current;
  const shake = useRef(new Animated.Value(0)).current;
  const crackOpacity = useRef(new Animated.Value(0)).current;
  const confettiAnim = useRef(new Animated.Value(0)).current;
  const [coins, setCoins] = useState<FloatingCoin[]>([]);
  const coinIdRef = useRef(0);

  const healthPct = egg.currentHealth / egg.maxHealth;
  const crackStage = healthPct > 0.66 ? 0 : healthPct > 0.33 ? 1 : healthPct > 0 ? 2 : 3;

  const handleTap = (e: any) => {
    tapEgg();

    // Squash + shake animation
    Animated.sequence([
      Animated.timing(scale, { toValue: 0.92, duration: 60, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, friction: 3, useNativeDriver: true }),
    ]).start();

    Animated.sequence([
      Animated.timing(shake, { toValue: 1, duration: 50, easing: Easing.linear, useNativeDriver: true }),
      Animated.timing(shake, { toValue: -1, duration: 50, easing: Easing.linear, useNativeDriver: true }),
      Animated.timing(shake, { toValue: 0, duration: 50, easing: Easing.linear, useNativeDriver: true }),
    ]).start();

    // Floating coin
    const id = coinIdRef.current++;
    const x = (e?.nativeEvent?.locationX ?? 100) - 10;
    const y = (e?.nativeEvent?.locationY ?? 100) - 10;
    const anim = new Animated.Value(0);
    setCoins((prev) => [...prev, { id, x, y, anim }]);
    Animated.timing(anim, { toValue: 1, duration: 700, easing: Easing.out(Easing.quad), useNativeDriver: true }).start(() => {
      setCoins((prev) => prev.filter((c) => c.id !== id));
    });

    if (egg.currentHealth - 8 <= 0) {
      Animated.sequence([
        Animated.timing(crackOpacity, { toValue: 1, duration: 100, useNativeDriver: true }),
        Animated.timing(crackOpacity, { toValue: 0, duration: 600, useNativeDriver: true }),
      ]).start();
      confettiAnim.setValue(0);
      Animated.timing(confettiAnim, { toValue: 1, duration: 1000, useNativeDriver: true }).start();
    }
  };

  const rotate = shake.interpolate({ inputRange: [-1, 1], outputRange: ['-6deg', '6deg'] });

  return (
    <ScreenBg>
      <View style={styles.container}>
        {/* Header stats */}
        <View style={styles.statsRow}>
          <StatPill icon="🪙" value={user.coins.toLocaleString()} />
          <StatPill icon="⭐" value={`Lv.${user.level}`} />
          <Badge text={egg.tier.toUpperCase()} color={tierColor(egg.tier)} />
        </View>

        <Text style={styles.eggName}>{egg.name}</Text>
        <Text style={styles.eggSub}>+{egg.coinsPerTap} coins · +{egg.xpPerTap} XP per tap</Text>

        {/* Egg health bar */}
        <View style={styles.healthBarWrap}>
          <ProgressBar progress={healthPct} color={healthColor(healthPct)} height={12} />
          <Text style={styles.healthText}>{egg.currentHealth}/{egg.maxHealth}</Text>
        </View>

        {/* Egg tap area */}
        <View style={styles.eggArea}>
          {/* Confetti */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i / 12) * Math.PI * 2;
            const dist = 140;
            const tx = confettiAnim.interpolate({ inputRange: [0, 1], outputRange: [0, Math.cos(angle) * dist] });
            const ty = confettiAnim.interpolate({ inputRange: [0, 1], outputRange: [0, Math.sin(angle) * dist] });
            const op = confettiAnim.interpolate({ inputRange: [0, 0.7, 1], outputRange: [1, 1, 0] });
            return (
              <Animated.Text
                key={i}
                style={[
                  styles.confetti,
                  { opacity: op, transform: [{ translateX: tx }, { translateY: ty }] },
                ]}
              >
                {['🎉', '✨', '🪙', '🎊'][i % 4]}
              </Animated.Text>
            );
          })}

          <TouchableWithoutFeedback onPress={handleTap}>
            <Animated.View style={[styles.eggWrap, { transform: [{ scale }, { rotate }] }]}>
              <LinearGradient colors={['#2E2358', '#1A1433']} style={styles.eggGlow}>
                <Text style={styles.eggEmoji}>
                  {eggJustBroke ? '🎉' : crackStage === 3 ? '🐣' : EGG_EMOJI[egg.tier]}
                </Text>
              </LinearGradient>
            </Animated.View>
          </TouchableWithoutFeedback>

          {/* Crack flash */}
          <Animated.View pointerEvents="none" style={[styles.crackFlash, { opacity: crackOpacity }]} />

          {/* Floating coin gains */}
          {coins.map((c) => {
            const translateY = c.anim.interpolate({ inputRange: [0, 1], outputRange: [0, -80] });
            const opacity = c.anim.interpolate({ inputRange: [0, 0.8, 1], outputRange: [1, 1, 0] });
            return (
              <Animated.Text
                key={c.id}
                style={[styles.floatCoin, { left: c.x, top: c.y, opacity, transform: [{ translateY }] }]}
              >
                +{egg.coinsPerTap}
              </Animated.Text>
            );
          })}
        </View>

        <Text style={styles.tapHint}>TAP THE EGG TO CRACK IT!</Text>
        {eggJustBroke && <Text style={styles.brokeText}>🎊 Egg Cracked! New egg incoming...</Text>}
      </View>
    </ScreenBg>
  );
}

function tierColor(tier: string) {
  switch (tier) {
    case 'legendary': return '#FF6B6B';
    case 'epic': return '#7B61FF';
    case 'rare': return '#4ADE80';
    default: return colors.primary;
  }
}

function healthColor(pct: number) {
  if (pct > 0.66) return colors.success;
  if (pct > 0.33) return colors.primary;
  return colors.accentAlt;
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', padding: spacing.md },
  statsRow: { flexDirection: 'row', gap: spacing.sm, alignSelf: 'flex-start', marginBottom: spacing.sm, alignItems: 'center' },
  eggName: { ...typography.h2, marginTop: spacing.sm },
  eggSub: { ...typography.caption, marginBottom: spacing.md },
  healthBarWrap: { width: '100%', marginBottom: spacing.lg },
  healthText: { ...typography.caption, textAlign: 'center', marginTop: 6 },
  eggArea: { flex: 1, justifyContent: 'center', alignItems: 'center', width: '100%' },
  eggWrap: { width: 220, height: 220, borderRadius: 110, overflow: 'hidden' },
  eggGlow: { flex: 1, justifyContent: 'center', alignItems: 'center', borderRadius: 110 },
  eggEmoji: { fontSize: 130 },
  crackFlash: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: '#FFFFFF',
  },
  confetti: { position: 'absolute', fontSize: 24 },
  floatCoin: {
    position: 'absolute',
    color: colors.primary,
    fontWeight: '800',
    fontSize: 18,
  },
  tapHint: {
    ...typography.caption,
    letterSpacing: 2,
    marginBottom: spacing.lg,
    fontWeight: '700',
  },
  brokeText: {
    ...typography.body,
    color: colors.success,
    fontWeight: '700',
    position: 'absolute',
    bottom: 60,
  },
});
