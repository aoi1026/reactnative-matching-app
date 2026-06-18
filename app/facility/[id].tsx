import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Button, FavoriteButton, InfoRow, Rating, Tag } from '@/components';
import { getFacilityById } from '@/data/facilities';
import { CARE_LEVELS } from '@/data/types';
import { useAppStore } from '@/store/AppStore';
import { colors, fontSize, fontWeight, radius, shadow, spacing } from '@/theme';
import { formatFeeRange, formatYen, vacancyLabel } from '@/utils/format';

const REVIEWS = [
  { name: 'M.K さん（ご家族）', rating: 5, text: 'スタッフの皆さんがとても親身で、母も毎日穏やかに過ごせています。面会のたびに笑顔が見られて安心しました。' },
  { name: 'T.S さん（ご家族）', rating: 4, text: '施設が清潔で、リハビリの体制も整っています。費用は安くありませんが、サービスを考えると納得です。' },
];

export default function FacilityDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const store = useAppStore();
  const facility = getFacilityById(id);

  if (!facility) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>施設が見つかりませんでした</Text>
        <Button label="戻る" variant="outline" fullWidth={false} onPress={() => router.back()} />
      </View>
    );
  }

  const vac = vacancyLabel(facility.vacancy);
  const inquired = store.hasInquiry(facility.id);

  function onContact() {
    if (!facility) return;
    Alert.alert(
      '問い合わせを送信しますか？',
      `「${facility.name}」へ見学・空室状況のお問い合わせを送信します。担当者より折り返しご連絡します。`,
      [
        { text: 'キャンセル', style: 'cancel' },
        {
          text: '送信する',
          onPress: () => {
            store.addInquiry(facility.id);
            Alert.alert('送信しました', '担当者からのご連絡をお待ちください。');
          },
        },
      ],
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* ヒーロー */}
        <LinearGradient colors={facility.cover} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.hero}>
          <View style={[styles.heroNav, { paddingTop: insets.top + spacing.sm }]}>
            <Pressable style={styles.navBtn} onPress={() => router.back()} accessibilityLabel="戻る" hitSlop={8}>
              <Ionicons name="chevron-back" size={24} color={colors.white} />
            </Pressable>
            <FavoriteButton facilityId={facility.id} variant="overlay" size={22} />
          </View>
          <Text style={styles.heroEmoji}>{facility.emoji}</Text>
        </LinearGradient>

        <View style={styles.body}>
          <Tag label={facility.type} tone="primary" />
          <Text style={styles.name}>{facility.name}</Text>
          <View style={styles.subRow}>
            <Rating value={facility.rating} count={facility.reviewCount} size={15} />
            <Tag
              label={vac.label}
              tone={vac.tone}
              icon={facility.vacancy === 0 ? 'time-outline' : 'checkmark-circle'}
              small
            />
          </View>
          <View style={styles.addressRow}>
            <Ionicons name="location-outline" size={15} color={colors.textSecondary} />
            <Text style={styles.address}>{facility.address}</Text>
          </View>

          {/* 費用ハイライト */}
          <View style={styles.feeCard}>
            <View style={styles.feeItem}>
              <Text style={styles.feeLabel}>月額利用料</Text>
              <Text style={styles.feeValue}>{formatFeeRange(facility.monthlyFeeMin, facility.monthlyFeeMax)}</Text>
            </View>
            <View style={styles.feeDivider} />
            <View style={styles.feeItem}>
              <Text style={styles.feeLabel}>入居一時金</Text>
              <Text style={styles.feeValue}>
                {facility.entryFee === 0 ? 'なし（0円）' : formatYen(facility.entryFee)}
              </Text>
            </View>
          </View>

          {/* 概要 */}
          <Section title="施設の概要">
            <Text style={styles.description}>{facility.description}</Text>
          </Section>

          {/* おすすめポイント */}
          <Section title="おすすめポイント">
            <View style={{ gap: spacing.sm }}>
              {facility.highlights.map((h) => (
                <View key={h} style={styles.highlightRow}>
                  <View style={styles.highlightIcon}>
                    <Ionicons name="checkmark" size={14} color={colors.white} />
                  </View>
                  <Text style={styles.highlightText}>{h}</Text>
                </View>
              ))}
            </View>
          </Section>

          {/* サービス・設備 */}
          <Section title="サービス・設備">
            <View style={styles.tagWrap}>
              {facility.tags.map((t) => (
                <Tag key={t} label={t} tone="primary" />
              ))}
            </View>
          </Section>

          {/* 基本情報 */}
          <Section title="基本情報">
            <View style={styles.infoCard}>
              <InfoRow icon="business-outline" label="施設種別" value={facility.type} />
              <Divider />
              <InfoRow icon="people-outline" label="定員" value={`${facility.capacity}名`} />
              <Divider />
              <InfoRow icon="calendar-outline" label="開設年" value={`${facility.openedYear}年`} />
              <Divider />
              <InfoRow icon="bed-outline" label="空室状況" value={vac.label} />
            </View>
          </Section>

          {/* 受け入れ可能な要介護度 */}
          <Section title="受け入れ可能な要介護度">
            <View style={styles.tagWrap}>
              {CARE_LEVELS.map((level) => {
                const accepted = facility.acceptedCareLevels.includes(level);
                return (
                  <Tag
                    key={level}
                    label={level}
                    tone={accepted ? 'success' : 'neutral'}
                    icon={accepted ? 'checkmark' : 'close'}
                    small
                  />
                );
              })}
            </View>
          </Section>

          {/* 口コミ */}
          <Section title={`口コミ・評価（${facility.reviewCount}件）`}>
            <View style={{ gap: spacing.md }}>
              {REVIEWS.map((r) => (
                <View key={r.name} style={styles.reviewCard}>
                  <View style={styles.reviewHeader}>
                    <Text style={styles.reviewName}>{r.name}</Text>
                    <Rating value={r.rating} size={13} showValue={false} />
                  </View>
                  <Text style={styles.reviewText}>{r.text}</Text>
                </View>
              ))}
            </View>
          </Section>

          {/* 注記 */}
          <View style={styles.disclaimer}>
            <Ionicons name="information-circle-outline" size={16} color={colors.textMuted} />
            <Text style={styles.disclaimerText}>
              費用・空室状況は変動する場合があります。最新情報はお問い合わせにてご確認ください。
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* 固定の問い合わせバー */}
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + spacing.md }]}>
        <Pressable
          style={styles.callBtn}
          accessibilityLabel="電話で問い合わせ"
          onPress={() => Alert.alert('お電話でのお問い合わせ', '0120-000-000（受付 9:00〜18:00）')}
        >
          <Ionicons name="call" size={22} color={colors.primary} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Button
            label={inquired ? '問い合わせ済み' : '見学・空室を問い合わせる'}
            icon={inquired ? 'checkmark-circle' : 'chatbubble-ellipses'}
            variant={inquired ? 'outline' : 'primary'}
            onPress={onContact}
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

