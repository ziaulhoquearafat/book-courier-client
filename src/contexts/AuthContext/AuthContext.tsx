import type { User, UserCredential } from "firebase/auth";
import { createContext, type Dispatch, type SetStateAction } from "react";

export interface ProfileUpdate {
  displayName?: string | null;
  photoURL?: string | null;
}

export interface AuthContextValue {
  /** The signed-in Firebase user, or null */
  user: User | null;
  setUser: Dispatch<SetStateAction<User | null>>;
  /** True until Firebase has reported the sign-in state */
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
  registerUser: (email: string, password: string) => Promise<UserCredential>;
  loginUser: (email: string, password: string) => Promise<UserCredential>;
  signInGoogle: () => Promise<UserCredential>;
  logOut: () => Promise<void>;
  updateUserProfile: (profile: ProfileUpdate) => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
