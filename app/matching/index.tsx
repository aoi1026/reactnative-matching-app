import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Button, OptionCard, ProgressBar, Screen } from '@/components';
import {
  AREA_OPTIONS,
  BUDGET_OPTIONS,
  CARE_LEVEL_OPTIONS,
  FACILITY_TYPE_OPTIONS,
  PRIORITY_OPTIONS,
} from '@/data/matchingQuestions';
import { CareLevel, FacilityType, MatchingAnswers, ServiceTag } from '@/data/types';
import { useAppStore } from '@/store/AppStore';
import { colors, fontSize, fontWeight, radius, spacing } from '@/theme';

const TOTAL_STEPS = 5;

export default function MatchingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const store = useAppStore();

  const [step, setStep] = useState(0);
  const [careLevel, setCareLevel] = useState<CareLevel | null>(null);
  const [area, setArea] = useState<string | null>(null);
  const [budget, setBudget] = useState<number | null>(null);
  const [priorities, setPriorities] = useState<ServiceTag[]>([]);
  const [facilityType, setFacilityType] = useState<FacilityType | null>(null);

  function togglePriority(tag: ServiceTag) {
    setPriorities((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  }

  // 各ステップで「次へ」進めるか
  const canProceed = [
    careLevel !== null,
    area !== null,
    budget !== null,
    true, // 重視点は任意
    true, // 施設タイプは任意
  ][step];

  function goNext() {
    if (step < TOTAL_STEPS - 1) {
      setStep((s) => s + 1);
      return;
    }
    // 完了 → 診断実行
    const answers: MatchingAnswers = { careLevel, area, budget, priorities, facilityType };
    store.setLastMatching(answers);
    router.replace('/matching/result');
  }

  function goBack() {
    if (step === 0) {
      router.back();
      return;
    }
    setStep((s) => s - 1);
  }

  return (
    <Screen edges={['top', 'bottom']}>
      {/* ヘッダー */}
      <View style={styles.header}>
        <Pressable style={styles.backBtn} onPress={goBack} accessibilityLabel="戻る" hitSlop={8}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <View style={styles.progressWrap}>
          <ProgressBar progress={(step + 1) / TOTAL_STEPS} />
        </View>
        <Text style={styles.stepCount}>
          {step + 1}/{TOTAL_STEPS}
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {step === 0 && (
          <Step
            badge="STEP 1"
            title="ご本人の要介護度を\n教えてください"
            subtitle="認定を受けていない場合は、近いものをお選びください"
          >
            {CARE_LEVEL_OPTIONS.map((o) => (
              <OptionCard
                key={o.value}
                label={o.label}
                description={o.description}
                selected={careLevel === o.value}
                onPress={() => setCareLevel(o.value)}
              />
            ))}
          </Step>
        )}

        {step === 1 && (
          <Step badge="STEP 2" title="ご希望のエリアは\nどちらですか？">
            {AREA_OPTIONS.map((o) => (
              <OptionCard
                key={o.value}
                label={o.label}
                icon={o.icon}
                selected={area === o.value}
                onPress={() => setArea(o.value)}
              />
            ))}
          </Step>
        )}

        {step === 2 && (
          <Step
            badge="STEP 3"
            title="月額のご予算は\nどのくらいですか？"
            subtitle="家賃・管理費・食費などを含む月額のめやす"
          >
            {BUDGET_OPTIONS.map((o) => (
              <OptionCard
                key={o.value}
                label={o.label}
                description={o.description}
                icon={o.icon}
                selected={budget === o.value}
                onPress={() => setBudget(o.value)}
              />
            ))}
          </Step>
        )}

        {step === 3 && (
          <Step
            badge="STEP 4"
            title="重視したいことを\n選んでください"
            subtitle="複数選択できます（任意）"
          >
            {PRIORITY_OPTIONS.map((o) => (
              <OptionCard
                key={o.value}
                label={o.label}
                icon={o.icon}
                multi
                selected={priorities.includes(o.value)}
                onPress={() => togglePriority(o.value)}
              />
            ))}
          </Step>
        )}

        {step === 4 && (
          <Step
            badge="STEP 5"
            title="希望する施設タイプは\nありますか？"
            subtitle="迷ったら「おまかせ」でOKです（任意）"
          >
            {FACILITY_TYPE_OPTIONS.map((o) => (
              <OptionCard
                key={o.value}
                label={o.label}
                icon={o.icon}
                selected={
                  o.value === 'none' ? facilityType === null : facilityType === o.value
                }
                onPress={() => setFacilityType(o.value === 'none' ? null : (o.value as FacilityType))}
              />
            ))}
          </Step>
        )}
      </ScrollView>

      {/* フッター */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}>
        <Button
          label={step === TOTAL_STEPS - 1 ? '診断結果を見る' : '次へ'}
          icon={step === TOTAL_STEPS - 1 ? 'sparkles' : undefined}
          iconRight={step === TOTAL_STEPS - 1 ? undefined : 'arrow-forward'}
          onPress={goNext}
          disabled={!canProceed}
          size="lg"
        />
      </View>
    </Screen>
  );
}

function Step({
  badge,
  title,
  subtitle,
  children,
}: {
  badge: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <View>
      <Text style={styles.badge}>{badge}</Text>
      <Text style={styles.title}>{title.replace(/\\n/g, '\n')}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      <View style={styles.options}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressWrap: { flex: 1 },
  stepCount: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold as '600',
    color: colors.textSecondary,
    width: 36,
    textAlign: 'right',
  },
  scroll: { paddingHorizontal: spacing.xl, paddingTop: spacing.lg, paddingBottom: spacing['3xl'] },
  badge: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold as '700',
    color: colors.primary,
    letterSpacing: 1,
  },
  title: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.bold as '700',
    color: colors.text,
    marginTop: spacing.sm,
    lineHeight: 34,
  },
  subtitle: { fontSize: fontSize.base, color: colors.textSecondary, marginTop: spacing.sm },
  options: { gap: spacing.md, marginTop: spacing.xl },
  footer: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});
