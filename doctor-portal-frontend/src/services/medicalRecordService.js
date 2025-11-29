import { mockRecords } from "../utils/mockData.js";

export const getMedicalRecords = async () => {
  // real: return apiClient.get("/doctor/records");
  return Promise.resolve(mockRecords);
};

export const createMedicalRecordForAppointment = async (payload) => {
  // In the mock implementation we persist into the in-memory `mockRecords` array
  const newRecord = {
    id: `REC-${Date.now().toString()}`,
    appointmentId: payload.appointmentId,
    patientName: payload.patientName,
    date: new Date().toISOString().split("T")[0],
    diagnosis: payload.diagnosis || payload.summary || "",
    emergencyLevel: payload.emergencyLevel || "LOW",
    summary: payload.diagnosis || payload.summary || "",
    medicines: payload.medicines || (payload.medicineName ? [
      {
        name: payload.medicineName,
        dosage: payload.dosage,
        frequency: payload.frequency,
        duration: payload.duration,
        instructions: payload.instructions,
      }
    ] : []),
  };

  mockRecords.unshift(newRecord);
  // Notify any listeners (pages/components) that a new record was created
  try {
    window.dispatchEvent(new CustomEvent("medical-record-created", { detail: newRecord }));
  } catch {
    // window may be undefined in some test environments; ignore safely
  }

  return Promise.resolve(newRecord);
};
