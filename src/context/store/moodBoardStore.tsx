import { CommentType, MoodBoardType, PinType } from "@/types";
import { removeIndex } from "@/utils";
import { v4 as uuidv4 } from "uuid";
import { create } from "zustand";

type Actions = {
  setTitle: (title: string) => void;
  setDescription: (description: string) => void;
  addComment: (comment: CommentType) => void;
  addPin: (pin: PinType) => void;
  removePin: (index: number) => void;
  setPins: (pins: PinType[]) => void;
};

const initialMoodBoard: MoodBoardType = {
  id: uuidv4(),
  title: "Default Board",
  description: "",
  pins: [],
  comments: [],
  userId: "user-id",
  teamId: "team-id",
  isPublic: false,
};

export type MoodBoardStore = {
  moodBoard: MoodBoardType;
} & Actions;

export const createMoodBoardStore = (init = initialMoodBoard) => {
  return create<MoodBoardStore>((set) => ({
    moodBoard: init,
    setTitle: (title) =>
      set((state) => ({
        moodBoard: { ...state.moodBoard, title },
      })),
    setDescription: (description) =>
      set((state) => ({
        moodBoard: { ...state.moodBoard, description },
      })),
    addComment: (comment) =>
      set((state) => ({
        moodBoard: {
          ...state.moodBoard,
          comments: [...(state.moodBoard?.comments ?? []), comment],
        },
      })),
    addPin: (pin) =>
      set((state) => ({
        moodBoard: {
          ...state.moodBoard,
          pins: [pin, ...state.moodBoard.pins],
        },
      })),
    removePin: (index) =>
      set((state) => ({
        moodBoard: {
          ...state.moodBoard,
          pins: removeIndex(state.moodBoard.pins, index),
        },
      })),
    setPins: (pins) =>
      set((state) => ({
        moodBoard: { ...state.moodBoard, pins },
      })),
  }));
};
