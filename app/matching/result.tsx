import { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Button, EmptyState, FacilityCard, Screen } from '@/components';
import { useAppStore } from '@/store/AppStore';
import { runMatching } from '@/utils/matching';
import { colors, fontSize, fontWeight, radius, shadow, spacing } from '@/theme';

export default function MatchingResult() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const store = useAppStore();
  const answers = store.lastMatching;

  const results = useMemo(() => (answers ? runMatching(answers) : []), [answers]);

  if (!answers || results.length === 0) {
    return (
      <Screen edges={['top', 'bottom']}>
        <Header onClose={() => router.replace('/(tabs)')} />
        <EmptyState title="診断結果がありません" message="もう一度診断をお試しください" />
      </Screen>
    );
  }

  const [best, ...rest] = results;

  return (
    <Screen edges={['top']}>
      <Header onClose={() => router.replace('/(tabs)')} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + spacing['4xl'] }}
      >
        {/* 完了バナー */}
        <LinearGradient
          colors={[colors.primary, colors.primaryDark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.banner}
        >
          <Text style={styles.bannerEmoji}>🎉</Text>
          <Text style={styles.bannerTitle}>診断が完了しました</Text>
          <Text style={styles.bannerSub}>
            ご希望に合う施設を{results.length}件見つけました
          </Text>
        </LinearGradient>

        {/* 最もおすすめ */}
        <View style={styles.section}>
          <View style={styles.bestHeader}>
            <Ionicons name="trophy" size={20} color={colors.accent} />
            <Text style={styles.bestTitle}>最もおすすめの施設</Text>
          </View>

          <View style={styles.bestCard}>
            <View style={styles.scoreRow}>
              <View style={styles.scoreCircle}>
                <Text style={styles.scoreValue}>{best.score}</Text>
                <Text style={styles.scoreUnit}>%</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.matchLabel}>マッチ度</Text>
                <Text style={styles.bestName}>{best.facility.name}</Text>
              </View>
            </View>

            <View style={styles.reasons}>
              {best.reasons.map((r) => (
                <View key={r} style={styles.reasonRow}>
                  <Ionicons name="checkmark-circle" size={16} color={colors.success} />
                  <Text style={styles.reasonText}>{r}</Text>
                </View>
              ))}
            </View>

            <Button
              label="施設の詳細を見る"
              iconRight="arrow-forward"
              onPress={() => router.push(`/facility/${best.facility.id}`)}
            />
          </View>
        </View>

        {/* その他の候補 */}
        <View style={styles.section}>
          <Text style={styles.restTitle}>その他のおすすめ</Text>
          <View style={{ gap: spacing.md }}>
            {rest.map((m) => (
              <FacilityCard
                key={m.facility.id}
                facility={m.facility}
                matchScore={m.score}
                onPress={() => router.push(`/facility/${m.facility.id}`)}
              />
            ))}
          </View>
        </View>

        <View style={styles.retryWrap}>
          <Button
            label="もう一度診断する"
            variant="outline"
            icon="refresh"
            onPress={() => router.replace('/matching')}
          />
        </View>
      </ScrollView>
    </Screen>
  );
}

function Header({ onClose }: { onClose: () => void }) {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>マッチング診断結果</Text>
      <Pressable style={styles.closeBtn} onPress={onClose} accessibilityLabel="閉じる" hitSlop={8}>
        <Ionicons name="close" size={22} color={colors.text} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  headerTitle: { fontSize: fontSize.lg, fontWeight: fontWeight.bold as '700', color: colors.text },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  banner: {
    marginHorizontal: spacing.xl,
    borderRadius: radius['2xl'],
    padding: spacing['2xl'],
    alignItems: 'center',
    ...shadow.md,
  },
  bannerEmoji: { fontSize: 44 },
  bannerTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold as '700',
    color: colors.white,
    marginTop: spacing.sm,
  },
  bannerSub: { fontSize: fontSize.base, color: 'rgba(255,255,255,0.9)', marginTop: 4 },
  section: { paddingHorizontal: spacing.xl, marginTop: spacing['2xl'] },
  bestHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md },
  bestTitle: { fontSize: fontSize.lg, fontWeight: fontWeight.bold as '700', color: colors.text },
  bestCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.xl,
    gap: spacing.lg,
    borderWidth: 2,
    borderColor: colors.primary,
    ...shadow.md,
  },
  scoreRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  scoreCircle: {
    width: 72,
    height: 72,
    borderRadius: radius.full,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  scoreValue: { fontSize: fontSize['2xl'], fontWeight: fontWeight.bold as '700', color: colors.primaryDark },
  scoreUnit: { fontSize: fontSize.sm, fontWeight: fontWeight.bold as '700', color: colors.primaryDark, marginTop: 6 },
  matchLabel: { fontSize: fontSize.xs, color: colors.textMuted },
  bestName: { fontSize: fontSize.lg, fontWeight: fontWeight.bold as '700', color: colors.text, marginTop: 2 },
  reasons: { gap: spacing.sm },
  reasonRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  reasonText: { flex: 1, fontSize: fontSize.base, color: colors.textSecondary },
  restTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold as '700',
    color: colors.text,
    marginBottom: spacing.md,
  },
  retryWrap: { paddingHorizontal: spacing.xl, marginTop: spacing['2xl'] },
});
