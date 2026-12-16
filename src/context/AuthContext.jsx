import { useCallback, useMemo, useState } from "react";
import { AuthContext } from "./authContext";
import authService from "../services/authService";

export function AuthProvider({ children }) {
  const [token, setToken] = useState(
    () => sessionStorage.getItem("kloudspot_token")
  );

  const login = useCallback(async (email, password) => {
    const data = await authService.login({ email, password });

    if (!data.token) {
      throw new Error("Authentication token was not received.");
    }

    sessionStorage.setItem("kloudspot_token", data.token);
    setToken(data.token);

    return data;
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem("kloudspot_token");
    setToken(null);
  }, []);

  const value = useMemo(
    () => ({
      token,
      isAuthenticated: Boolean(token),
      login,
      logout,
    }),
    [token, login, logout]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
