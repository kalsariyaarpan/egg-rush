import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/RootNavigator';
import { colors, typography, spacing } from '@/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export default function SplashScreen({ navigation }: Props) {
  const scale = useRef(new Animated.Value(0.6)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const bounce = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, friction: 4, useNativeDriver: true }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(bounce, { toValue: -12, duration: 450, easing: Easing.out(Easing.quad), useNativeDriver: true }),
        Animated.timing(bounce, { toValue: 0, duration: 450, easing: Easing.bounce, useNativeDriver: true }),
      ]),
    ).start();

    const timer = setTimeout(() => navigation.replace('Login'), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient colors={['#1A1433', '#0F0B1E']} style={styles.container}>
      <Animated.View style={{ opacity, transform: [{ scale }, { translateY: bounce }] }}>
        <Text style={styles.egg}>🥚</Text>
      </Animated.View>
      <Animated.Text style={[styles.title, { opacity }]}>EGG RUSH</Animated.Text>
      <Animated.Text style={[styles.tagline, { opacity }]}>Tap. Earn. Win Big.</Animated.Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  egg: { fontSize: 100 },
  title: {
    ...typography.h1,
    fontSize: 40,
    letterSpacing: 6,
    marginTop: spacing.lg,
    color: colors.primary,
  },
  tagline: {
    ...typography.body,
    color: colors.textMuted,
    marginTop: spacing.sm,
  },
});
