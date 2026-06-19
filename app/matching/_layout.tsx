import { Stack } from 'expo-router';
import { colors } from '@/theme';

export default function MatchingLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="result" options={{ animation: 'slide_from_right' }} />
    </Stack>
  );
}
