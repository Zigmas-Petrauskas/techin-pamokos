import api from "./api.js";

// Vizitų sąrašo gavimas, paieška ir rūšiavimas
export const getAppointments = async (params = {}) => {
  const response = await api.get("/appointments", { params });

  return response.data;
};

// Naujo vizito registravimas
export const createAppointment = async (data) => {
  const response = await api.post("/appointments", data);

  return response.data;
};

// Esamo vizito redagavimas
export const updateAppointment = async (id, data) => {
  const response = await api.put(`/appointments/${id}`, data);

  return response.data;
};

// Vizito ištrynimas
export const deleteAppointment = async (id) => {
  const response = await api.delete(`/appointments/${id}`);

  return response.data;
};

// Vizito patvirtinimas administratoriui
export const approveAppointment = async (id) => {
  const response = await api.patch(`/appointments/${id}/approve`);

  return response.data;
};

// Vizito kokybės vertinimas pacientui
export const rateAppointment = async (id, rating) => {
  const response = await api.patch(`/appointments/${id}/rating`, {
    rating,
  });

  return response.data;
};
