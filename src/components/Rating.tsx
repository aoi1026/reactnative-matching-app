import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontSize, fontWeight } from '../theme';

interface RatingProps {
  value: number;
  count?: number;
  size?: number;
  showValue?: boolean;
}

export function Rating({ value, count, size = 14, showValue = true }: RatingProps) {
  return (
    <View style={styles.row} accessibilityLabel={`評価 ${value} / 5`}>
      <Ionicons name="star" size={size} color={colors.accent} />
      {showValue && (
        <Text style={[styles.value, { fontSize: size + 1 }]}>{value.toFixed(1)}</Text>
      )}
      {count !== undefined && (
        <Text style={styles.count}>（{count.toLocaleString('ja-JP')}件）</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  value: {
    fontWeight: fontWeight.bold as '700',
    color: colors.text,
  },
  count: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
  },
});
