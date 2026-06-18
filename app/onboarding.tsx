import { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/components';
import { colors, fontSize, fontWeight, radius, spacing } from '@/theme';

const { width } = Dimensions.get('window');

interface Slide {
  icon: keyof typeof Ionicons.glyphMap;
  emoji: string;
  title: string;
  body: string;
  colors: [string, string];
}

const SLIDES: Slide[] = [
  {
    icon: 'heart-circle',
    emoji: '🤝',
    title: 'ぴったりの介護施設を、\nかんたんに。',
    body: 'いくつかの質問に答えるだけで、ご希望に合った介護施設をAIがマッチング。ご家族の施設さがしをやさしくサポートします。',
    colors: ['#0E7C7B', '#5BB3AE'],
  },
  {
    icon: 'business',
    emoji: '🏥',
    title: '全国の施設情報を\n比較して選べる。',
    body: '費用・空室状況・サービス内容・口コミ評価まで。気になる施設はお気に入り登録して、いつでも比較・問い合わせできます。',
    colors: ['#2D6CDF', '#7FA9F0'],
  },
  {
    icon: 'briefcase',
    emoji: '💼',
    title: '介護のお仕事も\nここで見つかる。',
    body: '介護職員・看護師・ケアマネジャーなど、あなたの資格と希望に合った求人を多数掲載。未経験歓迎の求人も探せます。',
    colors: ['#F2994A', '#F7C08A'],
  },
];

export default function Onboarding() {
  const router = useRouter();
  const listRef = useRef<FlatList<Slide>>(null);
  const [index, setIndex] = useState(0);
  const isLast = index === SLIDES.length - 1;

  function onScroll(e: NativeSyntheticEvent<NativeScrollEvent>) {
    const next = Math.round(e.nativeEvent.contentOffset.x / width);
    if (next !== index) setIndex(next);
  }

  function next() {
    if (isLast) {
      router.replace('/(tabs)');
      return;
    }
    listRef.current?.scrollToIndex({ index: index + 1, animated: true });
  }

  return (
    <View style={styles.container}>
      <View style={styles.skipRow}>
        <Pressable onPress={() => router.replace('/(tabs)')} hitSlop={10}>
          <Text style={styles.skip}>スキップ</Text>
        </Pressable>
      </View>

      <FlatList
        ref={listRef}
        data={SLIDES}
        keyExtractor={(_, i) => String(i)}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <LinearGradient
              colors={item.colors}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.hero}
            >
              <Text style={styles.heroEmoji}>{item.emoji}</Text>
              <View style={styles.heroIconWrap}>
                <Ionicons name={item.icon} size={28} color={colors.white} />
              </View>
            </LinearGradient>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.body}>{item.body}</Text>
          </View>
        )}
      />

      <View style={styles.footer}>
        <View style={styles.dots}>
          {SLIDES.map((_, i) => (
            <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
          ))}
        </View>
        <Button
          label={isLast ? 'はじめる' : 'つぎへ'}
          onPress={next}
          iconRight={isLast ? 'arrow-forward' : undefined}
          size="lg"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, paddingTop: 60 },
  skipRow: { alignItems: 'flex-end', paddingHorizontal: spacing.xl },
  skip: { fontSize: fontSize.base, color: colors.textSecondary, fontWeight: fontWeight.medium as '500' },
  slide: { paddingHorizontal: spacing['2xl'], alignItems: 'center', paddingTop: spacing['3xl'] },
  hero: {
    width: width * 0.62,
    height: width * 0.62,
    borderRadius: radius['2xl'],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing['4xl'],
  },
  heroEmoji: { fontSize: 96 },
  heroIconWrap: {
    position: 'absolute',
    bottom: 18,
    right: 18,
    width: 52,
    height: 52,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: fontSize['3xl'],
    fontWeight: fontWeight.bold as '700',
    color: colors.text,
    textAlign: 'center',
    lineHeight: 38,
  },
  body: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 26,
    marginTop: spacing.lg,
  },
  footer: { paddingHorizontal: spacing['2xl'], paddingBottom: spacing['4xl'], gap: spacing['2xl'] },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: spacing.sm },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.borderStrong,
  },
  dotActive: { width: 24, backgroundColor: colors.primary },
});
