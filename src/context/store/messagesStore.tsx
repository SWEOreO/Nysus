import { initialAllMessages } from "@/constants";
import { MessageType } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type State = {
  activeId?: string;
  messagesHistory: Record<string, MessageType[]>;
  messagesInput: string;
};

type Actions = {
  setActiveId: (activeId: State["activeId"]) => void;
  setMessagesHistory: (messagesHistory: State["messagesHistory"]) => void;
  addMessage: (message: MessageType, userId: string) => void;
  deleteMessage: (userId: string) => void;
  setInput: (message: string) => void;
  reset: () => void;
};

const initialState: State = {
  activeId: undefined,
  messagesInput: "",
  messagesHistory: initialAllMessages,
};

export type MessagesStore = State & Actions;

export const createMessagesStore = (init = initialState) => {
  return create(
    persist<MessagesStore>(
      (set, get) => ({
        ...init,
        setActiveId: (activeId) => set({ activeId }),
        setMessagesHistory: (messagesHistory) => set({ messagesHistory }),
        addMessage: (message: MessageType, userId: string) => {
          set({
            messagesHistory: {
              ...get().messagesHistory,
              [userId]: [...get().messagesHistory[userId], message],
            },
          });
        },
        deleteMessage: (userId) => {
          const messagesHistory = { ...get().messagesHistory };
          delete messagesHistory[userId];
          set({ messagesHistory });
        },
        setInput: (messagesInput: string) => set({ messagesInput }),
        reset: () => set(initialState),
      }),
      {
        name: "mood board",
      }
    )
  );
};
