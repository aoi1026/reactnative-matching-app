import { Ionicons } from '@expo/vector-icons';
import { CareLevel, FacilityType, ServiceTag } from './types';

type IconName = keyof typeof Ionicons.glyphMap;

/** 要介護度の選択肢 */
export const CARE_LEVEL_OPTIONS: {
  value: CareLevel;
  label: string;
  description: string;
}[] = [
  { value: '自立', label: '自立', description: '介護の必要がない方' },
  { value: '要支援1', label: '要支援1', description: '日常生活はほぼ自立' },
  { value: '要支援2', label: '要支援2', description: '一部に見守りが必要' },
  { value: '要介護1', label: '要介護1', description: '部分的な介助が必要' },
  { value: '要介護2', label: '要介護2', description: '軽度の介助が必要' },
  { value: '要介護3', label: '要介護3', description: '中等度の介助が必要' },
  { value: '要介護4', label: '要介護4', description: '重度の介助が必要' },
  { value: '要介護5', label: '要介護5', description: '常時の介助が必要' },
];

/** エリアの選択肢（都道府県） */
export const AREA_OPTIONS: { value: string; label: string; icon: IconName }[] = [
  { value: '東京都', label: '東京都', icon: 'location' },
  { value: '神奈川県', label: '神奈川県', icon: 'location' },
  { value: '埼玉県', label: '埼玉県', icon: 'location' },
  { value: '大阪府', label: '大阪府', icon: 'location' },
  { value: '愛知県', label: '愛知県', icon: 'location' },
  { value: '兵庫県', label: '兵庫県', icon: 'location' },
  { value: '福岡県', label: '福岡県', icon: 'location' },
];

/** 予算（月額上限）の選択肢 */
export const BUDGET_OPTIONS: {
  value: number;
  label: string;
  description: string;
  icon: IconName;
}[] = [
  { value: 100000, label: '月10万円以内', description: '費用を抑えたい', icon: 'wallet-outline' },
  { value: 150000, label: '月15万円以内', description: 'なるべく抑えたい', icon: 'wallet-outline' },
  { value: 200000, label: '月20万円以内', description: '標準的な予算', icon: 'card-outline' },
  { value: 250000, label: '月25万円以内', description: 'ややゆとりあり', icon: 'card-outline' },
  { value: 9999999, label: '予算は問わない', description: 'サービス重視', icon: 'diamond-outline' },
];

/** 重視するサービス（複数選択） */
export const PRIORITY_OPTIONS: { value: ServiceTag; label: string; icon: IconName }[] = [
  { value: '24時間看護', label: '24時間看護体制', icon: 'pulse-outline' },
  { value: '認知症ケア', label: '認知症ケア', icon: 'happy-outline' },
  { value: '機能訓練', label: '機能訓練', icon: 'fitness-outline' },
  { value: 'リハビリ充実', label: 'リハビリが充実', icon: 'walk-outline' },
  { value: '看取り対応', label: '看取り対応', icon: 'heart-outline' },
  { value: '医療連携', label: '医療機関と連携', icon: 'medkit-outline' },
  { value: '個室あり', label: '個室がよい', icon: 'bed-outline' },
  { value: '送迎あり', label: '送迎サービス', icon: 'car-outline' },
];

/** 希望する施設タイプ（任意） */
export const FACILITY_TYPE_OPTIONS: {
  value: FacilityType | 'none';
  label: string;
  icon: IconName;
}[] = [
  { value: 'none', label: 'こだわらない（おまかせ）', icon: 'options-outline' },
  { value: '介護付き有料老人ホーム', label: '介護付き有料老人ホーム', icon: 'business-outline' },
  { value: '特別養護老人ホーム', label: '特別養護老人ホーム（特養）', icon: 'business-outline' },
  { value: 'グループホーム', label: 'グループホーム', icon: 'home-outline' },
  { value: 'サービス付き高齢者向け住宅', label: 'サービス付き高齢者向け住宅', icon: 'home-outline' },
  { value: '介護老人保健施設', label: '介護老人保健施設（老健）', icon: 'business-outline' },
];
