'use client';

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

const WEEKS = [
  ['Mar', 8],
  ['Mar', 15],
  ['Mar', 22],
  ['Mar', 29],
  ['Apr', 5],
  ['Apr', 12],
  ['Apr', 19],
] as const;

type FacilityPlannerValue = {
  matches: number;
  rate: number;
  setMatches: (value: number) => void;
  setRate: (value: number) => void;
  fewer: () => void;
  more: () => void;
  hours: number;
  visits: string;
  total: string;
  perWeek: string;
  weeks: { month: string; day: number; filled: boolean[] }[];
};

const FacilityPlannerContext = createContext<FacilityPlannerValue | null>(null);

export function FacilityPlannerProvider({ children }: { children: ReactNode }) {
  const [matches, setMatchesState] = useState(4);
  const [rate, setRateState] = useState(20);

  const value = useMemo<FacilityPlannerValue>(() => {
    const hours = matches * 7 * 4;
    return {
      matches,
      rate,
      setMatches: (next) => setMatchesState(Math.min(8, Math.max(1, next))),
      setRate: (next) => setRateState(Math.min(60, Math.max(5, next))),
      fewer: () => setMatchesState((current) => Math.max(1, current - 1)),
      more: () => setMatchesState((current) => Math.min(8, current + 1)),
      hours,
      visits: (matches * 7 * 16).toLocaleString('en-US'),
      total: `$${(hours * rate).toLocaleString('en-US')}`,
      perWeek: matches === 1 ? '1 match each week' : `${matches} matches each week`,
      weeks: WEEKS.map(([month, day]) => ({
        month,
        day,
        filled: Array.from({ length: 8 }, (_, index) => index >= 8 - matches),
      })),
    };
  }, [matches, rate]);

  return <FacilityPlannerContext.Provider value={value}>{children}</FacilityPlannerContext.Provider>;
}

export function useFacilityPlanner() {
  const value = useContext(FacilityPlannerContext);
  if (!value) throw new Error('useFacilityPlanner must be used within FacilityPlannerProvider');
  return value;
}
