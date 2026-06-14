import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, Animated, Easing } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { ScreenBg, Card, StatPill, Badge } from '@/components/ui';
import { colors, typography, spacing, radius, gradients } from '@/theme';
import { mockRewards, spinRewards } from '@/data/mockData';
import { useGameState } from '@/hooks/useGameState';
import { RewardItem } from '@/types';

const CATEGORIES: { key: RewardItem['category'] | 'all'; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'gift-card', label: 'Gift Cards' },
  { key: 'voucher', label: 'Vouchers' },
  { key: 'coupon', label: 'Coupons' },
  { key: 'sponsored', label: 'Sponsored' },
];

export default function RewardsScreen() {
  const { user, spinWheel, spinAvailable, setSpinAvailable } = useGameState();
  const [category, setCategory] = useState<RewardItem['category'] | 'all'>('all');
  const [spinModalVisible, setSpinModalVisible] = useState(false);
  const [spinResult, setSpinResult] = useState<string | null>(null);
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const [spinning, setSpinning] = useState(false);

  const filtered = category === 'all' ? mockRewards : mockRewards.filter((r) => r.category === category);

  const handleSpin = () => {
    if (!spinAvailable || spinning) return;
    setSpinning(true);
    setSpinResult(null);
    const result = spinWheel();
    const targetIndex = spinRewards.indexOf(result);
    const segmentAngle = 360 / spinRewards.length;
    const finalAngle = 360 * 5 + (360 - targetIndex * segmentAngle);

    rotateAnim.setValue(0);
    Animated.timing(rotateAnim, {
      toValue: finalAngle,
      duration: 2500,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start(() => {
      setSpinResult(result);
      setSpinning(false);
    });
  };

  const spin = rotateAnim.interpolate({ inputRange: [0, 360], outputRange: ['0deg', '360deg'] });

  return (
    <ScreenBg>
      <View style={styles.header}>
        <Text style={typography.h2}>Rewards</Text>
        <StatPill icon="🪙" value={user.coins.toLocaleString()} />
      </View>

      {/* Spin wheel CTA */}
      <TouchableOpacity style={styles.spinCta} onPress={() => setSpinModalVisible(true)}>
        <LinearGradient colors={gradients.purple} style={styles.spinCtaGrad}>
          <Text style={{ fontSize: 28 }}>🎡</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.spinCtaTitle}>{spinAvailable ? 'Free Spin Ready!' : 'Spin used — back in 24h'}</Text>
            <Text style={styles.spinCtaSub}>Win coins, gems, and mystery boxes</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.text} />
        </LinearGradient>
      </TouchableOpacity>

      {/* Category filters */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll} contentContainerStyle={{ gap: spacing.sm }}>
        {CATEGORIES.map((c) => (
          <TouchableOpacity
            key={c.key}
            style={[styles.catChip, category === c.key && styles.catChipActive]}
            onPress={() => setCategory(c.key)}
          >
            <Text style={[styles.catChipText, category === c.key && styles.catChipTextActive]}>{c.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Reward grid */}
      <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>
        {filtered.map((item) => {
          const canAfford = user.coins >= item.cost;
          return (
            <Card key={item.id} style={styles.rewardCard}>
              <View style={[styles.brandLogo, { backgroundColor: item.color + '33', borderColor: item.color }]}>
                <Text style={{ fontSize: 22 }}>{brandEmoji(item.brand)}</Text>
              </View>
              <Text style={styles.rewardBrand}>{item.brand}</Text>
              <Text style={styles.rewardTitle}>{item.title}</Text>
              <Badge text={item.value} color={item.color} />
              <View style={styles.rewardFooter}>
                <Text style={styles.rewardCost}>🪙 {item.cost.toLocaleString()}</Text>
                <Text style={styles.rewardStock}>{item.stock} left</Text>
              </View>
              <TouchableOpacity style={[styles.redeemBtn, !canAfford && styles.redeemBtnDisabled]} disabled={!canAfford}>
                <Text style={[styles.redeemBtnText, !canAfford && styles.redeemBtnTextDisabled]}>
                  {canAfford ? 'Redeem' : 'Not enough coins'}
                </Text>
              </TouchableOpacity>
            </Card>
          );
        })}
        <View style={{ height: spacing.xl }} />
      </ScrollView>

      {/* Spin Wheel Modal */}
      <Modal visible={spinModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <TouchableOpacity style={styles.closeBtn} onPress={() => { setSpinModalVisible(false); setSpinResult(null); }}>
              <Ionicons name="close" size={22} color={colors.text} />
            </TouchableOpacity>
            <Text style={typography.h2}>Spin & Win</Text>
            <Text style={styles.modalSub}>One free spin every 24 hours</Text>

            <View style={styles.wheelWrap}>
              <Animated.View style={[styles.wheel, { transform: [{ rotate: spin }] }]}>
                {spinRewards.map((r, i) => {
                  const angle = (360 / spinRewards.length) * i;
                  return (
                    <View key={i} style={[styles.wheelSegment, { transform: [{ rotate: `${angle}deg` }] }]}>
                      <Text style={styles.wheelSegmentText}>{r}</Text>
                    </View>
                  );
                })}
              </Animated.View>
              <View style={styles.wheelPointer}>
                <Ionicons name="caret-down" size={28} color={colors.primary} />
              </View>
            </View>

            {spinResult ? (
              <View style={styles.resultBox}>
                <Text style={styles.resultText}>🎉 You won: {spinResult}!</Text>
              </View>
            ) : (
              <TouchableOpacity
                style={[styles.spinBtn, (!spinAvailable || spinning) && styles.spinBtnDisabled]}
                onPress={handleSpin}
                disabled={!spinAvailable || spinning}
              >
                <LinearGradient colors={gradients.primary} style={styles.spinBtnGrad}>
                  <Text style={styles.spinBtnText}>{spinning ? 'Spinning...' : spinAvailable ? 'SPIN NOW' : 'Come back in 24h'}</Text>
                </LinearGradient>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </Modal>
    </ScreenBg>
  );
}

function brandEmoji(brand: string) {
  const map: Record<string, string> = { Amazon: '📦', Flipkart: '🛍️', Swiggy: '🍔', Zomato: '🍕', BoAt: '🎧' };
  return map[brand] ?? '🎁';
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.md, paddingBottom: 0 },
  spinCta: { borderRadius: radius.md, overflow: 'hidden', margin: spacing.md, marginBottom: spacing.sm },
  spinCtaGrad: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: spacing.md },
  spinCtaTitle: { ...typography.h3, fontSize: 14 },
  spinCtaSub: { ...typography.caption, marginTop: 2 },
  catScroll: { paddingHorizontal: spacing.md, marginBottom: spacing.sm, flexGrow: 0 },
  catChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radius.round,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  catChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  catChipText: { color: colors.textMuted, fontSize: 12, fontWeight: '600' },
  catChipTextActive: { color: '#1A1433' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: spacing.md, gap: 0 },
  rewardCard: { width: '48%', marginBottom: spacing.sm, gap: 6, alignItems: 'flex-start' },
  brandLogo: { width: 40, height: 40, borderRadius: radius.sm, borderWidth: 1, justifyContent: 'center', alignItems: 'center', marginBottom: 2 },
  rewardBrand: { ...typography.caption, fontWeight: '700' },
  rewardTitle: { ...typography.body, fontSize: 13, fontWeight: '700', marginBottom: 2 },
  rewardFooter: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginTop: 4 },
  rewardCost: { ...typography.caption, color: colors.primary, fontWeight: '700' },
  rewardStock: { ...typography.caption, fontSize: 10 },
  redeemBtn: { backgroundColor: colors.primary, borderRadius: radius.sm, paddingVertical: 8, width: '100%', alignItems: 'center', marginTop: spacing.xs },
  redeemBtnDisabled: { backgroundColor: colors.surfaceLight },
  redeemBtnText: { color: '#1A1433', fontWeight: '700', fontSize: 12 },
  redeemBtnTextDisabled: { color: colors.textFaint },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'center', alignItems: 'center', padding: spacing.lg },
  modalCard: { backgroundColor: colors.bgAlt, borderRadius: radius.lg, padding: spacing.lg, width: '100%', alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  closeBtn: { position: 'absolute', top: spacing.md, right: spacing.md, zIndex: 1 },
  modalSub: { ...typography.caption, marginBottom: spacing.lg },
  wheelWrap: { width: 220, height: 220, justifyContent: 'center', alignItems: 'center', marginBottom: spacing.lg },
  wheel: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: colors.surface,
    borderWidth: 4,
    borderColor: colors.primary,
    overflow: 'hidden',
  },
  wheelSegment: {
    position: 'absolute',
    width: '100%',
    height: '50%',
    top: 0,
    alignItems: 'center',
    paddingTop: 10,
  },
  wheelSegmentText: { ...typography.caption, fontSize: 9, fontWeight: '700', width: 60, textAlign: 'center' },
  wheelPointer: { position: 'absolute', top: -10 },
  resultBox: { backgroundColor: colors.surface, borderRadius: radius.md, padding: spacing.md, width: '100%', alignItems: 'center', borderWidth: 1, borderColor: colors.primary },
  resultText: { ...typography.h3, color: colors.primary },
  spinBtn: { borderRadius: radius.md, overflow: 'hidden', width: '100%' },
  spinBtnDisabled: { opacity: 0.5 },
  spinBtnGrad: { paddingVertical: 14, alignItems: 'center' },
  spinBtnText: { color: '#1A1433', fontWeight: '800', fontSize: 14, letterSpacing: 1 },
});
