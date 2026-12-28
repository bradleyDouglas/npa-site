'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';

type Kind = 'player' | 'facility';

type HomeDistrictValue = {
  dist: number;
  setDist: (next: number) => void;
  kind: Kind;
  setKind: (next: Kind) => void;
};

const HomeDistrictContext = createContext<HomeDistrictValue | null>(null);

export function HomeDistrictProvider({ children }: { children: ReactNode }) {
  const [dist, setDist] = useState(2);
  const [kind, setKind] = useState<Kind>('player');
  return (
    <HomeDistrictContext.Provider value={{ dist, setDist, kind, setKind }}>
      {children}
    </HomeDistrictContext.Provider>
  );
}

export function useHomeDistrict() {
  const value = useContext(HomeDistrictContext);
  if (!value) throw new Error('HomeDistrictProvider is missing');
  return value;
}
