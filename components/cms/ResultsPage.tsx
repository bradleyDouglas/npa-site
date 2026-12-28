'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';

export type ResultsTab = 'teams' | 'players';

type ResultsPageValue = {
  tab: ResultsTab;
  setTab: (next: ResultsTab) => void;
  dist: number;
  setDist: (next: number) => void;
};

const ResultsPageContext = createContext<ResultsPageValue | null>(null);

export function ResultsPageProvider({
  startTab = 'teams',
  children,
}: {
  startTab?: ResultsTab;
  children: ReactNode;
}) {
  const [tab, setTab] = useState<ResultsTab>(startTab);
  const [dist, setDist] = useState(2);
  return (
    <ResultsPageContext.Provider value={{ tab, setTab, dist, setDist }}>
      {children}
    </ResultsPageContext.Provider>
  );
}

export function useResultsPage() {
  const value = useContext(ResultsPageContext);
  if (!value) throw new Error('ResultsPageProvider is missing');
  return value;
}
