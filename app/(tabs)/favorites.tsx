import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button, EmptyState, FacilityCard, JobCard, Screen } from '@/components';
import { FACILITIES } from '@/data/facilities';
import { JOBS } from '@/data/jobs';
import { useAppStore } from '@/store/AppStore';
import { colors, fontSize, fontWeight, radius, spacing } from '@/theme';

type Tab = 'facilities' | 'jobs';

export default function FavoritesScreen() {
  const router = useRouter();
  const store = useAppStore();
  const [tab, setTab] = useState<Tab>('facilities');

  const favFacilities = FACILITIES.filter((f) => store.favoriteFacilities.includes(f.id));
  const favJobs = JOBS.filter((j) => store.favoriteJobs.includes(j.id));

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>お気に入り</Text>
        <Text style={styles.subtitle}>気になる施設・求人を保存して比較できます</Text>
      </View>

      <View style={styles.segment}>
        <SegmentButton
          label={`施設 (${favFacilities.length})`}
          active={tab === 'facilities'}
          onPress={() => setTab('facilities')}
        />
        <SegmentButton
          label={`求人 (${favJobs.length})`}
          active={tab === 'jobs'}
          onPress={() => setTab('jobs')}
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {tab === 'facilities' ? (
          favFacilities.length > 0 ? (
            <View style={{ gap: spacing.md }}>
              {favFacilities.map((f) => (
                <FacilityCard key={f.id} facility={f} onPress={() => router.push(`/facility/${f.id}`)} />
              ))}
            </View>
          ) : (
            <View>
              <EmptyState
                icon="heart-outline"
                title="お気に入りの施設はまだありません"
                message="気になる施設の♡をタップして保存しましょう"
              />
              <Button
                label="施設をさがす"
                variant="outline"
                icon="business-outline"
                onPress={() => router.push('/(tabs)/facilities')}
              />
            </View>
          )
        ) : favJobs.length > 0 ? (
          <View style={{ gap: spacing.md }}>
            {favJobs.map((j) => (
              <JobCard key={j.id} job={j} onPress={() => router.push(`/job/${j.id}`)} />
            ))}
          </View>
        ) : (
          <View>
            <EmptyState
              icon="heart-outline"
              title="お気に入りの求人はまだありません"
              message="気になる求人の♡をタップして保存しましょう"
            />
            <Button
              label="求人をさがす"
              variant="outline"
              icon="briefcase-outline"
              onPress={() => router.push('/(tabs)/jobs')}
            />
          </View>
        )}
        <View style={{ height: spacing['3xl'] }} />
      </ScrollView>
    </Screen>
  );
}

function SegmentButton({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: active }}
      style={[styles.segmentBtn, active && styles.segmentBtnActive]}
    >
      <Text style={[styles.segmentText, active && styles.segmentTextActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm },
  title: { fontSize: fontSize['3xl'], fontWeight: fontWeight.bold as '700', color: colors.text },
  subtitle: { fontSize: fontSize.sm, color: colors.textSecondary, marginTop: 4 },
  segment: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.full,
    padding: 4,
    marginHorizontal: spacing.xl,
    marginTop: spacing.lg,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    alignItems: 'center',
  },
  segmentBtnActive: { backgroundColor: colors.surface },
  segmentText: { fontSize: fontSize.base, fontWeight: fontWeight.semibold as '600', color: colors.textSecondary },
  segmentTextActive: { color: colors.primaryDark },
  scroll: { padding: spacing.xl, gap: spacing.md },
});
