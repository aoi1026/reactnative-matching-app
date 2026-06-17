import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontSize, fontWeight, radius, spacing } from '../theme';

type Tone = 'neutral' | 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'info';

const TONES: Record<Tone, { bg: string; fg: string }> = {
  neutral: { bg: colors.surfaceAlt, fg: colors.textSecondary },
  primary: { bg: colors.primarySoft, fg: colors.primaryDark },
  accent: { bg: colors.accentSoft, fg: colors.accentDark },
  success: { bg: colors.successSoft, fg: colors.success },
  warning: { bg: colors.warningSoft, fg: colors.warning },
  danger: { bg: colors.dangerSoft, fg: colors.danger },
  info: { bg: colors.infoSoft, fg: colors.info },
};

interface TagProps {
  label: string;
  tone?: Tone;
  icon?: keyof typeof Ionicons.glyphMap;
  small?: boolean;
  style?: ViewStyle;
}

export function Tag({ label, tone = 'neutral', icon, small, style }: TagProps) {
  const palette = TONES[tone];
  return (
    <View
      style={[
        styles.tag,
        {
          backgroundColor: palette.bg,
          paddingVertical: small ? 3 : 5,
          paddingHorizontal: small ? spacing.sm : spacing.md,
        },
        style,
      ]}
    >
      {icon && <Ionicons name={icon} size={small ? 11 : 13} color={palette.fg} />}
      <Text style={[styles.text, { color: palette.fg, fontSize: small ? fontSize.xs : fontSize.sm }]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: radius.full,
    alignSelf: 'flex-start',
  },
  text: {
    fontWeight: fontWeight.semibold as '600',
  },
});
