import React from "react";
import LevelTag from "../common/Tag";
import AppointmentActions from "./AppointmentActions";

const AppointmentTable = ({ appointments, onAccept, onReject, onAddRecord }) => {
  return (
    <div className="rounded-2xl bg-white border border-slate-100 shadow-sm overflow-hidden">
      <table className="min-w-full text-xs md:text-sm">
        <thead className="bg-slate-50 text-slate-500">
          <tr>
            <th className="px-4 py-3 text-left font-medium">Appointment</th>
            <th className="px-4 py-3 text-left font-medium">Patient</th>
            <th className="px-4 py-3 text-left font-medium">Complaint</th>
            <th className="px-4 py-3 text-left font-medium">Emergency</th>
            <th className="px-4 py-3 text-left font-medium">Status</th>
            <th className="px-4 py-3 text-right font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((apt) => (
            <tr
              key={apt.id}
              className="border-t border-slate-100 hover:bg-slate-50/60 transition-colors"
            >
              <td className="px-4 py-3 align-top">
                <p className="font-semibold text-slate-900">{apt.id}</p>
                <p className="text-xs text-slate-500">
                  {apt.date} • {apt.time}
                </p>
              </td>
              <td className="px-4 py-3 align-top">
                {/* Limited patient info as per requirement (admin holds full details) */}
                <p className="font-medium text-slate-900">{apt.patientName}</p>
                <p className="text-xs text-slate-500">
                  {apt.patientAge} yrs • {apt.gender}
                </p>
              </td>
              <td className="px-4 py-3 align-top">
                <p className="text-xs text-slate-700 line-clamp-2">
                  {apt.complaint}
                </p>
              </td>
              <td className="px-4 py-3 align-top">
                <LevelTag level={apt.emergencyLevel} />
              </td>
              <td className="px-4 py-3 align-top">
                <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                  {apt.status}
                </span>
              </td>
              <td className="px-4 py-3 align-top text-right">
                <AppointmentActions
                  status={apt.status}
                  onAccept={() => onAccept(apt)}
                  onReject={() => onReject(apt)}
                  onAddRecord={() => onAddRecord(apt)}
                />
              </td>
            </tr>
          ))}

          {appointments.length === 0 && (
            <tr>
              <td colSpan={6} className="px-4 py-6 text-center text-xs text-slate-500">
                No appointments found for the selected filters.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AppointmentTable;
