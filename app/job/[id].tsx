import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Button, FavoriteButton, InfoRow, Tag } from '@/components';
import { getJobById } from '@/data/jobs';
import { useAppStore } from '@/store/AppStore';
import { colors, fontSize, fontWeight, radius, shadow, spacing } from '@/theme';
import { formatPostedAt, formatSalaryRange } from '@/utils/format';

export default function JobDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const store = useAppStore();
  const job = getJobById(id);

  if (!job) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>求人が見つかりませんでした</Text>
        <Button label="戻る" variant="outline" fullWidth={false} onPress={() => router.back()} />
      </View>
    );
  }

  const applied = store.hasApplication(job.id);

  function onApply() {
    if (!job) return;
    Alert.alert(
      'この求人に応募しますか？',
      `「${job.facilityName}」の${job.role}の求人に応募します。担当者より面接日程などのご連絡をします。`,
      [
        { text: 'キャンセル', style: 'cancel' },
        {
          text: '応募する',
          onPress: () => {
            store.addApplication(job.id);
            Alert.alert('応募が完了しました', '担当者からのご連絡をお待ちください。');
          },
        },
      ],
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        <LinearGradient colors={job.cover} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.hero}>
          <View style={[styles.heroNav, { paddingTop: insets.top + spacing.sm }]}>
            <Pressable style={styles.navBtn} onPress={() => router.back()} accessibilityLabel="戻る" hitSlop={8}>
              <Ionicons name="chevron-back" size={24} color={colors.white} />
            </Pressable>
            <FavoriteButton jobId={job.id} variant="overlay" size={22} />
          </View>
          <View style={styles.heroContent}>
            <View style={styles.heroBadges}>
              <Tag label={job.employmentType} tone="info" small style={styles.whiteTag} />
              {job.featured && <Tag label="注目求人" tone="accent" icon="flame" small />}
            </View>
            <Text style={styles.heroEmoji}>{job.emoji}</Text>
          </View>
        </LinearGradient>

        <View style={styles.body}>
          <Text style={styles.title}>{job.title}</Text>
          <View style={styles.facilityRow}>
            <Ionicons name="business-outline" size={15} color={colors.textSecondary} />
            <Text style={styles.facility}>{job.facilityName}</Text>
          </View>
          <Text style={styles.posted}>{formatPostedAt(job.postedDaysAgo)}に掲載</Text>

          {/* 給与ハイライト */}
          <View style={styles.salaryCard}>
            <Ionicons name="cash-outline" size={22} color={colors.primaryDark} />
            <View>
              <Text style={styles.salaryLabel}>給与</Text>
              <Text style={styles.salaryValue}>
                {formatSalaryRange(job.salaryMin, job.salaryMax, job.salaryUnit)}
              </Text>
            </View>
          </View>

          {/* 特徴タグ */}
          <View style={styles.tagWrap}>
            {job.tags.map((t) => (
              <Tag key={t} label={t} tone="primary" />
            ))}
          </View>

          {/* 仕事内容 */}
          <Section title="仕事内容">
            <Text style={styles.description}>{job.description}</Text>
          </Section>

          {/* 募集要項 */}
          <Section title="募集要項">
            <View style={styles.infoCard}>
              <InfoRow icon="briefcase-outline" label="職種" value={job.role} />
              <Divider />
              <InfoRow icon="document-text-outline" label="雇用形態" value={job.employmentType} />
              <Divider />
              <InfoRow icon="location-outline" label="勤務地" value={job.area} />
            </View>
          </Section>

          {/* 応募資格 */}
          <Section title="応募資格・歓迎要件">
            <View style={{ gap: spacing.sm }}>
              {job.requirements.map((r) => (
                <ListItem key={r} text={r} icon="checkmark-circle" tint={colors.primary} />
              ))}
            </View>
          </Section>

          {/* 待遇・福利厚生 */}
          <Section title="待遇・福利厚生">
            <View style={{ gap: spacing.sm }}>
              {job.benefits.map((b) => (
                <ListItem key={b} text={b} icon="gift" tint={colors.accentDark} />
              ))}
            </View>
          </Section>

          <View style={styles.disclaimer}>
            <Ionicons name="information-circle-outline" size={16} color={colors.textMuted} />
            <Text style={styles.disclaimerText}>
              掲載内容は変更される場合があります。詳細は応募後に担当者よりご案内します。
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + spacing.md }]}>
        <Pressable
          style={styles.saveBtn}
          accessibilityLabel="保存"
        >
          <FavoriteButton jobId={job.id} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Button
            label={applied ? '応募済み' : 'この求人に応募する'}
            icon={applied ? 'checkmark-circle' : 'paper-plane'}
            variant={applied ? 'outline' : 'primary'}
            onPress={onApply}
            size="lg"
          />
        </View>
      </View>
    </View>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

