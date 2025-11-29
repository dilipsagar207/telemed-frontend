import { useEffect, useState } from "react";
import { getAllDoctors } from "../services/adminDoctorService";
import { adminDoctors } from "../utils/adminMockData";

export const useAdminDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const data = await getAllDoctors();
      // Coerce to array to avoid runtime errors in components
      let final = [];
      if (Array.isArray(data)) final = data;
      else if (data && Array.isArray(data.data)) final = data.data;
      else if (data && Array.isArray(data.doctors)) final = data.doctors;

      if (!Array.isArray(final) || final.length === 0) {
        // fallback to mock data when API returns empty/unexpected shape
        // eslint-disable-next-line no-console
        console.warn("useAdminDoctors: falling back to mock data");
        setDoctors(adminDoctors);
      } else {
        setDoctors(final);
      }
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("useAdminDoctors fetch error:", err);
      setError("Failed to load doctors.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  return { doctors, loading, error, refresh: fetchDoctors };
};
