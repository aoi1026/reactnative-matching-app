import { Pressable, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, shadow } from '../theme';
import { useAppStore } from '../store/AppStore';

interface FavoriteButtonProps {
  facilityId?: string;
  jobId?: string;
  /** overlay = カバー画像上の半透明ボタン / plain = 通常配置 */
  variant?: 'overlay' | 'plain';
  size?: number;
}

export function FavoriteButton({
  facilityId,
  jobId,
  variant = 'plain',
  size = 20,
}: FavoriteButtonProps) {
  const store = useAppStore();
  const active = facilityId
    ? store.isFavoriteFacility(facilityId)
    : jobId
      ? store.isFavoriteJob(jobId)
      : false;

  function onToggle() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    if (facilityId) store.toggleFavoriteFacility(facilityId);
    if (jobId) store.toggleFavoriteJob(jobId);
  }

  return (
    <Pressable
      onPress={onToggle}
      hitSlop={10}
      accessibilityRole="button"
      accessibilityLabel={active ? 'お気に入りから削除' : 'お気に入りに追加'}
      accessibilityState={{ selected: active }}
      style={({ pressed }) => [
        styles.base,
        variant === 'overlay' ? styles.overlay : styles.plain,
        pressed && { transform: [{ scale: 0.9 }] },
      ]}
    >
      <Ionicons
        name={active ? 'heart' : 'heart-outline'}
        size={size}
        color={active ? colors.danger : variant === 'overlay' ? colors.white : colors.textMuted}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  overlay: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    backgroundColor: 'rgba(14,33,38,0.35)',
  },
  plain: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    ...shadow.sm,
  },
});
