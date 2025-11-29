import React from "react";
import { useAdminAppointments } from "../../../hooks/useAdminAppointments";
import LoadingState from "../../../common/LoadingState";
import ErrorState from "../../../common/ErrorState";
import AdminAppointmentTable from "../../../components/appointments/AdminAppointmentTable";

const AdminAppointmentsPage = () => {
  const { appointments, loading, error, refresh } = useAdminAppointments();

  if (loading) return <LoadingState message="Loading appointments..." />;
  if (error) return <ErrorState message={error} onRetry={refresh} />;

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">All appointment records.</p>

      <AdminAppointmentTable appointments={appointments} />
    </div>
  );
};

export default AdminAppointmentsPage;
