import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext.js";
import {
  loginUser,
  logoutUser,
  getCurrentUser,
} from "../services/authenticationService.js";

// Autentifikacijos būsenos valdymas
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Patikriname prisijungimo būseną atidarius sistemą
  useEffect(() => {
    let isActive = true;

    const checkAuthentification = async () => {
      try {
        const response = await getCurrentUser();

        if (isActive) {
          setUser(response.data);
        }
      } catch {
        if (isActive) {
          setUser(null);
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    checkAuthentification();

    return () => {
      isActive = false;
    };
  }, []);

  // Vartotojo prisijungimas
  const login = async (data) => {
    const response = await loginUser(data);

    setUser(response.data);

    return response;
  };

  // Vartotojo atsijungimas
  const logout = async () => {
    const response = await logoutUser();

    setUser(null);

    return response;
  };
  // Kontekste perduodami duomenys ir funkcijos
  const value = {
    user,
    isLoading,
    isAuthenticated: Boolean(user),
    isAdmin: user?.role === "admin",
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
export default AuthProvider;
