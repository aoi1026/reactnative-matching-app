import { ScrollView, StyleSheet, Text, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import { colors, fontSize, fontWeight, radius, spacing } from '../theme';

interface FilterChipsProps<T extends string> {
  options: readonly T[];
  selected: T | null;
  onSelect: (value: T | null) => void;
  /** 「すべて」チップを表示するか */
  allowAll?: boolean;
  allLabel?: string;
}

export function FilterChips<T extends string>({
  options,
  selected,
  onSelect,
  allowAll = true,
  allLabel = 'すべて',
}: FilterChipsProps<T>) {
  function pick(value: T | null) {
    Haptics.selectionAsync().catch(() => {});
    onSelect(value);
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {allowAll && (
        <Chip label={allLabel} active={selected === null} onPress={() => pick(null)} />
      )}
      {options.map((opt) => (
        <Chip
          key={opt}
          label={opt}
          active={selected === opt}
          onPress={() => pick(selected === opt ? null : opt)}
        />
      ))}
    </ScrollView>
  );
}

function Chip({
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
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      style={({ pressed }) => [
        styles.chip,
        active && styles.chipActive,
        pressed && { opacity: 0.8 },
      ]}
    >
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs,
  },
  chip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold as '600',
    color: colors.textSecondary,
  },
  chipTextActive: { color: colors.white },
});
