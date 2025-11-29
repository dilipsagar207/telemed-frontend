import React from "react";
import { useAdminRecords } from "../../../hooks/useAdminRecords";
import LoadingState from "../../../common/LoadingState";
import ErrorState from "../../../common/ErrorState";
import AdminRecordTable from "../../../components/records/AdminRecordTable";

const AdminMedicalRecordsPage = () => {
  const { records, loading, error, refresh } = useAdminRecords();

  if (loading) return <LoadingState message="Loading medical records..." />;
  if (error) return <ErrorState message={error} onRetry={refresh} />;

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">
        List of all medical records saved in the system.
      </p>

      <AdminRecordTable records={records} />
    </div>
  );
};

export default AdminMedicalRecordsPage;
