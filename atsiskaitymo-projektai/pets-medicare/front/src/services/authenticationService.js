import api from "./api.js";

// Vartotojo registracija
export const registerUser = async (data) => {
  const response = await api.post("/auth/register", data);

  return response.data;
};

// Vartotojo prisijungimas
export const loginUser = async (data) => {
  const response = await api.post("/auth/login", data);

  return response.data;
};

// Vartotojo atsijungimas
export const logoutUser = async () => {
  const response = await api.post("/auth/logout");

  return response.data;
};

// Prisijungusio vartotojo duomenų gavimas
export const getCurrentUser = async () => {
  const response = await api.get("/auth/me");

  return response.data;
};