function Divider() {
  return <View style={styles.rowDivider} />;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.lg, padding: spacing.xl },
  notFoundText: { fontSize: fontSize.lg, color: colors.textSecondary },
  hero: { height: 240, justifyContent: 'space-between' },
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
  heroEmoji: { fontSize: 96, alignSelf: 'flex-end', marginRight: spacing.xl, marginBottom: spacing.lg },
  body: {
    backgroundColor: colors.background,
    borderTopLeftRadius: radius['2xl'],
    borderTopRightRadius: radius['2xl'],
    marginTop: -spacing['2xl'],
    paddingTop: spacing.xl,
    paddingHorizontal: spacing.xl,
  },
  name: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.bold as '700',
    color: colors.text,
    marginTop: spacing.sm,
  },
  subRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  addressRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: spacing.sm },
  address: { fontSize: fontSize.sm, color: colors.textSecondary, flex: 1 },
  feeCard: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginTop: spacing.lg,
    ...shadow.sm,
  },
  feeItem: { flex: 1 },
  feeDivider: { width: 1, backgroundColor: colors.border, marginHorizontal: spacing.md },
  feeLabel: { fontSize: fontSize.xs, color: colors.textMuted },
  feeValue: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold as '700',
    color: colors.primaryDark,
    marginTop: 4,
  },
  section: { marginTop: spacing['2xl'] },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold as '700',
    color: colors.text,
    marginBottom: spacing.md,
  },
  description: { fontSize: fontSize.base, color: colors.textSecondary, lineHeight: 25 },
  highlightRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  highlightIcon: {
    width: 24,
    height: 24,
    borderRadius: radius.full,
    backgroundColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  highlightText: { fontSize: fontSize.base, color: colors.text, flex: 1, fontWeight: fontWeight.medium as '500' },
  tagWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  infoCard: { backgroundColor: colors.surface, borderRadius: radius.lg, paddingHorizontal: spacing.lg, ...shadow.sm },
  rowDivider: { height: 1, backgroundColor: colors.border },
  reviewCard: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.lg, ...shadow.sm },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  reviewName: { fontSize: fontSize.sm, fontWeight: fontWeight.semibold as '600', color: colors.text },
  reviewText: { fontSize: fontSize.base, color: colors.textSecondary, lineHeight: 23 },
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
    gap: spacing.md,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    ...shadow.lg,
  },
  callBtn: {
    width: 58,
    height: 58,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
