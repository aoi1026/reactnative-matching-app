import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontSize, fontWeight, radius, spacing } from '../theme';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  size?: Size;
  icon?: keyof typeof Ionicons.glyphMap;
  iconRight?: keyof typeof Ionicons.glyphMap;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
}

const HEIGHTS: Record<Size, number> = { sm: 40, md: 50, lg: 58 };
const TEXT_SIZES: Record<Size, number> = {
  sm: fontSize.sm,
  md: fontSize.md,
  lg: fontSize.lg,
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  disabled,
  loading,
  fullWidth = true,
  style,
}: ButtonProps) {
  const palette = getPalette(variant, disabled);

  function handlePress() {
    if (disabled || loading) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    onPress?.();
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      accessibilityLabel={label}
      onPress={handlePress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.base,
        {
          height: HEIGHTS[size],
          backgroundColor: palette.bg,
          borderColor: palette.border,
          borderWidth: palette.border === 'transparent' ? 0 : 1.5,
          opacity: pressed ? 0.85 : 1,
          alignSelf: fullWidth ? 'stretch' : 'flex-start',
          paddingHorizontal: fullWidth ? spacing.lg : spacing['2xl'],
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={palette.text} />
      ) : (
        <View style={styles.content}>
          {icon && <Ionicons name={icon} size={TEXT_SIZES[size] + 4} color={palette.text} />}
          <Text style={[styles.label, { color: palette.text, fontSize: TEXT_SIZES[size] }]}>
            {label}
          </Text>
          {iconRight && (
            <Ionicons name={iconRight} size={TEXT_SIZES[size] + 4} color={palette.text} />
          )}
        </View>
      )}
    </Pressable>
  );
}

function getPalette(variant: Variant, disabled?: boolean) {
  if (disabled) {
    return { bg: colors.surfaceAlt, border: 'transparent', text: colors.textMuted };
  }
  switch (variant) {
    case 'primary':
      return { bg: colors.primary, border: 'transparent', text: colors.white };
    case 'secondary':
      return { bg: colors.accent, border: 'transparent', text: colors.white };
    case 'outline':
      return { bg: colors.surface, border: colors.primary, text: colors.primary };
    case 'ghost':
      return { bg: 'transparent', border: 'transparent', text: colors.primary };
    case 'danger':
      return { bg: colors.dangerSoft, border: 'transparent', text: colors.danger };
  }
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  label: {
    fontWeight: fontWeight.semibold as '600',
    letterSpacing: 0.2,
  },
});

export type { ButtonProps };
