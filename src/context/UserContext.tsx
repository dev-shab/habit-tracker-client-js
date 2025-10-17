import type { User } from "@/utils/types";
import { createContext, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";

type UserContextType = {
  user: User | null;
  setUser: Dispatch<SetStateAction<User | null>>;
} | null;

interface UserProviderProps {
  children?: ReactNode;
}

export const UserContext = createContext<UserContextType>(null);

export const UserProvider = ({ children }: UserProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const contextValue = { user, setUser };
  return <UserContext.Provider value={contextValue}>{children}</UserContext.Provider>;
};
