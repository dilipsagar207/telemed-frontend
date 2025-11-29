import { mockAppointments } from "../utils/mockData";

export const getAppointments = async () => {
  // When backend ready:
  // const response = await apiClient.get("/doctor/appointments");
  // return response.data;
  return Promise.resolve(mockAppointments);
};

export const updateAppointmentStatus = async (appointmentId, status, emergencyLevel) => {
  // Real API:
  // return apiClient.patch(`/doctor/appointments/${appointmentId}`, { status, emergencyLevel });
  return Promise.resolve({ appointmentId, status, emergencyLevel });
};
