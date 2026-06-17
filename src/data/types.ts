/** ドメイン型定義 (Domain types) */

/** 要介護度 */
export type CareLevel =
  | '自立'
  | '要支援1'
  | '要支援2'
  | '要介護1'
  | '要介護2'
  | '要介護3'
  | '要介護4'
  | '要介護5';

export const CARE_LEVELS: CareLevel[] = [
  '自立',
  '要支援1',
  '要支援2',
  '要介護1',
  '要介護2',
  '要介護3',
  '要介護4',
  '要介護5',
];

/** 施設種別 */
export type FacilityType =
  | '特別養護老人ホーム'
  | '介護付き有料老人ホーム'
  | '住宅型有料老人ホーム'
  | 'サービス付き高齢者向け住宅'
  | 'グループホーム'
  | '介護老人保健施設'
  | 'デイサービス';

export const FACILITY_TYPES: FacilityType[] = [
  '特別養護老人ホーム',
  '介護付き有料老人ホーム',
  '住宅型有料老人ホーム',
  'サービス付き高齢者向け住宅',
  'グループホーム',
  '介護老人保健施設',
  'デイサービス',
];

/** 提供サービス・設備タグ */
export type ServiceTag =
  | '24時間看護'
  | '機能訓練'
  | '認知症ケア'
  | '看取り対応'
  | '医療連携'
  | '個室あり'
  | 'リハビリ充実'
  | '入浴サポート'
  | '送迎あり'
  | 'ペット可'
  | '体験入居可'
  | '夜間対応';

export interface Facility {
  id: string;
  name: string;
  type: FacilityType;
  area: string;
  address: string;
  /** 月額費用の目安（円） */
  monthlyFeeMin: number;
  monthlyFeeMax: number;
  /** 入居一時金（円） */
  entryFee: number;
  rating: number;
  reviewCount: number;
  /** 受け入れ可能な要介護度 */
  acceptedCareLevels: CareLevel[];
  vacancy: number;
  tags: ServiceTag[];
  description: string;
  highlights: string[];
  /** 背景グラデーション用のカラーペア */
  cover: [string, string];
  /** 絵文字アイコン（軽量・オフライン表示用） */
  emoji: string;
  capacity: number;
  openedYear: number;
}

/** 雇用形態 */
export type EmploymentType = '正社員' | 'パート・アルバイト' | '派遣' | '契約社員';
export const EMPLOYMENT_TYPES: EmploymentType[] = [
  '正社員',
  'パート・アルバイト',
  '派遣',
  '契約社員',
];

/** 職種 */
export type JobRole =
  | '介護職員'
  | '介護福祉士'
  | 'ケアマネジャー'
  | '看護師'
  | '生活相談員'
  | '機能訓練指導員'
  | 'サービス提供責任者';

export const JOB_ROLES: JobRole[] = [
  '介護職員',
  '介護福祉士',
  'ケアマネジャー',
  '看護師',
  '生活相談員',
  '機能訓練指導員',
  'サービス提供責任者',
];

export interface Job {
  id: string;
  title: string;
  facilityName: string;
  role: JobRole;
  employmentType: EmploymentType;
  area: string;
  /** 給与の下限・上限。月給(正社員等)または時給(パート)で単位が変わる */
  salaryMin: number;
  salaryMax: number;
  salaryUnit: '月給' | '時給';
  tags: string[];
  description: string;
  requirements: string[];
  benefits: string[];
  cover: [string, string];
  emoji: string;
  /** 募集の新しさ（日数前） */
  postedDaysAgo: number;
  /** 注目求人 */
  featured: boolean;
}

/** マッチング診断の回答 */
export interface MatchingAnswers {
  careLevel: CareLevel | null;
  area: string | null;
  budget: number | null;
  priorities: ServiceTag[];
  facilityType: FacilityType | null;
}

export interface MatchResult {
  facility: Facility;
  /** 0-100 のマッチ度 */
  score: number;
  reasons: string[];
}
