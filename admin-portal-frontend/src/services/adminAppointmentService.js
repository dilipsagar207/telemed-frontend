import api from "./apiClient";
import { adminAppointments } from "../utils/adminMockData";

export const getAllAdminAppointments = async () => {
  try {
    const data = await api.get("/api/admin/appointments");
    return data;
  } catch (err) {
    return adminAppointments;
  }
};

export const getAppointmentById = async (id) => {
  try {
    const data = await api.get(`/api/admin/appointments/${id}`);
    return data;
  } catch (err) {
    return adminAppointments.find((a) => a.id === id) || null;
  }
};

export const updateAppointmentStatus = async (id, status) => {
  try {
    const data = await api.put(`/api/admin/appointments/${id}`, { body: { status } });
    return data;
  } catch (err) {
    throw err;
  }
};
