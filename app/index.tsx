import { Redirect } from 'expo-router';

/** エントリポイント。初回はオンボーディングへ。 */
export default function Index() {
  return <Redirect href="/onboarding" />;
}
