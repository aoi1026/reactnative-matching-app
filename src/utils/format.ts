/** 表示用フォーマッタ */

/** 円を「19.8万円」「9.8万円」のように万円表記へ。小さい額はそのまま円表記。 */
export function formatYen(value: number): string {
  if (value >= 10000) {
    const man = value / 10000;
    const rounded = Math.round(man * 10) / 10;
    return `${rounded.toLocaleString('ja-JP')}万円`;
  }
  return `${value.toLocaleString('ja-JP')}円`;
}

/** 給与レンジを表示文字列へ */
export function formatSalaryRange(
  min: number,
  max: number,
  unit: '月給' | '時給',
): string {
  if (unit === '時給') {
    return `時給 ${min.toLocaleString('ja-JP')}〜${max.toLocaleString('ja-JP')}円`;
  }
  return `月給 ${formatYen(min)}〜${formatYen(max)}`;
}

/** 月額費用レンジを表示文字列へ */
export function formatFeeRange(min: number, max: number): string {
  return `${formatYen(min)} 〜 ${formatYen(max)}／月`;
}

/** 「3日前」などの相対表記 */
export function formatPostedAt(daysAgo: number): string {
  if (daysAgo <= 0) return '本日';
  if (daysAgo === 1) return '昨日';
  if (daysAgo < 7) return `${daysAgo}日前`;
  if (daysAgo < 30) return `${Math.floor(daysAgo / 7)}週間前`;
  return `${Math.floor(daysAgo / 30)}ヶ月前`;
}

/** 空室状況のラベルと色 */
export function vacancyLabel(vacancy: number): {
  label: string;
  tone: 'success' | 'warning' | 'danger';
} {
  if (vacancy === 0) return { label: '満室（空き待ち）', tone: 'danger' };
  if (vacancy <= 2) return { label: `残り${vacancy}室`, tone: 'warning' };
  return { label: `空室あり（${vacancy}室）`, tone: 'success' };
}
