"use client";

import { IssuesStore, createIssuesStore } from "@/context/store";
import { createContext, useContext, useRef, type ReactNode } from "react";
import { useStore } from "zustand";

export type IssueStoreApi = ReturnType<typeof createIssuesStore>;

export const StoreContext = createContext<IssueStoreApi | undefined>(undefined);

interface Props {
  children: ReactNode;
}

export const IssuesProvider = ({ children }: Props) => {
  const storeRef = useRef<IssueStoreApi>();
  if (!storeRef.current) {
    storeRef.current = createIssuesStore();
  }

  return (
    <StoreContext.Provider value={storeRef.current}>
      {children}
    </StoreContext.Provider>
  );
};

export const useIssueStore = <T,>(selector: (store: IssuesStore) => T): T => {
  const context = useContext(StoreContext);

  if (!context) {
    throw new Error(
      `useCounterStore must be used within issues store provider`,
    );
  }

  return useStore(context, selector);
};
