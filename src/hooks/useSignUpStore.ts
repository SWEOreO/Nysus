// src/hooks/useSignUpStore.ts

import { create } from "zustand";

interface SignUpState {
  firstName: string;
  lastName: string;
  username: string;
  company: string;
  email: string;
  password: string;
  confirmPassword: string;
  setFirstName: (name: string) => void;
  setLastName: (name: string) => void;
  setUsername: (username: string) => void;
  setCompany: (company: string) => void;
  setEmail: (email: string) => void;
  setPassword: (password: string) => void;
  setConfirmPassword: (confirmPassword: string) => void;
  reset: () => void;
}

const initialState = {
  firstName: "",
  lastName: "",
  username: "",
  company: "",
  email: "",
  password: "",
  confirmPassword: "",
};
const useSignUpStore = create<SignUpState>((set) => ({
  ...initialState,
  setFirstName: (name) => set({ firstName: name }),
  setLastName: (name) => set({ lastName: name }),
  setUsername: (username) => set({ username }),
  setCompany: (company) => set({ company }),
  setEmail: (email) => set({ email }),
  setPassword: (password) => set({ password }),
  setConfirmPassword: (confirmPassword) => set({ confirmPassword }),
  reset: () => {
    set({ ...initialState });
  },
}));

export default useSignUpStore;
