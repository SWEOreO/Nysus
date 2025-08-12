import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type Actions = {
  setSubject: (subject: string) => void;
  setTemplate: (template: string) => void;
};

type State = {
  subject: string;
  template: string;
};

const initialSponsorState = {
  subject: "",
  template: "",
};

export type SponsorStore = State & Actions;

export const createSponsorStore = (init = initialSponsorState) => {
  return create(
    persist<SponsorStore>(
      (set) => ({
        ...init,
        setSubject: (subject: string) => set({ subject }),
        setTemplate: (template: string) => set({ template }),
      }),
      {
        name: "sponsor store",
        storage: createJSONStorage(() => sessionStorage), // (optional) by default, 'localStorage' is used
      },
    ),
  );
};
