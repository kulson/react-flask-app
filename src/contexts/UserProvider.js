import { createContext, useContext, useState, useCallback } from "react";
import { useApi } from "./ApiProvider";

const UserContext = createContext();

export default function UserProvider({ children }) {
  const [user, setUser] = useState();
  const api = useApi();

  const login = useCallback(
    async (email, password) => {
      const result = await api.login(email, password);
      return result;
    },
    [api],
  );

  const get_info = useCallback(async () => {
    const result = await api.get_info();
    return result;
  }, [api]);

  const logout = useCallback(async () => {
    await api.logout();
    setUser(null);
  }, [api]);

  return (
    <UserContext.Provider value={{ user, setUser, login, logout, get_info }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
