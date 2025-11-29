export const adminStats = {
  registeredDoctors: 26,
  registeredPatients: 312,
  totalAppointments: 128,
  totalRecords: 450,
};

export const adminDoctors = [
  {
    id: "DOC-001",
    name: "Dr. Rohith Manjunath",
    specialization: "Cardiologist",
    email: "rohith@example.com",
    status: "ACTIVE",
    registeredOn: "2025-10-02",
  },
  {
    id: "DOC-002",
    name: "Dr. Priya Sharma",
    specialization: "Dermatologist",
    email: "priya@example.com",
    status: "PENDING",
    registeredOn: "2025-10-12",
  },
  {
    id: "DOC-003",
    name: "Dr. Miguel Alvarez",
    specialization: "Pediatrics",
    email: "miguel@example.com",
    status: "ACTIVE",
    registeredOn: "2025-09-15",
  },
];

export const adminPatients = [
  {
    id: "PAT-001",
    name: "John Doe",
    email: "john@example.com",
    status: "ACTIVE",
    registeredOn: "2025-08-21",
  },
  {
    id: "PAT-002",
    name: "Sarah Lee",
    email: "sarah@example.com",
    status: "ACTIVE",
    registeredOn: "2025-09-02",
  },
  {
    id: "PAT-003",
    name: "Ahmed Khan",
    email: "ahmed@example.com",
    status: "ACTIVE",
    registeredOn: "2025-10-05",
  },
];

export const adminAppointments = [
  {
    id: "APT-101",
    doctorName: "Dr. Rohith Manjunath",
    patientName: "John Doe",
    date: "2025-11-29",
    time: "10:00 AM",
    status: "COMPLETED",
  },
  {
    id: "APT-102",
    doctorName: "Dr. Priya Sharma",
    patientName: "Sarah Lee",
    date: "2025-11-30",
    time: "11:30 AM",
    status: "SCHEDULED",
  },
  {
    id: "APT-103",
    doctorName: "Dr. Miguel Alvarez",
    patientName: "Ahmed Khan",
    date: "2025-12-01",
    time: "09:15 AM",
    status: "SCHEDULED",
  },
];

export const adminRecords = [
  {
    id: "REC-001",
    patientName: "John Doe",
    doctorName: "Dr. Rohith Manjunath",
    diagnosis: "Hypertension",
    date: "2025-11-25",
    emergencyLevel: "HIGH",
  },
  {
    id: "REC-002",
    patientName: "Sarah Lee",
    doctorName: "Dr. Priya Sharma",
    diagnosis: "Skin Allergy",
    date: "2025-11-27",
    emergencyLevel: "LOW",
  },
  {
    id: "REC-003",
    patientName: "Ahmed Khan",
    doctorName: "Dr. Miguel Alvarez",
    diagnosis: "Routine Checkup",
    date: "2025-12-01",
    emergencyLevel: "LOW",
  },
];
