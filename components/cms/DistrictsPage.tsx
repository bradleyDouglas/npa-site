'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';

type DistrictsPageValue = {
  dist: number;
  setDist: (next: number) => void;
  section: number;
  setSection: (next: number) => void;
};

const DistrictsPageContext = createContext<DistrictsPageValue | null>(null);

export function DistrictsPageProvider({ children }: { children: ReactNode }) {
  const [dist, setDist] = useState(2);
  const [section, setSection] = useState(0);
  return (
    <DistrictsPageContext.Provider value={{ dist, setDist, section, setSection }}>
      {children}
    </DistrictsPageContext.Provider>
  );
}

export function useDistrictsPage() {
  const value = useContext(DistrictsPageContext);
  if (!value) throw new Error('DistrictsPageProvider is missing');
  return value;
}
