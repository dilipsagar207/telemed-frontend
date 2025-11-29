import React, { useMemo, useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import AppointmentFilters from "../../components/appointments/AppointmentFilters";
import AppointmentTable from "../../components/appointments/AppointmentTable";
import LoadingState from "../../components/common/LoadingState";
import ErrorState from "../../components/common/ErrorState";
import BaseModal from "../../components/common/BaseModal";
import PrescriptionForm from "../../components/prescriptions/PrescriptionForm";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import { useAppointments } from "../../hooks/useAppointments";
import { createMedicalRecordForAppointment } from "../../services/medicalRecordService";
import { EMERGENCY_LEVELS } from "../../utils/constants";
import { Button, useToast } from "@chakra-ui/react";

const defaultFilters = {
  search: "",
  status: "",
  emergency: "",
};

const AppointmentsPage = () => {
  const toast = useToast();
  const { appointments, loading, error, refresh, changeStatus } = useAppointments();

  const [filters, setFilters] = useState(defaultFilters);

  const location = useLocation();

  // Read `search` query param to pre-populate filters
  useEffect(() => {
    try {
      const params = new URLSearchParams(location.search);
      const q = params.get("search") || "";
      if (q !== filters.search) {
        setFilters((prev) => ({ ...prev, search: q }));
      }
    } catch (err) {
      // ignore
    }
  }, [location.search]);

  // For Accept/Reject confirmation dialogs
  const [isRejectDialogOpen, setIsRejectDialogOpen] = useState(false);
  const [isAcceptDialogOpen, setIsAcceptDialogOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  // Modal for medical record
  const [isRecordModalOpen, setIsRecordModalOpen] = useState(false);
  const [prescriptionForm, setPrescriptionForm] = useState({
    diagnosis: "",
    medicines: [
      {
        name: "",
        dosage: "",
        frequency: "",
        duration: "",
        instructions: "",
      },
    ],
    emergencyLevel: EMERGENCY_LEVELS[0],
  });

  // FILTERING APPOINTMENTS
  const filteredAppointments = useMemo(() => {
    return appointments.filter((apt) => {
      const matchesSearch =
        filters.search === "" ||
        apt.patientName.toLowerCase().includes(filters.search.toLowerCase());

      const matchesStatus = filters.status === "" || apt.status === filters.status;

      const matchesEmergency =
        filters.emergency === "" || apt.emergencyLevel === filters.emergency;

      return matchesSearch && matchesStatus && matchesEmergency;
    });
  }, [appointments, filters]);

  // ACCEPT LOGIC
  const handleAccept = async (apt) => {
    setSelectedAppointment(apt);
    setIsAcceptDialogOpen(true);
  };

  const confirmAccept = async () => {
    await changeStatus(selectedAppointment.id, "ACCEPTED", selectedAppointment.emergencyLevel);
    toast({
      title: "Appointment accepted",
      description: `You have accepted ${selectedAppointment.patientName}'s appointment.`,
      status: "success",
      duration: 3000,
      isClosable: true,
    });
    setIsAcceptDialogOpen(false);
    setSelectedAppointment(null);
  };

  // REJECT LOGIC
  const handleReject = (apt) => {
    setSelectedAppointment(apt);
    setIsRejectDialogOpen(true);
  };

  const confirmReject = async () => {
    await changeStatus(selectedAppointment.id, "REJECTED", selectedAppointment.emergencyLevel);
    toast({
      title: "Appointment rejected",
      description: `You have rejected ${selectedAppointment.patientName}'s appointment.`,
      status: "info",
      duration: 3000,
      isClosable: true,
    });
    setIsRejectDialogOpen(false);
    setSelectedAppointment(null);
  };

  // OPEN & CLOSE MEDICAL RECORD MODAL
  const openRecordModal = (apt) => {
    setSelectedAppointment(apt);
    setPrescriptionForm((prev) => ({
      ...prev,
      emergencyLevel: apt.emergencyLevel || prev.emergencyLevel,
    }));
    setIsRecordModalOpen(true);
  };

  const closeRecordModal = () => {
    setIsRecordModalOpen(false);
    setSelectedAppointment(null);
    setPrescriptionForm({
      diagnosis: "",
      medicines: [
        {
          name: "",
          dosage: "",
          frequency: "",
          duration: "",
          instructions: "",
        },
      ],
      emergencyLevel: EMERGENCY_LEVELS[0],
    });
  };

  // SAVE MEDICAL RECORD
  const handleSaveRecord = async () => {
    if (!selectedAppointment) return;

    try {
      const payload = {
        appointmentId: selectedAppointment.id,
        patientName: selectedAppointment.patientName,
        diagnosis: prescriptionForm.diagnosis,
        emergencyLevel: prescriptionForm.emergencyLevel,
        medicines: prescriptionForm.medicines,
        summary: prescriptionForm.diagnosis,
      };

      await createMedicalRecordForAppointment(payload);

      await changeStatus(
        selectedAppointment.id,
        "COMPLETED",
        prescriptionForm.emergencyLevel
      );

      toast({
        title: "Medical record added",
        description: `Record created for ${selectedAppointment.patientName}.`,
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      closeRecordModal();
    } catch (err) {
      console.error(err);
      toast({
        title: "Failed to save record",
        description: "Please try again.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  // LOADING & ERROR STATES
  if (loading) return <LoadingState message="Loading appointments..." />;
  if (error) return <ErrorState message={error} onRetry={refresh} />;

  return (
    <div className="space-y-4">

      <p className="text-sm text-slate-600">
        Manage your upcoming consultations and triage by urgency.
      </p>

      <AppointmentFilters filters={filters} onChange={setFilters} />

      <AppointmentTable
        appointments={filteredAppointments}
        onAccept={handleAccept}
        onReject={handleReject}
        onAddRecord={openRecordModal}
      />

      {/* ADD MEDICAL RECORD MODAL */}
      <BaseModal
        isOpen={isRecordModalOpen}
        onClose={closeRecordModal}
        title={<span className="text-slate-900 dark:text-slate-100">Add Medical Record</span>}
        footer={
          <>
            <Button variant="ghost" size="sm" mr={3} onClick={closeRecordModal}>
              Cancel
            </Button>
            <Button colorScheme="blue" size="sm" onClick={handleSaveRecord}>
              Save Record
            </Button>
          </>
        }
      >
        {selectedAppointment && (
          <div className="mb-3 text-xs text-slate-600 dark:text-slate-300">
            <p className="font-semibold text-slate-900 dark:text-slate-100 mb-1">
              {selectedAppointment.patientName} — {selectedAppointment.id}
            </p>
            <p className="dark:text-slate-400">
              {selectedAppointment.date} • {selectedAppointment.time} •{" "}
              {selectedAppointment.complaint}
            </p>
          </div>
        )}

        <div className="dark:text-slate-200">
          <PrescriptionForm
            form={prescriptionForm}
            onChange={setPrescriptionForm}
          />
        </div>
      </BaseModal>

      {/* REJECT CONFIRMATION */}
      <ConfirmDialog
        isOpen={isRejectDialogOpen}
        onClose={() => setIsRejectDialogOpen(false)}
        onConfirm={confirmReject}
        title="Reject Appointment?"
        description={`Are you sure you want to reject ${selectedAppointment?.patientName}'s appointment?`}
        confirmText="Reject"
        isDanger={true}
      />

      {/* ACCEPT CONFIRMATION (Optional) */}
      <ConfirmDialog
        isOpen={isAcceptDialogOpen}
        onClose={() => setIsAcceptDialogOpen(false)}
        onConfirm={confirmAccept}
        title="Accept Appointment?"
        description={`Do you want to accept ${selectedAppointment?.patientName}'s appointment?`}
        confirmText="Accept"
      />

    </div>
  );
};

export default AppointmentsPage;
