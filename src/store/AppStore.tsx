import { createContext, ReactNode, useCallback, useContext, useMemo, useState } from 'react';
import { MatchingAnswers } from '../data/types';

/**
 * アプリ全体の軽量な状態管理（お気に入り・応募/問い合わせ履歴・診断結果）。
 * 外部ライブラリに依存せず Context + useState で実装。
 * 実運用では永続化(AsyncStorage)やサーバ同期に差し替え可能。
 */

interface AppState {
  favoriteFacilities: string[];
  favoriteJobs: string[];
  /** 施設への問い合わせ済みID */
  inquiries: string[];
  /** 求人への応募済みID */
  applications: string[];
  /** 直近のマッチング診断回答 */
  lastMatching: MatchingAnswers | null;

  toggleFavoriteFacility: (id: string) => void;
  toggleFavoriteJob: (id: string) => void;
  isFavoriteFacility: (id: string) => boolean;
  isFavoriteJob: (id: string) => boolean;

  addInquiry: (id: string) => void;
  hasInquiry: (id: string) => boolean;
  addApplication: (id: string) => void;
  hasApplication: (id: string) => boolean;

  setLastMatching: (answers: MatchingAnswers) => void;
}

const AppContext = createContext<AppState | null>(null);

function toggle(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
}

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [favoriteFacilities, setFavFacilities] = useState<string[]>([]);
  const [favoriteJobs, setFavJobs] = useState<string[]>([]);
  const [inquiries, setInquiries] = useState<string[]>([]);
  const [applications, setApplications] = useState<string[]>([]);
  const [lastMatching, setLastMatchingState] = useState<MatchingAnswers | null>(null);

  const toggleFavoriteFacility = useCallback((id: string) => {
    setFavFacilities((prev) => toggle(prev, id));
  }, []);
  const toggleFavoriteJob = useCallback((id: string) => {
    setFavJobs((prev) => toggle(prev, id));
  }, []);

  const addInquiry = useCallback((id: string) => {
    setInquiries((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);
  const addApplication = useCallback((id: string) => {
    setApplications((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);
  const setLastMatching = useCallback((answers: MatchingAnswers) => {
    setLastMatchingState(answers);
  }, []);

  const value = useMemo<AppState>(
    () => ({
      favoriteFacilities,
      favoriteJobs,
      inquiries,
      applications,
      lastMatching,
      toggleFavoriteFacility,
      toggleFavoriteJob,
      isFavoriteFacility: (id) => favoriteFacilities.includes(id),
      isFavoriteJob: (id) => favoriteJobs.includes(id),
      addInquiry,
      hasInquiry: (id) => inquiries.includes(id),
      addApplication,
      hasApplication: (id) => applications.includes(id),
      setLastMatching,
    }),
    [
      favoriteFacilities,
      favoriteJobs,
      inquiries,
      applications,
      lastMatching,
      toggleFavoriteFacility,
      toggleFavoriteJob,
      addInquiry,
      addApplication,
      setLastMatching,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppStore(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppStore must be used within AppStoreProvider');
  return ctx;
}
