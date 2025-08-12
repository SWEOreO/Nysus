"use client";

import { EventStore, createEventsStore } from "@/context/store";
import { createContext, useContext, useRef, type ReactNode } from "react";
import { useStore } from "zustand";

export type EventsStoreApi = ReturnType<typeof createEventsStore>;

export const EventsStoreContext = createContext<EventsStoreApi | undefined>(
  undefined,
);

interface Props {
  children?: ReactNode;
}

export const EventsProvider = ({ children }: Props) => {
  const storeRef = useRef<EventsStoreApi>();
  if (!storeRef.current) {
    storeRef.current = createEventsStore();
  }

  return (
    <EventsStoreContext.Provider value={storeRef.current}>
      {children}
    </EventsStoreContext.Provider>
  );
};

// the selector is for selecting parts of the state
export const useEventsStore = <T,>(selector: (store: EventStore) => T): T => {
  const storeContext = useContext(EventsStoreContext);

  if (!storeContext) {
    throw new Error(`store must be used within events provider`);
  }

  return useStore(storeContext, selector);
};
