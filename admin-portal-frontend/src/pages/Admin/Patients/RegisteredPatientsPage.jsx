import React from "react";
import { useAdminPatients } from "../../../hooks/useAdminPatients";
import LoadingState from "../../../common/LoadingState";
import ErrorState from "../../../common/ErrorState";
import PatientListTable from "../../../components/patients/PatientListTable";

const RegisteredPatientsPage = () => {
  const { patients, loading, error, refresh } = useAdminPatients();

  if (loading) return <LoadingState message="Loading patients..." />;
  if (error) return <ErrorState message={error} onRetry={refresh} />;

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">All registered patients.</p>

      <PatientListTable patients={patients} />
    </div>
  );
};

export default RegisteredPatientsPage;
