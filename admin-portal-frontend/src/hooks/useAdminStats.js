import { useState, useEffect, useCallback } from "react";
import * as statsService from "../services/statsService";

export function useAdminStats() {
  const [stats, setStats] = useState(null);
  const [weekly, setWeekly] = useState([]);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [s, w, r] = await Promise.all([
        statsService.fetchAdminStats(),
        statsService.getWeeklyAppointments(),
        statsService.getRecentAppointments(),
      ]);
      setStats(s || {});
      setWeekly(w || []);
      setRecent(r || []);
    } catch (err) {
      setError(err?.message || "Failed to load stats");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return {
    stats,
    weekly,
    recent,
    loading,
    error,
    refresh: load,
  };
}

export default useAdminStats;
