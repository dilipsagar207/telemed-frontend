import React, { useState, useContext, useMemo } from "react";
import DetailModal from "../../components/common/DetailModal";
import UIContext from "../../context/UIContext";

const AdminAppointmentTable = ({ appointments }) => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const handleRowClick = (apt) => { setSelected(apt); setOpen(true); };
  const close = () => { setOpen(false); setSelected(null); };
  const { searchQuery } = useContext(UIContext);

  const filtered = useMemo(() => {
    const list = appointments || [];
    if (!searchQuery || !searchQuery.trim()) return list;
    const q = searchQuery.toLowerCase();
    return list.filter((apt) => {
      const hay = `${apt.id || ''} ${apt.doctorName || ''} ${apt.patientName || ''} ${apt.status || ''}`.toLowerCase();
      return hay.includes(q);
    });
  }, [appointments, searchQuery]);

  return (
    <div className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
      <table className="min-w-full text-sm">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className="px-4 py-3 text-left font-medium">Appointment ID</th>
            <th className="px-4 py-3 text-left font-medium">Doctor</th>
            <th className="px-4 py-3 text-left font-medium">Patient</th>
            <th className="px-4 py-3 text-left font-medium">Date</th>
            <th className="px-4 py-3 text-left font-medium">Time</th>
            <th className="px-4 py-3 text-left font-medium">Status</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((apt) => (
            <tr
              key={apt.id}
              onClick={() => handleRowClick(apt)}
              className="border-t border-slate-100 hover:bg-slate-50 transition cursor-pointer"
            >
              <td className="px-4 py-3">{apt.id}</td>
              <td className="px-4 py-3">{apt.doctorName}</td>
              <td className="px-4 py-3">{apt.patientName}</td>
              <td className="px-4 py-3">{apt.date}</td>
              <td className="px-4 py-3 text-xs">{apt.time}</td>
              <td className="px-4 py-3">
                <span className="px-3 py-1 rounded-full bg-slate-100 text-xs text-slate-700 font-semibold">
                  {apt.status}
                </span>
              </td>
            </tr>
          ))}

          {filtered.length === 0 && (
            <tr>
              <td colSpan={6} className="text-center py-8 text-slate-500">
                No appointments found
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <DetailModal open={open} item={selected} title={selected?.id ? `Appointment ${selected.id}` : 'Appointment Details'} onClose={close} />
    </div>
  );
};

export default AdminAppointmentTable;
