import React from "react";
import { useNavigate } from "react-router-dom";
import AdminStatsCard from "../../../components/dashboard/AdminStatsCard";
import OverviewCharts from "../../../components/dashboard/OverviewCharts";
import RecentActivity from "../../../components/dashboard/RecentActivity";
import LoadingState from "../../../common/LoadingState";
import ErrorState from "../../../common/ErrorState";
import useAdminStats from "../../../hooks/useAdminStats";
import { FiUsers, FiUsers as FiPatients, FiCalendar, FiFileText } from "react-icons/fi";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { stats, weekly, recent, loading, error, refresh } = useAdminStats();

  if (loading) return <LoadingState message="Loading dashboard..." />;
  if (error) return <ErrorState message={error} onRetry={refresh} />;

  return (
    <div className="space-y-6 container-wide py-6">
      <p className="text-sm text-slate-600 muted-sm">System-wide statistics for E-Telemedicine Platform.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <AdminStatsCard
          label="Registered Doctors"
          value={stats?.registeredDoctors}
          subtitle="All approved + pending doctors"
          onClick={() => navigate("/admin/doctors")}
          icon={<FiUsers />}
        />

        <AdminStatsCard
          label="Registered Patients"
          value={stats?.registeredPatients}
          subtitle="Total patient accounts"
          onClick={() => navigate("/admin/patients")}
          icon={<FiPatients />}
        />

        <AdminStatsCard
          label="Appointments"
          value={stats?.totalAppointments}
          subtitle="Total consultations"
          onClick={() => navigate("/admin/appointments")}
          icon={<FiCalendar />}
        />

        <AdminStatsCard
          label="Medical Records"
          value={stats?.totalRecords}
          subtitle="All saved health records"
          onClick={() => navigate("/admin/records")}
          icon={<FiFileText />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Overview</h3>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <button className="px-2 py-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700">7d</button>
              <button className="px-2 py-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700">30d</button>
              <button className="px-2 py-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700">90d</button>
            </div>
          </div>
          <OverviewCharts data={weekly} />
        </div>

        <RecentActivity items={recent} />
      </div>
    </div>
  );
};

export default AdminDashboard;