function ListItem({
  text,
  icon,
  tint,
}: {
  text: string;
  icon: keyof typeof Ionicons.glyphMap;
  tint: string;
}) {
  return (
    <View style={styles.listItem}>
      <Ionicons name={icon} size={18} color={tint} />
      <Text style={styles.listText}>{text}</Text>
    </View>
  );
}

function Divider() {
  return <View style={styles.rowDivider} />;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.lg, padding: spacing.xl },
  notFoundText: { fontSize: fontSize.lg, color: colors.textSecondary },
  hero: { height: 200 },
  heroNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  navBtn: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: 'rgba(14,33,38,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.xl,
    flex: 1,
    paddingBottom: spacing.lg,
  },
  heroBadges: { flexDirection: 'row', gap: spacing.sm },
  whiteTag: { backgroundColor: 'rgba(255,255,255,0.92)' },
  heroEmoji: { fontSize: 72 },
  body: {
    backgroundColor: colors.background,
    borderTopLeftRadius: radius['2xl'],
    borderTopRightRadius: radius['2xl'],
    marginTop: -spacing['2xl'],
    paddingTop: spacing.xl,
    paddingHorizontal: spacing.xl,
  },
  title: { fontSize: fontSize['2xl'], fontWeight: fontWeight.bold as '700', color: colors.text, lineHeight: 32 },
  facilityRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: spacing.md },
  facility: { fontSize: fontSize.md, color: colors.textSecondary, fontWeight: fontWeight.medium as '500' },
  posted: { fontSize: fontSize.sm, color: colors.textMuted, marginTop: 4 },
  salaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.primarySoft,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginTop: spacing.lg,
  },
  salaryLabel: { fontSize: fontSize.xs, color: colors.primaryDark },
  salaryValue: { fontSize: fontSize.lg, fontWeight: fontWeight.bold as '700', color: colors.primaryDark, marginTop: 2 },
  tagWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.lg },
  section: { marginTop: spacing['2xl'] },
  sectionTitle: { fontSize: fontSize.lg, fontWeight: fontWeight.bold as '700', color: colors.text, marginBottom: spacing.md },
  description: { fontSize: fontSize.base, color: colors.textSecondary, lineHeight: 25 },
  infoCard: { backgroundColor: colors.surface, borderRadius: radius.lg, paddingHorizontal: spacing.lg, ...shadow.sm },
  rowDivider: { height: 1, backgroundColor: colors.border },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    ...shadow.sm,
  },
  listText: { flex: 1, fontSize: fontSize.base, color: colors.text },
  disclaimer: {
    flexDirection: 'row',
    gap: spacing.sm,
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.md,
    padding: spacing.md,
    marginTop: spacing['2xl'],
  },
  disclaimerText: { flex: 1, fontSize: fontSize.xs, color: colors.textMuted, lineHeight: 18 },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    ...shadow.lg,
  },
  saveBtn: { alignItems: 'center', justifyContent: 'center' },
});
