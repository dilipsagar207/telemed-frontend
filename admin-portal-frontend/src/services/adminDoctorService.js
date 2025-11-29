import api from "./apiClient";
import { adminDoctors } from "../utils/adminMockData";

export const getAllDoctors = async () => {
  try {
    const data = await api.get("/api/admin/doctors");
    return data;
  } catch (err) {
    // fallback to mock data on error
    return adminDoctors;
  }
};

export const getDoctorById = async (id) => {
  try {
    const data = await api.get(`/api/admin/doctors/${id}`);
    return data;
  } catch (err) {
    return adminDoctors.find((d) => d.id === id) || null;
  }
};
