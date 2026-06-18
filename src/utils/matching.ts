import { FACILITIES } from '../data/facilities';
import { Facility, MatchingAnswers, MatchResult } from '../data/types';

/**
 * マッチング診断のスコアリング。
 * 各観点を重み付けし、0-100 のマッチ度と理由を算出する。
 *
 * 観点と重み:
 *  - 要介護度の受け入れ可否        : 35
 *  - エリアの一致                  : 25
 *  - 予算（月額上限）の適合        : 20
 *  - 重視するサービスの一致        : 15
 *  - 施設種別の希望一致            : 5
 */
export function scoreFacility(facility: Facility, answers: MatchingAnswers): MatchResult {
  let score = 0;
  const reasons: string[] = [];

  // 要介護度
  if (answers.careLevel) {
    if (facility.acceptedCareLevels.includes(answers.careLevel)) {
      score += 35;
      reasons.push(`${answers.careLevel}の受け入れに対応`);
    }
  } else {
    score += 20; // 未指定なら中立的に加点
  }

  // エリア（都道府県の一致で部分点）
  if (answers.area) {
    if (facility.area.startsWith(answers.area)) {
      score += 25;
      reasons.push(`ご希望エリア「${answers.area}」にあります`);
    }
  } else {
    score += 12;
  }

  // 予算（月額上限内に収まるか）
  if (answers.budget) {
    if (facility.monthlyFeeMin <= answers.budget) {
      // 完全に上限内なら満点、下限のみ収まる場合は部分点
      score += facility.monthlyFeeMax <= answers.budget ? 20 : 12;
      reasons.push(`ご予算（月額${(answers.budget / 10000).toFixed(0)}万円以内）で検討可能`);
    }
  } else {
    score += 10;
  }

  // 重視するサービス
  if (answers.priorities.length > 0) {
    const matched = answers.priorities.filter((p) => facility.tags.includes(p));
    const ratio = matched.length / answers.priorities.length;
    score += Math.round(ratio * 15);
    if (matched.length > 0) {
      reasons.push(`重視する「${matched.join('・')}」に対応`);
    }
  } else {
    score += 8;
  }

  // 施設種別
  if (answers.facilityType) {
    if (facility.type === answers.facilityType) {
      score += 5;
      reasons.push(`ご希望の${facility.type}です`);
    }
  } else {
    score += 3;
  }

  // 評価が高い施設をわずかに優遇（タイブレーク）
  score = Math.min(100, score + Math.round((facility.rating - 4) * 2));

  if (reasons.length === 0) {
    reasons.push('基本条件に合致しています');
  }

  return { facility, score: Math.max(0, Math.min(100, score)), reasons };
}

/** 全施設をスコアリングして降順に返す */
export function runMatching(answers: MatchingAnswers): MatchResult[] {
  return FACILITIES.map((f) => scoreFacility(f, answers)).sort((a, b) => b.score - a.score);
}
