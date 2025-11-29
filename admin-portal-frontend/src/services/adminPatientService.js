import api from "./apiClient";
import { adminPatients } from "../utils/adminMockData";

export const getAllPatients = async () => {
  try {
    const data = await api.get("/api/admin/patients");
    return data;
  } catch (err) {
    return adminPatients;
  }
};

export const getPatientById = async (id) => {
  try {
    const data = await api.get(`/api/admin/patients/${id}`);
    return data;
  } catch (err) {
    return adminPatients.find((p) => p.id === id) || null;
  }
};
