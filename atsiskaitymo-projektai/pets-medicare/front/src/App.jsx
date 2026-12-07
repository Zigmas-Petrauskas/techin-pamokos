import { Navigate, Route, Routes } from "react-router-dom";

import AuthLayout from "./layouts/AuthLayout.jsx";

import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import PublicRoute from "./routes/PublicRoute.jsx";

import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import AppointmentsPage from "./pages/AppointmentsPage.jsx";

// Pagrindiniai sistemos maršrutai
const App = () => {
  return (
    <Routes>
      {/* Pradinis sistemos maršrutas */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Neprisijungusiems vartotojams skirti maršrutai */}
      <Route element={<PublicRoute />}>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>
      </Route>

      {/* Prisijungusiems vartotojams skirti maršrutai */}
      <Route element={<ProtectedRoute />}>
        <Route path="/appointments" element={<AppointmentsPage />} />
      </Route>

      {/* Neegzistuojantys maršrutai */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
