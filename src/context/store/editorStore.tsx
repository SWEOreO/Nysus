import { initialEditorBlock } from "@/constants";
import { CommentType, Page, Project } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type Actions = {
  setPageTitle: (title: Page["title"], id: string) => void;
  saveEdit: (page: Page["page"], id: string) => void;
  setBoardDesc: (boardDesc: string, id: string) => void;
  addComment: (comment: CommentType, id: string) => void;
};

const initialProjectState: Project = {
  pages: [
    {
      comments: [],
      title: "",
      subPages: [],
      boardDesc: "desc",
      id: "1",
      page: [initialEditorBlock.initialContent],
    },
  ],
  mediaList: [],
  moodBoardsList: [],
};

export type EditorStore = Project & Actions;

// this is pretty complex
export const createEditorStore = (init = initialProjectState) => {
  return create(
    persist<EditorStore>(
      (set, get) => ({
        ...init,
        setPageTitle: (title, id = "") => {
          // now... this seems ridiculous and it is. we likely need something like immer
          const page = get().pages[0] ?? {};
          set({ pages: [{ ...page, title }] });
        },
        setBoardDesc: (boardDesc, id = "") => {
          // now... this seems ridiculous and it is. we likely need something like immer
          const page = get().pages[0] ?? {};
          set({ pages: [{ ...page, boardDesc }] });
        },
        addComment: (comment, id = "") => {
          // now... this seems ridiculous and it is. we likely need something like immer
          const page = get().pages[0];
          const currComments = Array.isArray(page.comments)
            ? page.comments
            : [];
          set({ pages: [{ ...page, comments: [...currComments, comment] }] });
        },
        saveEdit: (content, id) => {
          const current = get().pages[0];

          set({ pages: [{ ...current, page: [content] }] });
        },
        reset: () => set(initialProjectState),
      }),
      {
        name: "editorx ",
      },
    ),
  );
};
