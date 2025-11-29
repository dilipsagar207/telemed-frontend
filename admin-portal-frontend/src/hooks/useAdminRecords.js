import { useEffect, useState } from "react";
import { getAllAdminRecords } from "../services/adminRecordService";
import { adminRecords } from "../utils/adminMockData";

export const useAdminRecords = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchRecords = async () => {
    try {
      setLoading(true);
      const data = await getAllAdminRecords();
      let final = [];
      if (Array.isArray(data)) final = data;
      else if (data && Array.isArray(data.data)) final = data.data;
      else if (data && Array.isArray(data.records)) final = data.records;

      if (!Array.isArray(final) || final.length === 0) {
        // fallback to mock records
        // eslint-disable-next-line no-console
        console.warn("useAdminRecords: falling back to mock data");
        setRecords(adminRecords);
      } else {
        setRecords(final);
      }
    } catch {
      // eslint-disable-next-line no-console
      console.error("useAdminRecords fetch error");
      setError("Failed to load medical records.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  return { records, loading, error, refresh: fetchRecords };
};
