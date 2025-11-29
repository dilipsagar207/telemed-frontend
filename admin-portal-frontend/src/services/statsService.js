import api from "./apiClient";
import { adminAppointments, adminStats as mockStats } from "../utils/adminMockData";

export async function fetchAdminStats() {
  try {
    const data = await api.get("/api/admin/stats");
    if (data) return data;
  } catch (err) {
    // ignore and fallback
  }
  return mockStats;
}

export async function getWeeklyAppointments() {
  try {
    const data = await api.get("/api/admin/stats/weekly");
    if (data && Array.isArray(data)) return data;
  } catch (err) {
    // fallback
  }

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const base = adminAppointments.length || 0;
  return days.map((d, i) => ({ day: d, appointments: Math.max(0, Math.round(base / 2 + Math.sin(i) * 3)) }));
}

export async function getRecentAppointments() {
  try {
    const data = await api.get("/api/admin/appointments/recent");
    if (data && Array.isArray(data)) return data;
  } catch (err) {
    // fallback
  }
  return adminAppointments;
}
