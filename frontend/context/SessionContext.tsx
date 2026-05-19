import { createContext, ReactNode, useContext, useState } from "react";

type UserType = "tutor" | "veterinario" | null;

type SessionContextData = {
  isAuthenticated: boolean;
  userType: UserType;
  loginTutor: () => void;
  loginVeterinario: () => void;
  logout: () => void;
};

const SessionContext = createContext({} as SessionContextData);

type SessionProviderProps = {
  children: ReactNode;
};

export function SessionProvider({ children }: SessionProviderProps) {
  const [userType, setUserType] = useState<UserType>(null);

  const isAuthenticated = userType !== null;

  function loginTutor() {
    setUserType("tutor");
  }

  function loginVeterinario() {
    setUserType("veterinario");
  }

  function logout() {
    setUserType(null);
  }

  return (
    <SessionContext.Provider
      value={{
        isAuthenticated,
        userType,
        loginTutor,
        loginVeterinario,
        logout,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  return useContext(SessionContext);
}