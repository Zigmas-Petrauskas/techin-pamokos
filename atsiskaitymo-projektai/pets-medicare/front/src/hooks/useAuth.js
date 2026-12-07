import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.js";

// Autentifikacijos konteksto naudojimas
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth turi būti naudojamas AuthProvider viduje.");
  }

  return context;
};
