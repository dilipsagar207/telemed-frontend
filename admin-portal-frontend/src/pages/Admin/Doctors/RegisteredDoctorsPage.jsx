import React from "react";
import { useAdminDoctors } from "../../../hooks/useAdminDoctors";
import LoadingState from "../../../common/LoadingState";
import ErrorState from "../../../common/ErrorState";
import DoctorListTable from "../../../components/doctors/DoctorListTable";

const RegisteredDoctorsPage = () => {
  const { doctors, loading, error, refresh } = useAdminDoctors();

  if (loading) return <LoadingState message="Loading doctors..." />;
  if (error) return <ErrorState message={error} onRetry={refresh} />;

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">
        Complete list of doctors registered in the system.
      </p>

      <DoctorListTable doctors={doctors} />
    </div>
  );
};

export default RegisteredDoctorsPage;
