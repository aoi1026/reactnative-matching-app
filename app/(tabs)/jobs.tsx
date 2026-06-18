import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { EmptyState, FilterChips, JobCard, Screen, SearchBar } from '@/components';
import { JOBS } from '@/data/jobs';
import { EMPLOYMENT_TYPES, EmploymentType, JOB_ROLES, JobRole } from '@/data/types';
import { colors, fontSize, fontWeight, spacing } from '@/theme';

export default function JobsScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [role, setRole] = useState<JobRole | null>(null);
  const [employment, setEmployment] = useState<EmploymentType | null>(null);

  const results = useMemo(() => {
    return JOBS.filter((j) => {
      const matchesRole = !role || j.role === role;
      const matchesEmployment = !employment || j.employmentType === employment;
      const q = query.trim();
      const matchesQuery =
        !q ||
        j.title.includes(q) ||
        j.facilityName.includes(q) ||
        j.area.includes(q) ||
        j.tags.some((t) => t.includes(q));
      return matchesRole && matchesEmployment && matchesQuery;
    }).sort((a, b) => Number(b.featured) - Number(a.featured) || a.postedDaysAgo - b.postedDaysAgo);
  }, [query, role, employment]);

  return (
    <Screen>
      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            <View style={styles.header}>
              <Text style={styles.title}>求人をさがす</Text>
              <Text style={styles.subtitle}>あなたの資格と希望に合った介護のお仕事を</Text>
            </View>
            <View style={styles.searchWrap}>
              <SearchBar
                value={query}
                onChangeText={setQuery}
                placeholder="職種・施設名・エリアで検索"
              />
            </View>
            <View style={styles.chipsWrap}>
              <Text style={styles.filterLabel}>職種</Text>
              <FilterChips options={JOB_ROLES} selected={role} onSelect={setRole} />
              <Text style={[styles.filterLabel, { marginTop: spacing.sm }]}>雇用形態</Text>
              <FilterChips options={EMPLOYMENT_TYPES} selected={employment} onSelect={setEmployment} />
            </View>
            <View style={styles.resultBar}>
              <Text style={styles.resultCount}>
                <Text style={styles.resultCountNum}>{results.length}</Text> 件の求人
              </Text>
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.cardWrap}>
            <JobCard job={item} onPress={() => router.push(`/job/${item.id}`)} />
          </View>
        )}
        ListEmptyComponent={
          <EmptyState
            icon="briefcase-outline"
            title="該当する求人が見つかりません"
            message="検索条件を変更してお試しください"
          />
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { paddingBottom: spacing['3xl'] },
  header: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm },
  title: { fontSize: fontSize['3xl'], fontWeight: fontWeight.bold as '700', color: colors.text },
  subtitle: { fontSize: fontSize.sm, color: colors.textSecondary, marginTop: 4 },
  searchWrap: { paddingHorizontal: spacing.xl, marginTop: spacing.lg },
  chipsWrap: { marginTop: spacing.md },
  filterLabel: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold as '600',
    color: colors.textSecondary,
    paddingHorizontal: spacing.xl,
    marginBottom: 4,
  },
  resultBar: { paddingHorizontal: spacing.xl, marginTop: spacing.md, marginBottom: spacing.md },
  resultCount: { fontSize: fontSize.sm, color: colors.textSecondary },
  resultCountNum: { fontWeight: fontWeight.bold as '700', color: colors.primaryDark, fontSize: fontSize.md },
  cardWrap: { paddingHorizontal: spacing.xl, marginBottom: spacing.md },
});
