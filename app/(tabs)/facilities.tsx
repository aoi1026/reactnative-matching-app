import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { EmptyState, FacilityCard, FilterChips, Screen, SearchBar } from '@/components';
import { FACILITIES } from '@/data/facilities';
import { FACILITY_TYPES, FacilityType } from '@/data/types';
import { colors, fontSize, fontWeight, spacing } from '@/theme';

type SortKey = 'recommended' | 'priceAsc' | 'rating';

const SORTS: { key: SortKey; label: string }[] = [
  { key: 'recommended', label: 'おすすめ順' },
  { key: 'priceAsc', label: '料金が安い順' },
  { key: 'rating', label: '評価が高い順' },
];

export default function FacilitiesScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [type, setType] = useState<FacilityType | null>(null);
  const [sort, setSort] = useState<SortKey>('recommended');

  const results = useMemo(() => {
    let list = FACILITIES.filter((f) => {
      const matchesType = !type || f.type === type;
      const q = query.trim();
      const matchesQuery =
        !q ||
        f.name.includes(q) ||
        f.area.includes(q) ||
        f.tags.some((t) => t.includes(q));
      return matchesType && matchesQuery;
    });

    list = [...list].sort((a, b) => {
      if (sort === 'priceAsc') return a.monthlyFeeMin - b.monthlyFeeMin;
      if (sort === 'rating') return b.rating - a.rating;
      // recommended: 空室あり優先 → 評価
      const aScore = (a.vacancy > 0 ? 1 : 0) * 10 + a.rating;
      const bScore = (b.vacancy > 0 ? 1 : 0) * 10 + b.rating;
      return bScore - aScore;
    });
    return list;
  }, [query, type, sort]);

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
              <Text style={styles.title}>施設をさがす</Text>
              <Text style={styles.subtitle}>全国の介護施設から、条件に合う施設を探せます</Text>
            </View>
            <View style={styles.searchWrap}>
              <SearchBar
                value={query}
                onChangeText={setQuery}
                placeholder="施設名・エリア・特徴で検索"
              />
            </View>
            <View style={styles.chipsWrap}>
              <FilterChips options={FACILITY_TYPES} selected={type} onSelect={setType} />
            </View>
            <View style={styles.resultBar}>
              <Text style={styles.resultCount}>
                <Text style={styles.resultCountNum}>{results.length}</Text> 件の施設
              </Text>
              <FilterChips
                options={SORTS.map((s) => s.label)}
                selected={SORTS.find((s) => s.key === sort)?.label ?? null}
                onSelect={(label) => {
                  const found = SORTS.find((s) => s.label === label);
                  setSort(found ? found.key : 'recommended');
                }}
                allowAll={false}
              />
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.cardWrap}>
            <FacilityCard facility={item} onPress={() => router.push(`/facility/${item.id}`)} />
          </View>
        )}
        ListEmptyComponent={
          <EmptyState
            title="該当する施設が見つかりません"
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
  resultBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: spacing.xl,
    marginTop: spacing.sm,
    marginBottom: spacing.md,
  },
  resultCount: { fontSize: fontSize.sm, color: colors.textSecondary },
  resultCountNum: { fontWeight: fontWeight.bold as '700', color: colors.primaryDark, fontSize: fontSize.md },
  cardWrap: { paddingHorizontal: spacing.xl, marginBottom: spacing.md },
});
