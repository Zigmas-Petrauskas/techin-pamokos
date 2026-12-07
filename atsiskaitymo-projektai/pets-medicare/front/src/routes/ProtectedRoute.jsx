import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";

// Tik prisijungusiems vartotojams prieinami maršrutai
const ProtectedRoute = () => {
  const { isAuthenticated, isLoading } = useAuth();

  // Laukiame autentifikacijos būsenos patikrinimo
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Tikrinama prisijungimo būsena...
      </div>
    );
  }

  // Neprisijungusį vartotoją nukreipiame į prisijungimo puslapį
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Atvaizduojame apsaugoto maršruto turinį
  return <Outlet />;
};

export default ProtectedRoute;
