import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import AdminLayout from "../layouts/AdminLayout";

import AdminDashboard from "../pages/Admin/Dashboard/AdminDashBoard";
import RegisteredDoctorsPage from "../pages/Admin/Doctors/RegisteredDoctorsPage";
import RegisteredPatientsPage from "../pages/Admin/Patients/RegisteredPatientsPage";
import AdminAppointmentsPage from "../pages/Admin/Appointments/AdminAppointmentsPage";
import AdminMedicalRecordsPage from "../pages/Admin/Records/AdminMedicalRecordsPage";

const AdminRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />

      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="doctors" element={<RegisteredDoctorsPage />} />
        <Route path="patients" element={<RegisteredPatientsPage />} />
        <Route path="appointments" element={<AdminAppointmentsPage />} />
        <Route path="records" element={<AdminMedicalRecordsPage />} />
      </Route>
    </Routes>
  );
};

export default AdminRoutes;
