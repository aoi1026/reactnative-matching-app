import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '@/components';
import { useAppStore } from '@/store/AppStore';
import { colors, fontSize, fontWeight, radius, shadow, spacing } from '@/theme';

interface MenuItem {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  tint: string;
  badge?: number;
}

export default function ProfileScreen() {
  const router = useRouter();
  const store = useAppStore();

  const stats = [
    { label: 'お気に入り', value: store.favoriteFacilities.length + store.favoriteJobs.length },
    { label: '問い合わせ', value: store.inquiries.length },
    { label: '応募', value: store.applications.length },
  ];

  const menuSections: { title: string; items: MenuItem[] }[] = [
    {
      title: '利用状況',
      items: [
        { icon: 'chatbubbles-outline', label: '問い合わせ履歴', tint: colors.primary, badge: store.inquiries.length },
        { icon: 'document-text-outline', label: '応募履歴', tint: colors.info, badge: store.applications.length },
        { icon: 'sparkles-outline', label: 'マッチング診断の結果', tint: colors.accentDark },
      ],
    },
    {
      title: 'アカウント',
      items: [
        { icon: 'person-outline', label: 'プロフィール設定', tint: colors.primary },
        { icon: 'notifications-outline', label: '通知設定', tint: colors.info },
        { icon: 'shield-checkmark-outline', label: 'プライバシー', tint: colors.success },
      ],
    },
    {
      title: 'サポート',
      items: [
        { icon: 'help-circle-outline', label: 'よくある質問', tint: colors.primary },
        { icon: 'call-outline', label: 'お問い合わせ窓口', tint: colors.accentDark },
        { icon: 'information-circle-outline', label: 'ケアマッチについて', tint: colors.textSecondary },
      ],
    },
  ];

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <Text style={styles.heading}>マイページ</Text>

        {/* プロフィールカード */}
        <LinearGradient
          colors={[colors.primary, colors.primaryDark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.profileCard}
        >
          <View style={styles.profileTop}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>佐</Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>佐藤 さん</Text>
              <Text style={styles.profileEmail}>care-user@example.com</Text>
            </View>
            <Pressable hitSlop={8} accessibilityLabel="プロフィール編集">
              <Ionicons name="create-outline" size={22} color={colors.white} />
            </Pressable>
          </View>
          <View style={styles.statsRow}>
            {stats.map((s, i) => (
              <View key={s.label} style={[styles.stat, i < stats.length - 1 && styles.statDivider]}>
                <Text style={styles.statValue}>{s.value}</Text>
                <Text style={styles.statLabel}>{s.label}</Text>
              </View>
            ))}
          </View>
        </LinearGradient>

        {/* 診断 CTA */}
        <Pressable
          style={styles.diagnoseCard}
          onPress={() => router.push('/matching')}
          accessibilityRole="button"
        >
          <View style={styles.diagnoseIcon}>
            <Ionicons name="sparkles" size={20} color={colors.accentDark} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.diagnoseTitle}>マッチング診断をする</Text>
            <Text style={styles.diagnoseSub}>条件に合う施設を見つけましょう</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
        </Pressable>

        {menuSections.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.menuCard}>
              {section.items.map((item, i) => (
                <Pressable
                  key={item.label}
                  style={[styles.menuItem, i < section.items.length - 1 && styles.menuBorder]}
                  accessibilityRole="button"
                  accessibilityLabel={item.label}
                >
                  <View style={[styles.menuIcon, { backgroundColor: item.tint + '1A' }]}>
                    <Ionicons name={item.icon} size={19} color={item.tint} />
                  </View>
                  <Text style={styles.menuLabel}>{item.label}</Text>
                  {item.badge ? (
                    <View style={styles.menuBadge}>
                      <Text style={styles.menuBadgeText}>{item.badge}</Text>
                    </View>
                  ) : null}
                  <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                </Pressable>
              ))}
            </View>
          </View>
        ))}

        <Text style={styles.version}>ケアマッチ v1.0.0</Text>
        <View style={{ height: spacing['3xl'] }} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: spacing.xl },
  heading: {
    fontSize: fontSize['3xl'],
    fontWeight: fontWeight.bold as '700',
    color: colors.text,
    marginBottom: spacing.lg,
  },
  profileCard: { borderRadius: radius['2xl'], padding: spacing.xl, ...shadow.md },
  profileTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: fontSize['2xl'], fontWeight: fontWeight.bold as '700', color: colors.white },
  profileInfo: { flex: 1 },
  profileName: { fontSize: fontSize.xl, fontWeight: fontWeight.bold as '700', color: colors.white },
  profileEmail: { fontSize: fontSize.sm, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  statsRow: {
    flexDirection: 'row',
    marginTop: spacing.xl,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
  },
  stat: { flex: 1, alignItems: 'center' },
  statDivider: { borderRightWidth: 1, borderRightColor: 'rgba(255,255,255,0.25)' },
  statValue: { fontSize: fontSize.xl, fontWeight: fontWeight.bold as '700', color: colors.white },
  statLabel: { fontSize: fontSize.xs, color: 'rgba(255,255,255,0.85)', marginTop: 2 },
  diagnoseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginTop: spacing.lg,
    ...shadow.sm,
  },
  diagnoseIcon: {
    width: 42,
    height: 42,
    borderRadius: radius.md,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  diagnoseTitle: { fontSize: fontSize.md, fontWeight: fontWeight.semibold as '600', color: colors.text },
  diagnoseSub: { fontSize: fontSize.sm, color: colors.textSecondary, marginTop: 2 },
  section: { marginTop: spacing.xl },
  sectionTitle: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold as '600',
    color: colors.textSecondary,
    marginBottom: spacing.sm,
    marginLeft: spacing.xs,
  },
  menuCard: { backgroundColor: colors.surface, borderRadius: radius.lg, ...shadow.sm },
  menuItem: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg },
  menuBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: { flex: 1, fontSize: fontSize.base, color: colors.text, fontWeight: fontWeight.medium as '500' },
  menuBadge: {
    minWidth: 22,
    height: 22,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  menuBadgeText: { color: colors.white, fontSize: fontSize.xs, fontWeight: fontWeight.bold as '700' },
  version: {
    textAlign: 'center',
    fontSize: fontSize.xs,
    color: colors.textMuted,
    marginTop: spacing['2xl'],
  },
});
