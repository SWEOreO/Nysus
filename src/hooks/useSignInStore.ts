import { create } from "zustand";

interface SignInState {
  username: string;
  email: string;
  password: string;
  setUsername: (username: string) => void;
  setEmail: (email: string) => void;
  setPassword: (password: string) => void;
  reset: () => void;
}

const initialState = {
  username: "",
  email: "",
  password: "",
};

const useSignInStore = create<SignInState>((set) => ({
  ...initialState,
  setUsername: (username) => set({ username }),
  setEmail: (email) => set({ email }),
  setPassword: (password) => set({ password }),
  reset: () => {
    set({ ...initialState });
  },
}));

export default useSignInStore;

// const { username, email, password, setUsername, setEmail, setPassword, reset } = useSignInStore();
