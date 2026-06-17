import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Facility } from '../data/types';
import { colors, fontSize, fontWeight, radius, shadow, spacing } from '../theme';
import { formatFeeRange, vacancyLabel } from '../utils/format';
import { Rating } from './Rating';
import { Tag } from './Tag';
import { FavoriteButton } from './FavoriteButton';

interface FacilityCardProps {
  facility: Facility;
  onPress: () => void;
  /** マッチ度（診断結果で使用） */
  matchScore?: number;
}

export function FacilityCard({ facility, onPress, matchScore }: FacilityCardProps) {
  const vac = vacancyLabel(facility.vacancy);
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${facility.name}、${facility.type}`}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.92, transform: [{ scale: 0.99 }] }]}
    >
      <LinearGradient colors={facility.cover} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.cover}>
        <Text style={styles.emoji}>{facility.emoji}</Text>
        <View style={styles.coverTop}>
          <Tag label={facility.type} tone="neutral" small style={styles.typeTag} />
          <FavoriteButton facilityId={facility.id} variant="overlay" />
        </View>
        {matchScore !== undefined && (
          <View style={styles.matchBadge}>
            <Ionicons name="sparkles" size={12} color={colors.white} />
            <Text style={styles.matchText}>マッチ度 {matchScore}%</Text>
          </View>
        )}
      </LinearGradient>

      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={1}>
          {facility.name}
        </Text>

        <View style={styles.metaRow}>
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={13} color={colors.textMuted} />
            <Text style={styles.location} numberOfLines={1}>
              {facility.area}
            </Text>
          </View>
          <Rating value={facility.rating} count={facility.reviewCount} size={13} />
        </View>

        <View style={styles.tagRow}>
          {facility.tags.slice(0, 3).map((t) => (
            <Tag key={t} label={t} tone="primary" small />
          ))}
        </View>

        <View style={styles.footer}>
          <View>
            <Text style={styles.feeLabel}>月額目安</Text>
            <Text style={styles.fee}>{formatFeeRange(facility.monthlyFeeMin, facility.monthlyFeeMax)}</Text>
          </View>
          <Tag
            label={vac.label}
            tone={vac.tone}
            icon={facility.vacancy === 0 ? 'time-outline' : 'checkmark-circle'}
            small
          />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    overflow: 'hidden',
    ...shadow.md,
  },
  cover: {
    height: 116,
    padding: spacing.md,
    justifyContent: 'space-between',
  },
  emoji: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.sm,
    fontSize: 52,
    opacity: 0.9,
  },
  coverTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  typeTag: { backgroundColor: 'rgba(255,255,255,0.92)' },
  matchBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(14,33,38,0.55)',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  matchText: {
    color: colors.white,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.bold as '700',
  },
  body: { padding: spacing.lg, gap: spacing.sm },
  name: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold as '700',
    color: colors.text,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 3, flex: 1 },
  location: { fontSize: fontSize.sm, color: colors.textSecondary, flexShrink: 1 },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  footer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
  },
  feeLabel: { fontSize: fontSize.xs, color: colors.textMuted, marginBottom: 1 },
  fee: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold as '700',
    color: colors.primaryDark,
  },
});
