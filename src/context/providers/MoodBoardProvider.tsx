"use client";

import { MoodBoardStore, createMoodBoardStore } from "@/context/store";
import { createContext, useContext, useRef, type ReactNode } from "react";
import { useStore } from "zustand";

export type MoodBoardStoreApi = ReturnType<typeof createMoodBoardStore>;

export const MoodStoreContext = createContext<MoodBoardStoreApi | undefined>(
  undefined
);

interface Props {
  children: ReactNode;
}

export const MoodBoardProvider = ({ children }: Props) => {
  const storeRef = useRef<MoodBoardStoreApi>();
  if (!storeRef.current) {
    storeRef.current = createMoodBoardStore();
  }

  return (
    <MoodStoreContext.Provider value={storeRef.current}>
      {children}
    </MoodStoreContext.Provider>
  );
};

// the selector is for selecting parts of the state
export const useMoodBoardStore = <T,>(
  selector: (_: MoodBoardStore) => T
): T => {
  const storeContext = useContext(MoodStoreContext);

  if (!storeContext) {
    throw new Error(`store must be used within Mood board provider`);
  }

  return useStore(storeContext, selector);
};
