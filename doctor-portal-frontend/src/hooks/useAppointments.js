import { useEffect, useState } from "react";
import { getAppointments, updateAppointmentStatus } from "../services/appointmentService";

export const useAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getAppointments();
      setAppointments(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load appointments.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const changeStatus = async (id, status, emergencyLevel) => {
    try {
      await updateAppointmentStatus(id, status, emergencyLevel);
      setAppointments((prev) =>
        prev.map((apt) =>
          apt.id === id ? { ...apt, status, emergencyLevel: emergencyLevel || apt.emergencyLevel } : apt
        )
      );
    } catch (err) {
      console.error(err);
      // You can show toast via Chakra later
    }
  };

  return {
    appointments,
    loading,
    error,
    refresh: fetchAppointments,
    changeStatus,
  };
};
