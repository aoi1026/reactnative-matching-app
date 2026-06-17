import { ReactNode } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { Edge, SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';

interface ScreenProps {
  children: ReactNode;
  /** どの辺にセーフエリアを適用するか */
  edges?: Edge[];
  backgroundColor?: string;
  statusBarStyle?: 'light' | 'dark';
}

export function Screen({
  children,
  edges = ['top'],
  backgroundColor = colors.background,
  statusBarStyle = 'dark',
}: ScreenProps) {
  return (
    <SafeAreaView style={[styles.safe, { backgroundColor }]} edges={edges}>
      <StatusBar style={statusBarStyle} />
      <View style={styles.inner}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  inner: { flex: 1 },
});
