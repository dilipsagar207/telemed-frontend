import { useEffect, useState } from "react";
import { getAllAdminAppointments } from "../services/adminAppointmentService";
import { adminAppointments } from "../utils/adminMockData";

export const useAdminAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const data = await getAllAdminAppointments();
      let final = [];
      if (Array.isArray(data)) final = data;
      else if (data && Array.isArray(data.data)) final = data.data;
      else if (data && Array.isArray(data.appointments)) final = data.appointments;

      if (!Array.isArray(final) || final.length === 0) {
        // fallback to mock appointments
        // eslint-disable-next-line no-console
        console.warn("useAdminAppointments: falling back to mock data");
        setAppointments(adminAppointments);
      } else {
        setAppointments(final);
      }
    } catch {
      // eslint-disable-next-line no-console
      console.error("useAdminAppointments fetch error");
      setError("Failed to load appointments.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  return { appointments, loading, error, refresh: fetchAppointments };
};
