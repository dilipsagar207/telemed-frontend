import api from "./apiClient";
import { adminRecords } from "../utils/adminMockData";

export const getAllAdminRecords = async () => {
  try {
    const data = await api.get("/api/admin/records");
    return data;
  } catch (err) {
    return adminRecords;
  }
};

export const getRecordById = async (id) => {
  try {
    const data = await api.get(`/api/admin/records/${id}`);
    return data;
  } catch (err) {
    return adminRecords.find((r) => r.id === id) || null;
  }
};

export const createRecord = async (payload) => {
  return api.post("/api/admin/records", { body: payload });
};
