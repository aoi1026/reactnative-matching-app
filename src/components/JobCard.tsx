import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Job } from '../data/types';
import { colors, fontSize, fontWeight, radius, shadow, spacing } from '../theme';
import { formatPostedAt, formatSalaryRange } from '../utils/format';
import { Tag } from './Tag';
import { FavoriteButton } from './FavoriteButton';

interface JobCardProps {
  job: Job;
  onPress: () => void;
}

export function JobCard({ job, onPress }: JobCardProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${job.title}、${job.facilityName}`}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.94, transform: [{ scale: 0.99 }] }]}
    >
      <View style={styles.topRow}>
        <View style={[styles.iconBadge, { backgroundColor: job.cover[0] }]}>
          <Text style={styles.emoji}>{job.emoji}</Text>
        </View>
        <View style={styles.headerText}>
          <View style={styles.badgeRow}>
            <Tag label={job.employmentType} tone="info" small />
            {job.featured && <Tag label="注目" tone="accent" icon="flame" small />}
          </View>
          <Text style={styles.title} numberOfLines={2}>
            {job.title}
          </Text>
        </View>
        <FavoriteButton jobId={job.id} />
      </View>

      <View style={styles.facilityRow}>
        <Ionicons name="business-outline" size={14} color={colors.textSecondary} />
        <Text style={styles.facility} numberOfLines={1}>
          {job.facilityName}
        </Text>
        <Text style={styles.dot}>・</Text>
        <Ionicons name="location-outline" size={14} color={colors.textSecondary} />
        <Text style={styles.facility} numberOfLines={1}>
          {job.area}
        </Text>
      </View>

      <View style={styles.salaryBox}>
        <Ionicons name="cash-outline" size={16} color={colors.primaryDark} />
        <Text style={styles.salary}>
          {formatSalaryRange(job.salaryMin, job.salaryMax, job.salaryUnit)}
        </Text>
      </View>

      <View style={styles.tagRow}>
        {job.tags.slice(0, 4).map((t) => (
          <Tag key={t} label={t} tone="primary" small />
        ))}
      </View>

      <View style={styles.footer}>
        <View style={styles.roleRow}>
          <Ionicons name="briefcase-outline" size={13} color={colors.textMuted} />
          <Text style={styles.role}>{job.role}</Text>
        </View>
        <Text style={styles.posted}>{formatPostedAt(job.postedDaysAgo)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    gap: spacing.md,
    ...shadow.md,
  },
  topRow: { flexDirection: 'row', gap: spacing.md, alignItems: 'flex-start' },
  iconBadge: {
    width: 46,
    height: 46,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 24 },
  headerText: { flex: 1, gap: 5 },
  badgeRow: { flexDirection: 'row', gap: spacing.xs },
  title: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold as '700',
    color: colors.text,
    lineHeight: 22,
  },
  facilityRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  facility: { fontSize: fontSize.sm, color: colors.textSecondary, flexShrink: 1 },
  dot: { color: colors.textMuted },
  salaryBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.primarySoft,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  salary: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold as '700',
    color: colors.primaryDark,
  },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  roleRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  role: { fontSize: fontSize.sm, color: colors.textSecondary, fontWeight: fontWeight.medium as '500' },
  posted: { fontSize: fontSize.xs, color: colors.textMuted },
});
