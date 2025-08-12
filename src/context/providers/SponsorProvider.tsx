"use client";

import { SponsorStore, createSponsorStore } from "@/context/store";
import { createContext, useContext, useRef, type ReactNode } from "react";
import { useStore } from "zustand";

export type SponsorStoreApi = ReturnType<typeof createSponsorStore>;

export const SponsorshipStoreContext = createContext<
  SponsorStoreApi | undefined
>(undefined);

interface Props {
  children: ReactNode;
}

export const SponsorProvider = ({ children }: Props) => {
  const storeRef = useRef<SponsorStoreApi>();
  if (!storeRef.current) {
    storeRef.current = createSponsorStore();
  }

  return (
    <SponsorshipStoreContext.Provider value={storeRef.current}>
      {children}
    </SponsorshipStoreContext.Provider>
  );
};

// the selector is for selecting parts of the state
export const useSponsorStore = <T,>(
  selector: (store: SponsorStore) => T,
): T => {
  const storeContext = useContext(SponsorshipStoreContext);

  if (!storeContext) {
    throw new Error(`store must be used within sponsor provider`);
  }

  return useStore(storeContext, selector);
};
