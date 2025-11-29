import { useEffect, useState } from "react";
import { getAllPatients } from "../services/adminPatientService";
import { adminPatients } from "../utils/adminMockData";

export const useAdminPatients = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPatients = async () => {
    try {
      setLoading(true);
      const data = await getAllPatients();
      let final = [];
      if (Array.isArray(data)) final = data;
      else if (data && Array.isArray(data.data)) final = data.data;
      else if (data && Array.isArray(data.patients)) final = data.patients;

      if (!Array.isArray(final) || final.length === 0) {
        // fallback to mock patients
        // eslint-disable-next-line no-console
        console.warn("useAdminPatients: falling back to mock data");
        setPatients(adminPatients);
      } else {
        setPatients(final);
      }
    } catch {
      // eslint-disable-next-line no-console
      console.error("useAdminPatients fetch error");
      setError("Failed to load patients.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  return { patients, loading, error, refresh: fetchPatients };
};
