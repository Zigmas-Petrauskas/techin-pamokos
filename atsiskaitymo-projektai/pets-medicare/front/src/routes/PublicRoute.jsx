import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";

// Neprisijungusiems vartotojams prieinami maršrutai
const PublicRoute = () => {
  const { isAuthenticated, isLoading } = useAuth();

  // Laukiame autentifikacijos būsenos patikrinimo
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Tikrinama prisijungimo būsena...
      </div>
    );
  }

  // Prisijungusį vartotoją nukreipiame į vizitų puslapį
  if (isAuthenticated) {
    return <Navigate to="/appointments" replace />;
  }

  // Atvaizduojame viešojo maršruto turinį
  return <Outlet />;
};

export default PublicRoute;
