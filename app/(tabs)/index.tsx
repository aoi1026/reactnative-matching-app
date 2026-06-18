import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { FacilityCard, JobCard, Screen, SectionHeader } from '@/components';
import { FACILITIES } from '@/data/facilities';
import { JOBS } from '@/data/jobs';
import { colors, fontSize, fontWeight, radius, shadow, spacing } from '@/theme';

const CATEGORIES: {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  tint: string;
  bg: string;
  href: '/(tabs)/facilities' | '/(tabs)/jobs' | '/matching';
}[] = [
  { label: '施設をさがす', icon: 'business', tint: colors.primary, bg: colors.primarySoft, href: '/(tabs)/facilities' },
  { label: '求人をさがす', icon: 'briefcase', tint: colors.info, bg: colors.infoSoft, href: '/(tabs)/jobs' },
  { label: 'マッチング診断', icon: 'sparkles', tint: colors.accentDark, bg: colors.accentSoft, href: '/matching' },
];

export default function HomeScreen() {
  const router = useRouter();
  const featured = [...FACILITIES].sort((a, b) => b.rating - a.rating).slice(0, 5);
  const recentJobs = [...JOBS].sort((a, b) => a.postedDaysAgo - b.postedDaysAgo).slice(0, 3);

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* ヘッダー */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>こんにちは 👋</Text>
            <Text style={styles.brand}>ケアマッチ</Text>
          </View>
          <Pressable style={styles.bell} hitSlop={8} accessibilityLabel="お知らせ">
            <Ionicons name="notifications-outline" size={22} color={colors.text} />
            <View style={styles.bellDot} />
          </Pressable>
        </View>

        {/* マッチング診断 CTA */}
        <Pressable onPress={() => router.push('/matching')} accessibilityRole="button">
          <LinearGradient
            colors={[colors.primary, colors.primaryDark]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.cta}
          >
            <View style={styles.ctaText}>
              <View style={styles.ctaBadge}>
                <Ionicons name="sparkles" size={12} color={colors.white} />
                <Text style={styles.ctaBadgeText}>かんたん3分</Text>
              </View>
              <Text style={styles.ctaTitle}>あなたに合う施設を{'\n'}AIマッチング診断</Text>
              <Text style={styles.ctaSub}>5つの質問に答えるだけ</Text>
              <View style={styles.ctaButton}>
                <Text style={styles.ctaButtonText}>診断をはじめる</Text>
                <Ionicons name="arrow-forward" size={16} color={colors.primaryDark} />
              </View>
            </View>
            <Text style={styles.ctaEmoji}>🧭</Text>
          </LinearGradient>
        </Pressable>

        {/* カテゴリ */}
        <View style={styles.categories}>
          {CATEGORIES.map((c) => (
            <Pressable
              key={c.label}
              style={styles.category}
              onPress={() => router.push(c.href)}
              accessibilityRole="button"
              accessibilityLabel={c.label}
            >
              <View style={[styles.categoryIcon, { backgroundColor: c.bg }]}>
                <Ionicons name={c.icon} size={24} color={c.tint} />
              </View>
              <Text style={styles.categoryLabel}>{c.label}</Text>
            </Pressable>
          ))}
        </View>

        {/* 注目の施設 */}
        <View style={styles.section}>
          <SectionHeader
            title="注目の施設"
            subtitle="評価の高い人気の施設"
            actionLabel="すべて見る"
            onAction={() => router.push('/(tabs)/facilities')}
          />
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hScroll}
          snapToInterval={296}
          decelerationRate="fast"
        >
          {featured.map((f) => (
            <View key={f.id} style={styles.hCard}>
              <FacilityCard facility={f} onPress={() => router.push(`/facility/${f.id}`)} />
            </View>
          ))}
        </ScrollView>

        {/* 新着求人 */}
        <View style={[styles.section, { marginTop: spacing['2xl'] }]}>
          <SectionHeader
            title="新着の求人"
            subtitle="介護のお仕事をさがす"
            actionLabel="すべて見る"
            onAction={() => router.push('/(tabs)/jobs')}
          />
          <View style={{ gap: spacing.md }}>
            {recentJobs.map((j) => (
              <JobCard key={j.id} job={j} onPress={() => router.push(`/job/${j.id}`)} />
            ))}
          </View>
        </View>

        <View style={{ height: spacing['3xl'] }} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: spacing.xl },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
  },
  greeting: { fontSize: fontSize.base, color: colors.textSecondary },
  brand: {
    fontSize: fontSize['3xl'],
    fontWeight: fontWeight.bold as '700',
    color: colors.primaryDark,
    marginTop: 2,
  },
  bell: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.sm,
  },
  bellDot: {
    position: 'absolute',
    top: 12,
    right: 13,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.danger,
    borderWidth: 1.5,
    borderColor: colors.surface,
  },
  cta: {
    marginHorizontal: spacing.xl,
    borderRadius: radius['2xl'],
    padding: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    ...shadow.md,
  },
  ctaText: { flex: 1 },
  ctaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.full,
    marginBottom: spacing.sm,
  },
  ctaBadgeText: { color: colors.white, fontSize: fontSize.xs, fontWeight: fontWeight.semibold as '600' },
  ctaTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold as '700',
    color: colors.white,
    lineHeight: 28,
  },
  ctaSub: { fontSize: fontSize.sm, color: 'rgba(255,255,255,0.85)', marginTop: 6 },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    backgroundColor: colors.white,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    marginTop: spacing.lg,
  },
  ctaButtonText: { color: colors.primaryDark, fontWeight: fontWeight.bold as '700', fontSize: fontSize.sm },
  ctaEmoji: { fontSize: 64, marginLeft: spacing.sm },
  categories: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    marginTop: spacing.xl,
    gap: spacing.md,
  },
  category: { flex: 1, alignItems: 'center', gap: spacing.sm },
  categoryIcon: {
    width: '100%',
    aspectRatio: 1.4,
    maxHeight: 64,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryLabel: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold as '600',
    color: colors.text,
    textAlign: 'center',
  },
  section: { paddingHorizontal: spacing.xl, marginTop: spacing['2xl'] },
  hScroll: { paddingHorizontal: spacing.xl, gap: spacing.md, paddingVertical: spacing.xs },
  hCard: { width: 280 },
});
